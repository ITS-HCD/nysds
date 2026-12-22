// url=<FIGMA_TEXTAREA>

import figma from "figma";

// Omit any prop that is default (as it doesn't need to be passed to code)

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
});
const label = (function () {
  const nestedLayer5 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer5.type !== "ERROR"
        ? nestedLayer5.getString("Label")
        : undefined,
    optional:
      nestedLayer5.type !== "ERROR"
        ? nestedLayer5.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer5.type !== "ERROR"
        ? nestedLayer5.getBoolean("Required")
        : undefined,
    description:
      nestedLayer5.type !== "ERROR"
        ? nestedLayer5.getBoolean("Description", {
            true: nestedLayer5.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer6 = figma.selectedInstance.findInstance("Input");
  return {
    disabled:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getBoolean("Disabled")
        : undefined,
    resize:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getBoolean("Resizable")
        : undefined,
    value:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getBoolean("Value", {
            true: nestedLayer6.getString("↳ Value"),
            false: undefined,
          })
        : undefined,
    placeholder:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getBoolean("Placeholder", {
            true: nestedLayer6.getString("↳ Placeholder"),
            false: undefined,
          })
        : undefined,
    rows:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getEnum("Rows", {
            "2": "2",
            "6": "6",
          })
        : undefined,
    showError:
      nestedLayer6.type !== "ERROR"
        ? nestedLayer6.getBoolean("Error")
        : undefined,
  };
})();
const error = (function () {
  const nestedLayer7 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer7.type !== "ERROR"
        ? nestedLayer7.getString("Error Message")
        : undefined,
  };
})();

export default {
  id: "nys-textarea",
  example: figma.code`<!-- Update 'name' attribute -->
      <nys-textarea
        ${_fcc_renderHtmlAttribute("width", width)}
        ${_fcc_renderHtmlAttribute("label", label.text)}
        ${_fcc_renderHtmlAttribute("?required", label.required)}
        ${_fcc_renderHtmlAttribute("?optional", label.optional)}
        ${_fcc_renderHtmlAttribute("description", label.description)}
        ${_fcc_renderHtmlAttribute("value", input.value)}
        ${_fcc_renderHtmlAttribute("placeholder", input.placeholder)}
        ${_fcc_renderHtmlAttribute("rows", input.rows)}
        ${_fcc_renderHtmlAttribute("?disabled", input.disabled)}
        ${_fcc_renderHtmlAttribute("resize", input.resize)}
        ${_fcc_renderHtmlAttribute("?showError", input.showError)}
        ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
        name="---REPLACE_THIS---"
      ></nys-textarea>`,
};
