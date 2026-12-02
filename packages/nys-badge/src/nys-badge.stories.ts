import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-badge";
import "@nysds/nys-icon";

const meta: Meta = {
  title: "Components/Badge",
  component: "nys-badge",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          'A compact label for status, counts, or categorization. Supports semantic intents with auto-selected icons.\n\nUse badges to highlight metadata like status ("Approved"), counts ("3 new"), or categories.\nSet `intent` to apply semantic meaning. Add `prefixIcon` or `suffixIcon` as boolean for default icons,\nor pass icon name strings for custom icons.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysBadge label="Basic badge" />\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-badge label="Basic badge"></nys-badge>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    name: "",
    size: "md",
    intent: "base",
    prefixLabel: "",
    label: "Basic badge",
    srText: "",
    strong: false,
  },
  argTypes: {
    size: { control: { type: "select" }, options: ["sm", "md"] },
    intent: {
      control: { type: "select" },
      options: [
        "base",
        "info",
        "success",
        "warning",
        "danger",
        "error",
        "emergency",
      ],
    },
  },
  render: (args) => {
    return html`
      <nys-badge
        name=${args.name}
        size=${args.size}
        intent=${args.intent}
        prefixLabel=${args.prefixLabel}
        label=${args.label}
        srText=${args.srText}
        ?strong=${args.strong}
      ></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Basic badge"></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const InfoIntent: Story = {
  render: () => {
    return html`
      <nys-badge label="Info" intent="info" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Info" intent="info" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const SuccessIntent: Story = {
  render: () => {
    return html`
      <nys-badge label="Success" intent="success" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Success" intent="success" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const WarningIntent: Story = {
  render: () => {
    return html`
      <nys-badge label="Warning" intent="warning" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Warning" intent="warning" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const DangerIntent: Story = {
  render: () => {
    return html`
      <nys-badge label="Danger" intent="danger" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Danger" intent="danger" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const EmergencyIntent: Story = {
  render: () => {
    return html`
      <nys-badge label="Emergency" intent="emergency" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Emergency" intent="emergency" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const StrongBase: Story = {
  render: () => {
    return html` <nys-badge strong label="Base" prefixIcon></nys-badge> `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge strong label="Base" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const StrongInfo: Story = {
  render: () => {
    return html`
      <nys-badge strong label="Info" intent="info" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge strong label="Info" intent="info" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const StrongSuccess: Story = {
  render: () => {
    return html`
      <nys-badge strong label="Success" intent="success" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge strong label="Success" intent="success" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const StrongWarning: Story = {
  render: () => {
    return html`
      <nys-badge strong label="Warning" intent="warning" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge strong label="Warning" intent="warning" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const StrongDanger: Story = {
  render: () => {
    return html`
      <nys-badge strong label="Danger" intent="danger" prefixIcon></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge strong label="Danger" intent="danger" prefixIcon></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const CustomPrefixIcon: Story = {
  render: () => {
    return html`
      <nys-badge label="Custom prefixIcon" prefixIcon="check"></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Custom prefixIcon" prefixIcon="check"></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const CustomSuffixIcon: Story = {
  render: () => {
    return html`
      <nys-badge label="Custom suffixIcon" suffixIcon="check"></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Custom suffixIcon" suffixIcon="check"></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const SizeSmall: Story = {
  render: () => {
    return html` <nys-badge label="Small" size="sm"></nys-badge> `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge label="Small" size="sm"></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const ScreenReaderText: Story = {
  render: () => {
    return html`
      <nys-badge
        intent="warning"
        label="Caution"
        prefixIcon
        srText="concern"
      ></nys-badge>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-badge intent="warning" label="Caution" prefixIcon srText="concern"></nys-badge>`,
        type: "auto",
      },
    },
  },
};

export const Rtl: Story = {
  ...Basic,
  globals: {
    addonRtl: "rtl",
  },
};
