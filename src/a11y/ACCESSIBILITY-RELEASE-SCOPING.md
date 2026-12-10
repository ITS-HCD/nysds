# Accessibility testing for each release

Each NYSDS release gets one accessibility task issue in [ITS-HCD/nysds](https://github.com/ITS-HCD/nysds). A script drafts that issue from the pull requests in the release. It lists only the components those PRs changed, and only the kinds of testing those changes could break. A person reviews the draft, files it, and assigns it to the tester.

This guide covers how the script decides what to test, how to run it, what the tester does, and how to keep the scoping accurate.

## What the script does

The script answers one question: which components changed in this release, and which kinds of testing could those changes break? It reads the release's merged PRs and their changed files from your local git history. It doesn't run tests, judge the code, or file anything.

1. It lists the PRs merged into the branch that holds the next release since the last release tag. Each commit on that branch's first-parent history is one PR.
2. It skips version bumps and release merges, which touch every package without changing behavior.
3. For each changed file under `packages/`, it decides whether the change can affect what a user sees or hears:

   | What changed                                                                                                             | What to test                                                                                 |
   | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
   | `.ts` or `.js` source                                                                                                    | Keyboard, mouse, desktop screen reader, and mobile screen reader                             |
   | `.scss` or `.css`                                                                                                        | Zoom and mouse, plus the low vision and color perception items in the design-stage checklist |
   | The `tokens`, `styles`, or `internals` package                                                                           | Listed under "Needs a decision," because it can affect every component                       |
   | Stories, unit tests, Figma files, accessibility test data, Markdown, JSON, or a source change that touches only comments | Nothing                                                                                      |
   | The `mcp-server`, `codegen`, `react`, `angular`, or `vue` package                                                        | Nothing                                                                                      |

4. It maps each changed package to components through the `watch` list in each component's test data file, `packages/nys-{name}/src/nys-{name}.a11y.json5`. A component is in scope only if a changed package is on its `watch` list.
5. It sorts the components into two lists:
   - **Components to test:** the component's own package changed. These get a checkbox for each test in the affected categories.
   - **Spot checks:** only a package the component uses changed, such as `nys-button`. These get one checkbox each. A shared fix can touch a dozen components this way, and a spot check of the part that package renders keeps the assignment a reasonable size.
6. It prints a draft issue in the shape of the Accessibility Task template: the Core battery checklist (from `src/a11y/battery.a11y.json5`), the components to test, and the spot checks. Each test's checkbox links to that test on the component's checklist page.

For example, the v1.24.0 release produces 10 components to test and 11 spot checks. A single `nys-button` and `nys-tooltip` fix (#2002) accounts for all 11 spot checks.

## Run it

You need a clone of this repo with current tags and branches. To file the issue, you also need the [GitHub CLI](https://cli.github.com/) signed in with access to ITS-HCD/nysds.

1. When the release PR (`develop` to `main`) opens, fetch, then run the script with the last release tag:

   ```bash
   git fetch origin --tags
   ```

   ```bash
   npm run a11y:scope -- v1.24.0 --preview https://example.com/release-preview --out a11y-release.md
   ```

   Replace the `--preview` URL with the location of the release candidate that the tester tests on. Leave out `--to` to compare with `origin/develop`.

2. Review `a11y-release.md`:
   - Resolve each item under **Needs a decision before assigning**. For a shared package change, decide whether to add a focus, contrast, and zoom pass across all components. For a package that no `watch` list includes, add it to the right component's `watch` list and rerun, or confirm that it needs no testing.
   - Remove any component that you know a change can't affect.

3. File the issue with the command that the script prints, and assign it to the tester.

## What the tester does

1. Open the issue and set up the Core battery.
2. For each component to test, open the release candidate and run each listed test. Each test's link opens its steps and expected results on the checklist page. For each spot check, run the tests on the component's checklist page that cover the part the changed package renders.
3. Tick each test that passes.
4. For each failure, file a bug with the **Accessibility Bug** template. Include the test's link, and link the bug next to the test in the issue.
5. Before the release merges, tell the release lead about open failures. The release lead decides whether each failure blocks the release or goes under "Known accessibility issues" in the release notes.
6. Open a PR in this repo that updates `packages/nys-{name}/src/nys-{name}.a11y.json5` for each tested component:
   - Set each tested test's `status` to `pass` or `fail`.
   - Set `lastTested` to the release version and the test date, such as `{ version: "1.25.0", date: "2027-01-15" }`.

   Run `npm run a11y:check` before you open the PR. CI fails a PR with a mistyped status, so the check catches errors before review.

## Full sweeps

Scoping follows direct changes only, so it can miss side effects. Full sweeps cover the gap:

- **Baseline sweep.** Run every test on every component once, so every page has real results.
- **Recurring sweep.** Run the Full battery on every component twice a year, or for each major version.

## Keep the `watch` lists accurate

The `watch` list is the map from code to components. When a component starts using another package, such as `nys-icon` or `nys-button`, add that package to its `watch` list in the same PR. The script treats a change to the component's own package (the folder its test file is in) as direct, and a change to any other listed package as a dependency change.

The format and rules for the test data files are in [ACCESSIBILITY-TESTS.md](ACCESSIBILITY-TESTS.md).
