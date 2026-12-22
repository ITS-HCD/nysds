// url=<FIGMA_PAGINATION>

import figma from "figma";

export default {
  id: "nys-pagination",
  example: figma.code`
    <nys-pagination
      id="pagination"
      name="pagination"
      currentPage="4"
      totalPages="10"
    >
    </nys-pagination>
  `,
};
