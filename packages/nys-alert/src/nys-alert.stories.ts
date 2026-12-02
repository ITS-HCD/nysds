import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-alert";
import "@nysds/nys-button";
import "@nysds/nys-icon";

const meta: Meta = {
  title: "Components/Alert",
  component: "nys-alert",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          'Displays contextual feedback messages with semantic styling. Uses ARIA live regions for screen reader announcements.\n\nUse `info` for neutral information, `success` for confirmations, `warning` for caution, `danger` for errors,\nand `emergency` for critical system-wide alerts. Set `dismissible` to let users close the alert.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysAlert heading="This is a heading" />\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-alert heading="This is a heading"></nys-alert>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    heading: "This is a heading",
    icon: "",
    dismissible: false,
    duration: 0,
    text: "",
    primaryAction: "",
    secondaryAction: "",
    primaryLabel: "Learn more",
    secondaryLabel: "Dismiss",
    type: "base",
  },
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["base", "info", "success", "warning", "danger", "emergency"],
    },
  },
  render: (args) => {
    return html`
      <nys-alert
        heading=${args.heading}
        icon=${args.icon}
        ?dismissible=${args.dismissible}
        duration=${args.duration}
        text=${args.text}
        primaryAction=${args.primaryAction}
        secondaryAction=${args.secondaryAction}
        primaryLabel=${args.primaryLabel}
        secondaryLabel=${args.secondaryLabel}
        type=${args.type}
      ></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert heading="This is a heading"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const Text: Story = {
  render: () => {
    return html`
      <nys-alert
        heading="This is a heading"
        text="This is additional information passed in through the text property"
      ></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert
  heading="This is a heading"
  text="This is additional information passed in through the text property"
></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const RichText: Story = {
  render: () => {
    return html`
      <nys-alert heading="Rich Text">
        <p>
          This is a custom alert with
          <strong>HTML content</strong>
          passed in through the slot.
        </p>
        <a href="https://www.ny.gov/" target="_blank"
          >Learn more about our accessibility services</a
        >
      </nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert heading="Rich Text">
  <p>
    This is a custom alert with
    <strong>HTML content</strong>
    passed in through the slot.
  </p>
  <a href="https://www.ny.gov/" target="_blank">Learn more about our accessibility services</a>
</nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const InfoType: Story = {
  render: () => {
    return html`
      <nys-alert type="info" heading="Info alert type"></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert type="info" heading="Info alert type"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const SuccessType: Story = {
  render: () => {
    return html`
      <nys-alert type="success" heading="Success alert type"></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert type="success" heading="Success alert type"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const WarningType: Story = {
  render: () => {
    return html`
      <nys-alert type="warning" heading="Warning alert type"></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert type="warning" heading="Warning alert type"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const DangerType: Story = {
  render: () => {
    return html`
      <nys-alert type="danger" heading="Danger alert type"></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert type="danger" heading="Danger alert type"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const EmergencyType: Story = {
  render: () => {
    return html`
      <nys-alert type="emergency" heading="Emergency alert type"></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert type="emergency" heading="Emergency alert type"></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const Dismissible: Story = {
  render: () => {
    return html`
      <nys-alert
        heading="This alert is dismisable"
        text="Close it by clicking on the X in the corner."
        dismissible
      ></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert
  heading="This alert is dismisable"
  text="Close it by clicking on the X in the corner."
  dismissible
></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const Duration: Story = {
  render: () => {
    return html`
      <nys-button
        class="nys-margin-b-100"
        label="Show alert"
        onclick="
          document.body.appendChild(
            Object.assign(document.createElement('nys-alert'), {
              heading: 'Disappearing alert',
              text: 'This alert will disappear after 3 seconds.',
              duration: 3000,
            }),
          )
        "
      ></nys-button>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert
  heading="Disappearing alert"
  text="This alert will disappear after 3 seconds."
  duration="3000"
></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const CustomIcon: Story = {
  render: () => {
    return html`
      <nys-alert
        type="emergency"
        heading="Winter storm warning: Dec 10th, 2024."
        text="A major snowfall is expected across the state of New York for the weekend of Dec 7th. Stay home if possible and use extreme caution when driving."
        icon="ac_unit"
      ></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert
  type="emergency"
  heading="Winter storm warning: Dec 10th, 2024."
  text="A major snowfall is expected across the state of New York for the weekend of Dec 7th. Stay home if possible and use extreme caution when driving."
  icon="ac_unit"
></nys-alert>`,
        type: "auto",
      },
    },
  },
};

export const ActionLinks: Story = {
  render: () => {
    return html`
      <nys-alert
        heading="Alert with links"
        primaryLabel="{primaryAction}"
        secondaryLabel="{secondaryAction}"
        primaryAction="https://www.ny.gov/"
        secondaryAction="https://www.ny.gov/"
      ></nys-alert>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-alert
  heading="Alert with links"
  primaryLabel="{primaryAction}"
  secondaryLabel="{secondaryAction}"
  primaryAction="https://www.ny.gov/"
  secondaryAction="https://www.ny.gov/"
></nys-alert>`,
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
