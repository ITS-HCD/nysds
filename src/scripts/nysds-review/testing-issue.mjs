#!/usr/bin/env node
/**
 * Builds the accessibility testing issue for a pull request.
 *
 * The review app (build-preview.mjs) works out which components a PR affects
 * and why, and writes them to .preview/manifest.json. This script turns that
 * list into a GitHub issue: one checkbox per test, per assistive technology,
 * per component, chosen by the rule in src/a11y/ACCESSIBILITY-TESTING.md:
 *
 *   - A component the PR changed (or added) gets every test in its own test
 *     file plus the universal tests, with every tool in the battery.
 *   - A component pulled in because it uses a changed component, or by a
 *     shared package (tokens, styles, internals, codegen, the story
 *     generator), gets a spot check: one box per kind of testing that change
 *     can break, each with one tool.
 *
 * Tests come from src/a11y/universal.a11y.json and, for each component,
 * packages/<component>/src/<component>.a11y.json when it exists, the same
 * files the docs site publishes (format: src/a11y/ACCESSIBILITY-TESTS.md).
 * src/a11y/battery.a11y.json maps each test category to its tools: the Core
 * battery for every PR, the Full battery for new components or PRs labelled
 * "a11y: full battery". Voice tests are out of scope and never listed.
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
 * The issue body is printed to stdout. To check the test files, run
 * `npm run a11y:check`.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  HOW_TO_DOC,
  PLAN_DOC,
  ROOT,
  UNIVERSAL_FILE,
  loadBattery,
  loadUniversal,
  readA11yTestFiles,
} from "../a11y-tests/a11y-tests.mjs";

export const ISSUE_LABELS = ["Accessibility", "a11y testing"];
export const FULL_BATTERY_LABEL = "a11y: full battery";
export const DEFAULT_REPO_URL = "https://github.com/ITS-HCD/nysds";
const SITE = "https://designsystem.ny.gov";
// GitHub refuses issue bodies and comments over 65,536 characters.
export const MAX_BODY = 60000;

const bodyMarker = (pr) => `<!-- nysds-a11y-testing pr:${pr} -->`;
const PART_MARKER = "<!-- nysds-a11y-testing-part -->";

// --- Loading tests -----------------------------------------------------------

/**
 * Loads the battery, the universal tests and every component's tests, keyed
 * by package folder (such as "nys-modal"). CI runs `npm run a11y:check`
 * before this, so a file that doesn't parse is skipped here rather than
 * stopping the issue; that component then gets only the universal tests.
 */
export function loadChecklists(root = ROOT) {
  const components = new Map();
  for (const { pkg, data } of readA11yTestFiles(root)) {
    if (data) components.set(pkg, data);
  }
  return {
    battery: loadBattery(root),
    universal: loadUniversal(root),
    components,
  };
}

// --- Choosing tests ----------------------------------------------------------

// A component that's only here because something it uses changed gets a spot
// check: one box per category, run with that category's first tool. These are
// the categories each kind of change can break.
const INTERACTIVE = ["keyboard", "mouse", "screenReader", "screenReaderMobile"];
export const SPOT_CHECKS = {
  dependency: [...INTERACTIVE, "zoom"],
  tokens: ["mouse", "zoom", "checklist"],
  styles: ["mouse", "zoom", "checklist"],
  internals: INTERACTIVE,
  codegen: INTERACTIVE,
  stories: ["mouse"],
};

/** The categories a spot check covers for a dependency or shared trigger. */
export function spotCategories(trigger) {
  const keys =
    trigger.type === "dependency"
      ? SPOT_CHECKS.dependency
      : trigger.sources.length
        ? trigger.sources.flatMap((source) => SPOT_CHECKS[source] ?? [])
        : [...INTERACTIVE, "zoom", "checklist"];
  return new Set(keys);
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

// A stable id for a design-checklist row, which has no id of its own.
const rowId = (prefix, group, text) =>
  `${prefix}cl-${group.replace(/ /g, "-")}-${text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)}`;

/**
 * The sections to run for one component, in page order: one per test
 * category the battery maps to tools, then the design checklist. Each section
 * lists the tools to use and the items to run with each tool. Universal items
 * come first. Sections and tools with nothing to run are dropped.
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
  const spot = ["dependency", "shared"].includes(trigger.type)
    ? spotCategories(trigger)
    : null;

  const sections = [];
  const addSection = (key, config, items) => {
    if (!items.length) return;
    const tools = config.tools.filter((tool) => inBattery.has(tool));
    if (!tools.length) return;
    sections.push({
      id: key,
      title: config.title,
      setup: config.setup ?? "",
      runs: (spot ? tools.slice(0, 1) : tools).map((tool) => ({
        tool,
        tests: spot
          ? [
              {
                id: `spot-${key}`,
                spot: true,
                count: items.filter((item) => !item.universal).length,
              },
            ]
          : items,
      })),
    });
  };

  for (const [key, config] of Object.entries(battery.categories)) {
    if (spot && !spot.has(key)) continue;
    addSection(key, config, [
      ...(universal[key] ?? []).map((test) => ({ ...test, universal: true })),
      ...(checklist?.[key] ?? []),
    ]);
  }
  if (battery.checklist && (!spot || spot.has("checklist"))) {
    const rows = [];
    for (const group of battery.checklist.groups) {
      for (const [prefix, from] of [
        ["u-", universal],
        ["", checklist],
      ]) {
        for (const row of from?.checklist?.[group] ?? []) {
          rows.push({
            ...row,
            id: rowId(prefix, group, row.text),
            group,
            row: true,
            universal: prefix === "u-",
          });
        }
      }
    }
    addSection("checklist", battery.checklist, rows);
  }
  return sections;
}

// --- Rendering ---------------------------------------------------------------

const escapeText = (text) =>
  String(text).replace(/[<>]/g, (c) => (c === "<" ? "&lt;" : "&gt;"));

const stripTagsUntilStable = (text) => {
  let previous;
  let current = String(text);
  do {
    previous = current;
    current = current.replace(/<[^>]+>/g, "");
  } while (current !== previous);
  return current;
};

/**
 * Turns the test files' inline HTML into GitHub Markdown: <kbd> stays, <q>
 * becomes quotes, <code> becomes code, <em> and <mark> become emphasis, and
 * any other tag is dropped. Everything else is escaped.
 */
export function inlineMarkdown(html) {
  const KBD_OPEN = "\u0001";
  const KBD_CLOSE = "\u0002";
  return escapeText(
    stripTagsUntilStable(
      String(html)
        .replace(/<q>(.*?)<\/q>/g, "“$1”")
        .replace(/<code>(.*?)<\/code>/g, "`$1`")
        .replace(/<(em|i)>(.*?)<\/\1>/g, "_$2_")
        .replace(/<(mark|strong|b)>(.*?)<\/\1>/g, "**$2**")
        .replace(/<kbd>/g, KBD_OPEN)
        .replace(/<\/kbd>/g, KBD_CLOSE),
    )
      .replace(/\s+/g, " ")
      .trim(),
  )
    .replace(new RegExp(KBD_OPEN, "g"), "<kbd>")
    .replace(new RegExp(KBD_CLOSE, "g"), "</kbd>");
}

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

/** The docs site page that lists a component's tests. */
export const testsPage = (dir) =>
  `${SITE}/components/${dir.replace(/^nys-/, "")}/accessibility-tests/`;

function testLine({
  dir,
  test,
  tool,
  checked,
  section,
  trigger,
  hasPage,
  repoUrl,
}) {
  const key = checkKey(dir, test.id, tool);
  const box = checked.has(key) ? "[x]" : "[ ]";
  const end = ` <!-- k:${key} -->`;
  if (test.spot) {
    const what =
      trigger.type === "dependency"
        ? `the parts that \`${trigger.sources.join("`, `")}\` renders`
        : `anything the ${trigger.sources.join(", ") || "shared"} change could affect`;
    const kind = section.id === "checklist" ? "rows" : "tests";
    const name = section.title.toLowerCase();
    const where =
      hasPage && test.count
        ? `the ${test.count} ${name} ${kind} on [its test page](${testsPage(dir)})`
        : `the universal ${name} ${kind} in [\`${UNIVERSAL_FILE}\`](${repoUrl}/blob/develop/${UNIVERSAL_FILE})`;
    return `- ${box} **Spot check.** From ${where}, run the ones that cover ${what}.${end}`;
  }
  if (test.row) {
    const sc = test.sc ? ` _(WCAG ${test.sc})_` : "";
    return `- ${box} ${inlineMarkdown(test.text)}${sc}${end}`;
  }
  const id =
    test.universal || !hasPage
      ? `\`${test.id}\``
      : `[\`${test.id}\`](${testsPage(dir)}#${dir.replace(/^nys-/, "")}-${test.id})`;
  const failed =
    test.status === "fail" ? " _(failed in the last test run)_" : "";
  // The key stays on the checkbox line, so parseChecks() finds it.
  return [
    `- ${box} ${id} ${inlineMarkdown(test.scenario)}${failed}${end}`,
    ...test.requirements.map((req) => `  - ${inlineMarkdown(req)}`),
  ].join("\n");
}

function triggerSentence(trigger) {
  switch (trigger.type) {
    case "new":
      return "New in this PR: run every test.";
    case "changed":
      return "Changed in this PR: run every test.";
    case "all":
      return "Every component was requested: run every test.";
    case "dependency":
      return `Uses \`${trigger.sources.join("`, `")}\`, which changed. This is a spot check: one box per kind of testing, each with one tool.`;
    case "shared":
      return `Uses shared code that changed (${trigger.sources.join(", ") || "shared package"}). This is a spot check: one box per kind of testing, each with one tool.`;
    default:
      return "";
  }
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
  const title =
    component.title ??
    dir.replace(/^nys-/, "").replace(/^./, (c) => c.toUpperCase());
  lines.push(`## ${escapeText(title)} · \`${dir}\``, "");
  lines.push(`**Why it's here:** ${triggerSentence(trigger)}`, "");

  const links = [];
  if (previewUrl && component.firstPath)
    links.push(
      `[Story pages](${previewUrl}/${component.firstPath}/) (${component.stories ?? "?"})`,
    );
  if (checklist) links.push(`[Test page on the docs site](${testsPage(dir)})`);
  if (links.length) lines.push(links.join(" · "), "");

  if (!checklist) {
    lines.push(
      "> [!NOTE]",
      `> This component has no test file of its own yet (\`packages/${dir}/src/${dir}.a11y.json\`), so only the universal tests are listed. While you test, also try every story the way a user would and file anything that seems wrong.`,
      "",
    );
  }

  let boxes = 0;
  for (const section of sections) {
    for (const run of section.runs) {
      const tool = toolName.get(run.tool);
      lines.push(
        `### ${escapeText(section.title)} — ${escapeText(tool.name)}`,
        "",
        `_Setup:_ ${escapeText(section.setup)} [How to use ${escapeText(tool.name.replace(/ \(.*\)$/, ""))}](${repoUrl}/blob/develop/${HOW_TO_DOC}#${tool.guide})`,
        "",
        ...run.tests.map((test) =>
          testLine({
            dir,
            test,
            tool: run.tool,
            checked,
            section,
            trigger,
            hasPage: Boolean(checklist),
            repoUrl,
          }),
        ),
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
    `1. Read [the testing plan](${repoUrl}/blob/develop/${PLAN_DOC}) and [how to test with each tool](${repoUrl}/blob/develop/${HOW_TO_DOC}) if this is your first time.`,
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
