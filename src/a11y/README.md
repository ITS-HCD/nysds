# Accessibility checklists (`*.a11y.json5`)

These files hold the manual accessibility tests for NYSDS components. The review app turns them into one testing issue per pull request (see [the testing plan](../../ACCESSIBILITY-TESTING.md)), and the docs site can render the same files as each component's "Accessibility tests" page.

They are [JSON5](https://json5.org/): JSON that allows comments, trailing commas and unquoted keys.

## Where the files live

| File | What it holds |
| --- | --- |
| `src/a11y/battery.a11y.json5` | Every assistive technology (AT) tool a test can name, and whether it's in the **Core** or **Full** battery. |
| `src/a11y/universal.a11y.json5` | Tests that apply to every component. Every component gets these automatically. |
| `packages/<component>/src/<component>.a11y.json5` | Tests for one component, for example `packages/nys-modal/src/nys-modal.a11y.json5`. |

A component without its own file is still tested with the universal checklist, and its testing issue says so.

Editing a checklist does not mark the component as changed, so it won't put the component in a PR's testing issue.

Check your changes with `npm run a11y:check`. CI runs the same check.

## A component checklist

```json5
{
  id: "nys-modal",            // the package folder name
  title: "Modal",             // shown in the testing issue
  docs: "https://designsystem.ny.gov/components/modal/accessibility-tests/",  // optional

  // Optional. Shown before the first section, every time.
  opening: "To open the dialog, activate the launch button...",

  // Optional. Universal test ids that don't apply to this component.
  skipUniversal: ["u-kb-01"],

  // Optional. What to look at when a shared package changes, in plain words.
  // Keys: tokens, styles, internals, codegen, stories (the story generator).
  onSharedChange: {
    tokens: "Check the dimmed backdrop and the focus ring against the page behind them.",
  },

  // Optional. What to look at when a component this one uses changes.
  onDependencyChange: {
    "nys-button": "The dismiss and action buttons are nys-button. Check that ...",
  },

  sections: [ /* see below */ ],
}
```

## Sections

A section is one way of using the component: keyboard, mouse, desktop screen reader, and so on. When a component section has the same `id` as a universal section, the two are merged into one: the universal tests come first, and the component's `setup` replaces the universal one.

```json5
{
  id: "keyboard",                    // reuse a universal id to merge: function, keyboard, mouse,
                                     // visual, screen-reader-desktop,
                                     // screen-reader-mobile, zoom
  title: "Keyboard",
  tools: ["keyboard-windows-chrome"],   // ids from battery.a11y.json5
  setup: "Use only Tab, Shift+Tab, Enter, Space and Escape.",  // optional
  tests: [ /* see below */ ],
}
```

Each test runs once with every tool in the section that's in the battery being used. For example, a desktop screen reader section that lists NVDA, JAWS and Mac VoiceOver runs with NVDA and JAWS on a Core battery, and with all three on a Full battery.

## Tests

```json5
{
  id: "modal-kb-05",              // unique across all checklists; never reuse or renumber
  title: "Escape closes the dialog",
  action: "With focus anywhere in the dialog, press Escape.",
  expected: "The dialog closes, the dimming goes away, and focus returns to the launch button.",
  wcag: ["2.1.1", "2.4.3"],       // success criteria; required unless level is best-practice
  level: "A",                     // A, AA, AAA or best-practice
  runWhen: ["dependency", "shared:internals"],  // optional, see below
  tools: ["resize-chrome"],       // optional: a subset of the section's tools
}
```

Write `action` and `expected` so that someone who has never seen the component can follow them. `expected` describes what passing looks like.

Test ids are stored in the testing issue to remember which boxes are checked, so changing an id clears that box.

## `runWhen`: which tests run for which change

A component the PR **changed** (or added) always runs **every** test. `runWhen` decides which tests also run when a component is only in the testing issue because of something else:

| Tag | The test also runs when... |
| --- | --- |
| `dependency` | any component this one uses changed |
| `dependency:nys-button` | `nys-button` (which this component uses) changed |
| `shared` | any shared package changed |
| `shared:tokens` | design tokens changed |
| `shared:styles` | the shared stylesheet changed |
| `shared:internals` | shared internal code changed (focus handling, form plumbing) |
| `shared:codegen` | the framework wrapper generator changed |
| `shared:stories` | the story generator changed |

These "only here because of something else" cases are **spot checks**. Each matching test runs once, with the first tool listed for it that's in the battery, not once per tool. So put the tool you'd most want to spot-check with first in `tools`. For screen readers, the universal checklist lists NVDA first because it's free.

Tag a test only if that kind of change could really break it. Every tag adds a box to every testing issue for that kind of change.

## The battery

`battery.a11y.json5` lists each tool with an `id`, a `name`, its `battery` (`core` or `full`), and a `guide`: the heading in `ACCESSIBILITY-HOW-TO-TEST.md` that explains how to use it. The Core battery is used for every PR. The Full battery is used when a PR adds a new component, or when the PR has the `a11y: full battery` label.
