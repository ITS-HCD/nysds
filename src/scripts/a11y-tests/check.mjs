#!/usr/bin/env node
// Checks every accessibility test file: each component's
// packages/nys-{name}/src/nys-{name}.a11y.json5, plus src/a11y/universal.a11y.json5
// and src/a11y/battery.a11y.json5. Exits with code 1 and lists every problem
// when any file breaks a rule, so CI fails the PR.
//
// Usage: npm run a11y:check
// Rules: src/a11y/ACCESSIBILITY-TESTS.md
import {
  exitIfInvalid,
  readA11yTestFiles,
  validateA11yTests,
} from "./a11y-tests.mjs";

const entries = readA11yTestFiles();
exitIfInvalid(validateA11yTests(undefined, entries));
console.log(`Accessibility test data is valid (${entries.length} files).`);
