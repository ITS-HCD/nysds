// url=<FIGMA_CHECKBOX>

import figma from "figma";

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

const checked = figma.selectedInstance.getBoolean("Checked");
const disabled = figma.selectedInstance.getBoolean("Disabled");
const required = figma.selectedInstance.getBoolean("Required");
const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: "md",
});
const label = figma.selectedInstance.getBoolean("Label", {
  true: figma.selectedInstance.getString("↳ Label"),
});
const description = figma.selectedInstance.getBoolean("Description", {
  true: figma.selectedInstance.getString("↳ Description"),
});
const tile = figma.selectedInstance.getBoolean("Tile");
const showError = figma.selectedInstance.getBoolean("Error");
const error = (function () {
  const nestedLayer29 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer29.type !== "ERROR"
        ? nestedLayer29.getString("Error Message")
        : undefined,
  };
})();

export default {
  id: "nys-checkbox",
  example: figma.code`
    <!-- 
  1. Update 'name' attribute to group checkbox data
  2. Update 'value' attribute to change data sent via forms 
-->
    <nys-checkbox
      ${_fcc_renderHtmlAttribute("size", size)}
      ${_fcc_renderHtmlAttribute("label", label)}
      ${_fcc_renderHtmlAttribute("description", description)}
      ${_fcc_renderHtmlAttribute("?checked", checked)}
      ${_fcc_renderHtmlAttribute("?disabled", disabled)}
      ${_fcc_renderHtmlAttribute("?required", required)}
      ${_fcc_renderHtmlAttribute("?showError", showError)}
      ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
      ${_fcc_renderHtmlAttribute("value", label)}
      name="---REPLACE_THIS---"
      ${_fcc_renderHtmlAttribute("?tile", tile)}
    ></nys-checkbox>
  `,
};
