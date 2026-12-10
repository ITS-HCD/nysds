# NYSDS accessibility testing plan

How each release is tested for accessibility. For setting up and using each assistive technology, see [ACCESSIBILITY-HOW-TO-TEST.md](ACCESSIBILITY-HOW-TO-TEST.md).

## Summary

- **Standard:** WCAG 2.2 AA, as required by [NYS-P08-005](https://its.ny.gov/system/files/documents/2025/12/nys-p08-005-accessibility-of-information-communication-technology.pdf). AAA is a nice-to-have. Each component also gets a basic check that it renders and works as documented.
- **Scope:** every component a PR changes, plus every component that uses one.
- **Assignment:** each PR gets a GitHub testing issue that lists every test as a checkbox.
- **Timing:** releases are every 2 weeks. Testing happens in week 1; fixes and retests in week 2.
- **Release blockers:** only **Urgent** bugs. Everything else is fixed in a later release.

Rough test counts per PR:

| PR | Checks |
| --- | --- |
| One component changed (e.g. modal) | ~65 |
| Widely used component changed (e.g. button) | ~150 |
| New component | ~80 |
| Design tokens changed | ~120 |

## Roles

| Role | Does |
| --- | --- |
| PR author | Describes shared-code changes. Adds the `a11y: full battery` label to breaking changes. |
| Tester | Runs testing issues in week 1, files bugs, retests fixes in week 2. |
| Accessibility team | Owns the tests and answers questions. |
| Engineers | Fix bugs, Urgent and High first. |

## How a PR becomes a testing issue

1. A PR is opened against `develop` or `main`.
2. The **NYSDS Review App** workflow finds the affected components, builds their story pages, and runs an axe scan and a visual diff.
3. The workflow creates the testing issue and gives it:
   - the `Accessibility` and `a11y testing` labels
   - the PR's milestone
   - `A11Y_TESTER` as assignee, if that variable is set
4. The PR comment links to the issue.
5. New commits update the issue. Checked boxes stay checked.

## What gets tested

| Component is in the issue because it... | Tests | Tools |
| --- | --- | --- |
| is **new** | its tests + universal tests | Full battery |
| **changed** | its tests + universal tests | Core battery (Full with the `a11y: full battery` label) |
| **uses a changed component** | spot check: keyboard, mouse, desktop and mobile screen reader, zoom | first tool of each |
| **uses changed tokens or styles** | spot check: mouse, zoom, design checklist | first tool of each |
| **uses changed internals or codegen** | spot check: keyboard, mouse, desktop and mobile screen reader | first tool of each |
| **uses changed stories** | spot check: mouse | first tool |

- A spot check is one box per category: run the component's tests in that category that cover the change.
- A component with no test file of its own gets the universal tests only.
- Voice tests are out of scope and never listed. The design checklist's low vision and color perception rows run as visual checks.
- Internal components (`nys-label`, `nys-errormessage`, `nys-fileitem`) are tested through the components that use them.

### Batteries

| Core (every PR) | Full adds |
| --- | --- |
| Keyboard, mouse, visual inspection (Windows, Chrome) | VoiceOver (Mac) |
| NVDA, JAWS (Windows, Chrome) | Zoom and text size (Android) |
| VoiceOver (iOS), TalkBack (Android) | |
| Zoom and text size (Chrome, iOS) | |

Phones are tested with their screen reader and zoom only, not a keyboard or mouse. Voice control and high contrast themes are out of scope.

Dark mode will be added as a tool once it's enabled. Other themes aren't tested.

## Schedule

| When | What |
| --- | --- |
| Days 1–5 | Run every testing issue in the release milestone and file bugs. |
| Days 6–8 | Engineers fix Urgent and High bugs; the tester retests. |
| Days 9–10 | Release if there are no open Urgent bugs. |

If week 1 can't fit everything, test changed components first, then spot checks. Flag what's left by day 3.

## Working through an issue

1. Open the issue and the review app link.
2. Test one component at a time, and finish one tool before switching.
3. For a spot check, read the component's tests on its docs page and run the ones that cover the change.
4. Check a box only when the test passes on every story it applies to.
5. When a test fails, leave the box unchecked. File a bug and link it in a comment.
6. When you're done, every box is either checked or has a bug. Post a one-line summary and close the issue.

You don't need to retest what the axe scan already reports. Just make sure each reported problem has a bug.

## Bugs and severity

File one bug per problem with the [Accessibility Bug template](../../.github/ISSUE_TEMPLATE/bug-a11y.md). Include:

- the story URL
- the assistive technology, browser and versions
- steps, actual result and expected result
- the WCAG criterion
- a link to the testing issue

| Severity | Meaning | Blocks release |
| --- | --- | --- |
| Urgent | A or AA failure that blocks a task, with no workaround | Yes |
| High | AA failure with a workaround | No |
| Low | Minor AA issue or AAA failure | No |
| Backlog | Best practice | No |

## Where the tests live

- Each component's tests are in `packages/<component>/src/<component>.a11y.json5`, the same file the docs site publishes. Format: [ACCESSIBILITY-TESTS.md](ACCESSIBILITY-TESTS.md).
- The universal tests and the battery are in `src/a11y/`. See [its README](README.md).
- The universal tests came from the Modal page. The accessibility team will replace or extend them.
- New features add tests. Bugs that no test caught add tests.
- CI runs `npm run a11y:check`.

## Automation roadmap

Already automated: axe in unit tests, the review app scan, and visual diffs.

Next, in order:

1. Clicks and callbacks fire the right events.
2. Focus returns to the trigger after close.
3. A modal traps focus.
4. Escape closes only the innermost layer.
5. Every control is reachable with Tab.
6. Accessible names and roles match the docs.
7. No sideways scroll at 320px.
8. Token pairs meet 4.5:1 contrast.

Each automated check is removed from the manual checklist.

## Later: components together

Once a quarter, the accessibility team tests combinations such as:

- a form with errors
- a modal containing a form
- the header and footer on a full page

## One-time setup

- [ ] Create the labels `a11y testing`, `a11y: full battery`, and (if missing) `Urgent`, `High`, `Low`, `Backlog`.
- [ ] Optional: set the repository variable `A11Y_TESTER` (comma-separated usernames).
- [ ] Put each release's milestone on its PRs.
