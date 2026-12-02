import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-processlist";
import "./nys-processlistitem";

const meta: Meta = {
  title: "Components/Processlist",
  component: "nys-processlist",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          'A process list is a component that displays a sequence of numbered steps, making it easy to communicate a multi-step process across web projects.\n\nAdd `<nys-processlistitem>` elements as children. Each item takes a `label` and an optional\n`description`. Steps are numbered by the list — from 1, or from `initialStep` — so items never\nset their own number.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysProcesslist id="application-steps">\n  <NysProcesslistitem label="Gather your documents" />\n  <NysProcesslistitem label="Complete the application" />\n  <NysProcesslistitem label="Submit and await review" />\n</NysProcesslist>\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-processlist id="application-steps">\n  <nys-processlistitem label="Gather your documents"></nys-processlistitem>\n  <nys-processlistitem label="Complete the application"></nys-processlistitem>\n  <nys-processlistitem label="Submit and await review"></nys-processlistitem>\n</nys-processlist>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    strong: false,
    neutral: false,
    size: "md",
    initialStep: 1,
    label: "Gather your documents",
    description: "",
  },
  argTypes: {
    size: { control: { type: "select" }, options: ["md", "sm"] },
  },
  render: (args) => {
    return html`
      <nys-processlist
        id="application-steps"
        ?strong=${args.strong}
        ?neutral=${args.neutral}
        size=${args.size}
        initialStep=${args.initialStep}
      >
        <nys-processlistitem
          label=${args.label}
          description=${args.description}
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps">
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const AccessibleName: Story = {
  render: () => {
    return html`
      <nys-processlist
        id="application-steps-labelled"
        aria-label="Application steps"
      >
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-labelled" aria-label="Application steps">
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const AccessibleNameAndDescription: Story = {
  render: () => {
    return html`
      <h2 id="process-heading">Super duper app process</h2>
      <p id="process-intro">
        In order to complete this process you will need 3.5 number 2 pencils and
        a glass of lemonade.
      </p>

      <nys-processlist
        id="application-steps-described"
        aria-labelledby="process-heading"
        aria-describedby="process-intro"
      >
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<h2 id="process-heading">Super duper app process</h2>
<p id="process-intro">
  In order to complete this process you will need 3.5 number 2 pencils and a glass of lemonade.
</p>

<nys-processlist
  id="application-steps-described"
  aria-labelledby="process-heading"
  aria-describedby="process-intro"
>
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const Description: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps2">
        <nys-processlistitem
          label="Gather your documents"
          description="Recent pay stubs and a current property tax bill."
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
          description="Most applicants finish in about 20 minutes."
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps2">
  <nys-processlistitem
    label="Gather your documents"
    description="Recent pay stubs and a current property tax bill."
  ></nys-processlistitem>
  <nys-processlistitem
    label="Complete the application"
    description="Most applicants finish in about 20 minutes."
  ></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const DescriptionSlot: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps-desc-slot">
        <nys-processlistitem label="Gather your documents">
          <div slot="description">
            Recent pay stubs and a
            <strong>current</strong>
            property tax bill.
          </div>
        </nys-processlistitem>
        <nys-processlistitem label="Complete the application">
          <div slot="description">
            Most applicants finish in about
            <a href="https://www.ny.gov">20 minutes</a>
            .
          </div>
        </nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-desc-slot">
  <nys-processlistitem label="Gather your documents">
    <div slot="description">
      Recent pay stubs and a
      <strong>current</strong>
      property tax bill.
    </div>
  </nys-processlistitem>
  <nys-processlistitem label="Complete the application">
    <div slot="description">
      Most applicants finish in about
      <a href="https://www.ny.gov">20 minutes</a>
      .
    </div>
  </nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const SizeSmall: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps-sm" size="sm">
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-sm" size="sm">
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const Strong: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps-strong" strong>
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-strong" strong>
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const Neutral: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps-neutral" neutral>
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-neutral" neutral>
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const StrongNeutral: Story = {
  render: () => {
    return html`
      <nys-processlist id="application-steps-strong-neutral" strong neutral>
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-strong-neutral" strong neutral>
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>`,
        type: "auto",
      },
    },
  },
};

export const InitialStep: Story = {
  render: () => {
    return html`
      <nys-processlist
        id="application-steps-part1"
        aria-label="Application steps, part 1"
      >
        <nys-processlistitem
          label="Gather your documents"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Complete the application"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Submit and await review"
        ></nys-processlistitem>
      </nys-processlist>

      <p>
        OK, intermission time. Get up, stretch, and drink the glass of lemonade.
      </p>

      <nys-processlist
        id="application-steps-part2"
        initialstep="4"
        aria-label="Application steps, part 2"
      >
        <nys-processlistitem label="Okay let's continue"></nys-processlistitem>
        <nys-processlistitem
          label="Wow, this might be tricky"
        ></nys-processlistitem>
        <nys-processlistitem
          label="Cool cool, I got this thing"
        ></nys-processlistitem>
      </nys-processlist>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-processlist id="application-steps-part1" aria-label="Application steps, part 1">
  <nys-processlistitem label="Gather your documents"></nys-processlistitem>
  <nys-processlistitem label="Complete the application"></nys-processlistitem>
  <nys-processlistitem label="Submit and await review"></nys-processlistitem>
</nys-processlist>

<p>OK, intermission time. Get up, stretch, and drink the glass of lemonade.</p>

<nys-processlist
  id="application-steps-part2"
  initialstep="4"
  aria-label="Application steps, part 2"
>
  <nys-processlistitem label="Okay let's continue"></nys-processlistitem>
  <nys-processlistitem label="Wow, this might be tricky"></nys-processlistitem>
  <nys-processlistitem label="Cool cool, I got this thing"></nys-processlistitem>
</nys-processlist>`,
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
