// url=<FIGMA_ICON>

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

const size = figma.selectedInstance.getEnum("Size", {
  "12": "12",
  "14": "14",
  "16": "16",
  "18": "18",
  "20": "20",
  "24": "24",
  "32": "32",
  "40": "40",
  "50": "50",
  xs: "xs",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  "2xl": "2xl",
  "3xl": "3xl",
  "4xl": "4xl",
  "5xl": "5xl",
});
const ariaLabel = figma.selectedInstance.getString("Aria Label");

export default {
  id: "nys-icon",
  example: figma.code`
    <!-- Replace icon name with name="icon_name" attribute -->
    <nys-icon
      name='<!-- Update the name attribute to match the icon (e.g. name="account_circle") -->'
      ${_fcc_renderHtmlAttribute("size", size)}
      ${_fcc_renderHtmlAttribute("ariaLabel", ariaLabel)}
    ></nys-icon>
  `,
};
