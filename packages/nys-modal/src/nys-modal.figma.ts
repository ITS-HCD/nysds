// url=<FIGMA_MODAL>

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

const mandatory = figma.selectedInstance.getBoolean("Mandatory");
const modalHeader = (function () {
  const nestedLayer21 = figma.selectedInstance.findInstance("Modal Header");
  return {
    heading:
      nestedLayer21.type !== "ERROR"
        ? nestedLayer21.getString("Heading")
        : undefined,
    subheading:
      nestedLayer21.type !== "ERROR"
        ? nestedLayer21.getBoolean("Subheading", {
            true: nestedLayer21.getString("↳ Subheading"),
            false: undefined,
          })
        : undefined,
  };
})();
const modalBody = figma.selectedInstance.getBoolean("Body", {
  true: '<div slot="body"><p>Modal content goes here</p></div>',
  false: undefined,
});
const modalFooter = (function () {
  const nestedLayer22 = figma.selectedInstance.findInstance(
    "Modal Footer (Mobile)",
  );
  return {
    primaryButton:
      nestedLayer22.type !== "ERROR"
        ? nestedLayer22.getBoolean("Primary Button", {
            true: '<nys-button label="Confirm"></nys-button>',
            false: undefined,
          })
        : undefined,
    secondaryButton:
      nestedLayer22.type !== "ERROR"
        ? nestedLayer22.getBoolean("Secondary Button", {
            true: '<nys-button label="Cancel" variant="outline"></nys-button>',
            false: undefined,
          })
        : undefined,
  };
})();

export default {
  id: "nys-modal",
  example: figma.code` <nys-modal
      ${_fcc_renderHtmlAttribute("heading", modalHeader.heading)}
      ${_fcc_renderHtmlAttribute("subheading", modalHeader.subheading)}
      open
      ${_fcc_renderHtmlAttribute("?mandatory", mandatory)}
    >
      ${_fcc_renderHtmlValue(modalBody)}
      <div slot="actions">
        ${_fcc_renderHtmlValue(
          modalFooter.primaryButton,
        )} ${_fcc_renderHtmlValue(modalFooter.secondaryButton)}
      </div>
    </nys-modal>`,
};
