#!/usr/bin/env node
/**
 * Builds the accessibility testing issue for a pull request.
 *
 * The review app (build-preview.mjs) works out which components a PR affects
 * and why, and writes them to .preview/manifest.json. This script turns that
 * list into a GitHub issue: one checkbox per test, per assistive technology,
 * per component, chosen by the rule in ACCESSIBILITY-TESTING.md:
 *
 *   - A component the PR changed (or added) gets its whole checklist plus the
 *     universal checklist.
 *   - A component pulled in because it uses a changed component gets only the
 *     tests tagged `dependency` or `dependency:<that component>`.
 *   - A component pulled in by a shared package (tokens, styles, internals,
 *     codegen, the story generator) gets only the tests tagged `shared` or
 *     `shared:<package>`, plus that component's own `onSharedChange` note.
 *
 * Tests come from src/a11y/universal.a11y.json5 and, for each component,
 * packages/<component>/src/<component>.a11y.json5 when it exists. The format
 * is described in src/a11y/README.md. Assistive technology comes from
 * src/a11y/battery.a11y.json5: the Core battery for every PR, the Full battery
 * for new components or PRs labelled "a11y: full battery".
 *
 * In CI, the "NYSDS Review App" workflow calls syncTestingIssue() from
 * actions/github-script. It creates the issue once per PR and, on every push
 * after that, rewrites it with the current list while keeping every box the
 * tester already checked.
 *
 * Local use (to preview an issue):
 *   node src/scripts/nysds-review/testing-issue.mjs                 changed vs $PREVIEW_BASE (default origin/develop)
 *   node src/scripts/nysds-review/testing-issue.mjs nys-select ...  treat these packages as changed
 *   node src/scripts/nysds-review/testing-issue.mjs --manifest .preview/manifest.json
 *   node src/scripts/nysds-review/testing-issue.mjs --full          use the Full battery
 *   node src/scripts/nysds-review/testing-issue.mjs --check         validate every checklist file and exit
 * The issue body is printed to stdout; paste it into a new issue.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import JSON5 from "json5";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "../../..");

export const ISSUE_LABELS = ["Accessibility", "a11y testing"];
export const FULL_BATTERY_LABEL = "a11y: full battery";
export const SHARED_SOURCES = [
  "tokens",
  "styles",
  "internals",
  "codegen",
  "stories",
];
export const LEVELS = ["A", "AA", "AAA", "best-practice"];
const PLAN = "ACCESSIBILITY-TESTING.md";
const HOW_TO = "ACCESSIBILITY-HOW-TO-TEST.md";
export const DEFAULT_REPO_URL = "https://github.com/ITS-HCD/nysds";
// GitHub refuses issue bodies and comments over 65,536 characters.
export const MAX_BODY = 60000;

const bodyMarker = (pr) => `<!-- nysds-a11y-testing pr:${pr} -->`;
const PART_MARKER = "<!-- nysds-a11y-testing-part -->";

// --- Loading and validating checklists --------------------------------------

function readJson5(file) {
  return JSON5.parse(fs.readFileSync(file, "utf8"));
}

export function checklistPath(dir, root = ROOT) {
  return path.join(root, "packages", dir, "src", `${dir}.a11y.json5`);
}

/** Loads the battery, the universal checklist and every component checklist. */
export function loadChecklists(root = ROOT) {
  const battery = readJson5(path.join(root, "src/a11y/battery.a11y.json5"));
  const universal = readJson5(path.join(root, "src/a11y/universal.a11y.json5"));
  const components = new Map();
  for (const dir of fs.readdirSync(path.join(root, "packages"))) {
    const file = checklistPath(dir, root);
    if (fs.existsSync(file)) components.set(dir, readJson5(file));
  }
  return { battery, universal, components };
}

const TRIGGER_TAG =
  /^(dependency|shared)(:(nys-[a-z0-9-]+|tokens|styles|internals|codegen|stories))?$/;

/** Returns a list of problems with one checklist (empty when it's valid). */
export function validateChecklist(checklist, { battery, universal, name }) {
  const errors = [];
  const where = (text) => errors.push(`${name}: ${text}`);
  const toolIds = new Set(battery.tools.map((tool) => tool.id));
  const universalIds = new Set(
    (universal?.sections ?? []).flatMap((section) =>
      section.tests.map((test) => test.id),
    ),
  );

  if (!checklist.id) where("missing `id`");
  if (!checklist.title) where("missing `title`");
  if (!Array.isArray(checklist.sections)) {
    where("`sections` must be a list");
    return errors;
  }
  for (const id of checklist.skipUniversal ?? []) {
    if (!universalIds.has(id))
      where(`skipUniversal names unknown test "${id}"`);
  }
  for (const key of Object.keys(checklist.onSharedChange ?? {})) {
    if (!SHARED_SOURCES.includes(key))
      where(
        `onSharedChange key "${key}" must be one of ${SHARED_SOURCES.join(", ")}`,
      );
  }
  for (const key of Object.keys(checklist.onDependencyChange ?? {})) {
    if (!/^nys-[a-z0-9-]+$/.test(key))
      where(
        `onDependencyChange key "${key}" must be a component name like nys-button`,
      );
  }

  const seenSections = new Set();
  const seenTests = new Set();
  for (const section of checklist.sections) {
    const at = `section "${section.id ?? "?"}"`;
    if (!section.id) where(`${at}: missing \`id\``);
    if (seenSections.has(section.id)) where(`${at}: duplicate section id`);
    seenSections.add(section.id);
    if (!section.title) where(`${at}: missing \`title\``);
    if (!Array.isArray(section.tools) || !section.tools.length)
      where(`${at}: \`tools\` must list at least one tool`);
    for (const tool of section.tools ?? []) {
      if (!toolIds.has(tool)) where(`${at}: unknown tool "${tool}"`);
    }
    if (!Array.isArray(section.tests) || !section.tests.length) {
      where(`${at}: \`tests\` must list at least one test`);
      continue;
    }
    for (const test of section.tests) {
      const t = `${at}, test "${test.id ?? "?"}"`;
      if (!test.id) where(`${t}: missing \`id\``);
      if (
        seenTests.has(test.id) ||
        (checklist.id !== "universal" && universalIds.has(test.id))
      )
        where(`${t}: duplicate test id`);
      seenTests.add(test.id);
      for (const field of ["title", "action", "expected"]) {
        if (!test[field]) where(`${t}: missing \`${field}\``);
      }
      if (!LEVELS.includes(test.level))
        where(`${t}: \`level\` must be one of ${LEVELS.join(", ")}`);
      if (test.level !== "best-practice" && !test.wcag?.length)
        where(
          `${t}: a WCAG-level test must list its \`wcag\` success criteria`,
        );
      for (const sc of test.wcag ?? []) {
        if (!/^\d\.\d{1,2}\.\d{1,2}$/.test(sc))
          where(`${t}: "${sc}" is not a WCAG success criterion number`);
      }
      for (const tag of test.runWhen ?? []) {
        if (!TRIGGER_TAG.test(tag)) where(`${t}: unknown runWhen tag "${tag}"`);
      }
      for (const tool of test.tools ?? []) {
        if (!section.tools?.includes(tool))
          where(`${t}: tool "${tool}" isn't one of its section's tools`);
      }
    }
  }
  return errors;
}

/** Validates every checklist file; returns all problems found. */
export function validateAll({ battery, universal, components }) {
  const errors = [];
  const toolIds = new Set();
  for (const tool of battery.tools ?? []) {
    if (!tool.id || !tool.name)
      errors.push(`battery: every tool needs an id and a name`);
    if (toolIds.has(tool.id))
      errors.push(`battery: duplicate tool "${tool.id}"`);
    if (!["core", "full"].includes(tool.battery))
      errors.push(
        `battery: tool "${tool.id}" must be in the "core" or "full" battery`,
      );
    toolIds.add(tool.id);
  }
  errors.push(
    ...validateChecklist(universal, {
      battery,
      universal: null,
      name: "universal",
    }),
  );
  for (const [dir, checklist] of components) {
    errors.push(
      ...validateChecklist(checklist, { battery, universal, name: dir }),
    );
    if (checklist.id !== dir) errors.push(`${dir}: \`id\` should be "${dir}"`);
  }
  return errors;
}

// --- Choosing tests ----------------------------------------------------------

/** True when `test` must run for a component affected by `trigger`. */
export function testApplies(test, trigger) {
  if (["changed", "new", "all"].includes(trigger.type)) return true;
  const tags = test.runWhen ?? [];
  if (trigger.type === "dependency") {
    return (
      tags.includes("dependency") ||
      trigger.sources.some((source) => tags.includes(`dependency:${source}`))
    );
  }
  if (trigger.type === "shared") {
    return (
      tags.includes("shared") ||
      trigger.sources.some((source) => tags.includes(`shared:${source}`))
    );
  }
  return false;
}

/** The trigger for a manifest entry; older manifests only have `reason`. */
export function triggerOf(component) {
  if (component.trigger) return component.trigger;
  const reason = component.reason ?? "";
  if (/^Uses nys-/.test(reason))
    return { type: "dependency", sources: [reason.replace(/^Uses /, "")] };
  if (/^Uses /.test(reason)) return { type: "shared", sources: [] };
  return { type: "changed", sources: [] };
}

/**
 * The sections to run for one component: universal and component sections
 * merged by id (universal tests first), each with the tools to use and the
 * tests to run with each tool. Sections and tools with no tests are dropped.
 */
export function planComponent({
  checklist,
  universal,
  trigger,
  battery,
  full,
}) {
  const inBattery = new Set(
    battery.tools
      .filter((tool) => full || tool.battery === "core")
      .map((tool) => tool.id),
  );
  const skip = new Set(checklist?.skipUniversal ?? []);
  const merged = new Map();
  // A component's own setup for a section replaces the universal one: it's
  // more specific (for example, "open the dialog first").
  const add = (section, tests) => {
    if (!merged.has(section.id))
      merged.set(section.id, {
        id: section.id,
        title: section.title,
        setup: "",
        tools: [],
        tests: [],
      });
    const into = merged.get(section.id);
    if (section.setup) into.setup = section.setup;
    for (const tool of section.tools)
      if (!into.tools.includes(tool)) into.tools.push(tool);
    into.tests.push(
      ...tests.map((test) => ({ ...test, tools: test.tools ?? section.tools })),
    );
  };
  for (const section of universal.sections) {
    add(
      section,
      section.tests.filter((test) => !skip.has(test.id)),
    );
  }
  for (const section of checklist?.sections ?? []) add(section, section.tests);

  // A component that is only here because something it uses changed gets a
  // spot check: each test runs once, with the first tool listed for it that's
  // in the battery, instead of once per tool.
  const spotCheck = ["dependency", "shared"].includes(trigger.type);
  const toolsFor = (test) => {
    const tools = test.tools.filter((tool) => inBattery.has(tool));
    return spotCheck ? tools.slice(0, 1) : tools;
  };

  const sections = [];
  for (const section of merged.values()) {
    const tests = section.tests.filter((test) => testApplies(test, trigger));
    const runs = section.tools
      .filter((tool) => inBattery.has(tool))
      .map((tool) => ({
        tool,
        tests: tests.filter((test) => toolsFor(test).includes(tool)),
      }))
      .filter((run) => run.tests.length);
    if (runs.length) sections.push({ ...section, runs });
  }
  return sections;
}

// --- Rendering ---------------------------------------------------------------

const escapeText = (text) =>
  String(text).replace(/[<>]/g, (c) => (c === "<" ? "&lt;" : "&gt;"));

export const checkKey = (dir, testId, tool) => `${dir}|${testId}|${tool}`;

/** Keys of every checked box in the given issue texts. */
export function parseChecks(...texts) {
  const checked = new Set();
  for (const text of texts) {
    for (const match of (text ?? "").matchAll(
      /^\s*[-*] \[[xX]\] .*<!-- k:([^ ]+) -->\s*$/gm,
    )) {
      checked.add(match[1]);
    }
  }
  return checked;
}

function testLine(dir, test, tool, checked) {
  const key = checkKey(dir, test.id, tool);
  const box = checked.has(key) ? "[x]" : "[ ]";
  const refs = [
    test.wcag?.length ? `WCAG ${test.wcag.join(", ")}` : null,
    test.level === "best-practice" ? "best practice" : test.level,
  ]
    .filter(Boolean)
    .join(" · ");
  return `- ${box} **${escapeText(test.title)}.** ${escapeText(test.action)} **Pass if:** ${escapeText(test.expected)} _(${refs})_ <!-- k:${key} -->`;
}

function triggerSentence(trigger) {
  switch (trigger.type) {
    case "new":
      return "New in this PR: run the whole checklist.";
    case "changed":
      return "Changed in this PR: run the whole checklist.";
    case "all":
      return "Every component was requested: run the whole checklist.";
    case "dependency":
      return `Uses \`${trigger.sources.join("`, `")}\`, which changed. This is a spot check: run only the tests below, each with one tool.`;
    case "shared":
      return `Uses shared code that changed (${trigger.sources.join(", ") || "shared package"}). This is a spot check: run only the tests below, each with one tool.`;
    default:
      return "";
  }
}

/** Plain-language notes for why this component is in the issue. */
function componentNotes(checklist, trigger) {
  const notes = [];
  if (trigger.type === "dependency") {
    for (const source of trigger.sources) {
      const note = checklist?.onDependencyChange?.[source];
      if (note) notes.push(note);
    }
  }
  if (trigger.type === "shared") {
    for (const source of trigger.sources) {
      const note = checklist?.onSharedChange?.[source];
      if (note) notes.push(`**${source}:** ${note}`);
    }
  }
  return notes;
}

/** Markdown for one component, and the number of boxes in it. */
export function renderComponent({
  component,
  checklist,
  universal,
  battery,
  full,
  previewUrl,
  checked,
  repoUrl = DEFAULT_REPO_URL,
}) {
  const { dir } = component;
  const trigger = triggerOf(component);
  const toolName = new Map(battery.tools.map((tool) => [tool.id, tool]));
  const sections = planComponent({
    checklist,
    universal,
    trigger,
    battery,
    full,
  });
  const lines = [];
  const title = checklist?.title ?? component.title ?? dir;
  lines.push(`## ${escapeText(title)} · \`${dir}\``, "");
  lines.push(`**Why it's here:** ${triggerSentence(trigger)}`, "");

  const links = [];
  if (previewUrl && component.firstPath)
    links.push(
      `[Story pages](${previewUrl}/${component.firstPath}/) (${component.stories ?? "?"})`,
    );
  if (checklist?.docs)
    links.push(`[Checklist on the docs site](${checklist.docs})`);
  if (links.length) lines.push(links.join(" · "), "");

  if (!checklist) {
    lines.push(
      "> [!NOTE]",
      "> This component has no checklist of its own yet, so only the universal checklist is listed. While you test, also try every story the way a user would and file anything that seems wrong.",
      "",
    );
  }
  const notes = componentNotes(checklist, trigger);
  if (notes.length) {
    lines.push(
      "> [!IMPORTANT]",
      "> **What to look at for this change**",
      ...notes.map((note) => `> - ${note}`),
      "",
    );
  } else if (trigger.type === "shared" && checklist) {
    lines.push(
      `> [!NOTE]`,
      `> This checklist has no \`onSharedChange\` note for ${trigger.sources.join(", ")}. Run the tests below, and ask the PR author what to focus on.`,
      "",
    );
  }
  if (checklist?.opening)
    lines.push(`**Before you start:** ${escapeText(checklist.opening)}`, "");

  let boxes = 0;
  for (const section of sections) {
    for (const run of section.runs) {
      const tool = toolName.get(run.tool);
      lines.push(
        `### ${escapeText(section.title)} — ${escapeText(tool.name)}`,
        "",
        `_Setup:_ ${escapeText(section.setup)} [How to use ${escapeText(tool.name.replace(/ \(.*\)$/, ""))}](${repoUrl}/blob/develop/${HOW_TO}#${tool.guide})`,
        "",
        ...run.tests.map((test) => testLine(dir, test, run.tool, checked)),
        "",
      );
      boxes += run.tests.length;
    }
  }
  return { markdown: lines.join("\n"), boxes, title };
}

/**
 * Renders the issue. Returns { title, body, parts }: `parts` are extra comment
 * bodies, used only when the checklists don't fit in the issue body.
 */
export function renderIssue({
  pr,
  manifest,
  checklists,
  previewUrl = "",
  sha = "",
  labels = [],
  checked = new Set(),
  maxBody = MAX_BODY,
  repoUrl = DEFAULT_REPO_URL,
}) {
  const { battery, universal, components: componentChecklists } = checklists;
  const triggers = manifest.components.map(triggerOf);
  const fullReason = triggers.some((trigger) => trigger.type === "new")
    ? "this PR adds a new component"
    : labels.includes(FULL_BATTERY_LABEL)
      ? `the PR is labelled "${FULL_BATTERY_LABEL}"`
      : null;
  const full = Boolean(fullReason);

  const rendered = manifest.components.map((component) =>
    renderComponent({
      component,
      checklist: componentChecklists.get(component.dir),
      universal,
      battery,
      full,
      previewUrl,
      checked,
      repoUrl,
    }),
  );
  const total = rendered.reduce((sum, part) => sum + part.boxes, 0);

  const prLink = pr.url ? `[#${pr.number}](${pr.url})` : `#${pr.number}`;
  const tools = battery.tools.filter((tool) => full || tool.battery === "core");
  const header = [
    bodyMarker(pr.number),
    `This issue lists the accessibility tests for pull request ${prLink}${pr.title ? `, **${escapeText(pr.title)}**` : ""}.`,
    "",
    [
      previewUrl
        ? `**Review app:** [story pages](${previewUrl}/preview/) · [automated scan](${previewUrl}/a11y-scan/) · [visual changes](${previewUrl}/visual/)`
        : null,
      `**Battery:** ${full ? `Full, because ${fullReason}` : "Core"} (${tools.length} tools)`,
      sha ? `**Built from:** ${sha.slice(0, 7)}` : null,
    ]
      .filter(Boolean)
      .join("  \n"),
    "",
    "### How to work through this issue",
    "",
    `1. Read [the testing plan](${repoUrl}/blob/develop/${PLAN}) and [how to test with each tool](${repoUrl}/blob/develop/${HOW_TO}) if this is your first time.`,
    "2. Work one component at a time. Within a component, finish one tool before you switch to the next.",
    `3. Check a box when the test passes. When a test fails, leave it unchecked, file one [Accessibility Bug](${repoUrl}/issues/new?template=bug-a11y.md) per problem with a severity label (Urgent, High, Low or Backlog), and link the bug in a comment here.`,
    "4. When every box is checked or has a bug filed, post a one-line summary and close this issue. Only open **Urgent** bugs block the release.",
    "",
    "If the PR gets new commits, this issue is updated. Boxes you've already checked stay checked.",
    "",
    "| Component | Why it's included | Tests |",
    "| --- | --- | --- |",
    ...manifest.components.map(
      (component, i) =>
        `| ${escapeText(rendered[i].title)} | ${escapeText(component.reason ?? triggers[i].type)} | ${rendered[i].boxes} |`,
    ),
    `| **Total** | | **${total}** |`,
    "",
    "---",
    "",
  ].join("\n");

  const title =
    `A11y testing: PR #${pr.number}${pr.title ? ` – ${pr.title}` : ""}`.slice(
      0,
      250,
    );
  let body = header + rendered.map((part) => part.markdown).join("\n---\n\n");
  const parts = [];
  if (body.length > maxBody) {
    // Too long for one issue body: keep the summary here and put the
    // components in as few comments as fit.
    body = `${header}The checklists for these components are too long for one issue, so they are in the comments below, in the order of the table.\n`;
    let current = "";
    for (const part of rendered) {
      const chunk =
        part.markdown.length > maxBody - 200
          ? part.markdown.slice(0, maxBody - 400) +
            "\n\n_This component's list was cut off. Run the rest from its checklist._\n"
          : part.markdown;
      if (current && current.length + chunk.length + 20 > maxBody) {
        parts.push(`${PART_MARKER}\n${current}`);
        current = "";
      }
      current += (current ? "\n---\n\n" : "") + chunk;
    }
    if (current) parts.push(`${PART_MARKER}\n${current}`);
  }
  return { title, body, parts, total, full };
}

// --- GitHub sync (called from actions/github-script) -------------------------

async function findIssue(github, owner, repo, prNumber) {
  const marker = bodyMarker(prNumber);
  for await (const response of github.paginate.iterator(
    github.rest.issues.listForRepo,
    {
      owner,
      repo,
      labels: ISSUE_LABELS[1],
      state: "all",
      per_page: 100,
    },
  )) {
    const found = response.data.find(
      (issue) => !issue.pull_request && issue.body?.includes(marker),
    );
    if (found) return found;
  }
  return null;
}

/**
 * Creates or updates the testing issue for the PR in `context`. Returns the
 * issue's URL, or "" when the PR affects no components.
 * `assignees` is a comma-separated list of GitHub usernames (the A11Y_TESTER
 * repository variable); it is only applied when the issue is created.
 */
export async function syncTestingIssue({
  github,
  context,
  manifestPath,
  previewUrl = "",
  assignees = "",
  root = ROOT,
}) {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (!manifest.components?.length) return "";
  const { owner, repo } = context.repo;
  const pull = context.payload.pull_request;
  const pr = { number: pull.number, title: pull.title, url: pull.html_url };
  const labels = (pull.labels ?? []).map((label) => label.name);
  const checklists = loadChecklists(root);

  const existing = await findIssue(github, owner, repo, pr.number);
  let partComments = [];
  if (existing) {
    const comments = await github.paginate(github.rest.issues.listComments, {
      owner,
      repo,
      issue_number: existing.number,
      per_page: 100,
    });
    partComments = comments.filter((comment) =>
      comment.body?.startsWith(PART_MARKER),
    );
  }
  const checked = parseChecks(
    existing?.body,
    ...partComments.map((comment) => comment.body),
  );
  const { title, body, parts } = renderIssue({
    pr,
    manifest,
    checklists,
    previewUrl,
    sha: pull.head?.sha ?? "",
    labels,
    checked,
    repoUrl: `${context.serverUrl ?? "https://github.com"}/${owner}/${repo}`,
  });

  let issue = existing;
  if (!issue) {
    const created = await github.rest.issues.create({
      owner,
      repo,
      title,
      body,
      labels: ISSUE_LABELS,
      assignees: assignees
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean),
      ...(pull.milestone ? { milestone: pull.milestone.number } : {}),
    });
    issue = created.data;
  } else if (existing.title !== title || existing.body !== body) {
    await github.rest.issues.update({
      owner,
      repo,
      issue_number: issue.number,
      title,
      body,
    });
  }

  for (let i = 0; i < Math.max(parts.length, partComments.length); i++) {
    if (i < parts.length && i < partComments.length) {
      if (partComments[i].body !== parts[i])
        await github.rest.issues.updateComment({
          owner,
          repo,
          comment_id: partComments[i].id,
          body: parts[i],
        });
    } else if (i < parts.length) {
      await github.rest.issues.createComment({
        owner,
        repo,
        issue_number: issue.number,
        body: parts[i],
      });
    } else {
      await github.rest.issues.deleteComment({
        owner,
        repo,
        comment_id: partComments[i].id,
      });
    }
  }
  return issue.html_url;
}

// --- CLI ---------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const checklists = loadChecklists();

  if (args.includes("--check")) {
    const errors = validateAll(checklists);
    if (errors.length) {
      console.error(errors.map((error) => `✗ ${error}`).join("\n"));
      process.exit(1);
    }
    console.error(
      `✓ ${checklists.components.size + 1} checklist(s) and the battery are valid.`,
    );
    return;
  }

  let manifest;
  const manifestIndex = args.indexOf("--manifest");
  if (manifestIndex !== -1) {
    manifest = JSON.parse(fs.readFileSync(args[manifestIndex + 1], "utf8"));
  } else {
    // Same list of affected components the review app would build.
    const { affectedPackages, readComponentPackages } =
      await import("./build-preview.mjs");
    const names = args.filter((arg) => !arg.startsWith("--"));
    manifest = {
      components: affectedPackages(readComponentPackages(), names).map(
        ({ dir, reason, trigger }) => ({
          dir,
          reason,
          trigger,
        }),
      ),
    };
  }
  const { body, parts } = renderIssue({
    pr: { number: "NNN" },
    manifest,
    checklists,
    labels: args.includes("--full") ? [FULL_BATTERY_LABEL] : [],
    maxBody: Infinity,
  });
  process.stdout.write([body, ...parts].join("\n"));
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
