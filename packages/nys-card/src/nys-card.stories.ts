import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-card";
import "@nysds/nys-badge";
import "@nysds/nys-button";
import "@nysds/nys-icon";
import "@nysds/nys-iconlist";

const meta: Meta = {
  title: "Components/Card",
  component: "nys-card",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          'A reusable, self-contained container that groups related content and actions\nabout a single subject into a distinct, flexible container.\n\nText content is supplied through the `preheading`, `heading`, `subheading`, and\n`description` properties. For richer content, use the `preheading`, default, and\n`footer` slots to project custom markup such as buttons, lists, or links.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<div className="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">\n  <NysCard heading="Heading" description="A short description of the card\'s subject." />\n</div>\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">\n  <nys-card heading="Heading" description="A short description of the card\'s subject."></nys-card>\n</div>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    size: "md",
    preheading: "",
    heading: "Heading",
    headingLevel: "h2",
    subheading: "",
    description: "A short description of the card's subject.",
    inset: false,
    elevated: false,
    href: "",
  },
  argTypes: {
    size: { control: { type: "select" }, options: ["sm", "md", "lg"] },
    headingLevel: {
      control: { type: "select" },
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
    },
  },
  render: (args) => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          size=${args.size}
          preheading=${args.preheading}
          heading=${args.heading}
          headingLevel=${args.headingLevel}
          subheading=${args.subheading}
          description=${args.description}
          ?inset=${args.inset}
          ?elevated=${args.elevated}
          href=${args.href}
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A short description of the card's subject."></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const Preheading: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          preheading="Preheading"
          heading="Heading"
          description="A short description of the card's subject."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    preheading="Preheading"
    heading="Heading"
    description="A short description of the card's subject."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const HeadingLevel: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          headingLevel="h3"
          description="Set the heading level to fit the page's heading hierarchy."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    heading="Heading"
    headingLevel="h3"
    description="Set the heading level to fit the page's heading hierarchy."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const Subheading: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          subheading="Subheading"
          description="A short description of the card's subject."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    heading="Heading"
    subheading="Subheading"
    description="A short description of the card's subject."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const SizeSM: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          size="sm"
          preheading="Preheading"
          heading="Heading"
          subheading="Subheading"
          description="A short description of the card's subject."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    size="sm"
    preheading="Preheading"
    heading="Heading"
    subheading="Subheading"
    description="A short description of the card's subject."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const SizeMDDefault: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          size="md"
          preheading="Preheading"
          heading="Heading"
          subheading="Subheading"
          description="A short description of the card's subject."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    size="md"
    preheading="Preheading"
    heading="Heading"
    subheading="Subheading"
    description="A short description of the card's subject."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const SizeLG: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          size="lg"
          preheading="Preheading"
          heading="Heading"
          subheading="Subheading"
          description="A short description of the card's subject."
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    size="lg"
    preheading="Preheading"
    heading="Heading"
    subheading="Subheading"
    description="A short description of the card's subject."
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const Media: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card heading="Heading" description="A card with a media image.">
          <img
            slot="media"
            src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
            role="presentation"
          />
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A card with a media image.">
    <img
      slot="media"
      src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
      role="presentation"
    />
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const InsetMedia: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="Inset adds padding around the media to visually contain it."
          inset
        >
          <img
            slot="media"
            src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
            role="presentation"
          />
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    heading="Heading"
    description="Inset adds padding around the media to visually contain it."
    inset
  >
    <img
      slot="media"
      src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
      role="presentation"
    />
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const MediaAccent: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="A card with a media image and a date accent."
        >
          <img
            slot="media"
            src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
            role="presentation"
          />
          <div slot="media-accent">
            <span>Oct</span>
            <span>16</span>
          </div>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A card with a media image and a date accent.">
    <img
      slot="media"
      src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
      role="presentation"
    />
    <div slot="media-accent">
      <span>Oct</span>
      <span>16</span>
    </div>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const InsetMediaAccent: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="A card with a media image and a date accent."
          inset
        >
          <img
            slot="media"
            src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
            role="presentation"
          />
          <div slot="media-accent">
            <span>Oct</span>
            <span>16</span>
          </div>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A card with a media image and a date accent." inset>
    <img
      slot="media"
      src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
      role="presentation"
    />
    <div slot="media-accent">
      <span>Oct</span>
      <span>16</span>
    </div>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const Elevated: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="Elevated adds a drop shadow to give the card a raised appearance."
          elevated
        ></nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    heading="Heading"
    description="Elevated adds a drop shadow to give the card a raised appearance."
    elevated
  ></nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const Clickable: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          onclick="alert('you clicked me')"
          heading="Heading"
          description="The whole card is one button. To visually indicate this you should add the arrow icon to the footer slot."
        >
          <nys-icon slot="footer" name="arrow_forward" size="5xl"></nys-icon>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    onclick="alert('you clicked me')"
    heading="Heading"
    description="The whole card is one button. To visually indicate this you should add the arrow icon to the footer slot."
  >
    <nys-icon slot="footer" name="arrow_forward" size="5xl"></nys-icon>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const ClickableLink: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          href="https://www.ny.gov/"
          target="_blank"
          heading="Visit NY.gov"
          description="The whole card is one link.  To visually indicate this you should add the arrow icon to the footer slot."
        >
          <nys-icon
            slot="footer"
            name="open_in_new"
            size="5xl"
            style="justify-content: end"
          ></nys-icon>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card
    href="https://www.ny.gov/"
    target="_blank"
    heading="Visit NY.gov"
    description="The whole card is one link.  To visually indicate this you should add the arrow icon to the footer slot."
  >
    <nys-icon slot="footer" name="open_in_new" size="5xl" style="justify-content: end"></nys-icon>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const FooterSlot: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="A card with actions in the footer slot."
        >
          <nys-button slot="footer" label="Learn more"></nys-button>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A card with actions in the footer slot.">
    <nys-button slot="footer" label="Learn more"></nys-button>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const PreheadingSlot: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card
          heading="Heading"
          description="A card with content in the preheading slot."
        >
          <nys-badge slot="preheading" label="New" intent="success"></nys-badge>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="Heading" description="A card with content in the preheading slot.">
    <nys-badge slot="preheading" label="New" intent="success"></nys-badge>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const IconList: Story = {
  render: () => {
    return html`
      <div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
        <nys-card heading="What's included">
          <nys-iconlist divider>
            <nys-iconlistitem icon="check">First item</nys-iconlistitem>
            <nys-iconlistitem icon="check">Second item</nys-iconlistitem>
            <nys-iconlistitem icon="check">Third item</nys-iconlistitem>
          </nys-iconlist>
        </nys-card>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-tablet:nys-grid-col-6 nys-desktop:nys-grid-col-3">
  <nys-card heading="What's included">
    <nys-iconlist divider>
      <nys-iconlistitem icon="check">First item</nys-iconlistitem>
      <nys-iconlistitem icon="check">Second item</nys-iconlistitem>
      <nys-iconlistitem icon="check">Third item</nys-iconlistitem>
    </nys-iconlist>
  </nys-card>
</div>`,
        type: "auto",
      },
    },
  },
};

export const StretchToFillColumnHeight: Story = {
  render: () => {
    return html`
      <div class="nys-grid-row nys-grid-gap" style="--nys-card-height: 100%">
        <div
          class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex"
        >
          <nys-card
            heading="Roosevelt Island Four Freedoms State Park"
            description="A memorial park on Roosevelt Island dedicated to Franklin D. Roosevelt, featuring sweeping lawns, formal gardens, and panoramic views of the Manhattan and Queens waterfronts on all sides."
          >
            <img
              slot="media"
              src="/assets/images/card/manhattan.png"
              role="presentation"
            />
            <nys-button
              slot="footer"
              label="Visit Manhattan"
              fullWidth
            ></nys-button>
          </nys-card>
        </div>
        <div
          class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex"
        >
          <nys-card heading="Astoria Park" description="A waterfront park.">
            <img
              slot="media"
              src="/assets/images/card/astoria.jpg"
              role="presentation"
            />
            <nys-button
              slot="footer"
              label="Visit Queens"
              fullWidth
            ></nys-button>
          </nys-card>
        </div>
        <div
          class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex"
        >
          <nys-card heading="Brooklyn Bridge Park" description="A park.">
            <img
              slot="media"
              src="/assets/images/card/brooklynbridge.png"
              role="presentation"
            />
            <nys-button
              slot="footer"
              label="Visit Brooklyn"
              fullWidth
            ></nys-button>
          </nys-card>
        </div>
      </div>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<div class="nys-grid-row nys-grid-gap" style="--nys-card-height: 100%">
  <div class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex">
    <nys-card
      heading="Roosevelt Island Four Freedoms State Park"
      description="A memorial park on Roosevelt Island dedicated to Franklin D. Roosevelt, featuring sweeping lawns, formal gardens, and panoramic views of the Manhattan and Queens waterfronts on all sides."
    >
      <img slot="media" src="/assets/images/card/manhattan.png" role="presentation" />
      <nys-button slot="footer" label="Visit Manhattan" fullWidth></nys-button>
    </nys-card>
  </div>
  <div class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex">
    <nys-card heading="Astoria Park" description="A waterfront park.">
      <img slot="media" src="/assets/images/card/astoria.jpg" role="presentation" />
      <nys-button slot="footer" label="Visit Queens" fullWidth></nys-button>
    </nys-card>
  </div>
  <div class="nys-mobile-lg:nys-grid-col-6 nys-tablet:nys-grid-col-4 nys-display-flex">
    <nys-card heading="Brooklyn Bridge Park" description="A park.">
      <img slot="media" src="/assets/images/card/brooklynbridge.png" role="presentation" />
      <nys-button slot="footer" label="Visit Brooklyn" fullWidth></nys-button>
    </nys-card>
  </div>
</div>`,
        type: "auto",
      },
    },
  },
};
