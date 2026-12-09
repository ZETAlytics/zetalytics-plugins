# ZETAlytics for Google Antigravity

![ZETAlytics](assets/zetalytics-icon.png)

Connect to `https://zonecruncher.com/mcp` using Streamable HTTP and OAuth.
The plugin runs no local server and requires no API token in its files.

## Install and connect from the Antigravity CLI

The plugin also works in the Antigravity desktop app. Its installation menus can vary by version, so this guide uses the CLI.

With Git and the Antigravity CLI (`agy`) installed, run this command from any directory:

```sh
agy plugin install https://github.com/ZETAlytics/zetalytics-plugins/tree/main/antigravity
```

Run `agy plugin list` to confirm that `zetalytics` is enabled.

### Sign in

1. Start the Antigravity CLI with `agy`.
2. Open `/plugin`, expand **ZETAlytics** under **Installed**, and choose **Sign in**.
3. Enter your ZETAlytics API token on the Zonecruncher sign-in page. Follow the CLI's authorization-code prompt if shown.

In a CLI session, ask “Use Zonecruncher to look up historical DNS records for example.com.”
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
