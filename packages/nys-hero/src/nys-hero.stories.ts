import { html } from "lit";
import { Meta, StoryObj } from "@storybook/web-components-vite";
import "./nys-hero";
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
          'A full-width banner at the top of a page that introduces its purpose with a\nheading, supporting text, and an optional primary action.\n\nThe hero\'s background extends to the edges of its container, and its content\nlines up with the content column of `nys-unavheader` and `nys-globalheader`.\n\nText content is supplied through the `preheading`, `heading`, and\n`description` properties. Use the `top`, default, `actions`, `aside`, and\n`media` slots for richer content.\n\nVariants:\n- `default` — Content with an optional `aside` slot. No image.\n- `image-end` — Content beside an image that bleeds to the end edge.\n- `inset` — A content panel over a full-bleed image. On small screens it\n  stacks the same way as `image-end`.\n\n### Frameworks\n\n**React** (`@nysds/react`)\n\n```jsx\n<NysHero preheading="Department of Labor" heading="Find a job in New York" description="Search openings across the state.">\n  <NysButton slot="actions" label="Get started" variant="outline" inverted />\n  <div slot="aside">Aside content</div>\n</NysHero>\n```\n\n**Angular** (`@nysds/angular`)\n\n```html\n<nys-hero preheading="Department of Labor" heading="Find a job in New York" description="Search openings across the state.">\n  <nys-button slot="actions" label="Get started" variant="outline" inverted></nys-button>\n  <div slot="aside">Aside content</div>\n</nys-hero>\n```',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    preheading: "Department of Labor",
    heading: "Find a job in New York",
    description: "Search openings across the state.",
  },
  render: (args) => {
    return html`
      <nys-hero
        preheading=${args.preheading}
        heading=${args.heading}
        description=${args.description}
      >
        <nys-button
          slot="actions"
          label="Get started"
          variant="outline"
          inverted
        ></nys-button>
        <div slot="aside">Aside content</div>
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
  <nys-button slot="actions" label="Get started" variant="outline" inverted></nys-button>
  <div slot="aside">Aside content</div>
</nys-hero>`,
        type: "auto",
      },
    },
  },
};

export const ImageEnd: Story = {
  render: () => {
    return html`
      <nys-hero
        variant="image-end"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button
          slot="actions"
          label="Get started"
          variant="outline"
          inverted
        ></nys-button>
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
  variant="image-end"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" variant="outline" inverted></nys-button>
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
        variant="inset"
        preheading="Department of Labor"
        heading="Find a job in New York"
        description="Search openings across the state."
      >
        <nys-button
          slot="actions"
          label="Get started"
          variant="outline"
          inverted
        ></nys-button>
        <div slot="aside">Aside content</div>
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
  variant="inset"
  preheading="Department of Labor"
  heading="Find a job in New York"
  description="Search openings across the state."
>
  <nys-button slot="actions" label="Get started" variant="outline" inverted></nys-button>
  <div slot="aside">Aside content</div>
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

export const SurfaceRaisedBackground: Story = {
  render: () => {
    return html`
      <nys-hero
        background="surface-raised"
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
  background="surface-raised"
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
