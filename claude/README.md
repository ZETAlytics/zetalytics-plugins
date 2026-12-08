# ZETALytics for Claude Code

![ZETALytics](assets/zetalytics-icon.png)

Connects Claude Code to `https://zonecruncher.com/mcp` over Streamable HTTP with OAuth. The plugin contains connection settings and metadata; it requires no local server, Node.js, npm or environment variable.

The plugin also works in Claude Desktop. Its installation menus can vary by version, so this guide uses the Claude Code CLI.

## Install and connect from the Claude Code CLI

Use a current version of Claude Code and have your ZETALytics API token ready.
Run these commands in a terminal to install from the public marketplace.

```sh
claude plugin marketplace add ZETAlytics/zetalytics-plugins
claude plugin install zetalytics@zetalytics
```

1. Start a new session with `claude`. Run `/mcp`, select the Zonecruncher server under ZETALytics, and choose **Authenticate**.
2. Enter your ZETALytics API token on the Zonecruncher sign-in page in your browser.
3. Return to Claude Code and run `/mcp` to check that the server is connected. Try asking “Use Zonecruncher to look up historical DNS records for example.com.”

## Troubleshoot Claude Code CLI sign-in

If sign-in returns `invalid_scope` and names `openid`, the client requested an identity scope that the connection rejects. Plugin versions starting with 0.6.1 explicitly request the MCP resource scope `zonecruncher.read`. Use a Claude Code version that supports [restricting OAuth scopes](https://code.claude.com/docs/en/mcp#restrict-oauth-scopes).

To repeat the verified fresh install after this error, exit Claude Code and run these commands in a terminal. If logout reports that there are no saved credentials, continue with the uninstall.

```sh
claude mcp logout 'plugin:zetalytics:Zonecruncher'
claude plugin uninstall zetalytics@zetalytics
claude plugin marketplace update zetalytics
claude plugin install zetalytics@zetalytics
claude plugin list
```

Check that `zetalytics@zetalytics` shows version 0.7.0 or later. If the marketplace is missing, add it using the install command above, then repeat the install and version check. Start a new session with `claude` and repeat the authentication steps above.

If an earlier login tried `/register` and failed with HTTP 404, update to this
plugin version, then clear the old authentication and sign in again:

```sh
claude mcp logout 'plugin:zetalytics:Zonecruncher'
claude mcp login 'plugin:zetalytics:Zonecruncher'
```

For a local marketplace, first replace or update its source directory with the
new plugin files; marketplace refresh cannot download changes to a local folder.

Available tools, access and account limits are controlled by the hosted server. Installing the plugin requires access to the Zonecruncher HTTPS endpoint and a valid ZETALytics token to complete sign-in.

## Local development

The Build plugins GitHub Action generates listing metadata and the icon from `mcp/plugins/shared/`.

To load the plugin for one session without installing it, run from the main `mcp/` directory:

```sh
claude --plugin-dir ./plugins/claude
```

Validate the plugin and marketplace with:

```sh
claude plugin validate ./plugins/claude
```

`.claude-plugin/plugin.json` declares the plugin, `.mcp.json` is automatically loaded from the plugin root, and `.claude-plugin/marketplace.json` lists this directory as its plugin source. Users of a built package do not need to run a build.

To test the provider-local marketplace from the main `mcp/` directory, run `claude plugin marketplace add ./plugins/claude` and `claude plugin install zetalytics@zonecruncher`.

See the official [plugin manifest reference](https://code.claude.com/docs/en/plugins-reference), [MCP connection documentation](https://code.claude.com/docs/en/mcp) and [marketplace guide](https://code.claude.com/docs/en/plugin-marketplaces).
