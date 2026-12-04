import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const readJson = async (file) => JSON.parse(await readFile(new URL(file, new URL("../", import.meta.url)), "utf8"));

test("plugin metadata connects to hosted MCP without launching a local process", async () => {
  const plugin = await readJson("plugin.json");
  const marketplace = await readJson(".agents/plugins/marketplace.json");
  const { mcpServers } = await readJson("mcp.json");
  const config = mcpServers.zonecruncher;
  assert.equal(plugin.name, "zonecruncher");
  const shared = await readJson("../shared/manifest.json");
  assert.equal(plugin.version, shared.version);
  assert.equal(marketplace.name, "zonecruncher");
  assert.equal(marketplace.plugins[0].name, plugin.name);
  assert.equal(marketplace.plugins[0].source.path, "./");
  assert.equal(marketplace.plugins[0].policy.authentication, "ON_INSTALL");
  assert.equal(config.type, "streamable-http");
  assert.equal(config.url, "https://zonecruncher.com/mcp");
  assert.equal(config.extensions, undefined);
  for (const key of ["command", "args", "cwd", "env", "env_vars", "bearer_token_env_var"]) assert.equal(config[key], undefined);
  const entries = await readdir(root);
  for (const entry of [".env", "src", "dist", "api-definitions"]) assert.ok(!entries.includes(entry), `${entry} must not be shipped in the remote plugin`);
});

test("configured remote connection initializes and discovers tools over HTTP", async () => {
  const config = (await readJson("mcp.json")).mcpServers.zonecruncher;
  const oauthAccessToken = "test-oauth-access-token";
  const requests = [];
  const transport = new StreamableHTTPClientTransport(new URL(config.url), {
    requestInit: { headers: { Authorization: `Bearer ${oauthAccessToken}` } },
    fetch: async (input, options) => {
      const request = options.body ? JSON.parse(options.body) : null;
      requests.push({ url: String(input), headers: new Headers(options.headers), request });
      if (options.method !== "POST") return new Response(null, { status: 405 });
      if (request.id === undefined) return new Response(null, { status: 202 });
      const result = request.method === "initialize"
        ? { protocolVersion: request.params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "hosted-zonecruncher", version: "1.0.0" } }
        : { tools: [{ name: "docs__GetDomain2ip", description: "Remote DNS lookup", inputSchema: { type: "object", properties: { q: { type: "string" } }, required: ["q"] } }] };
      return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), { headers: { "Content-Type": "application/json" } });
    }
  });
  const client = new Client({ name: "remote-plugin-test", version: "1.0.0" });
  try {
    await client.connect(transport);
    const { tools } = await client.listTools();
    assert.equal(tools[0].name, "docs__GetDomain2ip");
    assert.ok(requests.some(({ request }) => request?.method === "initialize"));
    assert.ok(requests.some(({ request }) => request?.method === "tools/list"));
    for (const request of requests) {
      assert.equal(request.url, config.url);
      assert.equal(request.headers.get("Authorization"), "Bearer test-oauth-access-token");
      assert.doesNotMatch(request.url, /token/);
    }
  } finally {
    await client.close();
    await transport.close();
  }
});
