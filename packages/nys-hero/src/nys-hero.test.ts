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
    expect(el.variant).to.equal("default");
    expect(el.background).to.equal("theme");
    expect(el.headingLevel).to.equal("h1");
    expect(el.getAttribute("variant")).to.equal("default");
    expect(el.getAttribute("background")).to.equal("theme");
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

  it("omits text elements that are not set", async () => {
    const el = await fixture<NysHero>(html`<nys-hero></nys-hero>`);
    expect($(el, ".nys-hero__text")).to.be.null;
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
    expect($(el, ".nys-hero__top")!.hidden).to.be.true;
    expect($(el, ".nys-hero__body")!.hidden).to.be.true;
    expect($(el, ".nys-hero__actions")!.hidden).to.be.true;
  });

  it("hides the aside wrapper in the inset variant until content is slotted", async () => {
    const el = await fixture<NysHero>(
      html`<nys-hero variant="inset" heading="Hi"></nys-hero>`,
    );
    expect($(el, ".nys-hero__aside")!.hidden).to.be.true;
  });

  it("does not render the aside in the default variant", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi"><div slot="aside">Aside</div></nys-hero>
    `);
    expect($(el, ".nys-hero__aside")).to.be.null;
  });

  it("shows slot wrappers when content is slotted", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi">
        <div slot="top">Top</div>
        <p>Body</p>
        <a slot="actions" href="#">Go</a>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__top")!.hidden).to.be.false;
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

  it("does not render media in the default variant", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero heading="Hi"><img slot="media" alt="" /></nys-hero>
    `);
    expect($(el, ".nys-hero__media")).to.be.null;
  });

  it("renders media in the image-end variant without an aside", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero variant="image-end" heading="Hi">
        <img slot="media" alt="" />
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__media")!.hidden).to.be.false;
    expect($(el, ".nys-hero--has-media")).to.exist;
    expect($(el, ".nys-hero__aside")).to.be.null;
  });

  it("renders media and aside in the inset variant", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero variant="inset" heading="Hi">
        <img slot="media" alt="" />
        <div slot="aside">Aside</div>
      </nys-hero>
    `);
    await el.updateComplete;
    expect($(el, ".nys-hero__media")!.hidden).to.be.false;
    expect($(el, ".nys-hero__aside")!.hidden).to.be.false;
  });

  it("reflects the background attribute", async () => {
    const el = await fixture<NysHero>(html`
      <nys-hero background="surface-raised"></nys-hero>
    `);
    expect(el.getAttribute("background")).to.equal("surface-raised");
  });

  it("passes the a11y audit", async () => {
    const el = await fixture(html`
      <nys-hero
        variant="image-end"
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
