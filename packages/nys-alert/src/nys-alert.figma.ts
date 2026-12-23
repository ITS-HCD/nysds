// url=<FIGMA_ALERT>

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

// Branch per variant; no default, else first.

let template;
if (figma.selectedInstance.getPropertyValue("Contents") === "Heading Only") {
  const heading = figma.selectedInstance.getString("Heading");
  const type = figma.selectedInstance.getEnum("Intent", {
    "🔵 Info": "info",
    "🟢 Success": "success",
    "🟡 Warning": "warning",
    "🔴 Danger": "danger",
    "🛟 Emergency": "emergency",
    "🔘 Base": "base",
  });
  const dismissible = figma.selectedInstance.getBoolean("Dismissible");

  template = {
    id: "nys-alert",
    example: figma.code`
    <nys-alert
      ${_fcc_renderHtmlAttribute("type", type)}
      ${_fcc_renderHtmlAttribute("heading", heading)}
      ${_fcc_renderHtmlAttribute("dismissible", dismissible)}
    ></nys-alert>
  `,
  };
} else if (
  figma.selectedInstance.getPropertyValue("Contents") === "Heading + Text"
) {
  const heading = figma.selectedInstance.getString("Heading");
  const text = figma.selectedInstance.getString("Text");
  const type = figma.selectedInstance.getEnum("Intent", {
    "🔵 Info": "info",
    "🟢 Success": "success",
    "🟡 Warning": "warning",
    "🔴 Danger": "danger",
    "🛟 Emergency": "emergency",
    "🔘 Base": "base",
  });
  const dismissible = figma.selectedInstance.getBoolean("Dismissible");

  template = {
    id: "nys-alert",
    example: figma.code`
    <nys-alert
      ${_fcc_renderHtmlAttribute("type", type)}
      ${_fcc_renderHtmlAttribute("heading", heading)}
      ${_fcc_renderHtmlAttribute("text", text)}
      ${_fcc_renderHtmlAttribute("dismissible", dismissible)}
    ></nys-alert>
  `,
  };
} else if (
  figma.selectedInstance.getPropertyValue("Contents") ===
  "Heading + Text + Actions"
) {
  const heading = figma.selectedInstance.getString("Heading");
  const text = figma.selectedInstance.getString("Text");
  const primaryLabel = figma.selectedInstance.getString("Primary Action");
  const secondaryLabel = figma.selectedInstance.getString("Secondary");
  const type = figma.selectedInstance.getEnum("Intent", {
    "🔵 Info": "info",
    "🟢 Success": "success",
    "🟡 Warning": "warning",
    "🔴 Danger": "danger",
    "🛟 Emergency": "emergency",
    "🔘 Base": "base",
  });
  const dismissible = figma.selectedInstance.getBoolean("Dismissible");

  template = {
    id: "nys-alert",
    example: figma.code`
    <nys-alert
      ${_fcc_renderHtmlAttribute("type", type)}
      ${_fcc_renderHtmlAttribute("heading", heading)}
      ${_fcc_renderHtmlAttribute("text", text)}
      ${_fcc_renderHtmlAttribute("dismissible", dismissible)}
      ${_fcc_renderHtmlAttribute("primaryLabel", primaryLabel)}
      primaryAction="https://..."
      ${_fcc_renderHtmlAttribute("secondaryLabel", secondaryLabel)}
      secondaryAction="https://..."
    ></nys-alert>
  `,
  };
} else if (
  figma.selectedInstance.getPropertyValue("Contents") === "Heading + Actions"
) {
  const heading = figma.selectedInstance.getString("Heading");
  const primaryLabel = figma.selectedInstance.getString("Primary Action");
  const secondaryLabel = figma.selectedInstance.getString("Secondary");
  const type = figma.selectedInstance.getEnum("Intent", {
    "🔵 Info": "info",
    "🟢 Success": "success",
    "🟡 Warning": "warning",
    "🔴 Danger": "danger",
    "🛟 Emergency": "emergency",
    "🔘 Base": "base",
  });
  const dismissible = figma.selectedInstance.getBoolean("Dismissible");

  template = {
    id: "nys-alert",
    example: figma.code`
    <nys-alert
      ${_fcc_renderHtmlAttribute("type", type)}
      ${_fcc_renderHtmlAttribute("heading", heading)}
      ${_fcc_renderHtmlAttribute("dismissible", dismissible)}
      ${_fcc_renderHtmlAttribute("primaryLabel", primaryLabel)}
      primaryAction="https://..."
      ${_fcc_renderHtmlAttribute("secondaryLabel", secondaryLabel)}
      secondaryAction="https://..."
    ></nys-alert>
  `,
  };
} else {
  const heading = figma.selectedInstance.getString("Heading");
  const primaryLabel = figma.selectedInstance.getString("Primary Action");
  const secondaryLabel = figma.selectedInstance.getString("Secondary");
  const type = figma.selectedInstance.getEnum("Intent", {
    "🔵 Info": "info",
    "🟢 Success": "success",
    "🟡 Warning": "warning",
    "🔴 Danger": "danger",
    "🛟 Emergency": "emergency",
    "🔘 Base": "base",
  });
  const dismissible = figma.selectedInstance.getBoolean("Dismissible");

  template = {
    id: "nys-alert",
    example: figma.code`
    <nys-alert
      ${_fcc_renderHtmlAttribute("type", type)}
      ${_fcc_renderHtmlAttribute("heading", heading)}
      ${_fcc_renderHtmlAttribute("dismissible", dismissible)}
      ${_fcc_renderHtmlAttribute("primaryLabel", primaryLabel)}
      primaryAction="https://..."
      ${_fcc_renderHtmlAttribute("secondaryLabel", secondaryLabel)}
      secondaryAction="https://..."
    ></nys-alert>
  `,
  };
}

export default template;
