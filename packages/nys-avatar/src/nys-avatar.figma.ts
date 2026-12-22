// url=<FIGMA_AVATAR>

import figma from "figma";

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

const initials = figma.selectedInstance.getString("Initials");
const interactive = figma.selectedInstance.getBoolean("Interactive");
const disabled = figma.selectedInstance.getBoolean("Disabled");
const type = figma.selectedInstance.getEnum("Type", {
  Image: "image",
  Icon: "icon",
  Initials: "initials",
});

export default {
  id: "nys-avatar",
  example: figma.code`
    <nys-avatar
      ${_fcc_renderHtmlAttribute("initials", initials)}
      ${_fcc_renderHtmlAttribute("interactive", interactive)}
      ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ${_fcc_renderHtmlValue(type)}
    ></nys-avatar>
  `,
};
