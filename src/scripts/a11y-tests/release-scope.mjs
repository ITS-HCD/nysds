#!/usr/bin/env node
// Drafts the accessibility test assignment for an NYSDS release.
//
// Lists the pull requests merged since the last release tag from the local
// git history, maps their changed files to components through each
// component's `watch` list in packages/nys-{name}/src/nys-{name}.a11y.json5,
// and picks the test categories each change could break. Prints a GitHub
// issue body in the shape of the "Accessibility Task" template. It doesn't
// file or assign anything.
//
// Usage:
//   npm run a11y:scope -- <last-release-tag> [options]
//
// Options:
//   --to <ref>        Branch or tag that holds the next release (default: origin/develop)
//   --preview <url>   Where the tester tests the release, such as the release PR's preview
//   --out <file>      Write the issue body to a file instead of stdout
//
// Run `git fetch origin --tags` first so the tag and branch are current.
//
// The test categories, their titles, the Core battery's tools, and the design
// checklist groups all come from src/a11y/battery.a11y.json5, the same file
// each PR's testing issue uses, so release and PR testing stay in step.
//
// Guide: src/a11y/ACCESSIBILITY-RELEASE-SCOPING.md

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { ROOT, loadBattery, readA11yTestFiles } from "./a11y-tests.mjs";

const REPO = "ITS-HCD/nysds";
const SITE = "https://designsystem.ny.gov";

// Shared packages: a change here can affect every component, so the script
// flags it for a person to decide instead of assigning all components.
const SHARED_PACKAGES = ["tokens", "styles", "internals"];

// Packages that never change how a component behaves in the browser.
const IGNORED_PACKAGES = ["mcp-server", "codegen", "react", "angular", "vue"];

// PRs that touch every package without changing behavior.
const IGNORED_TITLES = [/bump version/i, /^NYS Design System\b/i];

// Which test categories each kind of change can break. Only categories the
// battery assigns tools to are listed, so voice (out of scope) never appears.
function categoryRules(battery) {
  const inBattery = Object.keys(battery.categories);
  const interactive = inBattery.filter((key) => key !== "zoom");
  return {
    interactive, // script changes: behavior, keyboard, and announcements
    visual: ["mouse", "zoom"].filter((key) => inBattery.includes(key)), // style changes
    unknown: inBattery, // any other file: test everything
  };
}

function parseArgs(argv) {
  const args = { to: "origin/develop" };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--to") args.to = argv[++i];
    else if (arg === "--preview") args.preview = argv[++i];
    else if (arg === "--out") args.out = argv[++i];
    else if (arg === "--help" || arg === "-h") args.help = true;
    else rest.push(arg);
  }
  args.from = rest[0];
  return args;
}

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });
}

function verifyRef(ref) {
  try {
    git(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`]);
  } catch {
    console.error(
      `Can't find "${ref}". Run \`git fetch origin --tags\` and try again.`,
    );
    process.exit(1);
  }
}

// Each commit on the release branch's first-parent line is one merged PR (or
// a direct push). Its changes are the diff against its first parent.
function listPullRequests(from, to) {
  const log = git([
    "log",
    "--first-parent",
    "--reverse",
    "--format=%H%x09%s",
    `${from}..${to}`,
  ]);
  return log
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [sha, ...subject] = line.split("\t");
      const title = subject.join("\t");
      const match =
        title.match(/\(#(\d+)\)\s*$/) ||
        title.match(/^Merge pull request #(\d+)/);
      return {
        sha,
        number: match ? Number(match[1]) : null,
        title: title.replace(/\s*\(#\d+\)\s*$/, ""),
      };
    });
}

// "#123" for a PR, or the short SHA for a commit pushed without one.
function refLabel(pr) {
  return pr.number ? `#${pr.number}` : pr.sha.slice(0, 8);
}

function changedFiles(sha) {
  const parent = `${sha}^1`;
  return git(["diff", "--name-only", parent, sha])
    .split("\n")
    .filter(Boolean)
    .map((filename) => ({
      filename,
      patch: () => git(["diff", "-U0", parent, sha, "--", filename]),
    }));
}

// True when every added or removed line in a diff is a comment or blank,
// such as a JSDoc wording change. Those changes can't affect behavior.
function commentOnly(patch) {
  if (!patch) return false;
  const changed = patch
    .split("\n")
    .filter((l) => /^[+-]/.test(l) && !/^(\+\+\+|---)/.test(l))
    .map((l) => l.slice(1).trim());
  return changed.every((l) => l === "" || /^(\/\/|\/\*|\*)/.test(l));
}

// Classifies one changed file. Returns null when the change needs no testing.
function classify({ filename: file, patch }) {
  const parts = file.split("/");
  if (parts[0] !== "packages" || parts.length < 3) return null;
  const pkg = parts[1];
  if (IGNORED_PACKAGES.includes(pkg)) return null;
  const name = parts[parts.length - 1];
  if (/\.(stories|test|spec|figma)\.[jt]sx?$/.test(name)) return null;
  // The accessibility test data itself.
  if (/\.a11y\.json5$/.test(name)) return null;
  if (/\.(md|mdx|json)$/.test(name)) return null;
  if (/\.(s?css)$/.test(name)) return { pkg, kind: "visual" };
  if (/\.[jt]sx?$/.test(name))
    return commentOnly(patch()) ? null : { pkg, kind: "interactive" };
  return { pkg, kind: "unknown" };
}

// Issue lines are plain text, so drop the test files' inline HTML.
function stripHtml(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.from) {
    console.error(
      "Usage: npm run a11y:scope -- <last-release-tag> [--to origin/develop] [--preview <url>] [--out <file>]",
    );
    process.exit(args.help ? 0 : 1);
  }
  verifyRef(args.from);
  verifyRef(args.to);

  const prs = listPullRequests(args.from, args.to);
  const battery = loadBattery();
  const rules = categoryRules(battery);

  // slug -> { pkg, data }. `pkg` is the component's own package folder.
  const components = {};
  // package folder -> slugs of the components whose `watch` lists it
  const packageToComponents = {};
  for (const { slug, pkg, data } of readA11yTestFiles()) {
    if (!data) continue; // a file that doesn't parse; `npm run a11y:check` reports it
    components[slug] = { pkg, data };
    for (const watched of data.watch || []) {
      (packageToComponents[watched] ||= []).push(slug);
    }
  }

  // Walk every PR and record which components it touches, and how.
  const scope = {}; // slug -> { categories: Set, prs: Map(label -> via), visual }
  const shared = new Map(); // label -> pr
  const unmapped = new Map(); // package -> Set of labels
  const skipped = [];

  for (const pr of prs) {
    const label = refLabel(pr);
    if (IGNORED_TITLES.some((re) => re.test(pr.title))) {
      skipped.push(`${label} ${pr.title} (version bump or release merge)`);
      continue;
    }
    const changes = changedFiles(pr.sha).map(classify).filter(Boolean);
    if (changes.length === 0) {
      skipped.push(`${label} ${pr.title} (no component code changed)`);
      continue;
    }
    for (const { pkg, kind } of changes) {
      if (SHARED_PACKAGES.includes(pkg)) {
        shared.set(label, pr);
        continue;
      }
      const slugs = packageToComponents[pkg];
      if (!slugs) {
        (unmapped.get(pkg) || unmapped.set(pkg, new Set()).get(pkg)).add(label);
        continue;
      }
      const categories = rules[kind];
      for (const slug of slugs) {
        scope[slug] ||= {
          categories: new Set(),
          prs: new Map(),
          visual: false,
        };
        categories.forEach((c) => scope[slug].categories.add(c));
        if (kind !== "interactive") scope[slug].visual = true;
        // A change to the component's own package is direct (null); any
        // other watched package is "via" that dependency.
        const via = components[slug].pkg === pkg ? null : pkg;
        // Keep a direct match (null) over a match through a dependency.
        if (!scope[slug].prs.has(label) || via === null)
          scope[slug].prs.set(label, via);
      }
    }
  }

  // Build the issue body.
  const lines = [];
  // A component whose own package changed gets its full test list. One that
  // changed only through a dependency gets a spot check, so one shared fix
  // doesn't put every component that uses it on the list.
  const isDirect = (slug) =>
    [...scope[slug].prs.values()].some((via) => via === null);
  const slugs = Object.keys(scope).sort().filter(isDirect);
  const spotChecks = Object.keys(scope)
    .sort()
    .filter((slug) => !isDirect(slug));
  lines.push(
    `# Accessibility regression tests: ${args.from} to ${args.to}`,
    "",
  );
  lines.push(
    `Run the listed tests on the components that changed since ${args.from}. ` +
      "Tick each test that passes. For each failure, file an Accessibility Bug with the test's link, and link the bug next to the test.",
    "",
  );
  if (args.preview) lines.push(`**Test on:** ${args.preview}`, "");
  lines.push(
    "When you finish, open a PR in ITS-HCD/nysds that updates each tested component's `status` values and `lastTested` in `packages/nys-{name}/src/nys-{name}.a11y.json5`.",
    "",
  );
  // One box per Core battery tool, straight from the battery file.
  lines.push("## AT Battery", "");
  lines.push(
    "- [ ] **Core battery**",
    ...battery.tools
      .filter((tool) => tool.battery === "core")
      .map((tool) => `  - [ ] ${tool.name}`),
    "",
  );

  lines.push(`## Components to test (${slugs.length})`, "");
  if (slugs.length === 0)
    lines.push("No component code changed in this release.", "");
  for (const slug of slugs) {
    const { categories, prs: compPrs, visual } = scope[slug];
    const { data } = components[slug];
    const page = `${SITE}/components/${slug}/accessibility-tests/`;
    lines.push(`### ${slug}`, "");
    const changedBy = [...compPrs.entries()].map(([label, via]) =>
      via ? `${label} (through \`${via}\`)` : label,
    );
    lines.push(`Changed by: ${changedBy.join(", ")}`);
    lines.push(`Checklist: ${page}`, "");
    // Categories in battery order, with the battery's titles.
    for (const [key, { title }] of Object.entries(battery.categories)) {
      if (!categories.has(key) || !data[key]?.length) continue;
      lines.push(`**${title}**`, "");
      for (const test of data[key]) {
        lines.push(
          `- [ ] [${test.id}](${page}#${slug}-${test.id}): ${stripHtml(test.scenario)}`,
        );
      }
      lines.push("");
    }
    // A style change also means rechecking the visual checklist groups.
    if (visual && data.checklist) {
      const groups = (battery.checklist?.groups ?? []).filter(
        (g) => data.checklist[g],
      );
      if (groups.length) {
        lines.push(
          `**Design-stage checklist** (styles changed): recheck the ${groups.join(" and ")} items on the checklist page.`,
          "",
        );
      }
    }
  }

  if (spotChecks.length) {
    lines.push(`## Spot checks (${spotChecks.length})`, "");
    lines.push(
      "These components didn't change, but a package they use did. On each one, run the tests on its checklist page that cover the part the changed package renders, such as its button or tooltip.",
      "",
    );
    for (const slug of spotChecks) {
      const via = [...new Set(scope[slug].prs.values())]
        .map((p) => `\`${p}\``)
        .join(", ");
      const refs = [...scope[slug].prs.keys()].join(", ");
      lines.push(
        `- [ ] [${slug}](${SITE}/components/${slug}/accessibility-tests/): uses ${via}, changed by ${refs}`,
      );
    }
    lines.push("");
  }

  const needsCall = [];
  for (const [label, pr] of shared) {
    needsCall.push(
      `- ${label} ${pr.title}: changes a shared package (tokens, styles, or internals). Decide whether to add a focus, contrast, and zoom pass across all components.`,
    );
  }
  for (const [pkg, labels] of unmapped) {
    needsCall.push(
      `- \`${pkg}\` (${[...labels].join(", ")}): no component's \`watch\` list includes this package. Add it to a \`watch\` list, or confirm it needs no testing.`,
    );
  }
  if (needsCall.length)
    lines.push("## Needs a decision before assigning", "", ...needsCall, "");
  if (skipped.length)
    lines.push("## Not tested", "", ...skipped.map((s) => `- ${s}`), "");

  const body = lines.join("\n");
  if (args.out) {
    fs.writeFileSync(args.out, body);
    console.error(`Wrote ${args.out}. Review it, then file it with:`);
    console.error(
      `  gh issue create -R ${REPO} --title "TASK: Accessibility regression tests for ${args.to}" --label Accessibility --label "a11y team" --body-file ${args.out}`,
    );
  } else {
    process.stdout.write(body);
  }
}

main();
