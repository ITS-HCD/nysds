#!/usr/bin/env node
// Combines every component's accessibility test data file into
// dist/a11y-tests.json, which ships in @nysds/components as
// "@nysds/components/a11y-tests.json". The docs site reads it to build each
// component's accessibility test page.
//
// Usage: npm run build:a11y-tests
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
import JSON5 from "json5";
import {
  CATEGORIES,
  CHECKLIST_GROUPS,
  ROOT,
  STATUSES,
  findA11yTestFiles,
  validateA11yTests,
} from "./a11y-tests.mjs";

const errors = validateA11yTests();
if (errors.length) {
  console.error(
    `Accessibility test data has ${errors.length} problem(s):\n  - ${errors.join("\n  - ")}`,
  );
  process.exit(1);
}

const { version } = JSON.parse(
  fs.readFileSync(path.join(ROOT, "package.json"), "utf8"),
);

const components = {};
for (const { slug, pkg, file } of findA11yTestFiles()) {
  const { name } = JSON.parse(
    fs.readFileSync(path.join(ROOT, "packages", pkg, "package.json"), "utf8"),
  );
  components[slug] = {
    slug,
    tagName: pkg,
    package: name,
    ...JSON5.parse(fs.readFileSync(file, "utf8")),
  };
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
