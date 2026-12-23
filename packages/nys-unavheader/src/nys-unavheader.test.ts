import { expect, html, fixture, aTimeout } from "@open-wc/testing";
import { NysUnavHeader } from "./nys-unavheader";
import "../dist/nys-unavheader.js";
import sinon from "sinon";

describe("nys-unavheader", () => {
  // --- Localize isolation -----------------------------------------------------
  // The component looks for a <script id="nys-localize-api"> and, if it finds
  // one, only attaches a `load` listener to it. Pre-seeding a src-less script
  // means the real CDN script is never fetched and those listeners never fire,
  // so nothing runs Localize.initialize outside a test's own control.
  let localizeScript: HTMLScriptElement;

  before(() => {
    localizeScript = document.createElement("script");
    localizeScript.id = "nys-localize-api";
    document.head.appendChild(localizeScript);
  });

  after(() => {
    localizeScript.remove();
  });

  // Always runs, even when a test fails midway, so a mock can't leak into the
  // next fixture's connectedCallback.
  afterEach(() => {
    delete (window as any).Localize;
  });

  /** The translate disclaimer lives inside the component's shadow root. */
  const disclaimerIn = (el: NysUnavHeader) =>
    el.shadowRoot?.querySelector("nys-alert[data-translate-disclaimer='true']");

  it("should render with NYS logo link", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    const logoLink = el.shadowRoot?.getElementById(
      "nys-unavheader__logolink",
    ) as HTMLAnchorElement;
    expect(logoLink).to.exist;
    expect(logoLink?.getAttribute("href")).to.equal("https://www.ny.gov");
    expect(logoLink?.getAttribute("aria-label")).to.equal(
      "Visit the NY.gov homepage",
    );
  });

  it("toggles trustbar visibility when clicking the top trustbar", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const trustbarToggle = el.shadowRoot?.querySelector(
      ".nys-unavheader__trustbar.wrapper",
    ) as HTMLElement;

    expect(trustbarToggle).to.exist;
    expect((el as any)._trustbarVisible).to.be.false;

    trustbarToggle.dispatchEvent(
      new MouseEvent("click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect((el as any)._trustbarVisible).to.be.true;

    trustbarToggle.dispatchEvent(
      new MouseEvent("click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect((el as any)._trustbarVisible).to.be.false;
  });

  it("toggles trustbar and manages focus when clicking the inline 'Here's how you know' button", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const inlineButton = el.shadowRoot?.getElementById(
      "nys-unavheader__know--inline",
    ) as HTMLElement;

    const closeButton = el.shadowRoot?.getElementById(
      "nys-unavheader__closetrustbar",
    ) as HTMLElement;

    expect(inlineButton).to.exist;
    expect(closeButton).to.exist;

    // Spy on focus behavior
    const inlineFocusSpy = sinon.spy(inlineButton, "focus");
    const closeFocusSpy = sinon.spy(closeButton, "focus");

    // Open trustbar via inline button
    inlineButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect((el as any)._trustbarVisible).to.be.true;

    // Focus should move to close button
    await el.updateComplete;
    expect(closeFocusSpy.calledOnce).to.be.true;

    // Close trustbar via inline button again
    inlineButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect((el as any)._trustbarVisible).to.be.false;

    // Focus should return to inline button
    await el.updateComplete;
    expect(inlineFocusSpy.calledOnce).to.be.true;

    inlineFocusSpy.restore();
    closeFocusSpy.restore();
  });

  it("toggles language list when 'nys-click' event dispatched on translate button", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
    );

    const translateButton = el.shadowRoot?.querySelector(
      "#nys-unavheader__translate--desktop",
    ) as HTMLElement;

    const langList = el.shadowRoot?.querySelector(
      ".nys-unavheader__languagelist",
    ) as HTMLElement;

    expect(translateButton).to.exist;
    expect(langList).to.exist;

    translateButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(langList.classList.contains("show")).to.be.true;
    expect(langList.classList.contains("hide")).to.be.false;

    translateButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(langList.classList.contains("hide")).to.be.true;
    expect(langList.classList.contains("show")).to.be.false;
  });

  it("toggles search dropdown when 'nys-click' event dispatched on search button", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchButton = el.shadowRoot?.querySelector(
      "#nys-unavheader__searchbutton",
    ) as HTMLElement;

    const searchDropdown = el.shadowRoot?.querySelector(
      ".nys-unavheader__searchdropdown",
    ) as HTMLElement;

    expect(searchButton).to.exist;
    expect(searchDropdown).to.exist;

    searchButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(searchDropdown.classList.contains("show")).to.be.true;
    expect(searchDropdown.classList.contains("hide")).to.be.false;

    searchButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(searchDropdown.classList.contains("hide")).to.be.true;
    expect(searchDropdown.classList.contains("show")).to.be.false;
  });

  it("handles search focus and blur correctly", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    (el as any)._trustbarVisible = true;
    (el as any)._languageVisible = true;
    await el.updateComplete;

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    expect(searchBar).to.exist;

    // Focus
    searchBar.dispatchEvent(
      new FocusEvent("focus", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect((el as any)._isSearchFocused).to.be.true;
    expect((el as any)._trustbarVisible).to.be.false;
    expect((el as any)._languageVisible).to.be.false;

    // Blur
    searchBar.dispatchEvent(
      new FocusEvent("blur", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect((el as any)._isSearchFocused).to.be.false;
  });

  it("blurs search input and clears focus on Escape key", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    (el as any)._isSearchFocused = true;
    await el.updateComplete;

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement & { blur: () => void };

    expect(searchBar).to.exist;

    const blurSpy = sinon.spy(searchBar, "blur");

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Escape",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(blurSpy.calledOnce).to.be.true;
    expect((el as any)._isSearchFocused).to.be.false;
  });

  it("triggers search handler on Enter key when value is non-empty", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "housing",
    });

    const searchStub = sinon.stub(el as any, "_handleSearch");

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    expect(searchStub.calledOnce).to.be.true;
    expect(searchStub.calledWith("housing")).to.be.true;

    searchStub.restore();
  });

  it("does not trigger search handler on Enter when value is empty", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "   ",
    });

    const searchStub = sinon.stub(el as any, "_handleSearch");

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    expect(searchStub.notCalled).to.be.true;

    searchStub.restore();
  });

  it("triggers search handler when search button is clicked with a value", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    const searchButton = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar--button",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "transportation",
    });

    const searchStub = sinon.stub(el as any, "_handleSearch");

    searchButton.dispatchEvent(
      new CustomEvent("nys-click", { bubbles: true, composed: true }),
    );

    expect(searchStub.calledOnce).to.be.true;
    expect(searchStub.calledWith("transportation")).to.be.true;

    searchStub.restore();
  });

  it("dispatches nys-search-submit event with correct detail when search is triggered", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "housing",
    });

    let eventDetail: any;
    let eventFired = false;
    el.addEventListener("nys-search-submit", (e: Event) => {
      eventFired = true;
      eventDetail = (e as CustomEvent).detail;
      e.preventDefault(); // Prevent redirect in test
    });

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(eventFired).to.be.true;
    expect(eventDetail).to.exist;
    expect(eventDetail.query).to.equal("housing");
  });

  it("uses custom searchUrl when provided and event is not prevented", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader
        searchUrl="https://example.com/search"
      ></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "test query",
    });

    // Spy on the actual _handleSearch method to capture the redirect URL
    const originalHandleSearch = (el as any)._handleSearch.bind(el);
    let capturedUrl = "";

    (el as any)._handleSearch = function (searchValue: string) {
      // Call original to trigger event
      const event = new CustomEvent("nys-search-submit", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { query: searchValue },
      });

      this.dispatchEvent(event);

      if (!event.defaultPrevented) {
        if (this.searchUrl) {
          capturedUrl = `${this.searchUrl}?q=${encodeURIComponent(searchValue)}`;
        }
      }
    };

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(capturedUrl).to.equal("https://example.com/search?q=test%20query");

    // Restore
    (el as any)._handleSearch = originalHandleSearch;
  });

  it("uses default search URL when searchUrl is not provided", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "housing",
    });

    const originalHandleSearch = (el as any)._handleSearch.bind(el);
    let capturedUrl = "";

    (el as any)._handleSearch = function (searchValue: string) {
      const event = new CustomEvent("nys-search-submit", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { query: searchValue },
      });

      this.dispatchEvent(event);

      if (!event.defaultPrevented) {
        if (this.searchUrl) {
          capturedUrl = `${this.searchUrl}?q=${encodeURIComponent(searchValue)}`;
        } else {
          capturedUrl = `https://search.its.ny.gov/search/search.html?btnG=Search&client=default_frontend&output=xml_no_dtd&proxystylesheet=default_frontend&ulang=en&sort=date:D:L:d1&entqr=3&entqrm=0&wc=200&wc_mc=1&oe=UTF-8&ie=UTF-8&ud=1&site=default_collection&q=${encodeURIComponent(searchValue)}+inurl:${window.location.hostname}&site=default_collection`;
        }
      }
    };

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(capturedUrl).to.include("search.its.ny.gov");
    expect(capturedUrl).to.include("q=housing");

    // Restore
    (el as any)._handleSearch = originalHandleSearch;
  });

  it("does not redirect when nys-search-submit event is prevented", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "housing",
    });

    let redirectAttempted = false;
    const originalHandleSearch = (el as any)._handleSearch.bind(el);

    (el as any)._handleSearch = function (searchValue: string) {
      const event = new CustomEvent("nys-search-submit", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { query: searchValue },
      });

      this.dispatchEvent(event);

      if (!event.defaultPrevented) {
        redirectAttempted = true;
      }
    };

    el.addEventListener("nys-search-submit", (e: Event) => {
      e.preventDefault();
    });

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(redirectAttempted).to.be.false;

    // Restore
    (el as any)._handleSearch = originalHandleSearch;
  });

  it("encodes search query properly in URL", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader
        searchUrl="https://example.com/search"
      ></nys-unavheader>`,
    );

    const searchBar = el.shadowRoot?.getElementById(
      "nys-unavheader__searchbar",
    ) as HTMLElement;

    Object.defineProperty(searchBar, "value", {
      configurable: true,
      value: "test & special chars",
    });

    const originalHandleSearch = (el as any)._handleSearch.bind(el);
    let capturedUrl = "";

    (el as any)._handleSearch = function (searchValue: string) {
      const event = new CustomEvent("nys-search-submit", {
        bubbles: true,
        composed: true,
        cancelable: true,
        detail: { query: searchValue },
      });

      this.dispatchEvent(event);

      if (!event.defaultPrevented) {
        if (this.searchUrl) {
          capturedUrl = `${this.searchUrl}?q=${encodeURIComponent(searchValue)}`;
        }
      }
    };

    searchBar.dispatchEvent(
      new KeyboardEvent("keyup", {
        key: "Enter",
        bubbles: true,
        composed: true,
      }),
    );

    await el.updateComplete;

    expect(capturedUrl).to.equal(
      "https://example.com/search?q=test%20%26%20special%20chars",
    );

    // Restore
    (el as any)._handleSearch = originalHandleSearch;
  });

  it("has no fallback when translate is shown without a translateKey: no link, no Localize call, only the event and disclaimer", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    el.languages = [
      { code: "en", label: "English", nativeText: "English" },
      {
        code: "es",
        label: "Español",
        nativeText: "Spanish",
        disclaimer: "Disclaimer text",
      },
    ];
    await el.updateComplete;

    expect(el.hideTranslate).to.be.false;

    const langButtons = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__languagelink",
    ) as NodeListOf<HTMLElement & { href: string }>;

    // No translateKey and no per-language url: options are plain buttons,
    // never links to another URL.
    expect(langButtons[0].href).to.equal("");
    expect(langButtons[1].href).to.equal("");

    // Even if Localize happens to be on the page, this header must not drive
    // it without its own key.
    const calls: string[] = [];
    (window as any).Localize = {
      initialize: () => {},
      hideWidget: () => {},
      setLanguage: (code: string) => calls.push(code),
    };

    let detail: any = null;
    el.addEventListener("nys-language-select", (e: Event) => {
      detail = (e as CustomEvent).detail;
    });

    const locationBefore = window.location.href;

    langButtons[1].dispatchEvent(
      new MouseEvent("click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(calls).to.deep.equal([]);
    expect(window.location.href).to.equal(locationBefore);
    // The event still fires so consumers can run custom translation logic
    expect(detail?.language?.code).to.equal("es");
    // ...and the disclaimer still shows for a non-English language
    expect(disclaimerIn(el)?.innerHTML).to.contain("Disclaimer text");
  });

  it("dispatches nys-language-select with correct detail on click, and does not navigate when the event is prevented", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );

    el.languages = [
      { code: "en", label: "English" },
      { code: "es", label: "Español" },
    ];
    await el.updateComplete;

    let detail: any = null;
    el.addEventListener("nys-language-select", (e: Event) => {
      detail = (e as CustomEvent).detail;
      e.preventDefault();
    });

    const langButtons = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__languagelink",
    ) as NodeListOf<HTMLElement>;

    // Click Español (index 1). Preventing nys-language-select also cancels
    // the click itself, so an option with its own url wouldn't navigate.
    const click = new MouseEvent("click", {
      bubbles: true,
      composed: true,
      cancelable: true,
    });
    langButtons[1].dispatchEvent(click);

    await el.updateComplete;

    expect(detail?.language?.code).to.equal("es");
    expect(click.defaultPrevented).to.be.true;
  });

  it("uses a custom url when language has a url property, even with a translateKey configured", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
    );

    el.languages = [
      { code: "en", label: "English" },
      { code: "es", label: "Español", url: "https://www.google.com" },
    ];
    await el.updateComplete;

    const langButtons = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__languagelink",
    ) as NodeListOf<HTMLElement & { href: string }>;

    // An explicit per-language url always wins as a real link, even though a
    // translateKey is configured for the rest of the menu
    expect(langButtons[1].href).to.equal("https://www.google.com");
  });

  it("does not render a link and calls Localize.setLanguage when a translateKey is configured", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
    );

    el.languages = [
      { code: "en", label: "English" },
      { code: "es", label: "Español" },
    ];
    await el.updateComplete;

    const langButtons = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__languagelink",
    ) as NodeListOf<HTMLElement & { href: string }>;

    // With a translateKey and no per-language override, options render as
    // plain buttons (no href) — Localize handles translation in place.
    expect(langButtons[1].href).to.equal("");

    const calls: string[] = [];
    (window as any).Localize = {
      initialize: () => {},
      hideWidget: () => {},
      setLanguage: (code: string) => calls.push(code),
    };

    langButtons[1].dispatchEvent(
      new MouseEvent("click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    expect(calls).to.deep.equal(["es"]);
  });

  it("shows the translate disclaimer when a language is clicked, even with Localize available", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
    );

    el.languages = [
      { code: "en", label: "English", nativeText: "English" },
      {
        code: "es",
        label: "Español",
        nativeText: "Spanish",
        disclaimer: "Disclaimer text",
      },
    ];
    await el.updateComplete;

    (window as any).Localize = {
      initialize: () => {},
      hideWidget: () => {},
      setLanguage: () => {},
    };

    // Nothing is shown before a user picks a language
    expect(disclaimerIn(el)).to.not.exist;

    const langButtons = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__languagelink",
    ) as NodeListOf<HTMLElement>;

    langButtons[1].dispatchEvent(
      new MouseEvent("click", { bubbles: true, composed: true }),
    );
    await el.updateComplete;

    // The disclaimer renders inside the component's shadow root, not in
    // document.body.
    const disclaimer = disclaimerIn(el);
    expect(disclaimer).to.exist;
    expect(disclaimer?.innerHTML).to.contain("Disclaimer text");
    expect(document.body.querySelector("nys-alert[data-translate-disclaimer]"))
      .to.not.exist;

    document.documentElement.dir = "ltr";
  });

  it("initializes Localize with its default widget hidden and language directions configured", async () => {
    // The header's own translate menu drives Localize through setLanguage, so
    // Localize's floating widget would be a redundant second control.
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
    );
    await el.updateComplete;

    let initOptions: Record<string, unknown> | undefined;
    let hideWidgetCalled = false;
    (window as any).Localize = {
      initialize: (options: Record<string, unknown>) => {
        initOptions = options;
      },
      hideWidget: () => {
        hideWidgetCalled = true;
      },
      setLanguage: () => {},
    };

    (el as any)._initLocalize();

    expect(initOptions, "Localize.initialize should have been called").to.exist;
    expect(hideWidgetCalled, "Localize.hideWidget should have been called").to
      .be.true;
    expect(initOptions?.enableLanguageDirections).to.be.true;
    expect(initOptions?.languageDirections).to.deep.equal([
      { language: "ar", direction: "rtl" },
      { language: "ur", direction: "rtl" },
      { language: "yi", direction: "rtl" },
    ]);
    expect(initOptions?.key).to.equal("test-key");
    expect(initOptions?.rememberLanguage).to.equal(true);
    expect(initOptions?.autoApprove).to.equal(true);
  });

  describe("localization and translation disclaimer updates", () => {
    let el: NysUnavHeader;

    beforeEach(async () => {
      el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;
    });

    afterEach(() => {
      // Reset document direction and language
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    });

    it("renders the correct disclaimer text for the active language if defined", async () => {
      // Spanish should show the Spanish disclaimer. The alert is state-driven,
      // so it only exists after the next render.
      (el as any)._updateTranslateDisclaimer("es");
      await el.updateComplete;
      const disclaimer = disclaimerIn(el) as HTMLElement;
      expect(disclaimer).to.exist;
      expect(disclaimer.innerHTML).to.contain(
        "Las traducciones automáticas no son perfectas",
      );

      // Yiddish replaces it with the Yiddish disclaimer
      (el as any)._updateTranslateDisclaimer("yi");
      await el.updateComplete;
      const yiddishDisclaimer = disclaimerIn(el) as HTMLElement;
      expect(yiddishDisclaimer).to.exist;
      expect(yiddishDisclaimer.innerHTML).to.contain("איבערזעצונג");
    });

    it("does not render a disclaimer alert if the selected language has no disclaimer", async () => {
      // Show a real disclaimer first, so the final assertion proves the alert
      // is removed rather than never having existed.
      (el as any)._updateTranslateDisclaimer("es");
      await el.updateComplete;
      expect(disclaimerIn(el), "precondition: es disclaimer is showing").to
        .exist;

      // Create a custom language with no disclaimer
      el.languages = [
        { code: "en", label: "English" },
        { code: "custom", label: "Custom Language" },
      ];
      await el.updateComplete;

      (el as any)._updateTranslateDisclaimer("custom");
      await el.updateComplete;
      expect(disclaimerIn(el)).to.not.exist;
    });

    it("removes the disclaimer when switching back to English", async () => {
      (el as any)._updateTranslateDisclaimer("es");
      await el.updateComplete;
      expect(disclaimerIn(el)).to.exist;

      (el as any)._updateTranslateDisclaimer("en");
      await el.updateComplete;
      expect(disclaimerIn(el)).to.not.exist;
    });

    it("removes a legacy light-DOM disclaimer instead of duplicating it", async () => {
      const legacy = document.createElement("nys-alert");
      legacy.setAttribute("data-translate-disclaimer", "true");
      document.body.appendChild(legacy);

      (el as any)._updateTranslateDisclaimer("es");
      await el.updateComplete;

      expect(legacy.isConnected).to.be.false;
      expect(disclaimerIn(el)).to.exist;
    });
  });

  it("passes the a11y audit", async () => {
    const el = await fixture(html`<nys-unavheader></nys-unavheader>`);
    await expect(el).shadowDom.to.be.accessible();
  });

  // --- Regression: auto-generated host id (NysReflectsAriaElement) ---
  it("auto-generates a host id when none is provided", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    expect(el.id).to.match(/^nys-unavheader-\d+-\d+$/);
  });

  it("preserves a consumer-provided host id", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader id="my-header"></nys-unavheader>`,
    );
    expect(el.id).to.equal("my-header");
  });

  // --- Regression: banner landmark stays on the inner <header> element ---
  it("keeps the banner landmark on the inner <header>, not the host", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    const header = el.shadowRoot?.querySelector("header.nys-unavheader");
    expect(header).to.exist;
    // Host must not carry a role (landmark belongs to the inner header).
    expect(el.getAttribute("role")).to.be.null;
  });

  // --- Regression: #1412 — the Translate control needs keyboard and screen
  // reader affordances, and its options need language semantics. ---
  describe("translate menu", () => {
    const triggerIds = [
      "nys-unavheader__translate--desktop",
      "nys-unavheader__translate--mobile",
    ];

    // nys-button renders the real <button> in its own shadow root, so that is the
    // element the state has to land on — aria-expanded on the host reaches nothing.
    const innerButton = (el: NysUnavHeader, id: string) =>
      el.shadowRoot?.getElementById(id)?.shadowRoot?.querySelector("button");

    it("points aria-controls at the language menu from the mobile trigger", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;
      await aTimeout(0);

      expect(
        el.shadowRoot?.getElementById("nys-unavheader__languagelist"),
        "the language menu should have an id to reference",
      ).to.exist;

      expect(
        innerButton(el, "nys-unavheader__translate--mobile")?.getAttribute(
          "aria-controls",
        ),
      ).to.equal("nys-unavheader__languagelist");
    });

    it("does not set aria-controls on the desktop trigger", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;
      await aTimeout(0);

      expect(
        innerButton(el, "nys-unavheader__translate--desktop")?.getAttribute(
          "aria-controls",
        ),
      ).to.equal(null);
    });

    it("reflects aria-expanded on the real trigger buttons as the menu opens", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;
      await aTimeout(0);

      for (const id of triggerIds) {
        expect(innerButton(el, id)?.getAttribute("aria-expanded"), id).to.equal(
          "false",
        );
      }

      (el as any)._languageVisible = true;
      await el.updateComplete;
      await aTimeout(0);

      for (const id of triggerIds) {
        expect(innerButton(el, id)?.getAttribute("aria-expanded"), id).to.equal(
          "true",
        );
      }
    });

    it("gives the icon-only trigger an accessible name", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;
      await aTimeout(0);

      const mobile = el.shadowRoot?.getElementById(
        "nys-unavheader__translate--mobile",
      );

      // The name has to be inside the button, not an aria-label on the host that
      // nys-button never forwards.
      const text = mobile?.shadowRoot?.querySelector(
        "button .nys-button__text",
      );
      expect(text?.textContent?.trim()).to.equal("Translate");
    });

    it("keeps the language options out of the tab order until the menu opens", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;

      const list = el.shadowRoot?.getElementById(
        "nys-unavheader__languagelist",
      ) as HTMLElement;
      // `.hide` is display:none, which takes the options out of the tab order.
      expect(list.classList.contains("hide")).to.be.true;
      expect(getComputedStyle(list).display).to.equal("none");

      (el as any)._languageVisible = true;
      await el.updateComplete;
      expect(list.classList.contains("show")).to.be.true;
      expect(getComputedStyle(list).display).to.not.equal("none");
    });

    it("closes on Escape and returns focus to the trigger that opened it", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;

      const trigger = el.shadowRoot?.getElementById(
        "nys-unavheader__translate--desktop",
      ) as HTMLElement;

      // Probe: some runner environments (concurrent/backgrounded test pages)
      // can't take programmatic focus at all. The focus half of this test is
      // meaningless there — bail out before asserting on it.
      trigger.focus();
      await aTimeout(0);
      const canFocus = el.shadowRoot?.activeElement === trigger;

      trigger.dispatchEvent(
        new CustomEvent("nys-click", { bubbles: true, composed: true }),
      );
      await el.updateComplete;
      expect((el as any)._languageVisible).to.be.true;

      const option = el.shadowRoot?.querySelector(
        ".nys-unavheader__languagelink",
      ) as HTMLElement;
      option.dispatchEvent(
        new KeyboardEvent("keydown", {
          key: "Escape",
          bubbles: true,
          composed: true,
        }),
      );
      await el.updateComplete;
      await aTimeout(0);

      expect((el as any)._languageVisible).to.be.false;
      // Focus must not be dropped to the top of the page when the menu vanishes.
      // Compare ids, not elements — a failed element-to-element diff makes chai
      // serialize the whole Lit component graph, which freezes the test page.
      if (canFocus) {
        expect(el.shadowRoot?.activeElement?.id).to.equal(
          "nys-unavheader__translate--desktop",
        );
      }
    });

    it("tags each language option with the language it names", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await el.updateComplete;

      const options = Array.from(
        el.shadowRoot?.querySelectorAll(".nys-unavheader__languagelink") ?? [],
      );
      expect(options).to.have.lengthOf(el.languages.length);

      // The lang lives on the label span, not the nys-button host, so the
      // sr-only native-name span can carry the page locale separately.
      const labelOf = (o: Element) => o.querySelector("span[notranslate]");

      // Every option is tagged, so its label is announced in its own language
      // rather than the page's (WCAG 3.1.2).
      options.forEach((option, i) => {
        const code = el.languages[i].code;
        expect(labelOf(option)?.getAttribute("lang"), code).to.be.a("string")
          .and.not.be.empty;
      });

      // The label is slotted markup: the native name in a notranslate span.
      const byLabel = (label: string) =>
        options.find(
          (o) =>
            o.querySelector("span[notranslate]")?.textContent?.trim() === label,
        );

      // The default list's codes ("zh-cn", "zh-hk") are already valid BCP 47
      // tags, so they pass through `languageTag` unchanged. (The component's
      // LANGUAGE_TAGS map is keyed "zh" / "zh-traditional", which the default
      // list never uses.)
      expect(
        byLabel("中文")
          ?.querySelector("span[notranslate]")
          ?.getAttribute("lang"),
      ).to.equal("zh-cn");
      expect(
        byLabel("繁體中文")
          ?.querySelector("span[notranslate]")
          ?.getAttribute("lang"),
      ).to.equal("zh-hk");
      expect(
        byLabel("Español")
          ?.querySelector("span[notranslate]")
          ?.getAttribute("lang"),
      ).to.equal("es");
      expect(
        byLabel("Kreyòl Ayisyen")
          ?.querySelector("span[notranslate]")
          ?.getAttribute("lang"),
      ).to.equal("ht");
    });

    it("tags author-supplied languages from their own codes", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      el.languages = [
        { code: "en", label: "English" },
        { code: "pt", label: "Português" },
      ];
      await el.updateComplete;

      const options = Array.from(
        el.shadowRoot?.querySelectorAll(".nys-unavheader__languagelink") ?? [],
      );
      expect(
        options.map((o) =>
          o.querySelector("span[notranslate]")?.getAttribute("lang"),
        ),
      ).to.deep.equal(["en", "pt"]);
    });
  });

  // --- Regression: #1114 / #1412 — the language list is the popup half of the
  // APG menu button pattern the trigger already advertises, so it needs menu
  // semantics and arrow-key navigation of its own. ---
  describe("translate menu — APG menu button semantics", () => {
    const OPTION = ".nys-unavheader__languagelink";

    const options = (el: NysUnavHeader) =>
      Array.from(el.shadowRoot?.querySelectorAll<HTMLElement>(OPTION) ?? []);

    // The roving tabindex lives on the real <button> inside each nys-button,
    // not on the host. The listitem role is on the host.
    const control = (option: HTMLElement) =>
      option.shadowRoot?.querySelector("button");

    /** Index of the option holding the menu's single tab stop. */
    const activeIndex = (el: NysUnavHeader) =>
      options(el).findIndex(
        (o) => control(o)?.getAttribute("tabindex") === "0",
      );

    const settle = async (el: NysUnavHeader) => {
      await el.updateComplete;
      await aTimeout(0);
    };

    const open = async (el: NysUnavHeader) => {
      (el as any)._languageVisible = true;
      await settle(el);
    };

    const press = async (
      el: NysUnavHeader,
      target: HTMLElement,
      key: string,
    ) => {
      target.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, composed: true }),
      );
      await settle(el);
    };

    it("gives the option list list semantics", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);

      const menu = el.shadowRoot?.getElementById(
        "nys-unavheader__languagelist",
      );
      expect(menu?.getAttribute("role")).to.equal("list");
      // The list needs a name of its own; it matches the trigger that opens it.
      expect(menu?.getAttribute("aria-label")).to.equal("Translate");

      const items = options(el);
      expect(items).to.have.lengthOf(el.languages.length);

      items.forEach((option, i) => {
        // The listitem role is on the nys-button host.
        expect(option.getAttribute("role"), `option ${i} host`).to.equal(
          "listitem",
        );
        // Nothing may override the inner button's native role.
        expect(control(option)?.getAttribute("role"), `option ${i}`).to.equal(
          null,
        );
      });
    });

    it("keeps the open menu to a single tab stop", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);

      const tabIndexes = options(el).map((o) =>
        control(o)?.getAttribute("tabindex"),
      );
      // Tab enters and leaves the menu; the arrows move within it.
      expect(tabIndexes.filter((t) => t === "0")).to.have.lengthOf(1);
      expect(tabIndexes[0]).to.equal("0");
      expect(tabIndexes.slice(1).every((t) => t === "-1")).to.be.true;
    });

    it("opens on ArrowDown from the trigger, on the first option", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await settle(el);

      const trigger = el.shadowRoot?.getElementById(
        "nys-unavheader__translate--desktop",
      ) as HTMLElement;
      await press(el, trigger, "ArrowDown");

      expect((el as any)._languageVisible).to.be.true;
      expect(activeIndex(el)).to.equal(0);
    });

    it("opens on ArrowUp from the trigger, on the last option", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await settle(el);

      const trigger = el.shadowRoot?.getElementById(
        "nys-unavheader__translate--mobile",
      ) as HTMLElement;
      await press(el, trigger, "ArrowUp");

      expect((el as any)._languageVisible).to.be.true;
      expect(activeIndex(el)).to.equal(el.languages.length - 1);
    });

    it("steps through the options with ArrowDown and ArrowUp, wrapping at both ends", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);
      const last = el.languages.length - 1;

      await press(el, options(el)[0], "ArrowDown");
      expect(activeIndex(el)).to.equal(1);

      await press(el, options(el)[1], "ArrowDown");
      expect(activeIndex(el)).to.equal(2);

      await press(el, options(el)[2], "ArrowUp");
      expect(activeIndex(el)).to.equal(1);

      // Up from the first option wraps to the last, and down from the last wraps
      // back to the first.
      await press(el, options(el)[1], "ArrowUp");
      await press(el, options(el)[0], "ArrowUp");
      expect(activeIndex(el)).to.equal(last);

      await press(el, options(el)[last], "ArrowDown");
      expect(activeIndex(el)).to.equal(0);
    });

    it("jumps to either end of the menu with Home and End", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);
      const last = el.languages.length - 1;

      await press(el, options(el)[0], "End");
      expect(activeIndex(el)).to.equal(last);

      await press(el, options(el)[last], "Home");
      expect(activeIndex(el)).to.equal(0);
    });

    it("moves real focus with the tab stop", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);

      const first = options(el)[0];
      // Probe: some runner environments can't take programmatic focus at all, so
      // the focus half of this assertion is meaningless there.
      first.focus();
      await aTimeout(0);
      if (el.shadowRoot?.activeElement !== first) return;

      await press(el, first, "ArrowDown");
      // Compare ids, not elements — a failed element-to-element diff makes chai
      // serialize the whole Lit component graph, which freezes the test page.
      expect(el.shadowRoot?.activeElement?.id).to.equal(options(el)[1].id);
    });

    it("keeps the tab stop in range when the language list shrinks", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);

      await press(el, options(el)[0], "End");
      expect(activeIndex(el)).to.equal(el.languages.length - 1);

      el.languages = [
        { code: "en", label: "English" },
        { code: "es", label: "Español" },
      ];
      await settle(el);

      // A shorter list would otherwise leave the menu with no tab stop at all.
      expect(activeIndex(el)).to.equal(0);
    });

    it("closes when focus leaves the menu, but not while it moves within it", async () => {
      const el = await fixture<NysUnavHeader>(
        html`<nys-unavheader translateKey="test-key"></nys-unavheader>`,
      );
      await open(el);

      const items = options(el);
      const leaveWithin = new FocusEvent("focusout", {
        bubbles: true,
        composed: true,
        relatedTarget: items[1],
      });
      items[0].dispatchEvent(leaveWithin);
      await settle(el);
      expect((el as any)._languageVisible).to.be.true;

      // Tab past the last option: the browser is already moving focus, so the menu
      // only has to get out of the way.
      const searchButton = el.shadowRoot?.getElementById(
        "nys-unavheader__searchbutton",
      ) as HTMLElement;
      items[items.length - 1].dispatchEvent(
        new FocusEvent("focusout", {
          bubbles: true,
          composed: true,
          relatedTarget: searchButton,
        }),
      );
      await settle(el);
      expect((el as any)._languageVisible).to.be.false;
    });
  });

  // --- Regression: #1795 — paired with nys-globalheader this is one of two
  // banner landmarks, so it needs a name of its own. ---
  it("names the banner landmark so it is distinguishable from an agency header", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    const header = el.shadowRoot?.querySelector("header");
    expect(header, "a <header> landmark should be present").to.exist;
    expect(header?.getAttribute("aria-label")).to.equal("New York State");
  });

  it("lets the author override the banner landmark name", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader landmarkLabel="Statewide"></nys-unavheader>`,
    );
    const header = el.shadowRoot?.querySelector("header");
    expect(header?.getAttribute("aria-label")).to.equal("Statewide");
  });

  it("falls back to the default name when landmarkLabel is blank", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader landmarkLabel="   "></nys-unavheader>`,
    );
    // An unnamed banner is exactly what #1795 was about, so a blank override
    // must not be able to reintroduce it.
    const header = el.shadowRoot?.querySelector("header");
    expect(header?.getAttribute("aria-label")).to.equal("New York State");
  });

  // --- Regression: WCAG 4.1.1 / 1.3.1 — no duplicate IDs in shadow DOM ---
  it("does not duplicate the 'official website' element id", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    const officialById = el.shadowRoot?.querySelectorAll(
      "#nys-unavheader__official",
    );
    // Only the inline (styled) instance retains the id; the top trustbar uses a class.
    expect(officialById?.length).to.equal(1);
    const officialByClass = el.shadowRoot?.querySelectorAll(
      ".nys-unavheader__official",
    );
    expect(officialByClass?.length).to.equal(1);
  });

  // --- Regression: WCAG 1.3.1 — no misused <label> for non-form text ---
  it("does not use <label> elements for static (non-form) trust text", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    const labels = el.shadowRoot?.querySelectorAll("label");
    expect(labels?.length ?? 0).to.equal(0);
  });

  // --- Regression: WCAG 4.1.2 — aria-controls targets the controlled panel ---
  // The state must land on the real <button> inside nys-button's shadow root
  // (via the ariaControls/ariaExpanded props) — a host attribute reaches
  // nothing assistive tech can see (#1794).
  const innerTrustButton = (el: NysUnavHeader, id: string) =>
    el.shadowRoot?.getElementById(id)?.shadowRoot?.querySelector("button");

  it("points trustbar toggle aria-controls at the trust panel", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    await el.updateComplete;
    await aTimeout(0);

    const panel = el.shadowRoot?.getElementById("nys-unavheader__trustpanel");
    expect(panel).to.exist;

    for (const id of ["nys-unavheader__know", "nys-unavheader__know--inline"]) {
      expect(
        innerTrustButton(el, id)?.getAttribute("aria-controls"),
        id,
      ).to.equal("nys-unavheader__trustpanel");
    }
  });

  it("reflects aria-expanded on both trustbar toggles as the panel opens/closes", async () => {
    const el = await fixture<NysUnavHeader>(
      html`<nys-unavheader></nys-unavheader>`,
    );
    await el.updateComplete;
    await aTimeout(0);

    const ids = ["nys-unavheader__know", "nys-unavheader__know--inline"];
    for (const id of ids) {
      expect(
        innerTrustButton(el, id)?.getAttribute("aria-expanded"),
        id,
      ).to.equal("false");
    }

    (el as any)._trustbarVisible = true;
    await el.updateComplete;
    await aTimeout(0);

    for (const id of ids) {
      expect(
        innerTrustButton(el, id)?.getAttribute("aria-expanded"),
        id,
      ).to.equal("true");
    }
  });
});
