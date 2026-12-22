// url=<FIGMA_TEXTINPUT>

import figma from "figma";

// Omit any prop that is default (as it doesn't need to be passed to code)
// TODO: Need to address varying props across different subcomponents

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
  const nestedLayer2 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer2.type !== "ERROR"
        ? nestedLayer2.getString("Label")
        : undefined,
    optional:
      nestedLayer2.type !== "ERROR"
        ? nestedLayer2.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer2.type !== "ERROR"
        ? nestedLayer2.getBoolean("Required")
        : undefined,
    description:
      nestedLayer2.type !== "ERROR"
        ? nestedLayer2.getBoolean("Description", {
            true: nestedLayer2.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer3 = figma.selectedInstance.findInstance("Input");
  return {
    disabled:
      nestedLayer3.type !== "ERROR"
        ? nestedLayer3.getBoolean("Disabled")
        : undefined,
    value:
      nestedLayer3.type !== "ERROR"
        ? nestedLayer3.getBoolean("Value", {
            true: nestedLayer3.getString("↳ Value"),
            false: undefined,
          })
        : undefined,
    placeholder:
      nestedLayer3.type !== "ERROR"
        ? nestedLayer3.getBoolean("Placeholder", {
            true: nestedLayer3.getString("↳ Placeholder"),
            false: undefined,
          })
        : undefined,
    showError:
      nestedLayer3.type !== "ERROR"
        ? nestedLayer3.getBoolean("Error")
        : undefined,
  };
})();
const error = (function () {
  const nestedLayer4 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer4.type !== "ERROR"
        ? nestedLayer4.getString("Error Message")
        : undefined,
  };
})();

export default {
  id: "nys-textinput",
  example: figma.code`<!-- Update 'name' attribute -->
      <nys-textinput
        ${_fcc_renderHtmlAttribute("width", width)}
        ${_fcc_renderHtmlAttribute("label", label.text)}
        ${_fcc_renderHtmlAttribute("required", label.required)}
        ${_fcc_renderHtmlAttribute("optional", label.optional)}
        ${_fcc_renderHtmlAttribute("description", label.description)}
        ${_fcc_renderHtmlAttribute("value", input.value)}
        ${_fcc_renderHtmlAttribute("placeholder", input.placeholder)}
        ${_fcc_renderHtmlAttribute("disabled", input.disabled)}
        ${_fcc_renderHtmlAttribute("showError", input.showError)}
        ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
        name="---REPLACE_THIS---"
      ></nys-textinput>`,
};
