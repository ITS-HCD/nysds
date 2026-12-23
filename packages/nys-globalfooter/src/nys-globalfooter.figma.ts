// url=<FIGMA_GLOBALFOOTER>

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

const agencyName = figma.selectedInstance.getString("Agency Name");

export default {
  id: "nys-globalfooter",
  example: figma.code`
    <nys-globalfooter ${_fcc_renderHtmlAttribute(
      "agencyName",
      agencyName,
    )} homepageLink="https://">
      <!-- Placeholder, replace with real links -->
      <ul>
        <li><a href="https://">Placeholder</a></li>
        <li><a href="https://">Placeholder</a></li>
      </ul>
    </nys-globalfooter>
  `,
};
