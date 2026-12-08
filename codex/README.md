# ZETALytics for Codex

![ZETALytics](assets/zetalytics-icon.png)

This plugin connects Codex to the hosted Zonecruncher MCP server at:

**https://zonecruncher.com/mcp**

The connection uses Streamable HTTP. Codex discovers and calls tools on that server; the plugin does not start a local process. Users do not need Node.js or npm to use the plugin.

## Install and connect from the Codex CLI

The plugin also works in the Codex desktop app. Desktop installation instructions can be unreliable, so this guide uses the CLI.

1. With the Codex CLI installed and your ZETALytics API token ready, run these commands in a terminal.

   ```sh
   codex plugin marketplace add ZETAlytics/zetalytics-plugins
   codex plugin add zetalytics@zetalytics
   ```

2. Start sign-in from the terminal.

   ```sh
   codex mcp login Zonecruncher
   ```

   Version 0.7.0 uses the connector name `Zonecruncher`. For earlier versions, use `codex mcp login zonecruncher`. Enter your ZETALytics API token on the Zonecruncher sign-in page in your browser, then return to the terminal.

3. Run `codex` to start a new CLI session. At the Codex prompt, enter `/mcp` and look for `Zonecruncher`. Try asking “Use Zonecruncher to look up historical DNS records for example.com.”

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

The automated tests cover the remote connection configuration and a mocked MCP initialization and tool discovery exchange. The MCP SDK is a test-only dependency. The public marketplace install and browser sign-in described above have also been verified manually with Codex CLI.

See the official [plugin authentication documentation](https://developers.openai.com/plugins/build/plugins#configure-mcp-authentication).
