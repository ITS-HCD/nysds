// url=<FIGMA_CHECKBOXGROUP>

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
  const nestedLayer30 = figma.selectedInstance.findInstance("Label");
  return {
    text:
      nestedLayer30.type !== "ERROR"
        ? nestedLayer30.getString("Label")
        : undefined,
    optional:
      nestedLayer30.type !== "ERROR"
        ? nestedLayer30.getBoolean("Optional")
        : undefined,
    required:
      nestedLayer30.type !== "ERROR"
        ? nestedLayer30.getBoolean("Required")
        : undefined,
    description:
      nestedLayer30.type !== "ERROR"
        ? nestedLayer30.getBoolean("Description", {
            true: nestedLayer30.getString("↳ Description"),
            false: undefined,
          })
        : undefined,
  };
})();
const tile = figma.selectedInstance.getBoolean("Tile");
const input = (function () {
  const nestedLayer31 = figma.selectedInstance.findInstance("Input");
  return {
    showError:
      nestedLayer31.type !== "ERROR"
        ? nestedLayer31.getBoolean("Error")
        : undefined,
  };
})();
const error = (function () {
  const nestedLayer32 = figma.selectedInstance.findInstance("Error");
  return {
    message:
      nestedLayer32.type !== "ERROR"
        ? nestedLayer32.getString("Error Message")
        : undefined,
  };
})();
const checkbox_1 = (function () {
  const nestedLayer33 = figma.selectedInstance.findInstance("Option 1");
  return {
    text:
      nestedLayer33.type !== "ERROR"
        ? nestedLayer33.getString("↳ Label")
        : undefined,
    description:
      nestedLayer33.type !== "ERROR"
        ? nestedLayer33.getBoolean("Multiline | Description", {
            true: nestedLayer33.getBoolean("Description", {
              true: nestedLayer33.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer33.type !== "ERROR"
        ? nestedLayer33.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer33.type !== "ERROR"
        ? nestedLayer33.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer33.type !== "ERROR"
        ? nestedLayer33.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_2 = (function () {
  const nestedLayer34 = figma.selectedInstance.findInstance("Option 2");
  return {
    text:
      nestedLayer34.type !== "ERROR"
        ? nestedLayer34.getString("↳ Label")
        : undefined,
    description:
      nestedLayer34.type !== "ERROR"
        ? nestedLayer34.getBoolean("Multiline | Description", {
            true: nestedLayer34.getBoolean("Description", {
              true: nestedLayer34.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer34.type !== "ERROR"
        ? nestedLayer34.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer34.type !== "ERROR"
        ? nestedLayer34.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer34.type !== "ERROR"
        ? nestedLayer34.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_3 = (function () {
  const nestedLayer35 = figma.selectedInstance.findInstance("Option 3");
  return {
    text:
      nestedLayer35.type !== "ERROR"
        ? nestedLayer35.getString("↳ Label")
        : undefined,
    description:
      nestedLayer35.type !== "ERROR"
        ? nestedLayer35.getBoolean("Multiline | Description", {
            true: nestedLayer35.getBoolean("Description", {
              true: nestedLayer35.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer35.type !== "ERROR"
        ? nestedLayer35.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer35.type !== "ERROR"
        ? nestedLayer35.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer35.type !== "ERROR"
        ? nestedLayer35.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_4 = (function () {
  const nestedLayer36 = figma.selectedInstance.findInstance("Option 4");
  return {
    text:
      nestedLayer36.type !== "ERROR"
        ? nestedLayer36.getString("↳ Label")
        : undefined,
    description:
      nestedLayer36.type !== "ERROR"
        ? nestedLayer36.getBoolean("Multiline | Description", {
            true: nestedLayer36.getBoolean("Description", {
              true: nestedLayer36.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer36.type !== "ERROR"
        ? nestedLayer36.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer36.type !== "ERROR"
        ? nestedLayer36.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer36.type !== "ERROR"
        ? nestedLayer36.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_5 = (function () {
  const nestedLayer37 = figma.selectedInstance.findInstance("Option 5");
  return {
    text:
      nestedLayer37.type !== "ERROR"
        ? nestedLayer37.getString("↳ Label")
        : undefined,
    description:
      nestedLayer37.type !== "ERROR"
        ? nestedLayer37.getBoolean("Multiline | Description", {
            true: nestedLayer37.getBoolean("Description", {
              true: nestedLayer37.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer37.type !== "ERROR"
        ? nestedLayer37.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer37.type !== "ERROR"
        ? nestedLayer37.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer37.type !== "ERROR"
        ? nestedLayer37.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_6 = (function () {
  const nestedLayer38 = figma.selectedInstance.findInstance("Option 6");
  return {
    text:
      nestedLayer38.type !== "ERROR"
        ? nestedLayer38.getString("↳ Label")
        : undefined,
    description:
      nestedLayer38.type !== "ERROR"
        ? nestedLayer38.getBoolean("Multiline | Description", {
            true: nestedLayer38.getBoolean("Description", {
              true: nestedLayer38.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer38.type !== "ERROR"
        ? nestedLayer38.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer38.type !== "ERROR"
        ? nestedLayer38.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer38.type !== "ERROR"
        ? nestedLayer38.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_7 = (function () {
  const nestedLayer39 = figma.selectedInstance.findInstance("Option 7");
  return {
    text:
      nestedLayer39.type !== "ERROR"
        ? nestedLayer39.getString("↳ Label")
        : undefined,
    description:
      nestedLayer39.type !== "ERROR"
        ? nestedLayer39.getBoolean("Multiline | Description", {
            true: nestedLayer39.getBoolean("Description", {
              true: nestedLayer39.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer39.type !== "ERROR"
        ? nestedLayer39.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer39.type !== "ERROR"
        ? nestedLayer39.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer39.type !== "ERROR"
        ? nestedLayer39.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_8 = (function () {
  const nestedLayer40 = figma.selectedInstance.findInstance("Option 8");
  return {
    text:
      nestedLayer40.type !== "ERROR"
        ? nestedLayer40.getString("↳ Label")
        : undefined,
    description:
      nestedLayer40.type !== "ERROR"
        ? nestedLayer40.getBoolean("Multiline | Description", {
            true: nestedLayer40.getBoolean("Description", {
              true: nestedLayer40.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer40.type !== "ERROR"
        ? nestedLayer40.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer40.type !== "ERROR"
        ? nestedLayer40.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer40.type !== "ERROR"
        ? nestedLayer40.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_9 = (function () {
  const nestedLayer41 = figma.selectedInstance.findInstance("Option 9");
  return {
    text:
      nestedLayer41.type !== "ERROR"
        ? nestedLayer41.getString("↳ Label")
        : undefined,
    description:
      nestedLayer41.type !== "ERROR"
        ? nestedLayer41.getBoolean("Multiline | Description", {
            true: nestedLayer41.getBoolean("Description", {
              true: nestedLayer41.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer41.type !== "ERROR"
        ? nestedLayer41.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer41.type !== "ERROR"
        ? nestedLayer41.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer41.type !== "ERROR"
        ? nestedLayer41.getBoolean("Required")
        : undefined,
  };
})();
const checkbox_10 = (function () {
  const nestedLayer42 = figma.selectedInstance.findInstance("Option 10");
  return {
    text:
      nestedLayer42.type !== "ERROR"
        ? nestedLayer42.getString("↳ Label")
        : undefined,
    description:
      nestedLayer42.type !== "ERROR"
        ? nestedLayer42.getBoolean("Multiline | Description", {
            true: nestedLayer42.getBoolean("Description", {
              true: nestedLayer42.getString("↳ Description"),
              false: undefined,
            }),
          })
        : undefined,
    checked:
      nestedLayer42.type !== "ERROR"
        ? nestedLayer42.getBoolean("Checked")
        : undefined,
    disabled:
      nestedLayer42.type !== "ERROR"
        ? nestedLayer42.getBoolean("Disabled")
        : undefined,
    required:
      nestedLayer42.type !== "ERROR"
        ? nestedLayer42.getBoolean("Required")
        : undefined,
  };
})();

export default {
  id: "nys-checkboxgroup",
  example: figma.code` <!-- 
  1. Update 'name' attribute to group checkbox data
  2. Update 'value' attribute to change data sent via forms 
  3. Delete checkboxes that are not needed
-->
      <nys-checkboxgroup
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
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_1.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_1.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_1.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_1.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_1.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_2.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_2.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_2.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_2.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_2.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_3.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_3.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_3.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_3.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_3.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_4.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_4.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_4.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_4.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_4.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_5.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_5.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_5.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_5.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_5.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_6.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_6.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_6.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_6.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_6.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_7.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_7.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_7.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_7.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_7.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_8.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_8.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_8.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_8.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_8.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_9.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_9.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_9.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_9.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_9.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
        <nys-checkbox
          ${_fcc_renderHtmlAttribute("label", checkbox_10.text)}
          ${_fcc_renderHtmlAttribute("description", checkbox_10.description)}
          ${_fcc_renderHtmlAttribute("checked", checkbox_10.checked)}
          ${_fcc_renderHtmlAttribute("disabled", checkbox_10.disabled)}
          ${_fcc_renderHtmlAttribute("value", checkbox_10.text)}
          name="---REPLACE_THIS---"
        ></nys-checkbox>
      </nys-checkboxgroup>`,
};
