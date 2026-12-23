// url=<FIGMA_FILEINPUT>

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

const width = figma.selectedInstance.getEnum("Width", {
  full: "full",
  lg: "lg",
});
const label = (function () {
  const nestedLayer25 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer25.type !== "ERROR"
        ? nestedLayer25.getString("Label")
        : undefined,
    description:
      nestedLayer25.type !== "ERROR"
        ? nestedLayer25.getBoolean("Description", {
            true: nestedLayer25.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
    required:
      nestedLayer25.type !== "ERROR"
        ? nestedLayer25.getBoolean("Required")
        : undefined,
    optional:
      nestedLayer25.type !== "ERROR"
        ? nestedLayer25.getBoolean("Optional")
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer26 = figma.selectedInstance.findInstance("Input");
  return {
    disabled:
      nestedLayer26.type !== "ERROR"
        ? nestedLayer26.getBoolean("Disabled")
        : undefined,
    multiple:
      nestedLayer26.type !== "ERROR"
        ? nestedLayer26.getBoolean("Multiple")
        : undefined,
    dropzone:
      nestedLayer26.type !== "ERROR"
        ? nestedLayer26.getBoolean("Dropzone")
        : undefined,
    accept:
      nestedLayer26.type !== "ERROR"
        ? nestedLayer26.getEnum("Accepted File Types", {
            none: "",
            Image: "image/*",
            CSV: ".csv",
            "Word Doc": ".doc,.docx",
            Video: "video/*",
            PDF: "application/pdf",
            "All / Any": "*/*",
          })
        : undefined,
    showError:
      nestedLayer26.type !== "ERROR"
        ? nestedLayer26.getBoolean("Error")
        : undefined,
  };
})();
const error = (function () {
  const nestedLayer27 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer27.type !== "ERROR"
        ? nestedLayer27.getString("Error Message")
        : undefined,
  };
})();

export default {
  id: "nys-fileinput",
  example: figma.code`
    <nys-fileinput
      ${_fcc_renderHtmlAttribute("width", width)}
      ${_fcc_renderHtmlAttribute("label", label.text)}
      ${_fcc_renderHtmlAttribute("description", label.description)}
      ${_fcc_renderHtmlAttribute("?required", label.required)}
      ${_fcc_renderHtmlAttribute("?optional", label.optional)}
      ${_fcc_renderHtmlAttribute("?multiple", input.multiple)}
      accept="(REPLACE_WITH_NATIVE_ACCEPTED_FILE_TYPES)"
      ${_fcc_renderHtmlAttribute("?disabled", input.disabled)}
      ${_fcc_renderHtmlAttribute("?dropzone", input.dropzone)}
      ${_fcc_renderHtmlAttribute("?showError", input.showError)}
      ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
      name="(REPLACE_NAME)"
    ></nys-fileinput>
  `,
};
