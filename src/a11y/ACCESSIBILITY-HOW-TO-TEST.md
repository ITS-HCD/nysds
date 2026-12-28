# How to test with assistive technology

Setup and the keys or gestures needed for the NYSDS accessibility checklists. For the process, see [ACCESSIBILITY-TESTING.md](ACCESSIBILITY-TESTING.md).

## Before you start

| Device | Software |
| --- | --- |
| Windows | Chrome, NVDA (free), JAWS (if licensed) |
| Mac | Safari, VoiceOver (built in) |
| iPhone | Safari, VoiceOver (built in) |
| Android | Chrome, TalkBack (built in) |
| Any | [Colour Contrast Analyser](https://www.tpgi.com/color-contrast-checker/) (free) |

- Keep software up to date. Note versions in your summary comment.
- On a phone, open the review app link from the testing issue.
- To record what a screen reader said:
  - **NVDA:** use Tools > Speech Viewer.
  - **JAWS:** press Insert+Space, then H.
  - **Mac VoiceOver:** turn on VoiceOver Utility > Visuals > Show caption panel.
  - **Phones:** make a screen recording with sound.

## Keyboard

| Key | Action |
| --- | --- |
| Tab / Shift+Tab | Next / previous control |
| Enter | Activate link or button |
| Space | Activate button, toggle checkbox, open select |
| Arrow keys | Move within radios, tabs, menus, options, calendars |
| Escape | Close menu, popup or dialog |
| Home / End | First / last item, where documented |

Focus must always be visible.

## Mouse

- **Slide off:** press down on a control, move off it, release. Nothing should happen.
- **Target size:** right-click the control, choose Inspect and hover the element to see its size. It needs to be at least 24×24 px, or have 24 px of spacing around it.

## Visual inspection

- **Text contrast:** Inspect the text, then click the color swatch next to `color` in Styles to see the ratio.
- **Borders, icons, focus rings:** use the Colour Contrast Analyser eyedropper.
- **States:** check hover, focus, selected, disabled and error. Use right-click > Force state in Elements.

## Text resize

The target is 200% text with nothing clipped or overlapping.

- **Chrome:** Settings > Appearance > Customize fonts > Font size 32. Reset it to 16 afterward. Don't use "Very large"; it's only 150%.
- **iOS Safari:** tap **aA** and zoom to 200%.
- **Android Chrome:** Settings > Accessibility > Text scaling 200%.

**Text spacing (WCAG 1.4.12):** paste this into the Chrome console. Reload to undo it.

```js
(() => {
  const css = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}";
  const add = (root) => {
    const style = document.createElement("style");
    style.textContent = css;
    (root.head ?? root).append(style);
    root.querySelectorAll("*").forEach((el) => el.shadowRoot && add(el.shadowRoot));
  };
  add(document);
})();
```

## Reflow

The target is no sideways scrolling and nothing lost. Tables and maps are exempt.

- **Chrome:** press F12, then Ctrl+Shift+M. Choose Responsive and set 320 wide, then 640×256.
- **iOS Safari:** zoom to 200% with **aA**. Check portrait and landscape.
- **Android Chrome:** set Text scaling to 200%. Check portrait and landscape.

## NVDA

Free from [nvaccess.org](https://www.nvaccess.org/). Test with Chrome.

- **Start:** Ctrl+Alt+N
- **Quit:** NVDA+Q
- **Stop speech:** Ctrl
- **The NVDA key:** Insert, or Caps Lock with the laptop layout.

| Keys | Action |
| --- | --- |
| Down / Up Arrow | Next / previous line |
| Tab / Shift+Tab | Next / previous control |
| H / D | Next heading / landmark (add Shift to go back) |
| B, F, K | Next button, form field, link |
| NVDA+Down Arrow | Read all |
| NVDA+F7 | Elements list |
| NVDA+Space | Toggle browse / focus mode |

If arrow keys don't work in a widget, toggle the mode with NVDA+Space.

In focus mode, the first Escape may only switch NVDA back to browse mode. Press Escape again, and note this in any bug.

## JAWS

Licensed, from Freedom Scientific. Test with Chrome.

- **Quit:** Insert+F4
- **Stop speech:** Ctrl
- **The JAWS key:** Insert, or Caps Lock with the laptop layout.

| Keys | Action |
| --- | --- |
| Down / Up Arrow | Next / previous line |
| Tab / Shift+Tab | Next / previous control |
| H / R | Next heading / landmark (add Shift to go back) |
| Q | Main region |
| B, F | Next button, form field |
| Insert+Down Arrow | Read all |
| Insert+F6 / F7 / F5 | List headings / links / form fields |
| Insert+Z | Toggle virtual cursor |

**Forms mode:** JAWS usually turns it on by itself. To turn it on yourself, press Enter on a field; Numpad Plus leaves it.

Escape behaves as it does in NVDA.

## VoiceOver on Mac

Test with Safari.

**One-time setup:**
- Turn on System Settings > Keyboard > Keyboard navigation.
- Turn on Safari > Settings > Advanced > Press Tab to highlight each item.

**Using VoiceOver:**
- **Toggle:** Cmd+F5
- **Stop speech:** Control
- **VO:** Control+Option

| Keys | Action |
| --- | --- |
| VO+Right / Left Arrow | Next / previous item |
| VO+Space | Activate |
| Tab / Shift+Tab | Next / previous control |
| VO+U | Rotor: Left/Right to pick a list, Up/Down to choose, Enter to go |
| VO+Cmd+H | Next heading |
| VO+Shift+Down / Up Arrow | Enter / exit a group |
| VO+A | Read all |

## VoiceOver on iOS

Test with Safari.

**First**, set Settings > Accessibility > Accessibility Shortcut to VoiceOver. After that, triple-clicking the side button toggles VoiceOver.

| Gesture | Action |
| --- | --- |
| Swipe right / left | Next / previous item |
| Double tap | Activate |
| Two-finger swipe up | Read all |
| Two-finger tap | Pause speech |
| Three-finger swipe up / down | Scroll |
| Two-finger rotate (rotor) | Pick headings, links, etc., then swipe up / down |
| Two-finger scrub (Z shape) | Back, or close a popup |

Avoid a three-finger triple tap. It turns on Screen Curtain and blacks out the screen.

## TalkBack

Test with Chrome.

**First**, turn on the TalkBack shortcut in Settings > Accessibility > TalkBack. After that, holding both volume keys for 3 seconds toggles TalkBack.

| Gesture | Action |
| --- | --- |
| Swipe right / left | Next / previous item |
| Double tap | Activate |
| Two-finger swipe | Scroll |
| Two-finger tap | Pause speech |
| Swipe down then left | Back |
| Three-finger tap, or swipe down then right | TalkBack menu |
| Three-finger swipe up / down, or swipe up then down | Change reading control, then swipe up / down |

Gestures vary by device. See [Google's gesture list](https://support.google.com/accessibility/android/answer/6151827).
