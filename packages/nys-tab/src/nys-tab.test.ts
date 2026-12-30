import { expect, html, fixture } from "@open-wc/testing";
import sinon from "sinon";
import "../dist/nys-tab.js";
import { NysTab } from "./nys-tab.js";
import { NysTabgroup } from "./nys-tabgroup.js";
import { NysTabpanel } from "./nys-tabpanel.js";

describe("nys-tab", () => {
  it("renders the component", async () => {
    const el = await fixture(html`<nys-tab></nys-tab>`);
    expect(el).to.exist;
  });

  it("generates an id if not provided", async () => {
    const el = await fixture<NysTab>(html`<nys-tab></nys-tab>`);
    await el.updateComplete;

    expect(el.id).to.not.be.empty;
    expect(el.id).to.match(/^nys-tab-\d+-\d+$/);
  });

  it("nys-tabgroup auto-generates an id in the <tag>-<ts>-<n> format", async () => {
    const el = await fixture<NysTabgroup>(html`<nys-tabgroup></nys-tabgroup>`);
    await el.updateComplete;

    expect(el.id).to.not.be.empty;
    expect(el.id).to.match(/^nys-tabgroup-\d+-\d+$/);
  });

  it("nys-tabpanel auto-generates an id in the <tag>-<ts>-<n> format", async () => {
    const el = await fixture<NysTabpanel>(html`<nys-tabpanel></nys-tabpanel>`);
    await el.updateComplete;

    expect(el.id).to.not.be.empty;
    expect(el.id).to.match(/^nys-tabpanel-\d+-\d+$/);
  });

  it("respects a consumer-supplied id (does not overwrite it)", async () => {
    const el = await fixture<NysTab>(
      html`<nys-tab id="my-custom-tab"></nys-tab>`,
    );
    await el.updateComplete;

    expect(el.id).to.equal("my-custom-tab");
  });

  it("a standalone nys-tab exposes aria-selected (WAI-ARIA Tabs Pattern)", async () => {
    const el = await fixture<NysTab>(html`<nys-tab label="Solo"></nys-tab>`);
    await el.updateComplete;

    // Even outside a tabgroup, role=tab must carry a selected state.
    expect(el.getAttribute("role")).to.equal("tab");
    expect(el.hasAttribute("aria-selected")).to.be.true;
    expect(el.getAttribute("aria-selected")).to.equal("false");
  });

  it("a standalone selected nys-tab reflects aria-selected=true", async () => {
    const el = await fixture<NysTab>(
      html`<nys-tab label="Solo" selected></nys-tab>`,
    );
    await el.updateComplete;

    expect(el.getAttribute("aria-selected")).to.equal("true");
  });

  it("should return the correct tabs and panels from _getTabs and _getPanels", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const panels = (el as any)._getPanels();

    expect(tabs.length).to.equal(3);
    expect(panels.length).to.equal(3);

    expect(tabs[0].getAttribute("label")).to.equal("Tab One");
    expect(tabs[1].getAttribute("label")).to.equal("Tab Two");
    expect(tabs[2].getAttribute("label")).to.equal("Tab Three");

    expect(panels[0].textContent?.trim()).to.equal("Content for Tab One.");
    expect(panels[1].textContent?.trim()).to.equal("Content for Tab Two.");
    expect(panels[2].textContent?.trim()).to.equal("Content for Tab Three.");
  });

  it("sets selected on the first tab if none have selected assigned", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = el.querySelectorAll("nys-tab");
    expect(tabs[0].hasAttribute("selected")).to.be.true;
    expect(tabs[1].hasAttribute("selected")).to.be.false;
    expect(tabs[2].hasAttribute("selected")).to.be.false;
  });

  it("removes selected from extra tabs if more than one has it assigned", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One" selected></nys-tab>
        <nys-tab label="Tab Two" selected></nys-tab>
        <nys-tab label="Tab Three" selected></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = el.querySelectorAll("nys-tab");
    expect(tabs[0].hasAttribute("selected")).to.be.true;
    expect(tabs[1].hasAttribute("selected")).to.be.false;
    expect(tabs[2].hasAttribute("selected")).to.be.false;
  });

  it("focus() on nys-tab dispatches nys-tab-focus", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tab = el.querySelector("nys-tab")! as NysTab;
    await (tab as any).updateComplete;

    let focusFired = false;
    tab.addEventListener("nys-tab-focus", () => {
      focusFired = true;
    });

    tab.focus();

    expect(focusFired).to.be.true;
  });
});

describe("nys-tabgroup light-DOM projection", () => {
  it("keeps tabs and panels in the light DOM (not moved into shadow) and assigns slots", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    // Tabs and panels are still light-DOM children of the group.
    expect(el.querySelectorAll("nys-tab").length).to.equal(2);
    expect(el.querySelectorAll("nys-tabpanel").length).to.equal(2);

    // They are projected via named slots, never removed from the light DOM.
    el.querySelectorAll("nys-tab").forEach((tab) => {
      expect(tab.getAttribute("slot")).to.equal("tab");
    });
    el.querySelectorAll("nys-tabpanel").forEach((panel) => {
      expect(panel.getAttribute("slot")).to.equal("panel");
    });

    // Nothing was appended into the group's shadow containers.
    expect(el.shadowRoot!.querySelector("nys-tab")).to.be.null;
    expect(el.shadowRoot!.querySelector("nys-tabpanel")).to.be.null;
  });

  it("exposes slotted panel content to consumer CSS/JS from the light DOM", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel><a class="deep-link" href="#">Deep link</a></nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    // Slotted content is reachable via a normal light-DOM query — it is not
    // trapped behind a shadow-DOM wrapper on the panel.
    const link = el.querySelector<HTMLAnchorElement>("nys-tabpanel .deep-link");
    expect(link).to.exist;
    expect(link!.textContent).to.equal("Deep link");
  });

  it("supports custom JS driving a form inside a panel via document.querySelector (no shadow root access)", async () => {
    // Mirrors the reported use case: a form inside a tab panel whose fields are
    // read/mutated by page JS and business-rule logic, reached from the light
    // DOM without ever touching a shadow root.
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Details"></nys-tab>
        <nys-tabpanel>
          <form>
            <input name="hasPet" type="checkbox" />
            <input name="petName" type="text" disabled />
          </form>
        </nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    // 1. Fields are reachable from the group's light DOM — no shadowRoot needed.
    const checkbox = el.querySelector<HTMLInputElement>(
      'input[name="hasPet"]',
    )!;
    const petName = el.querySelector<HTMLInputElement>(
      'input[name="petName"]',
    )!;
    expect(checkbox).to.exist;
    expect(petName).to.exist;

    // 2. The form itself is a real light-DOM ancestor of the fields (form
    //    association works — the panel is not a shadow boundary between them).
    const form = el.querySelector("form")!;
    expect(form.contains(checkbox)).to.be.true;
    expect(form.elements.namedItem("hasPet")).to.equal(checkbox);

    // 3. Custom business-rule JS: enable petName only when hasPet is checked.
    checkbox.addEventListener("change", () => {
      petName.disabled = !checkbox.checked;
    });

    // 4. Events dispatched on the field fire the consumer's listener and mutate
    //    a sibling field — the interactivity the shadow wrapper previously blocked.
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event("change"));
    expect(petName.disabled).to.be.false;

    checkbox.checked = false;
    checkbox.dispatchEvent(new Event("change"));
    expect(petName.disabled).to.be.true;

    // 5. Injecting new markup into the panel via JS lands in the light DOM and
    //    is queryable from the group.
    petName.insertAdjacentHTML("afterend", '<span class="js-added">ok</span>');
    expect(el.querySelector("nys-tabpanel .js-added")?.textContent).to.equal(
      "ok",
    );
  });

  it("leaves non-tab/panel children in the default slot untouched", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <p class="footnote">A footnote</p>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const footnote = el.querySelector(".footnote")!;
    expect(footnote).to.exist;
    expect(footnote.hasAttribute("slot")).to.be.false;
  });
});

describe("nys-tab event handling", () => {
  it("should dispatch nys-tab-focus, nys-tab-select, and nys-tab-blur events", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tab = el.querySelector("nys-tab")!;
    await (tab as any).updateComplete;

    let focusFired = false;
    let selectFired = false;
    let blurFired = false;

    tab.addEventListener("nys-tab-focus", () => {
      focusFired = true;
    });
    tab.addEventListener("nys-tab-select", () => {
      selectFired = true;
    });
    tab.addEventListener("nys-tab-blur", () => {
      blurFired = true;
    });

    tab.dispatchEvent(new Event("focus", { bubbles: true, composed: true }));
    expect(focusFired).to.be.true;

    (tab as any)._handleClick();
    expect(selectFired).to.be.true;

    tab.dispatchEvent(new Event("blur", { bubbles: true, composed: true }));
    expect(blurFired).to.be.true;
  });
});

describe("nys-tab keyboard navigation", () => {
  it("ArrowRight moves focus to the next tab, ArrowLeft moves to previous, both wrap around", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const focused: string[] = [];
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    const fireKey = (key: string, tab: HTMLElement) =>
      (el as any)._handleKeydown({
        key,
        composedPath: () => [tab],
        preventDefault: () => {},
      });

    // ArrowRight: 0 → 1
    fireKey("ArrowRight", tabs[0]);
    expect(focused[focused.length - 1]).to.equal(tabs[1].id);

    // ArrowRight: 1 → 2
    fireKey("ArrowRight", tabs[1]);
    expect(focused[focused.length - 1]).to.equal(tabs[2].id);

    // ArrowRight wraps: 2 → 0
    fireKey("ArrowRight", tabs[2]);
    expect(focused[focused.length - 1]).to.equal(tabs[0].id);

    // ArrowLeft wraps: 0 → 2
    fireKey("ArrowLeft", tabs[0]);
    expect(focused[focused.length - 1]).to.equal(tabs[2].id);

    // ArrowLeft: 2 → 1
    fireKey("ArrowLeft", tabs[2]);
    expect(focused[focused.length - 1]).to.equal(tabs[1].id);
  });

  it("ArrowRight skips disabled tabs", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two" disabled></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const focused: string[] = [];
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    // Tab Two is disabled so _getTabs filters it out — ArrowRight from Tab One lands on Tab Three
    (el as any)._handleKeydown({
      key: "ArrowRight",
      composedPath: () => [tabs[0]],
      preventDefault: () => {},
    });

    expect(focused[0]).to.equal(tabs[2].id);
    expect(focused).to.not.include(tabs[1].id);
  });

  it("Home moves focus to the first enabled tab, End to the last", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const focused: string[] = [];
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    // End from the first tab → last tab
    (el as any)._handleKeydown({
      key: "End",
      composedPath: () => [tabs[0]],
      preventDefault: () => {},
    });
    expect(focused[focused.length - 1]).to.equal(tabs[2].id);

    // Home from the last tab → first tab
    (el as any)._handleKeydown({
      key: "Home",
      composedPath: () => [tabs[2]],
      preventDefault: () => {},
    });
    expect(focused[focused.length - 1]).to.equal(tabs[0].id);
  });

  it("Home/End skip disabled tabs", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One" disabled></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three" disabled></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const enabled = (el as any)
      ._getTabs()
      .filter((t: HTMLElement) => !t.hasAttribute("disabled"));
    const allTabs = (el as any)._getTabs();
    const focused: string[] = [];
    allTabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    // Only Tab Two is enabled; Home and End both resolve to it.
    (el as any)._handleKeydown({
      key: "End",
      composedPath: () => [enabled[0]],
      preventDefault: () => {},
    });
    (el as any)._handleKeydown({
      key: "Home",
      composedPath: () => [enabled[0]],
      preventDefault: () => {},
    });
    // No navigation away from the single enabled tab; no disabled id focused.
    expect(focused).to.not.include(allTabs[0].id);
    expect(focused).to.not.include(allTabs[2].id);
  });

  it("calls preventDefault for handled navigation keys", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => {};
    });

    for (const key of ["ArrowRight", "ArrowLeft", "Home", "End"]) {
      let prevented = false;
      (el as any)._handleKeydown({
        key,
        composedPath: () => [tabs[0]],
        preventDefault: () => {
          prevented = true;
        },
      });
      expect(prevented, `preventDefault for ${key}`).to.be.true;
    }
  });

  it("does not call preventDefault for unhandled keys", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    let prevented = false;
    (el as any)._handleKeydown({
      key: "ArrowUp",
      composedPath: () => [tabs[0]],
      preventDefault: () => {
        prevented = true;
      },
    });
    expect(prevented).to.be.false;
  });

  it("does not listen to up and down arrows", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const focused: string[] = [];
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    // ArrowUp does nothing
    (el as any)._handleKeydown({
      key: "ArrowUp",
      composedPath: () => [tabs[0]],
      preventDefault: () => {},
    });
    expect(focused).to.be.empty;
  });

  it("can be clicked via enter or space", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const focused: string[] = [];
    tabs.forEach((tab: HTMLElement) => {
      tab.focus = () => focused.push(tab.id);
    });

    // Pressing Enter on Tab should select it
    let selectFired = false;
    tabs[0].addEventListener("nys-tab-select", () => {
      selectFired = true;
    });
    (tabs[0] as any)._onKeydown(new KeyboardEvent("keydown", { key: "Enter" }));
    expect(selectFired).to.be.true;

    // Pressing Space on Tab should select it
    selectFired = false;
    (tabs[0] as any)._onKeydown(new KeyboardEvent("keydown", { key: " " }));
    expect(selectFired).to.be.true;
  });
});

describe("nys-tabgroup text direction", () => {
  const tabFixture = async (dir: "ltr" | "rtl", width = "600px") => {
    const wrapper = await fixture<HTMLElement>(html`
      <div dir=${dir} style="width: ${width}">
        <nys-tabgroup>
          <nys-tab label="A fairly long first tab"></nys-tab>
          <nys-tab label="A fairly long second tab"></nys-tab>
          <nys-tab label="A fairly long third tab"></nys-tab>
          <nys-tabpanel>One</nys-tabpanel>
          <nys-tabpanel>Two</nys-tabpanel>
          <nys-tabpanel>Three</nys-tabpanel>
        </nys-tabgroup>
      </div>
    `);
    const el = wrapper.querySelector<NysTabgroup>("nys-tabgroup")!;
    await el.updateComplete;
    const tabs = Array.from(el.querySelectorAll<HTMLElement>("nys-tab"));
    const strip = el.shadowRoot!.querySelector<HTMLElement>(
      ".nys-tabgroup__tabs",
    )!;
    return { el, tabs, strip };
  };

  const press = (tab: HTMLElement, key: string) =>
    tab.dispatchEvent(
      new KeyboardEvent("keydown", {
        key,
        bubbles: true,
        composed: true,
        cancelable: true,
      }),
    );

  const focusedLabel = () => document.activeElement?.getAttribute("label");

  const left = (tab: HTMLElement) => tab.getBoundingClientRect().left;

  (["ltr", "rtl"] as const).forEach((dir) => {
    it(`moves focus towards the arrow that was pressed in ${dir}`, async () => {
      const { tabs } = await tabFixture(dir);
      const [first, second, third] = tabs;
      const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";

      // The second tab is on the side the forward arrow points to
      expect(left(second) > left(first)).to.equal(dir === "ltr");

      first.focus();
      press(first, forward);
      expect(focusedLabel()).to.equal("A fairly long second tab");
      press(second, back);
      expect(focusedLabel()).to.equal("A fairly long first tab");

      // Both ends wrap
      press(first, back);
      expect(focusedLabel()).to.equal("A fairly long third tab");
      press(third, forward);
      expect(focusedLabel()).to.equal("A fairly long first tab");

      // Home and End follow tab order in either direction
      press(first, "End");
      expect(focusedLabel()).to.equal("A fairly long third tab");
      press(third, "Home");
      expect(focusedLabel()).to.equal("A fairly long first tab");
    });

    it(`shows the scroll shadow on the side with hidden tabs in ${dir}`, async () => {
      const { el, strip } = await tabFixture(dir, "200px");
      const max = strip.scrollWidth - strip.clientWidth;
      expect(max).to.be.greaterThan(0);

      const sign = dir === "rtl" ? -1 : 1;
      const startSide = dir === "rtl" ? "right" : "left";
      const endSide = dir === "rtl" ? "left" : "right";
      const visible = (side: string) =>
        el
          .shadowRoot!.querySelector(`.scroll-shadow--${side}`)!
          .classList.contains("is-visible");
      const scrollTo = (distance: number) => {
        strip.scrollLeft = sign * distance;
        strip.dispatchEvent(new Event("scroll"));
      };

      scrollTo(0);
      expect(visible(startSide)).to.be.false;
      expect(visible(endSide)).to.be.true;

      scrollTo(Math.floor(max / 2));
      expect(visible(startSide)).to.be.true;
      expect(visible(endSide)).to.be.true;

      scrollTo(max);
      expect(visible(startSide)).to.be.true;
      expect(visible(endSide)).to.be.false;
    });

    it(`scrolls towards the last tab on wheel down in ${dir}`, async () => {
      const { strip } = await tabFixture(dir, "200px");
      const wheel = (deltaY: number) =>
        strip.dispatchEvent(new WheelEvent("wheel", { deltaY }));

      strip.scrollLeft = 0;
      wheel(40);
      expect(strip.scrollLeft).to.equal(dir === "rtl" ? -40 : 40);
      wheel(-40);
      expect(strip.scrollLeft).to.be.closeTo(0, 0.5);
    });
  });
});

describe("nys-tabgroup disconnect cleanup", () => {
  it("removes scroll and wheel listeners from the tab strip on disconnect", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabsEl = el.shadowRoot!.querySelector(".nys-tabgroup__tabs")!;
    const spy = sinon.spy(tabsEl, "removeEventListener");

    el.remove();

    const removedScroll = (spy.args as [string, EventListener][]).some(
      ([event]) => event === "scroll",
    );
    const removedWheel = (spy.args as [string, EventListener][]).some(
      ([event]) => event === "wheel",
    );

    expect(removedScroll).to.be.true;
    expect(removedWheel).to.be.true;

    spy.restore();
  });

  it("disconnects the ResizeObserver on disconnect", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const observer = (el as any)._resizeObserver as ResizeObserver | undefined;
    expect(observer).to.exist;

    const spy = sinon.spy(observer!, "disconnect");
    el.remove();

    expect(spy.calledOnce).to.be.true;
  });
});

describe("nys-tab a11y", () => {
  it("passes the a11y audit", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="My Label"></nys-tab>
        <nys-tabpanel>Content for My Label.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tab = el.querySelector("nys-tab")!;
    const tabPanel = el.querySelector("nys-tabpanel")!;
    await expect(tab).shadowDom.to.be.accessible();
    await expect(tabPanel).shadowDom.to.be.accessible();
  });

  it("has role=tab on nys-tab and role=tabpanel on nys-tabpanel", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="My Label"></nys-tab>
        <nys-tabpanel>Content for My Label.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tab = el.querySelector("nys-tab")!;
    const tabPanel = el.querySelector("nys-tabpanel")!;
    expect(tab.getAttribute("role")).to.equal("tab");
    expect(tabPanel.getAttribute("role")).to.equal("tabpanel");
  });

  it("has role=tablist on the tab container", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="My Label"></nys-tab>
        <nys-tabpanel>Content for My Label.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabContainer = el.shadowRoot!.querySelector(".nys-tabgroup__tabs")!;
    expect(tabContainer.getAttribute("role")).to.equal("tablist");
  });

  it("sets aria-orientation=horizontal on the tablist", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="My Label"></nys-tab>
        <nys-tabpanel>Content for My Label.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabContainer = el.shadowRoot!.querySelector(".nys-tabgroup__tabs")!;
    expect(tabContainer.getAttribute("aria-orientation")).to.equal(
      "horizontal",
    );
  });

  it("sets aria-labelledby on each panel pointing to its paired tab's id", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup>
        <nys-tab label="Tab One"></nys-tab>
        <nys-tab label="Tab Two"></nys-tab>
        <nys-tab label="Tab Three"></nys-tab>
        <nys-tabpanel>Content for Tab One.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Two.</nys-tabpanel>
        <nys-tabpanel>Content for Tab Three.</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const panels = (el as any)._getPanels();

    panels.forEach((panel: HTMLElement, i: number) => {
      expect(panel.getAttribute("aria-labelledby")).to.equal(tabs[i].id);
    });
  });

  it("pairs panels with tabs via explicit aria-labelledby references, ignoring DOM order", async () => {
    const el = await fixture<NysTabgroup>(html`
      <nys-tabgroup id="explicit-ordering">
        <nys-tab label="1st Tab" id="tab-1"></nys-tab>
        <nys-tab label="2nd Tab" id="tab-2"></nys-tab>
        <nys-tab label="3rd Tab" id="tab-3"></nys-tab>
        <nys-tabpanel aria-labelledby="tab-2">Content for tab 2</nys-tabpanel>
        <nys-tabpanel aria-labelledby="tab-3">Content for tab 3</nys-tabpanel>
        <nys-tabpanel aria-labelledby="tab-1">Content for tab 1</nys-tabpanel>
      </nys-tabgroup>
    `);
    await el.updateComplete;

    const tabs = (el as any)._getTabs();
    const panels = (el as any)._getPanels();

    expect(tabs[0].id).to.equal("tab-1");
    expect(tabs[1].id).to.equal("tab-2");
    expect(tabs[2].id).to.equal("tab-3");

    expect(panels[0].textContent?.trim()).to.equal("Content for tab 1");
    expect(panels[1].textContent?.trim()).to.equal("Content for tab 2");
    expect(panels[2].textContent?.trim()).to.equal("Content for tab 3");

    expect(panels[0].getAttribute("aria-labelledby")).to.equal("tab-1");
    expect(panels[1].getAttribute("aria-labelledby")).to.equal("tab-2");
    expect(panels[2].getAttribute("aria-labelledby")).to.equal("tab-3");
  });
});
