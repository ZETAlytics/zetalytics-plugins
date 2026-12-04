# ZoneCruncher for Claude Code

![ZETAlytics](assets/zetalytics-icon.png)

Connects Claude Code to `https://zonecruncher.com/mcp` over Streamable HTTP with OAuth. The plugin contains connection settings and metadata; it requires no local server, Node.js, npm or environment variable.

Version 0.2.2 explicitly sets OAuth metadata to
`https://zonecruncher.com/mcp/.well-known/openid-configuration`. This tells Claude
to use the advertised `/mcp/reg` registration endpoint instead of relying on
discovery at the website root. Use a current Claude Code version that supports
`oauth.authServerMetadataUrl`.

## Install and connect

From the main `mcp/` directory, register this plugin's marketplace and install it:

```sh
claude plugin marketplace add ./plugins/claude
claude plugin install zonecruncher@zonecruncher
```

Sign in with Zetalytics:

```sh
claude mcp login 'plugin:zonecruncher:zonecruncher'
```

Claude Code opens the ZoneCruncher login page. Enter your Zetalytics API token there; ZoneCruncher exchanges it for separate OAuth credentials, which Claude Code stores and refreshes securely. Your Zetalytics token is not placed in the plugin or sent to Claude.

You can also start Claude Code, run `/mcp`, select the ZoneCruncher plugin server, and choose **Authenticate**.

To update an existing installation:

```sh
claude plugin marketplace update zonecruncher
claude plugin update zonecruncher@zonecruncher
```

Start a new Claude Code session, or run `/reload-plugins`, then use `/mcp` to check the connection and available tools.

If an earlier login tried `/register` and failed with HTTP 404, update to this
plugin version, then clear the old authentication and sign in again:

```sh
claude mcp logout 'plugin:zonecruncher:zonecruncher'
claude mcp login 'plugin:zonecruncher:zonecruncher'
```

For a local marketplace, first replace or update its source directory with the
new plugin files; marketplace refresh cannot download changes to a local folder.

Available tools, access and account limits are controlled by the hosted server. Installing the plugin requires access to the ZoneCruncher HTTPS endpoint and a valid Zetalytics token to complete sign-in.

## Local development

Listing metadata and the icon are generated from `mcp/plugins/shared/`.
Edit those shared sources, then run `node plugins/build.mjs` from `mcp/`.
See `mcp/plugins/README.md` for the build and GitHub Actions artifact workflow.

To load the plugin for one session without installing it, run from the main `mcp/` directory:

```sh
claude --plugin-dir ./plugins/claude
```

Validate the plugin and marketplace with:

```sh
claude plugin validate ./plugins/claude
```

`.claude-plugin/plugin.json` declares the plugin, `.mcp.json` is automatically loaded from the plugin root, and `.claude-plugin/marketplace.json` lists this directory as its plugin source. Users of a built package do not need to run a build.

To distribute it independently, publish this directory as the root of its own Git repository. Users can add that repository with `claude plugin marketplace add <repository-url>`, install `zonecruncher@zonecruncher`, and complete OAuth sign-in. Creating these files does not publish the plugin or deploy the server.

See the official [plugin manifest reference](https://code.claude.com/docs/en/plugins-reference), [MCP connection documentation](https://code.claude.com/docs/en/mcp) and [marketplace guide](https://code.claude.com/docs/en/plugin-marketplaces).
