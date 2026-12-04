# ZoneCruncher for Codex

![ZETAlytics](assets/zetalytics-icon.png)

This plugin connects Codex to the hosted ZoneCruncher MCP server at:

**https://zonecruncher.com/mcp**

The connection uses Streamable HTTP. Codex discovers and calls tools on that server; the plugin does not start a local process. Users do not need Node.js or npm to use the plugin.

## Install and connect

Add this directory's marketplace:

```sh
codex plugin marketplace add .
```

Install ZoneCruncher from the `zonecruncher` marketplace in Codex's Plugins directory. Its `ON_INSTALL` policy automatically opens the Zetalytics sign-in page, where you enter your Zetalytics API token. The MCP server exchanges it for separate OAuth credentials; Codex never receives the Zetalytics token.

To replace an existing installation, remove it with the CLI, then reinstall it from the desktop Plugins directory so the install flow starts OAuth automatically:

```sh
codex plugin remove zonecruncher@zonecruncher
```

`codex plugin add zonecruncher@zonecruncher` installs the package but Codex CLI 0.154.0 does not open the plugin-scoped OAuth window. Refresh or restart the desktop app if the new connection does not appear immediately.

The hosted server controls the available tools, API access and account limits. Installing the plugin does not deploy that server or grant an API subscription. No cfwebs changes are involved.

## Development

Listing metadata and the icon are generated from `mcp/plugins/shared/`.
Edit those shared sources, then run `node plugins/build.mjs` from `mcp/`.
See `mcp/plugins/README.md` for the build and GitHub Actions artifact workflow.

The portable plugin manifest is `plugin.json`; `mcp.json` declares the remote connection. Codex discovers OAuth and dynamic client registration from the server's protected-resource and authorization-server metadata. The built package contains the remote connection, plugin metadata, documentation, icon and selected shared skills. Users do not need to build it. The MCP server implementation lives separately in the main `../../src/` directory.

Development checks require Node.js 20 or later:

```sh
npm ci --ignore-scripts
npm test
```

Tests cover the remote connection configuration and a mocked MCP HTTP initialization/tools discovery exchange. The MCP SDK is a test-only dependency. Tests do not verify that the hosted endpoint is deployed or that a real user's token is accepted.

See the official [plugin authentication documentation](https://developers.openai.com/plugins/build/plugins#configure-mcp-authentication).
