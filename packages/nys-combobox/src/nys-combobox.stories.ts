import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-combobox";
import "@nysds/nys-button";
import "@nysds/nys-errormessage";
import "@nysds/nys-icon";
import "@nysds/nys-label";

const meta: Meta = {
  title: "Components/Combobox",
  component: "nys-combobox",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          '`<nys-combobox>` is a form-enabled combo box combining text input with a filterable dropdown.\n\nFeatures:\n- Type to filter options\n- Keyboard navigation (Arrow keys, Enter, Escape)\n- Mouse and keyboard interaction\n- Clears non-selected text on blur\n- Clear button when value is selected\n- Integrates with forms via ElementInternals\n- Supports native <option> and <optgroup> elements\n- Accessible per W3C ARIA Authoring Practices\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysCombobox label="Select your favorite fruit">\n  <option value="apple">Apple</option>\n  <option value="banana">Banana</option>\n  <option value="cherry">Cherry</option>\n  <option value="date">Date</option>\n  <option value="elderberry">Elderberry</option>\n  <option value="fig">Fig</option>\n  <option value="grape">Grape</option>\n  <option value="honeydew">Honeydew</option>\n  <option value="kiwi">Kiwi</option>\n  <option value="lemon">Lemon</option>\n  <option value="mango">Mango</option>\n  <option value="nectarine">Nectarine</option>\n  <option value="orange">Orange</option>\n  <option value="papaya">Papaya</option>\n  <option value="quince">Quince</option>\n  <option value="raspberry">Raspberry</option>\n  <option value="strawberry">Strawberry</option>\n  <option value="tangerine">Tangerine</option>\n  <option value="watermelon">Watermelon</option>\n</NysCombobox>\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-combobox label="Select your favorite fruit">\n  <option value="apple">Apple</option>\n  <option value="banana">Banana</option>\n  <option value="cherry">Cherry</option>\n  <option value="date">Date</option>\n  <option value="elderberry">Elderberry</option>\n  <option value="fig">Fig</option>\n  <option value="grape">Grape</option>\n  <option value="honeydew">Honeydew</option>\n  <option value="kiwi">Kiwi</option>\n  <option value="lemon">Lemon</option>\n  <option value="mango">Mango</option>\n  <option value="nectarine">Nectarine</option>\n  <option value="orange">Orange</option>\n  <option value="papaya">Papaya</option>\n  <option value="quince">Quince</option>\n  <option value="raspberry">Raspberry</option>\n  <option value="strawberry">Strawberry</option>\n  <option value="tangerine">Tangerine</option>\n  <option value="watermelon">Watermelon</option>\n</nys-combobox>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    name: "",
    label: "Select your favorite fruit",
    description: "",
    value: "",
    disabled: false,
    required: false,
    optional: false,
    tooltip: "",
    width: "full",
    inverted: false,
    showError: false,
    errorMessage: "",
  },
  argTypes: {
    width: { control: { type: "select" }, options: ["md", "lg", "full"] },
  },
  render: (args) => {
    return html`
      <nys-combobox
        name=${args.name}
        label=${args.label}
        description=${args.description}
        value=${args.value}
        ?disabled=${args.disabled}
        ?required=${args.required}
        ?optional=${args.optional}
        tooltip=${args.tooltip}
        width=${args.width}
        ?inverted=${args.inverted}
        ?showError=${args.showError}
        errorMessage=${args.errorMessage}
      >
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="cherry">Cherry</option>
        <option value="date">Date</option>
        <option value="elderberry">Elderberry</option>
        <option value="fig">Fig</option>
        <option value="grape">Grape</option>
        <option value="honeydew">Honeydew</option>
        <option value="kiwi">Kiwi</option>
        <option value="lemon">Lemon</option>
        <option value="mango">Mango</option>
        <option value="nectarine">Nectarine</option>
        <option value="orange">Orange</option>
        <option value="papaya">Papaya</option>
        <option value="quince">Quince</option>
        <option value="raspberry">Raspberry</option>
        <option value="strawberry">Strawberry</option>
        <option value="tangerine">Tangerine</option>
        <option value="watermelon">Watermelon</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="cherry">Cherry</option>
  <option value="date">Date</option>
  <option value="elderberry">Elderberry</option>
  <option value="fig">Fig</option>
  <option value="grape">Grape</option>
  <option value="honeydew">Honeydew</option>
  <option value="kiwi">Kiwi</option>
  <option value="lemon">Lemon</option>
  <option value="mango">Mango</option>
  <option value="nectarine">Nectarine</option>
  <option value="orange">Orange</option>
  <option value="papaya">Papaya</option>
  <option value="quince">Quince</option>
  <option value="raspberry">Raspberry</option>
  <option value="strawberry">Strawberry</option>
  <option value="tangerine">Tangerine</option>
  <option value="watermelon">Watermelon</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const DefaultValue: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" value="mango">
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="mango" selected>Mango</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" value="mango">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="mango" selected>Mango</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const OptionGroup: Story = {
  render: () => {
    return html`
      <nys-combobox
        label="Select a fruit"
        description="Fruits organized by category"
      >
        <optgroup label="Citrus">
          <option value="lemon">Lemon</option>
          <option value="lime">Lime</option>
          <option value="orange">Orange</option>
          <option value="grapefruit">Grapefruit</option>
          <option value="tangerine">Tangerine</option>
        </optgroup>
        <optgroup label="Berries">
          <option value="strawberry">Strawberry</option>
          <option value="blueberry">Blueberry</option>
          <option value="raspberry">Raspberry</option>
          <option value="blackberry">Blackberry</option>
          <option value="cranberry">Cranberry</option>
        </optgroup>
        <optgroup label="Tropical">
          <option value="mango">Mango</option>
          <option value="pineapple">Pineapple</option>
          <option value="papaya">Papaya</option>
          <option value="coconut">Coconut</option>
          <option value="passionfruit">Passionfruit</option>
        </optgroup>
        <optgroup label="Stone Fruits">
          <option value="peach">Peach</option>
          <option value="plum">Plum</option>
          <option value="cherry">Cherry</option>
          <option value="apricot">Apricot</option>
          <option value="nectarine">Nectarine</option>
        </optgroup>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select a fruit" description="Fruits organized by category">
  <optgroup label="Citrus">
    <option value="lemon">Lemon</option>
    <option value="lime">Lime</option>
    <option value="orange">Orange</option>
    <option value="grapefruit">Grapefruit</option>
    <option value="tangerine">Tangerine</option>
  </optgroup>
  <optgroup label="Berries">
    <option value="strawberry">Strawberry</option>
    <option value="blueberry">Blueberry</option>
    <option value="raspberry">Raspberry</option>
    <option value="blackberry">Blackberry</option>
    <option value="cranberry">Cranberry</option>
  </optgroup>
  <optgroup label="Tropical">
    <option value="mango">Mango</option>
    <option value="pineapple">Pineapple</option>
    <option value="papaya">Papaya</option>
    <option value="coconut">Coconut</option>
    <option value="passionfruit">Passionfruit</option>
  </optgroup>
  <optgroup label="Stone Fruits">
    <option value="peach">Peach</option>
    <option value="plum">Plum</option>
    <option value="cherry">Cherry</option>
    <option value="apricot">Apricot</option>
    <option value="nectarine">Nectarine</option>
  </optgroup>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const Disabled: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" disabled>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" disabled>
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const Required: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" required>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" required>
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const Optional: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" optional>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" optional>
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const WidthMedium: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" width="md">
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" width="md">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const WidthLarge: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit" width="lg">
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" width="lg">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const Description: Story = {
  render: () => {
    return html`
      <nys-combobox
        label="Select your favorite fruit"
        description="Choose from the list of available fruits."
      >
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox
  label="Select your favorite fruit"
  description="Choose from the list of available fruits."
>
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const DescriptionSlot: Story = {
  render: () => {
    return html`
      <nys-combobox label="Select your favorite fruit">
        <label slot="description">This is a description slot</label>
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit">
  <label slot="description">This is a description slot</label>
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const ErrorMessage: Story = {
  render: () => {
    return html`
      <nys-combobox
        label="Select your favorite fruit"
        showError
        errorMessage="Please select a fruit"
      >
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
        <option value="strawberry">Strawberry</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" showError errorMessage="Please select a fruit">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="orange">Orange</option>
  <option value="strawberry">Strawberry</option>
</nys-combobox>`,
        type: "auto",
      },
    },
  },
};

export const DisabledOptions: Story = {
  render: () => {
    return html`
      <nys-combobox
        label="Select your favorite fruit"
        description="Some fruits are out of season"
      >
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="cherry" disabled>Cherry (Out of season)</option>
        <option value="mango">Mango</option>
        <option value="strawberry" disabled>Strawberry (Out of season)</option>
        <option value="orange">Orange</option>
      </nys-combobox>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-combobox label="Select your favorite fruit" description="Some fruits are out of season">
  <option value="apple">Apple</option>
  <option value="banana">Banana</option>
  <option value="cherry" disabled>Cherry (Out of season)</option>
  <option value="mango">Mango</option>
  <option value="strawberry" disabled>Strawberry (Out of season)</option>
  <option value="orange">Orange</option>
</nys-combobox>`,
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
