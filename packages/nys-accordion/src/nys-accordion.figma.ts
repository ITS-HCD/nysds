// url=<FIGMA_ACCORDION>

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

const singleSelect = figma.selectedInstance.getBoolean("Single Select");
const bordered = figma.selectedInstance.getBoolean("Bordered");

export default {
  id: "nys-accordion",
  example: figma.code`
    <nys-accordion
      ${_fcc_renderHtmlAttribute("singleSelect", singleSelect)}
      ${_fcc_renderHtmlAttribute("bordered", bordered)}
    >
      <nys-accordionitem id="accordion1" heading="Accordion One">
        <p>This is the content of accordion one.</p>
      </nys-accordionitem>
      <nys-accordionitem id="accordion2" heading="Accordion Two">
        <p>This is the content of accordion two.</p>
      </nys-accordionitem>
      <nys-accordionitem id="accordion3" heading="Accordion Three">
        <p>This is the content of accordion three.</p>
      </nys-accordionitem>
    </nys-accordion>
  `,
};
