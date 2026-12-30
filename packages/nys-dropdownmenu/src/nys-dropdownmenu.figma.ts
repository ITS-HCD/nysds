// url=<FIGMA_DROPDOWNMENU>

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

const disabled = figma.selectedInstance.getBoolean("Disabled");
const position = figma.selectedInstance.getEnum("Overlay Position", {
  "bottom-start": "bottom-start",
  "bottom-end": "bottom-end",
});

export default {
  id: "nys-dropdownmenu",
  example: figma.code` <nys-dropdownmenu for="trigger-id" ${_fcc_renderHtmlAttribute(
    "position",
    position,
  )}>
      <nys-dropdownmenuitem
        label="Profile"
        link="/example-profile"
        ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ></nys-dropdownmenuitem>
      <nys-dropdownmenuitem
        label="Repositories & Github Pages"
        link="/example-repos"
        ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ></nys-dropdownmenuitem>
      <nys-dropdownmenuitem
        label="Organizations"
        link="/example-orgs"
        ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ></nys-dropdownmenuitem>
      <nys-dropdownmenuitem
        label="Sign out"
        link="/example-signout"
        ${_fcc_renderHtmlAttribute("disabled", disabled)}
      ></nys-dropdownmenuitem>
    </nys-dropdownmenu>`,
};
