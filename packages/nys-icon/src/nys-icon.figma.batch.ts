import figma from "figma";

// Shared template for every icon listed in nys-icon.figma.batch.json.
// To connect a new icon, add an entry there; no new file is needed.

export default {
  id: `icon-${figma.batch.name}`,
  example: figma.code`${figma.batch.name}`,
};
