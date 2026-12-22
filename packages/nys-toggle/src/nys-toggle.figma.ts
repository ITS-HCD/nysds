// url=<FIGMA_TOGGLE>

import figma from "figma";

// Omit any prop that is default (as it doesn't need to be passed to code)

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
  sm: "sm",
});
const checked = figma.selectedInstance.getEnum("Checked", {
  Yes: true,
  No: false,
});
const disabled = figma.selectedInstance.getBoolean("Disabled");
const noIcon = figma.selectedInstance.getBoolean("Icon", {
  true: false,
  false: true,
});
const label = figma.selectedInstance.getBoolean("Label", {
  true: figma.selectedInstance.getString("↳ Label"),
  false: undefined,
});
const description = figma.selectedInstance.getBoolean("Description", {
  true: figma.selectedInstance.getString("↳ Description"),
  false: undefined,
});

export default {
  id: "nys-toggle",
  example: figma.code` <!-- Update 'name' and 'value' attributes -->
      <nys-toggle
        ${_fcc_renderHtmlAttribute("size", size)}
        ${_fcc_renderHtmlAttribute("label", label)}
        ${_fcc_renderHtmlAttribute("description", description)}
        ${_fcc_renderHtmlAttribute("noIcon", noIcon)}
        ${_fcc_renderHtmlAttribute("disabled", disabled)}
        ${_fcc_renderHtmlAttribute("checked", checked)}
        name="---REPLACE_THIS---"
        value="---REPLACE_THIS---"
      >
      </nys-toggle>`,
};
