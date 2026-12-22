// url=<FIGMA_TAB>

import figma from "figma";

export default {
  id: "nys-tab",
  example: figma.code`
    <nys-tab label="Overview" selected></nys-tab>
    <nys-tab label="Details"></nys-tab>
    <nys-tab label="Settings" disabled></nys-tab>
  `,
};
