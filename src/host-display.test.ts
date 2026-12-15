import { expect, fixture, html } from "@open-wc/testing";
import "../packages/nys-accordion/dist/nys-accordion.js";
import "../packages/nys-alert/dist/nys-alert.js";
import "../packages/nys-avatar/dist/nys-avatar.js";
import "../packages/nys-backtotop/dist/nys-backtotop.js";
import "../packages/nys-badge/dist/nys-badge.js";
import "../packages/nys-breadcrumbs/dist/nys-breadcrumbs.js";
import "../packages/nys-button/dist/nys-button.js";
import "../packages/nys-card/dist/nys-card.js";
import "../packages/nys-checkbox/dist/nys-checkbox.js";
import "../packages/nys-combobox/dist/nys-combobox.js";
import "../packages/nys-datepicker/dist/nys-datepicker.js";
import "../packages/nys-divider/dist/nys-divider.js";
import "../packages/nys-dropdownmenu/dist/nys-dropdownmenu.js";
import "../packages/nys-errormessage/dist/nys-errormessage.js";
import "../packages/nys-fileinput/dist/nys-fileinput.js";
import "../packages/nys-globalfooter/dist/nys-globalfooter.js";
import "../packages/nys-globalheader/dist/nys-globalheader.js";
import "../packages/nys-icon/dist/nys-icon.js";
import "../packages/nys-iconlist/dist/nys-iconlist.js";
import "../packages/nys-label/dist/nys-label.js";
import "../packages/nys-modal/dist/nys-modal.js";
import "../packages/nys-onthispage/dist/nys-onthispage.js";
import "../packages/nys-pagination/dist/nys-pagination.js";
import "../packages/nys-processlist/dist/nys-processlist.js";
import "../packages/nys-radiobutton/dist/nys-radiobutton.js";
import "../packages/nys-select/dist/nys-select.js";
import "../packages/nys-skipnav/dist/nys-skipnav.js";
import "../packages/nys-stepper/dist/nys-stepper.js";
import "../packages/nys-tab/dist/nys-tab.js";
import "../packages/nys-table/dist/nys-table.js";
import "../packages/nys-textarea/dist/nys-textarea.js";
import "../packages/nys-textinput/dist/nys-textinput.js";
import "../packages/nys-toggle/dist/nys-toggle.js";
import "../packages/nys-tooltip/dist/nys-tooltip.js";
import "../packages/nys-unavfooter/dist/nys-unavfooter.js";
import "../packages/nys-unavheader/dist/nys-unavheader.js";
import "../packages/nys-verticalnav/dist/nys-verticalnav.js";
import "../packages/nys-video/dist/nys-video.js";

/**
 * Custom elements default to `display: inline`, which ignores vertical margins,
 * so the `nys-margin-*` utilities do nothing on them (#1911). Every host must
 * declare a display, and must still honor the `hidden` attribute, which an
 * author-level `display` would otherwise override.
 *
 * When you add a component, add its tag(s) here. The "is defined" check fails
 * if a tag is listed but never registered.
 */
const TAGS = [
  "nys-accordion",
  "nys-accordionitem",
  "nys-alert",
  "nys-avatar",
  "nys-backtotop",
  "nys-badge",
  "nys-breadcrumbs",
  "nys-button",
  "nys-card",
  "nys-checkbox",
  "nys-checkboxgroup",
  "nys-combobox",
  "nys-datepicker",
  "nys-divider",
  "nys-dropdownmenu",
  "nys-dropdownmenuitem",
  "nys-errormessage",
  "nys-fileinput",
  "nys-fileitem",
  "nys-globalfooter",
  "nys-globalheader",
  "nys-icon",
  "nys-iconlist",
  "nys-iconlistitem",
  "nys-label",
  "nys-modal",
  "nys-onthispage",
  "nys-option",
  "nys-pagination",
  "nys-processlist",
  "nys-processlistitem",
  "nys-radiobutton",
  "nys-radiogroup",
  "nys-select",
  "nys-skipnav",
  "nys-step",
  "nys-stepper",
  "nys-tab",
  "nys-tabgroup",
  "nys-table",
  "nys-tabpanel",
  "nys-textarea",
  "nys-textinput",
  "nys-toggle",
  "nys-tooltip",
  "nys-unavfooter",
  "nys-unavheader",
  "nys-verticalnav",
  "nys-verticalnavgroup",
  "nys-video",
];

/**
 * Hosts that are intentionally left inline, with the reason.
 */
const INLINE_ALLOWLIST: Record<string, string> = {
  "nys-dropdownmenu": "renders a positioned overlay anchored to its trigger",
  "nys-option": "data-only child of nys-select; never rendered in place",
  "nys-tooltip": "renders a fixed-position bubble; host wraps nothing",
};

describe("host display (#1911)", () => {
  let container: HTMLElement;

  beforeEach(async () => {
    container = await fixture<HTMLElement>(html`<div></div>`);
  });

  const mount = async (tag: string, hidden = false) => {
    const el = document.createElement(tag) as HTMLElement & {
      updateComplete?: Promise<unknown>;
    };
    if (hidden) el.setAttribute("hidden", "");
    container.appendChild(el);
    await el.updateComplete;
    return el;
  };

  TAGS.forEach((tag) => {
    describe(tag, () => {
      it("is defined", () => {
        expect(customElements.get(tag), `${tag} is not registered`).to.exist;
      });

      if (INLINE_ALLOWLIST[tag]) return;

      it("does not compute to display: inline", async () => {
        const el = await mount(tag);
        expect(getComputedStyle(el).display).to.not.equal("inline");
      });

      it("computes to display: none when hidden", async () => {
        const el = await mount(tag, true);
        expect(getComputedStyle(el).display).to.equal("none");
      });
    });
  });
});
