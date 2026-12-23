// Guards against re-introducing private --_nys-* custom property declarations
// that nothing reads (see issue #1831). Static check; runs under node:test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const packagesDir = join(root, "packages");

// Private properties removed as dead code. None may be declared again.
const deadProps = [
  "--_nys-avatar-shape",
  "--_nys-badge-width",
  "--_nys-badge-height",
  "--_nys-button-text-decoration-thickness",
  "--_nys-checkbox-color",
  "--_nys-datepicker-width",
  "--_nys-datepicker-gap",
  "--_nys-datepicker-height",
  "--_nys-datepicker-radius",
  "--_nys-datepicker-border-color--date--disabled",
  "--_nys-fileinput-background-color--dropzone--active",
  "--_nys-globalheader-link-color",
  "--_nys-modal-min-width",
  "--_nys-onthispage-font-size--header",
  "--_nys-radiobutton-border-radius",
  "--_nys-radiobutton-color",
  "--_nys-description-color",
  "--_nys-select-border-default",
  "--_nys-select-line-height",
  "--_nys-table-padding",
  "--_nys-table-radius",
];

function scssFiles() {
  const out = [];
  for (const pkg of readdirSync(packagesDir)) {
    const src = join(packagesDir, pkg, "src");
    if (!existsSync(src)) continue;
    for (const file of readdirSync(src)) {
      if (file.endsWith(".scss")) out.push(join(src, file));
    }
  }
  return out;
}

test("dead private --_nys-* custom properties are not declared", () => {
  const found = [];
  for (const file of scssFiles()) {
    const text = readFileSync(file, "utf8");
    for (const prop of deadProps) {
      // Exact name: the next character must not continue the identifier.
      const re = new RegExp(`${prop}(?![a-zA-Z0-9_-])`);
      if (re.test(text)) {
        found.push(`${prop} still declared in ${file.slice(root.length + 1)}`);
      }
    }
  }
  assert.equal(found.length, 0, `dead properties still declared:\n${found.join("\n")}`);
});
