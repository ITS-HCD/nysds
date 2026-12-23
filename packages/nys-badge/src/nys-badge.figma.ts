// url=<FIGMA_BADGE>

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

const intent = figma.selectedInstance.getEnum("Intent", {
  "🔘 Base": "base",
  "🔵 Info": "info",
  "🟢 Success": "success",
  "🟡 Warning": "warning",
  "🔴 Danger": "danger",
});
const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: "md",
});
const prefixIcon = figma.selectedInstance.getBoolean("Prefix Icon");
const suffixIcon = figma.selectedInstance.getBoolean("Suffix Icon");
const prefixLabel = figma.selectedInstance.getBoolean("Prefix Label", {
  true: figma.selectedInstance.getString("↳ Prefix Label"),
  false: undefined,
});
const label = figma.selectedInstance.getString("Label");

export default {
  id: "nys-badge",
  example: figma.code`
    <nys-badge
      ${_fcc_renderHtmlAttribute("label", label)}
      ${_fcc_renderHtmlAttribute("intent", intent)}
      ${_fcc_renderHtmlAttribute("size", size)}
      ${_fcc_renderHtmlAttribute("prefixIcon", prefixIcon)}
      ${_fcc_renderHtmlAttribute("suffixIcon", suffixIcon)}
      ${_fcc_renderHtmlAttribute("prefixLabel", prefixLabel)}
    ></nys-badge>
  `,
};
