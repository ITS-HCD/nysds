import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-hero";
import "@nysds/nys-badge";
import "@nysds/nys-button";

const meta: Meta = {
  title: "Components/Hero",
  component: "nys-hero",
  parameters: {
    docs: {
      source: { type: "dynamic" },
      inlineStories: true,
      description: {
        component:
          'A full-width banner at the top of a page that introduces its purpose with a\nheading, supporting text, and an optional primary action.\n\nThe hero\'s background extends to the edges of its container, and its content\nlines up with the content column of `nys-unavheader` and `nys-globalheader`.\n\nText content is supplied through the `preheading`, `heading`, and\n`description` properties. Use the `preheading`, default, `actions`, `aside`, and\n`media` slots for richer content.\n\nLayout:\n- Without an image, the content spans the full content column.\n- With an image, the content sits beside it on desktop. `contentAlign`\n  chooses which side the content is on.\n- With an image and `inset`, the content sits in a panel over a full-width\n  image. `contentWidth` sets the panel\'s width and `contentAlign` its side.\n- On small screens the image always stacks above the content, and `inset`,\n  `contentWidth`, and `contentAlign` are ignored.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysHero preheading="Department of Labor" heading="Find a job in New York" description="Search openings across the state.">\n  <NysButton slot="actions" label="Get started" inverted />\n</NysHero>\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-hero preheading="Department of Labor" heading="Find a job in New York" description="Search openings across the state.">\n  <nys-button slot="actions" label="Get started" inverted></nys-button>\n</nys-hero>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    inset: false,
    preheading: "Department of Labor",
    heading: "Find a job in New York",
    description: "Search openings across the state.",
  },
  render: (args) => {
    return html`
      <nys-hero
        ?inset=${args.inset}
        preheading=${args.preheading}
        heading=${args.heading}
        description=${args.description}
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const PreheadingSlot: Story = {
  render: () => {
    return html`
      <nys-hero
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-badge slot="preheading" label="New" intent="success"></nys-badge>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero heading="Find a job in New York" description="Search openings across the state.">
  <nys-badge slot="preheading" label="New" intent="success"></nys-badge>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const DefaultSlot: Story = {
  render: () => {
    return html`
      <nys-hero
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <p>
          Content in the default slot renders below the description and above
          the actions.
        </p>
        <nys-button slot="actions" label="Get started" inverted></nys-button>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <p>Content in the default slot renders below the description and above the actions.</p>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const WithImage: Story = {
  render: () => {
    return html`
      <nys-hero
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const ContentAtTheEnd: Story = {
  render: () => {
    return html`
      <nys-hero
        contentAlign="end"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  contentAlign="end"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const Inset: Story = {
  render: () => {
    return html`
      <nys-hero
        inset
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  inset
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const ContentWidthLg: Story = {
  render: () => {
    return html`
      <nys-hero
        inset
        contentWidth="lg"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  inset
  contentWidth="lg"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const ContentWidthFull: Story = {
  render: () => {
    return html`
      <nys-hero
        inset
        contentWidth="full"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  inset
  contentWidth="full"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const InsetWithAside: Story = {
  render: () => {
    return html`
      <nys-hero
        inset
        contentWidth="full"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <div slot="aside">
          Note that the aside slot can only be used with the
          <code>inset</code>
          property and
          <code>contentWidth="full"</code>
          <b>OR</b>
          when no image is provided
        </div>
        <img
          slot="media"
          src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
          alt=""
        />
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  inset
  contentWidth="full"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <div slot="aside">
    Note that the aside slot can only be used with the
    <code>inset</code>
    property and
    <code>contentWidth="full"</code>
    <b>OR</b>
    when no image is provided
  </div>
  <img
    slot="media"
    src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
    alt=""
  />
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const AsideWithoutInset: Story = {
  render: () => {
    return html`
      <nys-hero
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started" inverted></nys-button>
        <div slot="aside">
          Note that the aside slot can only be used with the
          <code>inset</code>
          property and
          <code>contentWidth="full"</code>
          <b>OR</b>
          when no image is provided
        </div>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" inverted></nys-button>
  <div slot="aside">
    Note that the aside slot can only be used with the
    <code>inset</code>
    property and
    <code>contentWidth="full"</code>
    <b>OR</b>
    when no image is provided
  </div>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const Surface: Story = {
  render: () => {
    return html`
      <nys-hero
        variant="surface"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started"></nys-button>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  variant="surface"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started"></nys-button>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const SurfaceRaised: Story = {
  render: () => {
    return html`
      <nys-hero
        variant="surfaceRaised"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button slot="actions" label="Get started"></nys-button>
      </nys-hero>
    `;
  },
  parameters: {
    docs: {
      source: {
        code: `
<nys-hero
  variant="surfaceRaised"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started"></nys-button>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};
