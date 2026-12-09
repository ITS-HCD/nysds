// Shared rules for the accessibility test data in
// packages/nys-{name}/src/nys-{name}.a11y.json5.
//
// Used by:
//   check.mjs          `npm run a11y:check`, run in CI so a bad file fails the PR
//   build.mjs          combines every file into dist/a11y-tests.json
//   release-scope.mjs  `npm run a11y:scope`, drafts a release's test assignment
//
// Format and rules: ACCESSIBILITY-TESTS.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSON5 from "json5";

export const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);

// Test categories, in page order. The key is the data file's field name.
export const CATEGORIES = {
  keyboard: "Keyboard navigation",
  mouse: "Mouse",
  screenReader: "Desktop screen reader",
  screenReaderMobile: "Mobile screen reader",
  voice: "Voice",
  zoom: "Zoom",
};

// Design-stage checklist groups, in page order.
export const CHECKLIST_GROUPS = [
  "blindness",
  "cognitive",
  "color perception",
  "deaf and hard of hearing",
  "low vision",
  "motor",
];

export const STATUSES = ["pass", "fail", "todo"];

const ALLOWED_FIELDS = [
  "watch",
  "lastTested",
  "checklist",
  ...Object.keys(CATEGORIES),
];

const FILE_SUFFIX = ".a11y.json5";

/**
 * Finds every test data file. The slug is the component name without the
 * `nys-` prefix, such as "accordion", and matches the docs site's URL.
 * @returns {{ slug: string, pkg: string, file: string, rel: string }[]}
 */
export function findA11yTestFiles(root = ROOT) {
  const packagesDir = path.join(root, "packages");
  const found = [];
  for (const dir of fs.readdirSync(packagesDir).sort()) {
    const srcDir = path.join(packagesDir, dir, "src");
    if (!fs.existsSync(srcDir)) continue;
    for (const name of fs.readdirSync(srcDir).sort()) {
      if (!name.endsWith(FILE_SUFFIX)) continue;
      const file = path.join(srcDir, name);
      found.push({
        slug: name.slice(0, -FILE_SUFFIX.length).replace(/^nys-/, ""),
        pkg: dir,
        name: name.slice(0, -FILE_SUFFIX.length),
        file,
        rel: path.relative(root, file),
      });
    }
  }
  return found;
}

/**
 * Parses every test data file.
 * @returns {Record<string, object>} test data keyed by slug, in slug order
 */
export function loadA11yTests(root = ROOT) {
  const tests = {};
  for (const { slug, file } of findA11yTestFiles(root)) {
    tests[slug] = JSON5.parse(fs.readFileSync(file, "utf8"));
  }
  return tests;
}

/**
 * Checks every test data file against the rules in ACCESSIBILITY-TESTS.md.
 * @returns {string[]} one message per problem; empty when every file is valid
 */
export function validateA11yTests(root = ROOT) {
  const wcag = JSON.parse(
    fs.readFileSync(
      path.join(root, "src/scripts/a11y-tests/wcag.json"),
      "utf8",
    ),
  );
  const packageDirs = new Set(
    fs
      .readdirSync(path.join(root, "packages"), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name),
  );
  const errors = [];
  const slugs = new Set();

  for (const { slug, pkg, name, file, rel: where } of findA11yTestFiles(root)) {
    if (name !== pkg) {
      errors.push(
        `${where}: name the file ${pkg}${FILE_SUFFIX}, after its package folder`,
      );
    }
    if (!pkg.startsWith("nys-")) {
      errors.push(
        `${where}: test data belongs in a component package, packages/nys-{name}/src/`,
      );
    }
    if (slugs.has(slug))
      errors.push(`${where}: another file already uses the name "${slug}"`);
    slugs.add(slug);

    let data;
    try {
      data = JSON5.parse(fs.readFileSync(file, "utf8"));
    } catch (err) {
      errors.push(`${where}: ${err.message}`);
      continue;
    }

    for (const field of Object.keys(data)) {
      if (!ALLOWED_FIELDS.includes(field))
        errors.push(`${where}: unknown field "${field}"`);
    }
    if (!Array.isArray(data.watch) || data.watch.length === 0) {
      errors.push(
        `${where}: "watch" must list at least one package, such as "${pkg}"`,
      );
    } else {
      for (const watched of data.watch) {
        if (!packageDirs.has(watched)) {
          errors.push(
            `${where}: "watch" lists "${watched}", which isn't a folder in packages/`,
          );
        }
      }
    }
    if (
      data.lastTested != null &&
      !(data.lastTested.version && data.lastTested.date)
    ) {
      errors.push(
        `${where}: "lastTested" needs both "version" and "date", or null`,
      );
    }

    const ids = new Set();
    for (const key of Object.keys(CATEGORIES)) {
      for (const [i, test] of (data[key] || []).entries()) {
        const at = `${where}: ${key}[${i}]`;
        if (!test.id) errors.push(`${at} has no "id"`);
        else if (!/^[a-z0-9-]+$/.test(test.id))
          errors.push(
            `${at}: id "${test.id}" may use only a-z, 0-9, and hyphens`,
          );
        else if (ids.has(test.id))
          errors.push(`${at}: id "${test.id}" is used more than once`);
        ids.add(test.id);
        if (!test.scenario) errors.push(`${at} has no "scenario"`);
        if (
          !Array.isArray(test.requirements) ||
          test.requirements.length === 0
        ) {
          errors.push(`${at} needs at least one requirement`);
        }
        if (!STATUSES.includes(test.status)) {
          errors.push(
            `${at}: status "${test.status}" must be one of ${STATUSES.join(", ")}`,
          );
        }
      }
    }

    for (const [group, items] of Object.entries(data.checklist || {})) {
      if (!CHECKLIST_GROUPS.includes(group)) {
        errors.push(
          `${where}: checklist group "${group}" must be one of ${CHECKLIST_GROUPS.join(", ")}`,
        );
      }
      for (const [i, item] of items.entries()) {
        if (!item.text)
          errors.push(`${where}: checklist "${group}"[${i}] has no "text"`);
        if (item.sc && !wcag[item.sc]) {
          errors.push(
            `${where}: checklist "${group}"[${i}] cites "${item.sc}", which isn't a WCAG 2.2 success criterion in src/scripts/a11y-tests/wcag.json`,
          );
        }
      }
    }
  }

  return errors;
}
