// url=<FIGMA_RADIOBUTTON1>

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

const label = figma.selectedInstance.getBoolean("Label", {
  true: figma.selectedInstance.getString("↳ Label"),
  false: undefined,
});
const description = (function () {
  const nestedLayer14 = figma.selectedInstance.findInstance("Description");
  return {
    text:
      nestedLayer14.type !== "ERROR"
        ? nestedLayer14.getString("Text")
        : undefined,
  };
})();
const checked = figma.selectedInstance.getBoolean("Checked");
const disabled = figma.selectedInstance.getBoolean("Disabled");

export default {
  id: "nys-radiobutton-medium",
  example: figma.code`
    <nys-radiobutton
      ${_fcc_renderHtmlAttribute("label", label)}
      ${_fcc_renderHtmlAttribute("description", description.text)}
      value="---REPLACE_VALUE---"
      name="---REPLACE_NAME---"
      ${_fcc_renderHtmlAttribute("checked", checked)}
      ${_fcc_renderHtmlAttribute("disabled", disabled)}
    ></nys-radiobutton>
  `,
};
