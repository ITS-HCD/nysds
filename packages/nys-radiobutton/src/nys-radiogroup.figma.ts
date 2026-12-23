// url=<FIGMA_RADIOGROUP>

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

const size = figma.selectedInstance.getEnum("Size", {
  sm: "sm",
  md: "md",
});
const label = (function () {
  const nestedLayer11 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer11.type !== "ERROR"
        ? nestedLayer11.getString("Label")
        : undefined,
    optional:
      nestedLayer11.type !== "ERROR"
        ? nestedLayer11.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer11.type !== "ERROR"
        ? nestedLayer11.getBoolean("Required")
        : undefined,
    description:
      nestedLayer11.type !== "ERROR"
        ? nestedLayer11.getBoolean("Description", {
            true: nestedLayer11.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const tile = figma.selectedInstance.getBoolean("Tile");
const error = (function () {
  const nestedLayer12 = figma.selectedInstance.findInstance(
    "NYS Error {Subcomponent}",
  );
  return {
    message:
      nestedLayer12.type !== "ERROR"
        ? nestedLayer12.getString("Error Message")
        : undefined,
  };
})();
const input = (function () {
  const nestedLayer13 = figma.selectedInstance.findInstance("Input");
  return {
    showError:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Error")
        : undefined,
    radio1text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getString("Radio 1 Label")
        : undefined,
    radio1description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio 1 Description", {
            true: nestedLayer13.getString("↳ Radio 1 Description"),
            false: undefined,
          })
        : undefined,
    radio2text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getString("Radio 2 Label")
        : undefined,
    radio2description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio 2 Description", {
            true: nestedLayer13.getString("↳ Radio 2 Description"),
            false: undefined,
          })
        : undefined,
    radio3text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio Option 3", {
            true: nestedLayer13.getString("↳ Radio 3 Label"),
          })
        : undefined,
    radio3description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("↳ Radio 3 Description", {
            true: nestedLayer13.getString("- ↳ Radio 3 Description"),
            false: undefined,
          })
        : undefined,
    radio4text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio Option 4", {
            true: nestedLayer13.getString("↳ Radio 4 Label"),
            false: undefined,
          })
        : undefined,
    radio4description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("↳ Radio 4 Description", {
            true: nestedLayer13.getString("- ↳ Radio 4 Description"),
            false: undefined,
          })
        : undefined,
    radio5text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio Option 5", {
            true: nestedLayer13.getString("↳ Radio 5 Label"),
            false: undefined,
          })
        : undefined,
    radio5description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("↳ Radio 5 Description", {
            true: nestedLayer13.getString("- ↳ Radio 5 Description"),
            false: undefined,
          })
        : undefined,
    radio6text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio Option 6", {
            true: nestedLayer13.getString("↳ Radio 6 Label"),
            false: undefined,
          })
        : undefined,
    radio6description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("↳ Radio 6 Description", {
            true: nestedLayer13.getString("- ↳ Radio 6 Description"),
            false: undefined,
          })
        : undefined,
    radio7text:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("Radio Option 7", {
            true: nestedLayer13.getString("↳ Radio 7 Label"),
            false: undefined,
          })
        : undefined,
    radio7description:
      nestedLayer13.type !== "ERROR"
        ? nestedLayer13.getBoolean("↳ Radio 7 Description", {
            true: nestedLayer13.getString("- ↳ Radio 7 Description"),
            false: undefined,
          })
        : undefined,
  };
})();

export default {
  id: "nys-radiogroup",
  example: figma.code` <!-- 
  - Use the same 'name' attribute make radio buttons mutually exclusive
  - Update 'value' attribute to change data submitted to forms 
-->
      <nys-radiogroup
        ${_fcc_renderHtmlAttribute("label", label.text)}
        ${_fcc_renderHtmlAttribute("description", label.description)}
        ${_fcc_renderHtmlAttribute("size", size)}
        ${_fcc_renderHtmlAttribute("required", label.required)}
        ${_fcc_renderHtmlAttribute("optional", label.optional)}
        ${_fcc_renderHtmlAttribute("showError", input.showError)}
        ${_fcc_renderHtmlAttribute("errorMessage", error.message)}
        name="---REPLACE_THIS---"
        ${_fcc_renderHtmlAttribute("tile", tile)}
      >
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio1text)}
          ${_fcc_renderHtmlAttribute("description", input.radio1description)}
          ${_fcc_renderHtmlAttribute("value", input.radio1text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio2text)}
          ${_fcc_renderHtmlAttribute("description", input.radio2description)}
          ${_fcc_renderHtmlAttribute("value", input.radio2text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio3text)}
          ${_fcc_renderHtmlAttribute("description", input.radio3description)}
          ${_fcc_renderHtmlAttribute("value", input.radio3text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio4text)}
          ${_fcc_renderHtmlAttribute("description", input.radio4description)}
          ${_fcc_renderHtmlAttribute("value", input.radio4text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio5text)}
          ${_fcc_renderHtmlAttribute("description", input.radio5description)}
          ${_fcc_renderHtmlAttribute("value", input.radio5text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio6text)}
          ${_fcc_renderHtmlAttribute("description", input.radio6description)}
          ${_fcc_renderHtmlAttribute("value", input.radio6text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
        <nys-radiobutton
          ${_fcc_renderHtmlAttribute("label", input.radio7text)}
          ${_fcc_renderHtmlAttribute("description", input.radio7description)}
          ${_fcc_renderHtmlAttribute("value", input.radio7text)}
          name="---REPLACE_THIS---"
        ></nys-radiobutton>
      </nys-radiogroup>`,
};
