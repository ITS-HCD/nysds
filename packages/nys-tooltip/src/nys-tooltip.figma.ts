// url=<FIGMA_TOOLTIP>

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

const text = figma.selectedInstance.getString("Text");
const inverted = figma.selectedInstance.getBoolean("Inverted");
const position = figma.selectedInstance.getEnum("Position", {
  top: "top",
  bottom: "bottom",
  left: "left",
  right: "right",
});

export default {
  id: "nys-tooltip",
  example: figma.code`
    <nys-tooltip
      ${_fcc_renderHtmlAttribute("text", text)}
      ${_fcc_renderHtmlAttribute("?inverted", inverted)}
      ${_fcc_renderHtmlAttribute("position", position)}
    ></nys-tooltip>
  `,
};
