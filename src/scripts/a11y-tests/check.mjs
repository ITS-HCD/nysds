#!/usr/bin/env node
// Checks every component's accessibility test data file.
// Usage: npm run a11y:check
import { findA11yTestFiles, validateA11yTests } from "./a11y-tests.mjs";

const errors = validateA11yTests();
if (errors.length) {
  console.error(
    `Accessibility test data has ${errors.length} problem(s):\n  - ${errors.join("\n  - ")}`,
  );
  console.error("\nSee ACCESSIBILITY-TESTS.md for the rules.");
  process.exit(1);
}
console.log(
  `Accessibility test data is valid (${findA11yTestFiles().length} files).`,
);
