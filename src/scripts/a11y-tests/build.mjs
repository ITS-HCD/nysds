#!/usr/bin/env node
// Combines every component's accessibility test file into
// dist/a11y-tests.json, which ships in @nysds/components as
// "@nysds/components/a11y-tests.json". The docs site (nysds-site) reads it to
// build each component's accessibility test page and status table.
//
// It checks the files first and writes nothing if any are invalid, so a
// release can't publish broken test data.
//
// Usage: npm run build:a11y-tests (also part of build:all)
//
// Output shape:
// {
//   version: "1.24.1",              // @nysds/components version
//   categories: { keyboard: "Keyboard navigation", ... },  // page order
//   checklistGroups: ["blindness", ...],                   // page order
//   statuses: ["pass", "fail", "todo"],
//   components: {
//     accordion: {                  // slug: the docs site's URL segment
//       slug: "accordion",
//       tagName: "nys-accordion",
//       package: "@nysds/nys-accordion",
//       watch, lastTested, keyboard, mouse, ..., checklist  // the file's content as is
//     },
//     ...
//   }
// }
import fs from "node:fs";
import path from "node:path";
import {
  CATEGORIES,
  CHECKLIST_GROUPS,
  ROOT,
  STATUSES,
  exitIfInvalid,
  readA11yTestFiles,
  validateA11yTests,
} from "./a11y-tests.mjs";

// Read and parse every file once, check it, then reuse the parsed data.
const entries = readA11yTestFiles();
exitIfInvalid(validateA11yTests(ROOT, entries));

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const { version } = readJson(path.join(ROOT, "package.json"));

const components = {};
for (const { slug, pkg, data } of entries) {
  // The npm name, such as "@nysds/nys-accordion", comes from the package itself.
  const { name } = readJson(path.join(ROOT, "packages", pkg, "package.json"));
  components[slug] = { slug, tagName: pkg, package: name, ...data };
}

const out = path.join(ROOT, "dist/a11y-tests.json");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(
  out,
  `${JSON.stringify(
    {
      version,
      categories: CATEGORIES,
      checklistGroups: CHECKLIST_GROUPS,
      statuses: STATUSES,
      components,
    },
    null,
    2,
  )}\n`,
);
console.log(
  `Wrote ${path.relative(ROOT, out)} (${Object.keys(components).length} components).`,
);
