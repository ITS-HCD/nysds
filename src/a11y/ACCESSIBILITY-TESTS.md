# Accessibility test data

Each component package holds the accessibility tests for that component in `packages/nys-{name}/src/nys-{name}.a11y.json`, next to its stories and `.figma.ts` file. The tests version with the code, so a PR that changes a component's behavior can update its tests in the same change.

The same files build each pull request's accessibility testing issue. See [the testing plan](ACCESSIBILITY-TESTING.md).

The build combines every file into `dist/a11y-tests.json` in `@nysds/components`. The docs site reads that file and builds a page at `/components/{name}/accessibility-tests/` for every component, plus a test status table on the component page.

To check your changes, run:

```bash
npm run a11y:check
```

CI runs the same check on every pull request and fails the PR if a file breaks a rule in this guide.

## File format

Files are plain JSON: double-quoted keys and strings, no comments, and no trailing commas.

```json
{
  "watch": ["nys-accordion", "nys-icon"],
  "lastTested": { "version": "1.24.0", "date": "2026-11-20" },
  "keyboard": [
    {
      "id": "kb-1",
      "scenario": "WHEN I use <kbd>Tab</kbd> to move focus to an accordion",
      "requirements": [
        "THEN I see focus is strongly visually indicated on the header by outline and background color."
      ],
      "status": "pass"
    }
  ],
  "mouse": [],
  "screenReader": [],
  "screenReaderMobile": [],
  "voice": [],
  "zoom": [],
  "checklist": {
    "low vision": [
      { "text": "Text has a 4.5:1 minimum contrast ratio", "sc": "1.4.3" }
    ]
  }
}
```

| Field | What it holds |
| --- | --- |
| `watch` | Packages whose changes can affect this component. Release scoping uses this list to decide what to test. |
| `lastTested` | The release and date of the last full test run, or `null`. |
| `keyboard`, `mouse`, `screenReader`, `screenReaderMobile`, `voice`, `zoom` | The tests in each category. Leave out a category that doesn't apply to the component. |
| `checklist` | The design-stage checklist, grouped by disability. |

## Rules

- **File name.** Name the file after its package folder, such as `packages/nys-accordion/src/nys-accordion.a11y.json`. The docs site uses the name without `nys-` as the page URL.
- **Watch list.** List the component's own package, such as `nys-accordion`, plus every package it renders, such as `nys-icon`. Use folder names in `packages/`. Each entry must be a folder that exists.
- **Test categories.** Use only `keyboard`, `mouse`, `screenReader`, `screenReaderMobile`, `voice`, and `zoom`. Pages show them in that order.
- **Test IDs.** Each test needs an `id` that's unique within the file. Use only lowercase letters, numbers, and hyphens. The page uses it as an anchor, such as `#accordion-kb-1`, so release issues and bug reports can link to one test.
- **Keep IDs stable.** Don't renumber existing tests. Give a new test the next unused number in its category.
- **Status.** Use `pass`, `fail`, or `todo`. A new test starts as `todo`. The page counts statuses, so there's no total to update.
- **Scenarios and requirements.** Write scenarios as `WHEN …` and requirements as `THEN …`. For a condition, wrap the line in `<mark>`, such as `<mark>If there is no focusable element in the active tabpanel</mark>`. Use `<kbd>` for keys.
- **Checklist groups.** Use only `blindness`, `cognitive`, `color perception`, `deaf and hard of hearing`, `low vision`, and `motor`. Leave out a group that doesn't apply.
- **Success criteria.** Give `sc` as the number only, such as `"1.4.12"`. The check looks the number up in `src/scripts/a11y-tests/wcag.json`. Leave out `sc` for an item that doesn't map to one success criterion. Cite WCAG 2.2 level A and AA criteria only.

## Writing good tests

A tester runs these tests on the component's own docs page. Write tests that can fail when NYSDS breaks something.

- **Test what NYSDS controls.** Test the component's roles, names, states, keyboard behavior, focus movement, announcements, and visual states. Leave out browser behavior, such as Enter following a link, and host page behavior, such as search results loading. Test the component's own output instead, such as a `nys-change` event or an updated current page.
- **Give each requirement one outcome.** A requirement that passes either way, such as "the screen reader announces a separator, or nothing," can't fail. Decide which outcome the component should have, and test that.
- **Skip categories that don't apply.** A static component, such as a divider, may need only a few tests. Don't add a test to a category only to fill it.
- **Confirm unclear behavior first.** When the component's documentation doesn't describe a behavior a test depends on, confirm it with the component's owner before you add the test, or note the question in the pull request. JSON has no comments, so the file can't carry the note.
- **Put author duties in the checklist.** Choices that belong to the team building a page, such as writing a heading for each section, go in `checklist`, not in a test.
- **Name the part in checklist rows.** "The toggle track meets 3:1 against the background in on, off, and inverted states" tells a designer what to check. "Non-text contrast is 3:1" doesn't.

## Wording

Every test page reads as one voice. Follow these conventions:

- **Keys.** Write the key name alone in `<kbd>`: "use `<kbd>Tab</kbd>`," not "use the Tab key." Write `<kbd>Spacebar</kbd>`, not "Space."
- **Roles.** Write "THEN I hear it identifies its role of button." For a state, write "THEN I hear it announced as `<q>current page</q>`."
- **Requirements.** Start with "THEN I see" or "THEN I hear," followed directly by the outcome. Don't add "that."
- **Screen readers.** Say "a desktop screen reader" or "a mobile screen reader."
- **Length.** Keep each scenario, requirement, and checklist row under 26 words. Split a long requirement into two THEN lines.
- **No slashes.** Write "click or tap" and "expanded or collapsed."
- **Examples.** Use realistic New York State content, such as `<q>Renew your license</q>` or the Department of Labor.

## Recording test results

For the full release process, including how the tests to run are chosen, see [Accessibility testing for each release](ACCESSIBILITY-RELEASE-SCOPING.md).

After a test run, open a pull request in this repo that updates each tested component's `status` values and its `lastTested` version and date. File each failure with the [Accessibility Bug](https://github.com/ITS-HCD/nysds/issues/new/choose) template, and give the test's anchor in the bug.
