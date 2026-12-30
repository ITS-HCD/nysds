# NYSDS Page Structure Guide

## Overview

All NYS web pages should follow a consistent structure using NYSDS components for headers, footers, and navigation. This ensures accessibility compliance and brand consistency.

## Required Page Structure

```
┌─────────────────────────────────────┐
│ nys-skipnav (hidden until focused)  │
├─────────────────────────────────────┤
│ nys-unavheader (Universal header)   │
├─────────────────────────────────────┤
│ nys-globalheader (Agency header)    │
├─────────────────────────────────────┤
│                                     │
│ <main id="main-content">            │
│   Page content goes here            │
│ </main>                             │
│                                     │
├─────────────────────────────────────┤
│ nys-backtotop                       │
├─────────────────────────────────────┤
│ <footer>                            │
│   nys-globalfooter (Agency footer)  │
│   nys-unavfooter (Universal footer) │
│ </footer>                           │
└─────────────────────────────────────┘
```

## Component Order (Top to Bottom)

### Header Section
1. **`<nys-skipnav>`** - Skip navigation link (first focusable element)
2. **`<nys-unavheader>`** - NYS Universal header (NY.gov branding)
3. **`<nys-globalheader>`** - Agency-specific header with navigation

### Main Content
4. **`<main id="main-content">`** - Semantic landmark containing page content
   - The `id="main-content"` is the default target for `nys-skipnav`
   - All primary page content belongs inside this element

### Footer Section
5. **`<nys-backtotop>`** - Back to top button (before footer)
6. **`<footer>`** - Semantic footer landmark containing:
   - **`<nys-globalfooter>`** - Agency-specific footer with links
   - **`<nys-unavfooter>`** - NYS Universal footer

## Complete Page Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title | Agency Name</title>

  <!-- NYSDS Styles: the full install. This template uses nys-grid-* utility
       classes, which the default install (nysds.min.css) doesn't include. -->
  <link rel="stylesheet" href="node_modules/@nysds/styles/dist/nysds-full.min.css">
  <!-- Agency theme (optional): set data-theme on <html>, e.g. <html lang="en" data-theme="health">.
       Both installs already include every theme; there is no separate theme stylesheet. -->
  <!-- Fonts -->
  <link rel="stylesheet" href="path/to/nysds-fonts.css">
  <link rel="preload" href="path/to/fonts/proximanova-regular.woff2" as="font" type="font/woff2" crossorigin="anonymous">
</head>
<body>
  <!-- Skip Navigation (must be first focusable element) -->
  <nys-skipnav></nys-skipnav>

  <!-- NYS Universal Header -->
  <nys-unavheader></nys-unavheader>

  <!-- Agency Global Header -->
  <nys-globalheader
    appName="Agency Name"
    homepageLink="https://agency.ny.gov/">
    <ul>
      <li><a href="/about">About</a></li>
      <li><a href="/services">Services</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nys-globalheader>

  <!-- Main Content Area -->
  <main id="main-content">
    <div class="nys-grid-container">
      <!-- Page content here -->
      <h1>Page Title</h1>
      <p>Content...</p>
    </div>
  </main>

  <!-- Back to Top Button -->
  <nys-backtotop></nys-backtotop>

  <!-- Footer Section -->
  <footer>
    <nys-globalfooter
      agencyName="Agency Name"
      homepageLink="https://agency.ny.gov/">
      <ul>
        <li><a href="/accessibility">Accessibility</a></li>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
    </nys-globalfooter>

    <nys-unavfooter></nys-unavfooter>
  </footer>

  <!-- NYSDS Components JavaScript -->
  <script type="module" src="path/to/@nysds/components/dist/nysds.js"></script>
</body>
</html>
```

## Footer at the Bottom of Short Pages

When `<main>` has little content, the footers end partway up the window. To keep them at the bottom of the window on short pages, add this to the app's stylesheet:

```css
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh; /* follows the browser bars on mobile */
}
body > main {
  flex: 1 0 auto;
}
```

- Longer content pushes the footers down the page. They scroll with the page and are not fixed.
- The element that grows must be a direct child of `body`. In the side navigation layouts below, `<main>` is inside a grid, so put `flex: 1 0 auto` on the outer `nys-grid-container` instead.
- If the app wraps the page in a custom element (e.g., `<app-shell>`), put the `body` rules on that element and use `app-shell > main`.

## Page with Sidebar (e.g., Multi-Step Form)

For pages with a sidebar (like a stepper), use the grid system within `<main>`:

```html
<main id="main-content">
  <div class="nys-grid-container">
    <div class="nys-grid-row">
      <!-- Sidebar (stepper, navigation) -->
      <nys-stepper
        label="Application"
        class="nys-grid-col-12 nys-desktop:nys-grid-col-3">
        <nys-step label="Step 1" current></nys-step>
        <nys-step label="Step 2"></nys-step>
        <nys-step label="Step 3"></nys-step>
      </nys-stepper>

      <!-- Main content area -->
      <div class="nys-grid-col-12 nys-desktop:nys-grid-col-9">
        <h1>Step 1: Personal Information</h1>
        <!-- Form content -->
      </div>
    </div>
  </div>
</main>
```

## Side Navigation (`nys-verticalnav`, `nys-onthispage`)
- `nys-verticalnav`: links to other pages. Becomes an accordion below 1024px.
- `nys-onthispage`: links to headings on the current page. Sticky at 480px and up.

### Placement

| Site | `nys-verticalnav` | `nys-onthispage` (desktop) |
|---|---|---|
| No vertical nav | — | Left |
| Has vertical nav | Left | Right |
| Has vertical nav, not shown on this page | — | Right |

- `nys-verticalnav` is always on the left (vice versa for RTL languages).
- `nys-onthispage` is on the left unless the site uses vertical nav. Then it is on the right on every page, including pages without the vertical nav.
- Below 1024px, both stack above the main content: vertical nav, then on this page, then content. Don't hide them.

### Layout rules
- Use the grid: `nys-grid-container` > `nys-grid-row` > nys-grid-col-{N}. Requires `nysds-full.min.css`.
- Use `nys-desktop:nys-grid-col-auto` for side nav columns. `col-2` is too narrow and the nav overflows.
- Put each side nav in its own `<aside>` before `<main>` in the HTML. Reading and tab order then match its position above the content on mobile and tablet.
- Add `nys-order-first` to each `<aside>` so the mobile order follows the HTML. Add `nys-desktop:nys-order-last` to the `nys-onthispage` `<aside>` to move it to the right on desktop.
- Place `nys-onthispage` directly in the `<aside>`. A wrapper `<div>` breaks sticky. **Don't add `position: sticky`**.
- `offset` sets the sticky top and scroll offset (default `80`). Raise it for a fixed header. `disableSticky` turns sticky off.
- `nys-onthispage` tracks `h2` in `<main>` by default. Set `headingTracker` to `h3`–`h6` for another level. `h1` is never tracked. Use `scope` if headings are outside `<main>`.
- Headings are skipped when hidden, empty, inside `nys-accordion`, or marked `data-nys-onthispage-ignore`. The attribute also works on a container and excludes every heading inside it.
- `nys-onthispage` doesn't render with fewer than two headings. Keep the column anyway.
- `nys-verticalnav` has no outer spacing. Pad its column.
- Both render their own `<nav>`. Don't wrap them in another.

### Vertical nav only
 
```html
<h1>Fishing Licenses</h1>
 
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-verticalnav heading="Freshwater Fishing" headingLevel="h2">
        <ul>
          <li><a href="/fishing">Overview</a></li>
          <li><a href="/fishing/licenses" aria-current="page">Licenses</a></li>
          <li>
            <nys-verticalnavgroup label="Regulations">
              <ul>
                <li><a href="/fishing/regulations/seasons">Seasons</a></li>
                <li><a href="/fishing/regulations/limits">Size and Catch Limits</a></li>
              </ul>
            </nys-verticalnavgroup>
          </li>
        </ul>
      </nys-verticalnav>
    </aside>
 
    <main id="main-content" class="nys-desktop:nys-grid-col-fill">
      <p>Content...</p>
    </main>
  </div>
</div>
```
 
### On this page only (no vertical nav on site)
 
Left column on desktop, above the content on mobile.
 
```html
<h1>Apply for a Permit</h1>
 
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-onthispage></nys-onthispage>
    </aside>
 
    <main id="main-content" class="nys-desktop:nys-grid-col-fill">
      <h2>Eligibility</h2>
      <h2>How to apply</h2>
      <h2>What happens next</h2>
    </main>
  </div>
</div>
```
 
### Vertical nav and on this page
 
Vertical nav left, on this page right. On mobile, both stack above `<main>` in HTML order.
 
```html
<h1>Fishing Licenses</h1>
 
<div class="nys-grid-container">
  <div class="nys-grid-row nys-grid-gap">
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first">
      <nys-verticalnav heading="Freshwater Fishing" headingLevel="h2">
        <ul>
          <li><a href="/fishing">Overview</a></li>
          <li><a href="/fishing/licenses" aria-current="page">Licenses</a></li>
          <li><a href="/fishing/places">Places to Fish</a></li>
        </ul>
      </nys-verticalnav>
    </aside>
 
    <aside class="nys-desktop:nys-grid-col-auto nys-order-first nys-desktop:nys-order-last">
      <nys-onthispage offset="24"></nys-onthispage>
    </aside>
 
    <main id="main-content" class="nys-desktop:nys-grid-col-fill">
      <h2>Who needs a license</h2>
      <h2>License types and fees</h2>
      <h2>How to buy a license</h2>
    </main>
  </div>
</div>
```
 
On a vertical nav site page that doesn't show the vertical nav, drop the first `<aside>`. Keep the classes on the `nys-onthispage` `<aside>` so it stays on the right.


## Accessibility Requirements

1. **Skip Navigation**: `nys-skipnav` must be the first focusable element
2. **Main Landmark**: Use `<main id="main-content">` for primary content
3. **Footer Landmark**: Wrap footer components in `<footer>` element
4. **Language**: Set `lang` attribute on `<html>` element
5. **Page Title**: Include descriptive `<title>` with page name and agency
6. **Side nav on mobile**: Keep `nys-verticalnav` and `nys-onthispage` visible, each in an `<aside>` before `<main>`

## Common Mistakes to Avoid

- Do not place `nys-skipnav` after other focusable elements
- Do not use `href="#app"` or wrapper div as skipnav target (use `#main-content`)
- Do not omit the `<main>` landmark element
- Do not place `nys-backtotop` inside the `<footer>` element
- Do not omit `<footer>` wrapper around footer components
- Do not put `nys-verticalnav` on the right (unless the site is RTL)
- Do not put `nys-onthispage` on the right unless the site uses vertical nav
- Do not switch `nys-onthispage` sides between pages
- Do not hide side navigation on mobile or tablet
- Do not put the side nav `<aside>` elements after `<main>` in the HTML
- Do not wrap `nys-onthispage` in a `<div>` or add `position: sticky`
- Do not use `nys-onthispage` to link to other pages
- Do not wrap either component in a `<nav>`
