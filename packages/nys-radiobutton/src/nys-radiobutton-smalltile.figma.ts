// url=<FIGMA_RADIOBUTTON4>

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

const label = (function () {
  const nestedLayer19 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer19.type !== "ERROR"
        ? nestedLayer19.getString("Label")
        : undefined,
    optional:
      nestedLayer19.type !== "ERROR"
        ? nestedLayer19.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer19.type !== "ERROR"
        ? nestedLayer19.getBoolean("Required")
        : undefined,
    description:
      nestedLayer19.type !== "ERROR"
        ? nestedLayer19.getBoolean("Description", {
            true: nestedLayer19.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer20 = figma.selectedInstance.findInstance("Input");
  return {
    showError:
      nestedLayer20.type !== "ERROR"
        ? nestedLayer20.getBoolean("Error")
        : undefined,
    radioText:
      nestedLayer20.type !== "ERROR"
        ? nestedLayer20.getString("Radio Label")
        : undefined,
    radioDescription:
      nestedLayer20.type !== "ERROR"
        ? nestedLayer20.getBoolean("Radio Description", {
            true: nestedLayer20.getString("↳ Radio Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const checked = figma.selectedInstance.getBoolean("Checked");
const disabled = figma.selectedInstance.getBoolean("Disabled");

export default {
  id: "nys-radiobutton-smalltile",
  example: figma.code`
    <nys-radiobutton
      ${_fcc_renderHtmlAttribute("label", input.radioText)}
      ${_fcc_renderHtmlAttribute("description", input.radioDescription)}
      ${_fcc_renderHtmlAttribute("value", input.radioText)}
      name="---REPLACE_NAME---"
      ${_fcc_renderHtmlAttribute("checked", checked)}
      ${_fcc_renderHtmlAttribute("disabled", disabled)}
    ></nys-radiobutton>
  `,
};
