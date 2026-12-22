// url=<FIGMA_BUTTON>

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

const label = figma.selectedInstance.getString("Label Text");
const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: "md",
  lg: "lg",
});
const variant = figma.selectedInstance.getEnum("Variant", {
  Outline: "outline",
  Ghost: "ghost",
  Text: "text",
});
const inverted = figma.selectedInstance.getBoolean("Inverted");
const disabled = figma.selectedInstance.getBoolean("Disabled");
const prefixIcon = figma.properties.children(["Prefix Icon"]);
const suffixIcon = figma.properties.children(["Suffix Icon"]);
const circle = figma.selectedInstance.getBoolean("Circle");
const icon = figma.properties.children(["Icon"]);

export default {
  id: "nys-button",
  example: figma.code`
    <!--
  - Use fullWidth attribute to fill parent container
  - Update 'type' attribute to change button type: submit, reset, button (default)
  - Update 'form' attribute to associate with a form
  - Add 'href' attribute to make it a link
  - ⚠️ Icon names are not populated, replace with actual icon names
-->
    <nys-button
      ${_fcc_renderHtmlAttribute("label", label)}
      ${_fcc_renderHtmlAttribute("size", size)}
      ${_fcc_renderHtmlAttribute("variant", variant)}
      ${_fcc_renderHtmlAttribute("inverted", inverted)}
      ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ${_fcc_renderHtmlValue(prefixIcon)}
      ${_fcc_renderHtmlValue(suffixIcon)}
      ${_fcc_renderHtmlAttribute("circle", circle)}
      ${_fcc_renderHtmlValue(icon)}
    ></nys-button>
  `,
};
