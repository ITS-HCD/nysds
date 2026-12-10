// Tests for the accessibility testing issue. Run with: npm run test:review
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  loadChecklists,
  planComponent,
  renderIssue,
  parseChecks,
  checkKey,
  inlineMarkdown,
  syncTestingIssue,
} from "./testing-issue.mjs";
import {
  validateA11yTests,
  UNIVERSAL_FILE,
  BATTERY_FILE,
  HOW_TO_DOC,
} from "../a11y-tests/a11y-tests.mjs";
import { affectedPackages } from "./build-preview.mjs";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);
const checklists = loadChecklists(ROOT);
const { battery, universal } = checklists;
const modal = checklists.components.get("nys-modal");

const changed = { type: "changed", sources: [] };
const usesButton = { type: "dependency", sources: ["nys-button"] };
const usesTokens = { type: "shared", sources: ["tokens"] };
const plan = (trigger, { checklist = modal, full = false } = {}) =>
  planComponent({ checklist, universal, trigger, battery, full });
const countBoxes = (sections) =>
  sections.reduce(
    (sum, section) =>
      sum + section.runs.reduce((n, run) => n + run.tests.length, 0),
    0,
  );
const toolsOf = (sections) =>
  new Set(sections.flatMap((section) => section.runs.map((run) => run.tool)));

test("every test file, the universal tests and the battery are valid", () => {
  assert.deepEqual(validateA11yTests(ROOT), []);
});

test("every tool's guide is a heading in the how-to-test guide", () => {
  const howTo = fs.readFileSync(path.join(ROOT, HOW_TO_DOC), "utf8");
  const slugs = new Set(
    [...howTo.matchAll(/^#{1,6} (.+)$/gm)].map((match) =>
      match[1]
        .trim()
        .toLowerCase()
        .replace(/[^\w\- ]/g, "")
        .replace(/ /g, "-"),
    ),
  );
  for (const tool of battery.tools) {
    assert.ok(
      slugs.has(tool.guide),
      `no "${tool.guide}" heading for ${tool.id}`,
    );
  }
});

test("validation catches common mistakes", () => {
  // A scratch repo with one bad component file and bad universal and
  // battery files.
  const root = fs.mkdtempSync(path.join(ROOT, "node_modules/.a11y-check-"));
  const write = (rel, text) => {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  };
  try {
    fs.mkdirSync(path.join(root, "src/scripts/a11y-tests"), {
      recursive: true,
    });
    fs.copyFileSync(
      path.join(ROOT, "src/scripts/a11y-tests/wcag.json"),
      path.join(root, "src/scripts/a11y-tests/wcag.json"),
    );
    write(
      "packages/nys-x/src/nys-x.a11y.json5",
      JSON.stringify({
        watch: ["nys-nope"],
        extra: true,
        keyboard: [
          {
            id: "kb-1",
            scenario: "WHEN",
            requirements: ["THEN"],
            status: "passed",
          },
          { id: "kb-1", scenario: "WHEN", requirements: [], status: "pass" },
        ],
        checklist: { vision: [{ text: "T", sc: "9.9.9" }] },
      }),
    );
    write(
      UNIVERSAL_FILE,
      JSON.stringify({
        mouse: [{ id: "ms-1", scenario: "WHEN", requirements: ["THEN"] }],
      }),
    );
    write(
      BATTERY_FILE,
      JSON.stringify({
        tools: [
          {
            id: "kb",
            name: "Keyboard",
            battery: "sometimes",
            guide: "keyboard",
          },
        ],
        categories: { typing: { title: "T", tools: ["laser-pointer"] } },
      }),
    );
    const errors = validateA11yTests(root).join("\n");
    assert.match(errors, /"watch" lists "nys-nope"/);
    assert.match(
      errors,
      /"watch" must include the component's own package, "nys-x"/,
    );
    assert.match(errors, /unknown field "extra"/);
    assert.match(errors, /status "passed" must be one of/);
    assert.match(errors, /id "kb-1" is used more than once/);
    assert.match(errors, /needs at least one requirement/);
    assert.match(errors, /checklist group "vision"/);
    assert.match(errors, /cites "9.9.9"/);
    assert.match(errors, /id "ms-1" must start with "u-"/);
    assert.match(errors, /must be in the "core" or "full" battery/);
    assert.match(errors, /category "typing" must be one of/);
    assert.match(errors, /unknown tool "laser-pointer"/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("inline HTML in a test becomes GitHub Markdown", () => {
  assert.equal(
    inlineMarkdown(
      "WHEN I use <kbd>Tab</kbd> on <code>nys-modal</code>, I hear <q>Close</q> <em>once</em> <span>x</span> 1 < 2",
    ),
    "WHEN I use <kbd>Tab</kbd> on `nys-modal`, I hear “Close” _once_ x 1 &lt; 2",
  );
});

test("a changed component runs every test with every Core tool", () => {
  const sections = plan(changed);
  const tools = toolsOf(sections);
  assert.ok(
    tools.has("jaws-windows-chrome") && tools.has("nvda-windows-chrome"),
  );
  assert.ok(
    !tools.has("voiceover-mac-safari"),
    "Mac VoiceOver is Full battery only",
  );
  const keyboard = sections.find((section) => section.id === "keyboard");
  assert.deepEqual(
    keyboard.runs[0].tests.map((test) => test.id),
    [...universal.keyboard, ...modal.keyboard].map((test) => test.id),
    "universal tests first, then the component's",
  );
  const fullSections = plan(changed, { full: true });
  assert.ok(toolsOf(fullSections).has("voiceover-mac-safari"));
  assert.ok(countBoxes(fullSections) > countBoxes(sections));
});

test("voice tests are out of scope and never listed", () => {
  assert.ok(modal.voice.length > 0, "the modal has voice tests to leave out");
  const ids = plan(changed, { full: true }).flatMap((section) =>
    section.runs.flatMap((run) => run.tests.map((test) => test.id)),
  );
  for (const test of modal.voice) assert.ok(!ids.includes(test.id));
  assert.ok(!plan(changed).some((section) => section.id === "voice"));
});

test("a dependency change is a spot check: one box per category, one tool each", () => {
  const sections = plan(usesButton);
  assert.deepEqual(
    sections.map((section) => section.id),
    ["keyboard", "mouse", "screenReader", "screenReaderMobile", "zoom"],
  );
  for (const section of sections) {
    assert.equal(section.runs.length, 1);
    assert.equal(section.runs[0].tests.length, 1);
    assert.ok(section.runs[0].tests[0].spot);
  }
  assert.equal(
    sections.find((section) => section.id === "screenReader").runs[0].tool,
    "nvda-windows-chrome",
  );
});

test("a tokens change spot checks mouse, zoom and the design checklist", () => {
  assert.deepEqual(
    plan(usesTokens).map((section) => section.id),
    ["mouse", "zoom", "checklist"],
  );
});

test("a component without its own test file still gets the universal tests", () => {
  const sections = plan(changed, { checklist: null });
  assert.ok(countBoxes(sections) > 10);
  for (const section of sections) {
    for (const run of section.runs) {
      assert.ok(run.tests.every((test) => test.universal));
    }
  }
});

const manifest = {
  components: [
    {
      dir: "nys-button",
      title: "Button",
      reason: "Changed in this PR",
      trigger: changed,
      firstPath: "button/basic",
      stories: 3,
    },
    {
      dir: "nys-modal",
      title: "Modal",
      reason: "Uses nys-button",
      trigger: usesButton,
      firstPath: "modal/basic",
      stories: 4,
    },
  ],
};
const pr = {
  number: 42,
  title: "Button: new focus ring",
  url: "https://github.com/ITS-HCD/nysds/pull/42",
};

test("the issue lists every component and links the review app", () => {
  const { title, body, parts, total, full } = renderIssue({
    pr,
    manifest,
    checklists,
    previewUrl: "https://pr-42.example",
  });
  assert.equal(title, "A11y testing: PR #42 – Button: new focus ring");
  assert.equal(parts.length, 0);
  assert.equal(full, false);
  assert.match(body, /<!-- nysds-a11y-testing pr:42 -->/);
  assert.match(body, /\| Button \| Changed in this PR \|/);
  assert.match(body, /\| Modal \| Uses nys-button \|/);
  assert.match(body, /https:\/\/pr-42\.example\/modal\/basic\//);
  assert.match(
    body,
    /\[`kb-1`\]\(https:\/\/designsystem\.ny\.gov\/components\/button\/accessibility-tests\/#button-kb-1\)/,
    "a component's own test links to it on the docs site",
  );
  assert.match(body, /\*\*Spot check\.\*\*.*`nys-button` renders/);
  assert.equal((body.match(/^- \[ \]/gm) ?? []).length, total);
});

test("a new component, or the full battery label, uses the Full battery", () => {
  const added = {
    components: [
      { ...manifest.components[0], trigger: { type: "new", sources: [] } },
    ],
  };
  assert.equal(renderIssue({ pr, manifest: added, checklists }).full, true);
  assert.equal(
    renderIssue({ pr, manifest, checklists, labels: ["a11y: full battery"] })
      .full,
    true,
  );
});

test("checked boxes survive a re-render", () => {
  const first = renderIssue({ pr, manifest, checklists });
  const key = checkKey("nys-button", "kb-1", "keyboard-windows-chrome");
  const edited = first.body
    .split("\n")
    .map((line) =>
      line.includes(`<!-- k:${key} -->`)
        ? line.replace("- [ ]", "- [x]")
        : line,
    )
    .join("\n");
  assert.notEqual(edited, first.body);
  const checked = parseChecks(edited);
  assert.deepEqual([...checked], [key]);
  const second = renderIssue({ pr, manifest, checklists, checked });
  assert.equal((second.body.match(/^- \[x\]/gm) ?? []).length, 1);
});

test("a long issue moves the checklists into comments that fit", () => {
  const { body, parts } = renderIssue({
    pr,
    manifest,
    checklists,
    maxBody: 8000,
  });
  assert.ok(body.length <= 8000);
  assert.ok(parts.length >= 2);
  for (const part of parts) {
    assert.ok(part.startsWith("<!-- nysds-a11y-testing-part -->"));
    assert.ok(part.length <= 8000, `part is ${part.length} characters`);
  }
});

test("affected packages carry a trigger for each reason", () => {
  const packages = new Map([
    ["nys-button", { dir: "nys-button", deps: [] }],
    ["nys-modal", { dir: "nys-modal", deps: ["nys-button"] }],
    ["nys-alert", { dir: "nys-alert", deps: [] }],
  ]);
  const notNew = { isNew: () => false };
  assert.deepEqual(
    affectedPackages(packages, [], {
      files: ["packages/nys-button/src/nys-button.ts"],
      ...notNew,
    }).map((c) => c.trigger),
    [changed, usesButton],
  );
  const shared = affectedPackages(packages, [], {
    files: [
      "packages/tokens/src/colors.json",
      "packages/nys-modal/src/nys-modal.scss",
    ],
    ...notNew,
  });
  assert.deepEqual(shared.find((c) => c.dir === "nys-modal").trigger, changed);
  assert.deepEqual(
    shared.find((c) => c.dir === "nys-alert").trigger,
    usesTokens,
  );
  const added = affectedPackages(packages, [], {
    files: ["packages/nys-alert/src/nys-alert.ts"],
    isNew: () => true,
  });
  assert.deepEqual(added[0].trigger, { type: "new", sources: [] });
});

// A stand-in for actions/github-script's `github` client.
function fakeGithub() {
  const state = { issues: [], comments: [], nextId: 1 };
  const rest = {
    issues: {
      listForRepo: async () => ({ data: state.issues }),
      create: async (args) => {
        const issue = {
          number: state.nextId++,
          html_url: `https://github.com/o/r/issues/${state.nextId}`,
          ...args,
        };
        state.issues.push(issue);
        return { data: issue };
      },
      update: async ({ issue_number, title, body }) =>
        Object.assign(
          state.issues.find((i) => i.number === issue_number),
          { title, body },
        ),
      listComments: async () => ({ data: state.comments }),
      createComment: async ({ body }) =>
        state.comments.push({ id: state.nextId++, body }),
      updateComment: async ({ comment_id, body }) =>
        (state.comments.find((c) => c.id === comment_id).body = body),
      deleteComment: async ({ comment_id }) =>
        (state.comments = state.comments.filter((c) => c.id !== comment_id)),
    },
  };
  return {
    state,
    rest,
    paginate: Object.assign(async (fn, args) => (await fn(args)).data, {
      iterator: async function* (fn, args) {
        yield await fn(args);
      },
    }),
  };
}

test("syncTestingIssue creates the issue once, then updates it and keeps checks", async () => {
  const dir = fs.mkdtempSync(path.join(ROOT, "node_modules/.a11y-test-"));
  const manifestPath = path.join(dir, "manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest));
  const github = fakeGithub();
  const context = {
    repo: { owner: "o", repo: "r" },
    payload: {
      pull_request: {
        number: 42,
        title: pr.title,
        html_url: pr.url,
        labels: [],
        head: { sha: "abc1234def" },
        milestone: { number: 7 },
      },
    },
  };
  try {
    const url = await syncTestingIssue({
      github,
      context,
      manifestPath,
      assignees: "tester1, tester2",
      root: ROOT,
    });
    assert.ok(url);
    assert.equal(github.state.issues.length, 1);
    const [issue] = github.state.issues;
    assert.deepEqual(issue.assignees, ["tester1", "tester2"]);
    assert.equal(issue.milestone, 7);
    assert.deepEqual(issue.labels, ["Accessibility", "a11y testing"]);

    issue.body = issue.body.replace("- [ ]", "- [x]");
    context.payload.pull_request.head.sha = "fff9999";
    await syncTestingIssue({ github, context, manifestPath, root: ROOT });
    assert.equal(github.state.issues.length, 1, "no second issue");
    assert.equal((issue.body.match(/^- \[x\]/gm) ?? []).length, 1);
    assert.match(issue.body, /fff9999/);

    fs.writeFileSync(
      manifestPath,
      JSON.stringify({ pages: [], components: [] }),
    );
    assert.equal(
      await syncTestingIssue({ github, context, manifestPath, root: ROOT }),
      "",
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
