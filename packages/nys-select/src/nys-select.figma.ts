// url=<FIGMA_SELECT>

import figma from "figma";

// Omit any prop that is default (as it doesn't need to be passed to code)

function _fcc_renderHtmlValue(value: any) {
  if (Array.isArray(value)) return figma.code`${value}`;
  if (typeof value === "undefined") return "";
  if (typeof value === "object") return JSON.stringify(value);
  return value.toString();
}

function _fcc_renderHtmlAttribute(name: string, value: any) {
  if (typeof value === "undefined") return "";
  if (typeof value === "boolean") return value ? name : "";
  if (["string", "number", "bigint"].includes(typeof value)) {
    const text = value
      .toString()
      .replaceAll("\n", "\\n")
      .replaceAll('"', '\\"');
    return `${name}="${text}"`;
  }
  if (value.$type === "identifier") return `${name}="${value.$value}"`;
  return `${name}="Code Connect Error: Unsupported type '${typeof value}' for attribute"`;
}

const width = figma.selectedInstance.getEnum("Width", {
  sm: "sm",
  md: "md",
  lg: "lg",
  full: "full",
});
const label = (function () {
  const nestedLayer8 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer8.type !== "ERROR"
        ? nestedLayer8.getString("Label")
        : undefined,
    description:
      nestedLayer8.type !== "ERROR"
        ? nestedLayer8.getBoolean("Description", {
            true: nestedLayer8.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
    required:
      nestedLayer8.type !== "ERROR"
        ? nestedLayer8.getBoolean("Required")
        : undefined,
    optional:
      nestedLayer8.type !== "ERROR"
        ? nestedLayer8.getBoolean("Optional")
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer9 = figma.selectedInstance.findInstance("Input");
  return {
    disabled:
      nestedLayer9.type !== "ERROR"
        ? nestedLayer9.getBoolean("Disabled")
        : undefined,
    value:
      nestedLayer9.type !== "ERROR"
        ? nestedLayer9.getBoolean("Value", {
            true: nestedLayer9.getString("↳ Value"),
            false: undefined,
          })
        : undefined,
    showError:
      nestedLayer9.type !== "ERROR"
        ? nestedLayer9.getBoolean("Error")
        : undefined,
  };
})();
const error = (function () {
  const nestedLayer10 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer10.type !== "ERROR"
        ? nestedLayer10.getString("Error Message")
        : undefined,
  };
})();

export default {
  id: "nys-select",
  example: figma.code`<!-- 
  - Replace "name" value with the name of your form field 
  - Add <nys-option> elements as needed
-->
      <nys-select
        ${_fcc_renderHtmlAttribute("width", width)}
        ${_fcc_renderHtmlAttribute("label", label.text)}
        ${_fcc_renderHtmlAttribute("description", label.description)}
        ${_fcc_renderHtmlAttribute("?required", label.required)}
        ${_fcc_renderHtmlAttribute("?optional", label.optional)}
        ${_fcc_renderHtmlAttribute("?disabled", input.disabled)}
        ${_fcc_renderHtmlAttribute("?showError", input.showError)}
        ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
        name="(REPLACE)"
      >
        <option value="---REPLACE_VALUE---">${_fcc_renderHtmlValue(
          input.value,
        )}</option>
        <option value="---REPLACE_VALUE---">Option 2 {REPLACE}</option>
        <option value="---REPLACE_VALUE---">Option 3 {REPLACE}</option>
      </nys-select>`,
};
