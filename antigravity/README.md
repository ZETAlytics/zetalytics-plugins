# ZoneCruncher for Google Antigravity

![ZETALytics](assets/zetalytics-icon.png)

Connect to `https://zonecruncher.com/mcp` using Streamable HTTP and OAuth.
The plugin runs no local server and requires no API token in its files.

## Install and connect

From the repository's `mcp/` directory, using the Antigravity CLI:

```sh
agy plugin install ./plugins/antigravity
agy plugin list
```

For a downloaded GitHub Actions artifact, extract `zonecruncher-antigravity`
and install its extracted directory instead.

Complete the browser sign-in when prompted, entering your Zetalytics token on
the ZoneCruncher sign-in page. If needed, open **Customizations → Installed →
MCP Servers** in Antigravity and select **Authenticate** for the ZoneCruncher
server. Follow Antigravity's authorization-code prompt if shown. Antigravity
discovers OAuth registration from the server; no manual client ID is required.

Open a new session and try a starter prompt from the plugin's detail page.
Available tools and data depend on your token's access.

## Development

The name, developer, description, website, keywords, version, starter prompts and
icon come from `mcp/plugins/shared/`. Antigravity uses the first three shared
`defaultPrompt` entries as `suggestedPrompts`. Its connection settings live in
`mcp_config.json`.

From `mcp/`, regenerate and validate:

```sh
node plugins/build.mjs
agy plugin validate ./plugins/antigravity
```

The build also produces `plugins/dist/antigravity/`. GitHub Actions uploads it as
`zonecruncher-antigravity`. Replace the installed package with the rebuilt folder
when updating; editing shared metadata alone does not refresh an installed copy.

See Google's [plugin guide](https://antigravity.google/docs/plugins),
[manifest reference](https://antigravity.google/docs/build-plugins/), and
[MCP authentication guide](https://antigravity.google/docs/mcp#oauth).
