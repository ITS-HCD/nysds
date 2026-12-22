// url=<FIGMA_PROCESSLIST>

import figma from "figma";

export default {
  id: "nys-processlist",
  example: figma.code` <nys-processlist id="application-steps">
      <nys-processlistitem label="Gather your documents"></nys-processlistitem>
      <nys-processlistitem
        label="Complete the application"
      ></nys-processlistitem>
      <nys-processlistitem
        label="Submit and await review"
      ></nys-processlistitem>
    </nys-processlist>`,
};
