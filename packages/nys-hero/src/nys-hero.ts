import { html, nothing, unsafeCSS } from "lit";
import { property, state } from "lit/decorators.js";
import { NysElement } from "@nysds/internals";
// @ts-ignore: SCSS module imported via bundler as inline
import styles from "./nys-hero.scss?inline";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type HeroVariant = "theme" | "surface" | "surfaceRaised";
type HeroContentWidth = "md" | "lg" | "full";
type HeroContentAlign = "start" | "end";

// NOTE: Consult Design on the @usage guidance below. "Don't include rich
// content" conflicts with the default slot, which accepts rich content.

/**
 * A full-width banner at the top of a page that introduces its purpose with a
 * heading, supporting text, and an optional primary action.
 *
 * The hero's background extends to the edges of its container, and its content
 * lines up with the content column of `nys-unavheader` and `nys-globalheader`.
 *
 * Text content is supplied through the `preheading`, `heading`, and
 * `description` properties. Use the `preheading`, default, `actions`, `aside`, and
 * `media` slots for richer content.
 *
 * Layout:
 * - Without an image, the content spans the full content column.
 * - With an image, the content sits beside it on desktop. `contentAlign`
 *   chooses which side the content is on.
 * - With an image and `inset`, the content sits in a panel over a full-width
 *   image. `contentWidth` sets the panel's width and `contentAlign` its side.
 * - On small screens the image always stacks above the content, and `inset`,
 *   `contentWidth`, and `contentAlign` are ignored.
 *
 * @summary Full-width page banner with a heading, supporting text, and optional media.
 * @element nys-hero
 *
 * @slot preheading - Content rendered above the heading, such as a badge or label. Replaces the `preheading` property when it has content.
 * @slot - Rich content below the description.
 * @slot actions - A button or link for the hero's primary action.
 * @slot aside - Supporting content shown beside the main content. Rendered when there is no image, or when `inset` is set with `contentWidth="full"`. Appears below the actions on small screens and to the end of the main content on desktop.
 * @slot media - A single `<img>`, optionally with `srcset`/`sizes`. The image is decorative: the hero sets `alt=""` and `role="presentation"` on it. Only the first `<img>` is used and any others are removed. Content that isn't an `<img>` is ignored, and the hero renders as if it has no image. Omit it for a hero without an image.
 *
 * @cssprop [--nys-hero-font-size--preheading] - Font size of the preheading text.
 * @cssprop [--nys-hero-font-size--heading] - Font size of the heading.
 * @cssprop [--nys-hero-font-size--description] - Font size of the description.
 * @cssprop [--nys-hero-line-height--preheading] - Line height of the preheading text.
 * @cssprop [--nys-hero-line-height--heading] - Line height of the heading.
 * @cssprop [--nys-hero-line-height--description] - Line height of the description.
 * @cssprop [--nys-hero-object-fit--media] - How the image fills its area. Defaults to `cover`.
 *
 * @usage
 * - Restrict usage primarily to homepages, major category pages, or high-intent landing pages to avoid user fatigue or "banner blindness"
 * - Place the hero as the first child of `#main-content`
 * - Include a CTA when possible. Write CTA text that says exactly where it goes ("Apply for SNAP benefits," not "Learn more").
 * - If using theme or a dark variant, use `invert` on any CTA components or content for readability.
 * - Don't use more than one hero per page — a second hero competes with the first for attention and confuses the page's main message.
 * - Don't place forms, search fields, or navigation menus inside the hero.
 * - Don't bake text into the image — it does not scale, translate, or reach screen readers.
 * - Don't include rich content; static text and CTA links only.
 * - Don't add an image that does not add context.
 * - Don't use when multiple equal priorities exist on the page.
 * - Don't use when you need dense or highly scannable content at the top
 *
 * @example Basic
 * ```html
 * <nys-hero
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 * </nys-hero>
 * ```
 *
 * @example Preheading slot
 * ```html
 * <nys-hero
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-badge slot="preheading" label="New" intent="success"></nys-badge>
 * </nys-hero>
 * ```
 *
 * @example Default slot
 * ```html
 * <nys-hero
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <p>Content in the default slot renders below the description and above the actions.</p>
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 * </nys-hero>
 * ```
 *
 * @example With image
 * ```html
 * <nys-hero
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Content at the end
 * ```html
 * <nys-hero
 *   contentAlign="end"
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Inset
 * ```html
 * <nys-hero
 *   inset
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Content width lg
 * ```html
 * <nys-hero
 *   inset
 *   contentWidth="lg"
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Content width full
 * ```html
 * <nys-hero
 *   inset
 *   contentWidth="full"
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Inset with aside
 * ```html
 * <nys-hero
 *   inset
 *   contentWidth="full"
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <div slot="aside">Note that the aside slot can only be used with the <code>inset</code> property and <code>contentWidth="full"</code> <b>OR</b> when no image is provided</div>
 *   <img
 *     slot="media"
 *     src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=2070&auto=format&fit=crop"
 *     alt=""
 *   />
 * </nys-hero>
 * ```
 *
 * @example Aside without inset
 * ```html
 * <nys-hero
 *   preheading="Department of Labor"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started" inverted></nys-button>
 *   <div slot="aside">Note that the aside slot can only be used with the <code>inset</code> property and <code>contentWidth="full"</code> <b>OR</b> when no image is provided</div>
 * </nys-hero>
 * ```
 *
 * @example Surface
 * ```html
 * <nys-hero
 *   variant="surface"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started"></nys-button>
 * </nys-hero>
 * ```
 *
 * @example Surface raised
 * ```html
 * <nys-hero
 *   variant="surfaceRaised"
 *   heading="Find a job in New York"
 *   description="Search openings across the state."
 * >
 *   <nys-button slot="actions" label="Get started"></nys-button>
 * </nys-hero>
 * ```
 */
export class NysHero extends NysElement {
  static styles = unsafeCSS(styles);

  /** Unique identifier. Auto-generated by the shared base if not provided. */
  @property({ type: String, reflect: true }) id = "";

  /**
   * Background color of the content. `theme` uses reversed (light) text.
   * @default "theme"
   */
  @property({ type: String, reflect: true }) variant: HeroVariant = "theme";

  /**
   * Places the content in a panel over a full-width image. Desktop only, and
   * only when an image is slotted.
   */
  @property({ type: Boolean, reflect: true }) inset = false;

  /**
   * Width of the inset panel as a share of the content column: `md` is 50%,
   * `lg` is 75%, and `full` is 100%. Only applies when `inset` is set.
   * @default "md"
   */
  @property({ type: String, reflect: true })
  contentWidth: HeroContentWidth = "md";

  /**
   * Inline side of the content on desktop. Logical, so it follows the text
   * direction. Ignored when `inset` is set with `contentWidth="full"`.
   * @default "start"
   */
  @property({ type: String, reflect: true })
  contentAlign: HeroContentAlign = "start";

  /** Short text shown above the heading. */
  @property({ type: String }) preheading = "";

  /** Main heading of the hero. */
  @property({ type: String }) heading = "";

  /**
   * Semantic level of the heading. A hero usually holds the page title, so it
   * defaults to `h1`.
   * @default "h1"
   */
  @property({ type: String, reflect: true })
  headingLevel: HeadingLevel = "h1";

  /** Supporting text shown below the heading. Plain text only. */
  @property({ type: String }) description = "";

  // Whether the preheading slot has assigned content, so the text block
  // renders for slotted markup as well as for the `preheading` property.
  @state() private _hasPreheadingSlot = false;
  @state() private _hasDefault = false;
  @state() private _hasActions = false;
  @state() private _hasAside = false;
  @state() private _hasMedia = false;

  /**
   * Functions
   * --------------------------------------------------------------------------
   */

  /** Inset only takes effect when there is an image to sit over. */
  private get _isInset() {
    return this.inset && this._hasMedia;
  }

  /**
   * The aside needs the full content width: either there is no image, or the
   * inset panel spans the whole content column.
   */
  private get _showsAside() {
    return !this._hasMedia || (this._isInset && this.contentWidth === "full");
  }

  /** True when a slot has elements or non-whitespace text assigned. */
  private _slotHasContent(e: Event) {
    const slot = e.target as HTMLSlotElement;
    return slot
      .assignedNodes({ flatten: true })
      .some(
        (node) =>
          node.nodeType === Node.ELEMENT_NODE ||
          (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()),
      );
  }

  /**
   * Id of the element holding the preheading, so the heading can reference it
   * with `aria-describedby`. Screen reader users who navigate by heading would
   * otherwise skip the preheading. Text and slot are mutually exclusive.
   */
  private _preheadingId(showPreheadingText: boolean) {
    if (showPreheadingText) return "nys-hero-preheading";
    if (this._hasPreheadingSlot) return "nys-hero-preheading-slot";
    return undefined;
  }

  private _renderHeading(describedBy: string | undefined) {
    if (!this.heading) return nothing;
    const d = describedBy ?? nothing;
    const t = this.heading;
    const headingTag = {
      h1: html`<h1 class="nys-hero__heading" aria-describedby=${d}>${t}</h1>`,
      h2: html`<h2 class="nys-hero__heading" aria-describedby=${d}>${t}</h2>`,
      h3: html`<h3 class="nys-hero__heading" aria-describedby=${d}>${t}</h3>`,
      h4: html`<h4 class="nys-hero__heading" aria-describedby=${d}>${t}</h4>`,
      h5: html`<h5 class="nys-hero__heading" aria-describedby=${d}>${t}</h5>`,
      h6: html`<h6 class="nys-hero__heading" aria-describedby=${d}>${t}</h6>`,
    };
    return headingTag[this.headingLevel] ?? headingTag.h1;
  }

  /**
   * Event Handlers
   * --------------------------------------------------------------------------
   */

  private _handlePreheadingSlotChange(e: Event) {
    this._hasPreheadingSlot = this._slotHasContent(e);
  }

  private _handleDefaultSlotChange(e: Event) {
    this._hasDefault = this._slotHasContent(e);
  }

  private _handleActionsSlotChange(e: Event) {
    this._hasActions = this._slotHasContent(e);
  }

  private _handleAsideSlotChange(e: Event) {
    this._hasAside = this._slotHasContent(e);
  }

  /**
   * Only the first slotted `<img>` is used. It is always decorative, so the
   * author's alt text is replaced. Any other `<img>` is removed from the DOM;
   * other elements are ignored (and hidden by the stylesheet).
   */
  private _handleMediaSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const images = slot
      .assignedElements({ flatten: true })
      .filter((el): el is HTMLImageElement => el instanceof HTMLImageElement);
    const [image, ...extras] = images;

    // Removing extras fires slotchange again; the first image is unchanged.
    extras.forEach((extra) => extra.remove());

    if (image) {
      image.setAttribute("alt", "");
      image.setAttribute("role", "presentation");
    }
    this._hasMedia = !!image;
  }

  render() {
    const showAside = this._showsAside && this._hasAside;
    // Preheading text and slotted preheading content render as separate
    // elements, matching nys-card: slotted content wins over the property.
    const showPreheadingText = !!this.preheading && !this._hasPreheadingSlot;
    const preheadingId = this._preheadingId(showPreheadingText);
    const classes = [
      "nys-hero",
      this._hasMedia ? "nys-hero--has-media" : "",
      this._isInset ? "nys-hero--inset" : "",
      showAside ? "nys-hero--has-aside" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return html`<section class=${classes}>
      <div class="nys-hero__media" ?hidden=${!this._hasMedia}>
        <slot name="media" @slotchange=${this._handleMediaSlotChange}></slot>
      </div>
      <div class="nys-hero__panel">
        <div class="nys-hero__main">
          <div
            class="nys-hero__text"
            ?hidden=${!(
              this._hasPreheadingSlot ||
              this.preheading ||
              this.heading ||
              this.description
            )}
          >
            ${showPreheadingText
              ? html`<p id="nys-hero-preheading" class="nys-hero__preheading">
                  ${this.preheading}
                </p>`
              : nothing}
            <div
              id="nys-hero-preheading-slot"
              class="nys-hero__preheading-slot"
              ?hidden=${!this._hasPreheadingSlot}
            >
              <slot
                name="preheading"
                @slotchange=${this._handlePreheadingSlotChange}
              ></slot>
            </div>
            ${this._renderHeading(preheadingId)}
            ${this.description
              ? html`<p class="nys-hero__description">${this.description}</p>`
              : nothing}
          </div>
          <div class="nys-hero__body" ?hidden=${!this._hasDefault}>
            <slot @slotchange=${this._handleDefaultSlotChange}></slot>
          </div>
          <div class="nys-hero__actions" ?hidden=${!this._hasActions}>
            <slot
              name="actions"
              @slotchange=${this._handleActionsSlotChange}
            ></slot>
          </div>
        </div>
        <div class="nys-hero__aside" ?hidden=${!showAside}>
          <slot name="aside" @slotchange=${this._handleAsideSlotChange}></slot>
        </div>
      </div>
    </section>`;
  }
}

if (!customElements.get("nys-hero")) {
  customElements.define("nys-hero", NysHero);
}
