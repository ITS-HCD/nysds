// url=<FIGMA_DROPDOWNMENUITEM>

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

const disabled = figma.selectedInstance.getBoolean("Disabled");
const label = figma.selectedInstance.getString("Label");

export default {
  id: "nys-dropdownmenuitem",
  example: figma.code`
    <nys-dropdownmenuitem
      ${_fcc_renderHtmlAttribute("label", label)}
      link="/example-profile"
      ${_fcc_renderHtmlAttribute("disabled", disabled)}
    ></nys-dropdownmenuitem>
  `,
};
