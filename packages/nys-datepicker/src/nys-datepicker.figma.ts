// url=<FIGMA_DATEPICKER>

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

const width = figma.selectedInstance.getEnum("Width", {
  md: "md",
  lg: "lg",
  full: "full",
});
const label = (function () {
  const nestedLayer28 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer28.type !== "ERROR"
        ? nestedLayer28.getString("Label")
        : undefined,
    description:
      nestedLayer28.type !== "ERROR"
        ? nestedLayer28.getBoolean("Description", {
            true: nestedLayer28.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
    required:
      nestedLayer28.type !== "ERROR"
        ? nestedLayer28.getBoolean("Required")
        : undefined,
    optional:
      nestedLayer28.type !== "ERROR"
        ? nestedLayer28.getBoolean("Optional")
        : undefined,
  };
})();

export default {
  id: "nys-datepicker",
  example: figma.code`
    <nys-datepicker
      ${_fcc_renderHtmlAttribute("label", label.text)}
      ${_fcc_renderHtmlAttribute("description", label.description)}
      ${_fcc_renderHtmlAttribute("width", width)}
      ${_fcc_renderHtmlAttribute("required", label.required)}
      ${_fcc_renderHtmlAttribute("optional", label.optional)}
    ></nys-datepicker>
  `,
};
