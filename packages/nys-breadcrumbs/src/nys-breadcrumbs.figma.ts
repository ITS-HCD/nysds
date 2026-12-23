// url=<FIGMA_BREADCRUMBS>

import figma from "figma";

export default {
  id: "nys-breadcrumbs",
  example: figma.code`
    <nys-breadcrumbs>
      <ol>
        <li><a href="/">Home</a></li>
        <li><a href="/link">Page title</a></li>
        <li><a href="/link">Page title</a></li>
        <li>Current Page</li>
      </ol>
    </nys-breadcrumbs>
  `,
};
