import { expect, html, fixture } from "@open-wc/testing";
import "../dist/nys-hero.js";
import { NysHero } from "./nys-hero.js";

const $ = (el: NysHero, selector: string) =>
  el.shadowRoot!.querySelector(selector) as HTMLElement | null;

describe("nys-hero", () => {
  it("renders the component", async () => {
    const el = await fixture(html`<nys-hero></nys-hero>`);
    expect(el).to.exist;
  });

  it("generates an id if not provided", async () => {
    const el = await fixture<NysHero>(html`<nys-hero></nys-hero>`);
    await el.updateComplete;
    expect(el.id).to.match(/^nys-hero-\d+-\d+$/);
  });

  it("has the expected defaults", async () => {
    const el = await fixture<NysHero>(html`<nys-hero></nys-hero>`);
    expect(el.variant).to.equal("theme");
    expect(el.inset).to.be.false;
    expect(el.contentWidth).to.equal("md");
    expect(el.contentAlign).to.equal("start");
    expect(el.headingLevel).to.equal("h1");
    expect(el.getAttribute("variant")).to.equal("theme");
    expect(el.getAttribute("contentWidth")).to.equal("md");
    expect(el.getAttribute("contentAlign")).to.equal("start");
  });

  it("renders preheading, heading, and description", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero
        preheading="Department of Labor"
        heading="Find a job"
        description="Search openings."
      ></nys-hero>
    `);
    expect($(el, ".nys-hero__preheading")!.textContent!.trim()).to.equal(
      "Department of Labor",
    );
    expect($(el, "h1.nys-hero__heading")!.textContent).to.equal("Find a job");
    expect($(el, ".nys-hero__description")!.textContent!.trim()).to.equal(
      "Search openings.",
    );
  });

  it("hides the text block when nothing is set", async () => {
    const el = await fixture<NysHero>(html`<nys-hero></nys-hero>`);
    expect($(el, ".nys-hero__text")!.hidden).to.be.true;
    expect($(el, ".nys-hero__preheading")).to.be.null;
    expect($(el, ".nys-hero__heading")).to.be.null;
    expect($(el, ".nys-hero__description")).to.be.null;
  });

  it("renders slotted preheading content in place of the preheading property", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero preheading="Text preheading" heading="Hi">
        <span slot="preheading">Badge</span>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__preheading-slot")!.hidden).to.be.false;
    expect($(el, ".nys-hero__preheading")).to.be.null;
  });

  it("shows the text block when only the preheading slot has content", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero><span slot="preheading">Badge</span></nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__text")!.hidden).to.be.false;
  });

  it("renders the heading at the given level", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hello" headingLevel="h2"></nys-hero>
    `);
    expect($(el, "h2.nys-hero__heading")).to.exist;
    expect($(el, "h1")).to.be.null;
  });

  it("hides slot wrappers until content is slotted", async () => {
    const el = await fixture<NysHero>(html`<nys-hero heading="Hi"></nys-hero>`);
    expect($(el, ".nys-hero__preheading-slot")!.hidden).to.be.true;
    expect($(el, ".nys-hero__body")!.hidden).to.be.true;
    expect($(el, ".nys-hero__actions")!.hidden).to.be.true;
  });

  it("shows slot wrappers when content is slotted", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi">
        <span slot="preheading">Badge</span>
        <p>Body</p>
        <a slot="actions" href="#">Go</a>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__preheading-slot")!.hidden).to.be.false;
    expect($(el, ".nys-hero__body")!.hidden).to.be.false;
    expect($(el, ".nys-hero__actions")!.hidden).to.be.false;
  });

  it("ignores whitespace in the default slot", async () => {
    const el = await fixture<NysHero>(
      html`<nys-hero heading="Hi"> </nys-hero>`,
    );
    await el.updateComplete;
    expect($(el, ".nys-hero__body")!.hidden).to.be.true;
  });

  it("hides the media wrapper until an image is slotted", async () => {
    const el = await fixture<NysHero>(html`<nys-hero heading="Hi"></nys-hero>`);
    expect($(el, ".nys-hero__media")!.hidden).to.be.true;
    expect($(el, ".nys-hero--has-media")).to.be.null;
  });

  it("shows media when an image is slotted", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi"><img slot="media" alt="" /></nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__media")!.hidden).to.be.false;
    expect($(el, ".nys-hero--has-media")).to.exist;
  });

  it("shows the aside when there is no image", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi"><div slot="aside">Aside</div></nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__aside")!.hidden).to.be.false;
  });

  it("hides the aside wrapper until content is slotted", async () => {
    const el = await fixture<NysHero>(html`<nys-hero heading="Hi"></nys-hero>`);
    expect($(el, ".nys-hero__aside")!.hidden).to.be.true;
  });

  it("hides the aside when there is an image and the hero is not inset", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi">
        <img slot="media" alt="" />
        <div slot="aside">Aside</div>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__aside")!.hidden).to.be.true;
  });

  it("hides the aside when inset with a content width other than full", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero inset contentWidth="lg" heading="Hi">
        <img slot="media" alt="" />
        <div slot="aside">Aside</div>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__aside")!.hidden).to.be.true;
  });

  it("shows the aside when inset with a full content width", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero inset contentWidth="full" heading="Hi">
        <img slot="media" alt="" />
        <div slot="aside">Aside</div>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero--inset")).to.exist;
    expect($(el, ".nys-hero__aside")!.hidden).to.be.false;
  });

  it("only applies inset when an image is slotted", async () => {
    const el = await fixture<NysHero>(
      html`<nys-hero inset heading="Hi"></nys-hero>`,
    );
    await el.updateComplete;
    expect($(el, ".nys-hero--inset")).to.be.null;
  });

  it("reflects the variant attribute", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero variant="surfaceRaised"></nys-hero>
    `);
    expect(el.getAttribute("variant")).to.equal("surfaceRaised");
  });

  it("passes the a11y audit", async () => {
    const el = await fixture(html`
      <nys-hero
        preheading="Department of Labor"
        heading="Find a job"
        description="Search openings."
      >
        <a slot="actions" href="#">Get started</a>
        <img slot="media" src="" alt="" />
      </nys-hero>
    `);
    await expect(el).shadowDom.to.be.accessible();
  });
});
