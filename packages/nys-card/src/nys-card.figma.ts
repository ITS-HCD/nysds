// url=<FIGMA_CARD>

import figma from "figma";

// The published "NYS Card [Preview]" component exposes no top-level properties;
// its text/boolean props live on the nested "Card" (_Card Subcomponent) and
// "_Card Content" instances, so they are read from those nested instances.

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

const card = (function () {
  const nestedLayer43 = figma.selectedInstance.findInstance("Card");
  return {
    elevated:
      nestedLayer43.type !== "ERROR"
        ? nestedLayer43.getEnum("Elevated", {
            True: true,
          })
        : undefined,
  };
})();
const content = (function () {
  const nestedLayer44 = figma.selectedInstance.findInstance("_Card Content");
  return {
    preheading:
      nestedLayer44.type !== "ERROR"
        ? nestedLayer44.getBoolean("PreHeading", {
            true: nestedLayer44.getString("PreHeading Text"),
            false: undefined,
          })
        : undefined,
    heading:
      nestedLayer44.type !== "ERROR"
        ? nestedLayer44.getString("Heading Text")
        : undefined,
    subheading:
      nestedLayer44.type !== "ERROR"
        ? nestedLayer44.getBoolean("Subheading", {
            true: nestedLayer44.getString("Subheading Text"),
            false: undefined,
          })
        : undefined,
    description:
      nestedLayer44.type !== "ERROR"
        ? nestedLayer44.getBoolean("Description", {
            true: nestedLayer44.getString("Text"),
            false: undefined,
          })
        : undefined,
  };
})();

export default {
  id: "nys-card",
  example: figma.code`
    <nys-card
      ${_fcc_renderHtmlAttribute("heading", content.heading)}
      ${_fcc_renderHtmlAttribute("preheading", content.preheading)}
      ${_fcc_renderHtmlAttribute("subheading", content.subheading)}
      ${_fcc_renderHtmlAttribute("description", content.description)}
      ${_fcc_renderHtmlAttribute("elevated", card.elevated)}
    ></nys-card>
  `,
};
