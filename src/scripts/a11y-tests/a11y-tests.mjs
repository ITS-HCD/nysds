// Shared code for the accessibility test data. Every script that reads the
// test files imports from here, so the file locations, the categories, and
// the validation rules live in one place.
//
// The data comes in three kinds of file:
//   packages/nys-{name}/src/nys-{name}.a11y.json5
//       One per component: that component's own tests and design checklist.
//       The docs site builds the component's test page from it.
//   src/a11y/universal.a11y.json5
//       Tests every component gets in a PR's testing issue, on top of its own.
//   src/a11y/battery.a11y.json5
//       The assistive technology (AT) tools, and which tools run each test
//       category. It holds no tests.
//
// Used by:
//   check.mjs          `npm run a11y:check`, run in CI so a bad file fails the PR
//   build.mjs          `npm run build:a11y-tests`, writes dist/a11y-tests.json
//   release-scope.mjs  `npm run a11y:scope`, drafts a release's test assignment
//   ../nysds-review/testing-issue.mjs  builds each PR's testing issue
//
// Format and rules: src/a11y/ACCESSIBILITY-TESTS.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSON5 from "json5";

// The repository root. Every function takes an optional `root` so the tests
// can point them at a scratch copy of the repo.
export const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);

// --- Locations (relative to the repo root) ----------------------------------

export const A11Y_DIR = "src/a11y";
export const UNIVERSAL_FILE = `${A11Y_DIR}/universal.a11y.json5`;
export const BATTERY_FILE = `${A11Y_DIR}/battery.a11y.json5`;
// Guides. Testing issues link to these, so keep the paths in step with the files.
export const FORMAT_DOC = `${A11Y_DIR}/ACCESSIBILITY-TESTS.md`;
export const PLAN_DOC = `${A11Y_DIR}/ACCESSIBILITY-TESTING.md`;
export const HOW_TO_DOC = `${A11Y_DIR}/ACCESSIBILITY-HOW-TO-TEST.md`;
// WCAG 2.2 A and AA success criteria, used to check each checklist row's `sc`.
const WCAG_FILE = "src/scripts/a11y-tests/wcag.json";

const FILE_SUFFIX = ".a11y.json5";

// --- Vocabulary --------------------------------------------------------------

// Test categories, in page order. The key is the data file's field name; the
// value is the heading the docs site shows.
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

// Top-level fields a component file may have.
const COMPONENT_FIELDS = [
  "watch",
  "lastTested",
  "checklist",
  ...Object.keys(CATEGORIES),
];

// --- Reading -----------------------------------------------------------------

/**
 * Finds and parses every component test file, once. Callers that both check
 * and use the data (build.mjs) pass this result on instead of reading again.
 *
 * A file that doesn't parse comes back with `error` set and no `data`, so the
 * validator can report it next to every other problem.
 *
 * @returns {{
 *   slug: string,   // name without "nys-", such as "accordion": the docs URL segment
 *   pkg: string,    // package folder, such as "nys-accordion"
 *   name: string,   // file name without the suffix; should equal pkg
 *   file: string,   // absolute path
 *   rel: string,    // path from the repo root, for messages
 *   data?: object,  // the parsed file
 *   error?: string, // the parse error
 * }[]} in package folder order
 */
export function readA11yTestFiles(root = ROOT) {
  const packagesDir = path.join(root, "packages");
  const entries = [];
  for (const pkg of fs.readdirSync(packagesDir).sort()) {
    const srcDir = path.join(packagesDir, pkg, "src");
    if (!fs.existsSync(srcDir)) continue;
    for (const fileName of fs.readdirSync(srcDir).sort()) {
      if (!fileName.endsWith(FILE_SUFFIX)) continue;
      const name = fileName.slice(0, -FILE_SUFFIX.length);
      const file = path.join(srcDir, fileName);
      const entry = {
        slug: name.replace(/^nys-/, ""),
        pkg,
        name,
        file,
        rel: path.relative(root, file),
      };
      try {
        entry.data = JSON5.parse(fs.readFileSync(file, "utf8"));
      } catch (err) {
        entry.error = err.message;
      }
      entries.push(entry);
    }
  }
  return entries;
}

/** Tests every component gets in a PR's testing issue, in the component format. */
export function loadUniversal(root = ROOT) {
  return JSON5.parse(fs.readFileSync(path.join(root, UNIVERSAL_FILE), "utf8"));
}

/** The AT tools, and the tools that run each test category. */
export function loadBattery(root = ROOT) {
  return JSON5.parse(fs.readFileSync(path.join(root, BATTERY_FILE), "utf8"));
}

// --- Validation --------------------------------------------------------------

/**
 * Checks every component file, the universal tests, and the battery against
 * the rules in src/a11y/ACCESSIBILITY-TESTS.md and src/a11y/README.md.
 *
 * @param root    repo root
 * @param entries component files from readA11yTestFiles(), if already read
 * @returns {string[]} one message per problem; empty when everything is valid
 */
export function validateA11yTests(
  root = ROOT,
  entries = readA11yTestFiles(root),
) {
  const wcag = JSON.parse(fs.readFileSync(path.join(root, WCAG_FILE), "utf8"));
  // Every `watch` entry must name one of these folders.
  const packageDirs = new Set(
    fs
      .readdirSync(path.join(root, "packages"), { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name),
  );
  const errors = [];
  const slugs = new Set();

  for (const { slug, pkg, name, rel: where, data, error } of entries) {
    // Naming: the docs URL comes from the file name, so it must match the package.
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

    if (error) {
      errors.push(`${where}: ${error}`);
      continue;
    }

    for (const field of Object.keys(data)) {
      if (!COMPONENT_FIELDS.includes(field))
        errors.push(`${where}: unknown field "${field}"`);
    }

    // `watch` drives release scoping, so every entry must be a real package.
    if (!Array.isArray(data.watch) || data.watch.length === 0) {
      errors.push(
        `${where}: "watch" must list at least one package, such as "${pkg}"`,
      );
    } else {
      // Without its own package, a change to the component's own code
      // matches no component, and release scoping skips it.
      if (!data.watch.includes(pkg)) {
        errors.push(
          `${where}: "watch" must include the component's own package, "${pkg}"`,
        );
      }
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

    errors.push(...validateTestsAndChecklist(data, where, { wcag }));
  }

  errors.push(...validateUniversal(root, wcag));
  errors.push(...validateBattery(root));
  return errors;
}

/**
 * Prints the problems and exits with code 1 when there are any. Shared by
 * check.mjs and build.mjs so both report the same way.
 */
export function exitIfInvalid(errors) {
  if (!errors.length) return;
  console.error(
    `Accessibility test data has ${errors.length} problem(s):\n  - ${errors.join("\n  - ")}`,
  );
  console.error(`\nSee ${FORMAT_DOC} for the rules.`);
  process.exit(1);
}

// Checks the tests and the design checklist in one file. Component files and
// the universal file share this; the options cover where they differ.
//   requireStatus  component tests record a result; universal tests don't
//   idPrefix       universal ids start with "u-" so they never clash with a
//                  component's own ids in a testing issue
function validateTestsAndChecklist(
  data,
  where,
  { wcag, requireStatus = true, idPrefix = "" },
) {
  const errors = [];
  const ids = new Set();

  for (const key of Object.keys(CATEGORIES)) {
    for (const [i, test] of (data[key] || []).entries()) {
      const at = `${where}: ${key}[${i}]`;
      // ids become page anchors, such as #accordion-kb-1, so keep them URL-safe and unique.
      if (!test.id) errors.push(`${at} has no "id"`);
      else if (!/^[a-z0-9-]+$/.test(test.id))
        errors.push(
          `${at}: id "${test.id}" may use only a-z, 0-9, and hyphens`,
        );
      else if (!test.id.startsWith(idPrefix))
        errors.push(`${at}: id "${test.id}" must start with "${idPrefix}"`);
      else if (ids.has(test.id))
        errors.push(`${at}: id "${test.id}" is used more than once`);
      ids.add(test.id);

      if (!test.scenario) errors.push(`${at} has no "scenario"`);
      if (!Array.isArray(test.requirements) || test.requirements.length === 0) {
        errors.push(`${at} needs at least one requirement`);
      }
      // A status is optional in the universal file, but must be valid if given.
      if (
        (requireStatus || test.status !== undefined) &&
        !STATUSES.includes(test.status)
      ) {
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
      // `sc` is optional; when given it must be a real WCAG 2.2 A or AA criterion.
      if (item.sc && !wcag[item.sc]) {
        errors.push(
          `${where}: checklist "${group}"[${i}] cites "${item.sc}", which isn't a WCAG 2.2 success criterion in ${WCAG_FILE}`,
        );
      }
    }
  }
  return errors;
}

// The universal file uses the component format, minus watch and lastTested.
function validateUniversal(root, wcag) {
  let data;
  try {
    data = loadUniversal(root);
  } catch (err) {
    return [`${UNIVERSAL_FILE}: ${err.message}`];
  }
  const errors = [];
  const allowed = ["checklist", ...Object.keys(CATEGORIES)];
  for (const field of Object.keys(data)) {
    if (!allowed.includes(field))
      errors.push(`${UNIVERSAL_FILE}: unknown field "${field}"`);
  }
  errors.push(
    ...validateTestsAndChecklist(data, UNIVERSAL_FILE, {
      wcag,
      requireStatus: false,
      idPrefix: "u-",
    }),
  );
  return errors;
}

// The battery: every tool is defined once, and every category or checklist
// section lists only defined tools.
function validateBattery(root) {
  let battery;
  try {
    battery = loadBattery(root);
  } catch (err) {
    return [`${BATTERY_FILE}: ${err.message}`];
  }
  const errors = [];
  const where = BATTERY_FILE;

  const toolIds = new Set();
  for (const tool of battery.tools ?? []) {
    if (!tool.id || !tool.name || !tool.guide)
      errors.push(`${where}: every tool needs an id, a name and a guide`);
    if (toolIds.has(tool.id))
      errors.push(`${where}: tool "${tool.id}" is listed twice`);
    if (!["core", "full"].includes(tool.battery))
      errors.push(
        `${where}: tool "${tool.id}" must be in the "core" or "full" battery`,
      );
    toolIds.add(tool.id);
  }

  // Test categories plus the design checklist, which has the same shape.
  const sections = Object.entries(battery.categories ?? {});
  if (battery.checklist) sections.push(["checklist", battery.checklist]);
  for (const [key, section] of sections) {
    if (key !== "checklist" && !(key in CATEGORIES))
      errors.push(
        `${where}: category "${key}" must be one of ${Object.keys(CATEGORIES).join(", ")}`,
      );
    if (!section.title) errors.push(`${where}: "${key}" has no "title"`);
    if (!Array.isArray(section.tools) || section.tools.length === 0)
      errors.push(`${where}: "${key}" must list at least one tool`);
    for (const tool of section.tools ?? []) {
      if (!toolIds.has(tool))
        errors.push(`${where}: "${key}" lists unknown tool "${tool}"`);
    }
  }

  for (const group of battery.checklist?.groups ?? []) {
    if (!CHECKLIST_GROUPS.includes(group))
      errors.push(
        `${where}: checklist group "${group}" must be one of ${CHECKLIST_GROUPS.join(", ")}`,
      );
  }
  return errors;
}
