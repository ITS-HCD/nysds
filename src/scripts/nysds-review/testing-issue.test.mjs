// Tests for the accessibility testing issue. Run with: npm run test:review
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  loadChecklists,
  validateAll,
  validateChecklist,
  testApplies,
  planComponent,
  renderIssue,
  parseChecks,
  checkKey,
  syncTestingIssue,
} from "./testing-issue.mjs";
import { affectedPackages } from "./build-preview.mjs";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);
const checklists = loadChecklists(ROOT);
const { battery, universal } = checklists;

const changed = { type: "changed", sources: [] };
const usesButton = { type: "dependency", sources: ["nys-button"] };
const usesTokens = { type: "shared", sources: ["tokens"] };
const countBoxes = (sections) =>
  sections.reduce(
    (sum, section) =>
      sum + section.runs.reduce((n, run) => n + run.tests.length, 0),
    0,
  );

test("every checklist in the repo is valid", () => {
  assert.deepEqual(validateAll(checklists), []);
});

test("every tool's guide is a heading in the how-to-test guide", () => {
  const plan = fs.readFileSync(
    path.join(ROOT, "ACCESSIBILITY-HOW-TO-TEST.md"),
    "utf8",
  );
  const slugs = new Set(
    [...plan.matchAll(/^#{1,6} (.+)$/gm)].map((match) =>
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
  const bad = {
    id: "nys-x",
    title: "X",
    skipUniversal: ["nope"],
    sections: [
      {
        id: "keyboard",
        title: "Keyboard",
        tools: ["keyboard-windows-chrome", "laser-pointer"],
        tests: [
          {
            id: "x-1",
            title: "T",
            action: "A",
            expected: "E",
            level: "AA",
            runWhen: ["sometimes"],
          },
          {
            id: "u-kb-01",
            title: "T",
            action: "A",
            expected: "E",
            level: "Z",
            wcag: ["2.1"],
          },
        ],
      },
    ],
  };
  const errors = validateChecklist(bad, {
    battery,
    universal,
    name: "nys-x",
  }).join("\n");
  assert.match(errors, /unknown test "nope"/);
  assert.match(errors, /unknown tool "laser-pointer"/);
  assert.match(errors, /must list its `wcag`/);
  assert.match(errors, /unknown runWhen tag "sometimes"/);
  assert.match(errors, /duplicate test id/);
  assert.match(errors, /`level` must be one of/);
  assert.match(errors, /"2.1" is not a WCAG/);
});

test("runWhen decides which tests a dependency or shared change runs", () => {
  const test = { runWhen: ["dependency:nys-button", "shared:tokens"] };
  assert.equal(testApplies(test, changed), true);
  assert.equal(testApplies({}, changed), true);
  assert.equal(testApplies(test, usesButton), true);
  assert.equal(
    testApplies(test, { type: "dependency", sources: ["nys-icon"] }),
    false,
  );
  assert.equal(
    testApplies(
      { runWhen: ["dependency"] },
      { type: "dependency", sources: ["nys-icon"] },
    ),
    true,
  );
  assert.equal(testApplies(test, usesTokens), true);
  assert.equal(
    testApplies(test, { type: "shared", sources: ["styles"] }),
    false,
  );
  assert.equal(
    testApplies(
      { runWhen: ["shared"] },
      { type: "shared", sources: ["codegen"] },
    ),
    true,
  );
  assert.equal(testApplies({}, usesButton), false);
});

test("a changed component runs every test with every Core tool", () => {
  const modal = checklists.components.get("nys-modal");
  const sections = planComponent({
    checklist: modal,
    universal,
    trigger: changed,
    battery,
    full: false,
  });
  const tools = new Set(
    sections.flatMap((section) => section.runs.map((run) => run.tool)),
  );
  assert.ok(
    tools.has("jaws-windows-chrome") && tools.has("nvda-windows-chrome"),
  );
  assert.ok(
    !tools.has("voiceover-mac-safari"),
    "Mac VoiceOver is Full battery only",
  );
  const fullSections = planComponent({
    checklist: modal,
    universal,
    trigger: changed,
    battery,
    full: true,
  });
  assert.ok(
    fullSections.some((section) =>
      section.runs.some((run) => run.tool === "voiceover-mac-safari"),
    ),
  );
  assert.ok(countBoxes(fullSections) > countBoxes(sections));
});

test("a dependency change is a spot check with one tool per test", () => {
  const modal = checklists.components.get("nys-modal");
  const sections = planComponent({
    checklist: modal,
    universal,
    trigger: usesButton,
    battery,
    full: false,
  });
  const ids = sections.flatMap((section) =>
    section.runs.flatMap((run) => run.tests.map((test) => test.id)),
  );
  assert.equal(new Set(ids).size, ids.length, "each test appears once");
  assert.ok(ids.includes("modal-kb-06"), "button-specific test included");
  assert.ok(!ids.includes("modal-kb-04"), "untagged test left out");
  const desktop = sections.find(
    (section) => section.id === "screen-reader-desktop",
  );
  assert.deepEqual(
    desktop.runs.map((run) => run.tool),
    ["nvda-windows-chrome"],
  );
});

test("a component without its own checklist still gets the universal checklist", () => {
  const sections = planComponent({
    checklist: undefined,
    universal,
    trigger: changed,
    battery,
    full: false,
  });
  assert.ok(countBoxes(sections) > 10);
});

test("skipUniversal leaves universal tests out", () => {
  const checklist = {
    id: "nys-divider",
    title: "Divider",
    skipUniversal: ["u-kb-01"],
    sections: [],
  };
  const sections = planComponent({
    checklist,
    universal,
    trigger: changed,
    battery,
    full: false,
  });
  const ids = sections.flatMap((section) =>
    section.runs.flatMap((run) => run.tests.map((test) => test.id)),
  );
  assert.ok(!ids.includes("u-kb-01"));
  assert.ok(ids.includes("u-kb-02"));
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
    /The dismiss \(X\) button and the action buttons are nys-button/,
  );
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
  const key = checkKey("nys-modal", "modal-kb-06", "keyboard-windows-chrome");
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
