# Accessibility testing

Everything about how NYSDS components are tested for accessibility lives in this folder, except each component's own tests, which sit next to its code.

| File | What it covers |
| --- | --- |
| [ACCESSIBILITY-TESTING.md](ACCESSIBILITY-TESTING.md) | The testing plan: roles, how a PR becomes a testing issue, batteries, schedule, and bugs |
| [ACCESSIBILITY-TESTS.md](ACCESSIBILITY-TESTS.md) | The format, rules, and wording for a component's `.a11y.json` test file |
| [ACCESSIBILITY-HOW-TO-TEST.md](ACCESSIBILITY-HOW-TO-TEST.md) | How to set up and use each assistive technology tool |
| [ACCESSIBILITY-RELEASE-SCOPING.md](ACCESSIBILITY-RELEASE-SCOPING.md) | How `npm run a11y:scope` picks the tests for a release |
| `universal.a11y.json`, `battery.a11y.json` | Data for each PR's testing issue, described below |

The scripts that read these files are in `src/scripts/a11y-tests/` (check, build, release scoping) and `src/scripts/nysds-review/testing-issue.mjs` (PR testing issues).

## Universal tests and the battery

These two files turn the component test files into one testing issue per pull request. See [the testing plan](ACCESSIBILITY-TESTING.md) for how that works.

| File | What it holds |
| --- | --- |
| `universal.a11y.json` | Tests every component gets in a testing issue, on top of its own. A component without its own test file gets only these. |
| `battery.a11y.json` | Every assistive technology (AT) tool, whether it's in the **Core** or **Full** battery, and which tools run each test category. |

Each component's own tests are in `packages/nys-{name}/src/nys-{name}.a11y.json`. Their format and rules are in [ACCESSIBILITY-TESTS.md](ACCESSIBILITY-TESTS.md).

Check your changes with `npm run a11y:check`. CI runs the same check.

### Universal tests

The same format as a component's test file, with three differences:

- There's no `watch` or `lastTested`.
- Tests have no `status`, because results are recorded per component.
- Every test id starts with `u-`, such as `u-kb-01`, so it never clashes with a component's own ids.

Universal tests come first in each section of the testing issue. Rows in `checklist` run with the design checklist.

### Battery

```json
{
  "tools": [
    { "id": "nvda-windows-chrome", "name": "NVDA (Windows, Chrome)", "battery": "core", "guide": "nvda" }
  ],
  "categories": {
    "screenReader": {
      "title": "Desktop screen reader",
      "tools": ["nvda-windows-chrome", "jaws-windows-chrome", "voiceover-mac-safari"],
      "setup": "Start the screen reader before opening the page."
    }
  },
  "checklist": {
    "title": "Design checklist",
    "tools": ["visual-chrome"],
    "groups": ["low vision", "color perception"],
    "setup": "…"
  }
}
```

Both files are plain JSON, with no comments. This README is where their notes go.

- **`tools`:** `battery` is `core` (every PR) or `full` (new components, or PRs labelled `a11y: full battery`). `guide` is the heading in [ACCESSIBILITY-HOW-TO-TEST.md](ACCESSIBILITY-HOW-TO-TEST.md) that explains how to use the tool.
- **`categories`:** maps each test category to its tools. Each test runs once with each of those tools that's in the battery. A category left out, such as `voice`, never appears in a testing issue.
- **Order matters.** A spot check uses each category's first tool in the battery, so list the free tool first: NVDA before JAWS.
- **`checklist`:** the design checklist groups that run as visual checks, and the tool that runs them.
