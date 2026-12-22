// url=<FIGMA_ACCORDIONITEM2>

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

const heading = figma.selectedInstance.getString("Heading");
const expanded = figma.selectedInstance.getBoolean("Expanded");

export default {
  id: "nys-accordionitem-nobordernoslot",
  example: figma.code`
    <nys-accordionitem ${_fcc_renderHtmlAttribute(
      "heading",
      heading,
    )} ${_fcc_renderHtmlAttribute("expanded", expanded)}>
      <p>
        This is example accordion content. Customize the content inside the
        slot.
      </p>
    </nys-accordionitem>
  `,
};
