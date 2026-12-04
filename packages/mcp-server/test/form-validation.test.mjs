/**
 * Form-validation guide tests: keep the documented validation components
 * aligned with the actual NYSDS component names.
 *
 * Run after building this package: npm test -w @nysds/mcp-server
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const here = dirname(fileURLToPath(import.meta.url));
const SERVER = resolve(here, "../dist/index.js");

let client;

before(async () => {
  client = new Client({ name: "form-validation-test", version: "1.0.0" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [SERVER],
      stderr: "ignore",
    }),
  );
});

after(async () => {
  await client?.close();
});

test("form-validation guide lists the correct validation component tags", async () => {
  const result = await client.callTool({
    name: "get_guide",
    arguments: { topic: "form-validation" },
  });
  assert.ok(!result.isError, `get_guide errored: ${result.content[0].text}`);

  const guide = result.content[0].text;
  const section = guide.match(
    /## Form Components with Validation Support([\s\S]*?)(?=\n## |$)/,
  )?.[1];
  assert.ok(section, "validation-support section is missing");
  assert.match(section, /`nys-datepicker` - Date pickers/);
  assert.match(section, /`nys-combobox`/);
  assert.match(section, /`nys-fileinput`/);
  assert.doesNotMatch(section, /`nys-date`/);
});
