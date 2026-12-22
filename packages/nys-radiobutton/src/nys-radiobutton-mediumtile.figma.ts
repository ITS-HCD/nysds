// url=<FIGMA_RADIOBUTTON3>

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
  const nestedLayer17 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer17.type !== "ERROR"
        ? nestedLayer17.getString("Label")
        : undefined,
    optional:
      nestedLayer17.type !== "ERROR"
        ? nestedLayer17.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer17.type !== "ERROR"
        ? nestedLayer17.getBoolean("Required")
        : undefined,
    description:
      nestedLayer17.type !== "ERROR"
        ? nestedLayer17.getBoolean("Description", {
            true: nestedLayer17.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer18 = figma.selectedInstance.findInstance("Input");
  return {
    showError:
      nestedLayer18.type !== "ERROR"
        ? nestedLayer18.getBoolean("Error")
        : undefined,
    radioText:
      nestedLayer18.type !== "ERROR"
        ? nestedLayer18.getString("Radio Label")
        : undefined,
    radioDescription:
      nestedLayer18.type !== "ERROR"
        ? nestedLayer18.getBoolean("Radio Description", {
            true: nestedLayer18.getString("↳ Radio Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const checked = figma.selectedInstance.getBoolean("Checked");
const disabled = figma.selectedInstance.getBoolean("Disabled");

export default {
  id: "nys-radiobutton-mediumtile",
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
