// url=<FIGMA_GLOBALHEADER>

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

const globalheader = (function () {
  const nestedLayer23 = figma.selectedInstance.findInstance("Global Header");
  return {
    appName:
      nestedLayer23.type !== "ERROR"
        ? nestedLayer23.getString("Application Name")
        : undefined,
    agencyName:
      nestedLayer23.type !== "ERROR"
        ? nestedLayer23.getString("Agency Name")
        : undefined,
  };
})();
const menuitems = (function () {
  const nestedLayer24 = figma.selectedInstance.findInstance("Menu Items");
  return {
    item1:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 1", {
            true: nestedLayer24.getString("↳ Item 1"),
            false: undefined,
          })
        : undefined,
    item2:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 2", {
            true: nestedLayer24.getString("↳ Item 2"),
            false: undefined,
          })
        : undefined,
    item3:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 3", {
            true: nestedLayer24.getString("↳ Item 3"),
            false: undefined,
          })
        : undefined,
    item4:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 4", {
            true: nestedLayer24.getString("↳ Item 4"),
            false: undefined,
          })
        : undefined,
    item5:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 5", {
            true: nestedLayer24.getString("↳ Item 5"),
            false: undefined,
          })
        : undefined,
    item6:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 6", {
            true: nestedLayer24.getString("↳ Item 6"),
            false: undefined,
          })
        : undefined,
    item7:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 7", {
            true: nestedLayer24.getString("↳ Item 7"),
            false: undefined,
          })
        : undefined,
    item8:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 8", {
            true: nestedLayer24.getString("↳ Item 8"),
            false: undefined,
          })
        : undefined,
    item9:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 9", {
            true: nestedLayer24.getString("↳ Item 9"),
            false: undefined,
          })
        : undefined,
    item10:
      nestedLayer24.type !== "ERROR"
        ? nestedLayer24.getBoolean("Item 10", {
            true: nestedLayer24.getString("↳ Item 10"),
            false: undefined,
          })
        : undefined,
  };
})();

export default {
  id: "nys-globalheader",
  example: figma.code`
    <nys-globalheader
      ${_fcc_renderHtmlAttribute("appName", globalheader.appName)}
      ${_fcc_renderHtmlAttribute("agencyName", globalheader.agencyName)}
    >
      <ul>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item1)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item2)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item3)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item4)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item5)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item6)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item7)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item8)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(menuitems.item9)}</a></li>
        <li><a href="https://">${_fcc_renderHtmlValue(
          menuitems.item10,
        )}</a></li>
      </ul>
    </nys-globalheader>
  `,
};
