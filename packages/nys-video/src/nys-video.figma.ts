// url=<FIGMA_VIDEO>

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

const titleText = (function () {
  const nestedLayer0 = figma.selectedInstance.findInstance("Title");
  return {
    text:
      nestedLayer0.type !== "ERROR"
        ? nestedLayer0.getString("↳Text")
        : undefined,
  };
})();
const playButton = (function () {
  const nestedLayer1 = figma.selectedInstance.findInstance("Play Button");
  return {
    Disabled:
      nestedLayer1.type !== "ERROR"
        ? nestedLayer1.getBoolean("Disabled")
        : undefined,
  };
})();
const size = figma.selectedInstance.getEnum("Size", {
  Full: "full",
  Contained: "contained",
  Compacted: "compact",
});

export default {
  id: "nys-video",
  example: figma.code`
    <nys-video
      ${_fcc_renderHtmlAttribute("size", size)}
      ${_fcc_renderHtmlAttribute("titleText", titleText.text)}
      ${_fcc_renderHtmlAttribute("disabled", playButton.Disabled)}
    ></nys-video>
  `,
};
