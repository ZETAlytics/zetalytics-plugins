# ZoneCruncher for Gemini CLI

![ZETAlytics](assets/zetalytics-icon.png)

Connect Gemini CLI to the hosted ZoneCruncher MCP server at `http://100.121.80.53:8080/mcp`. This extension uses Streamable HTTP and contains no local server or dependencies to install.

## Install

With Gemini CLI installed, run from the main `mcp/` directory:

```sh
gemini extensions install ./plugins/gemini
```

Enter your ZoneCruncher API token when prompted. The setting is marked sensitive so Gemini CLI stores it in the system keychain and masks it in the UI. The connection sends it to the hosted server as an `Authorization: Bearer` header.

Start a new Gemini CLI session:

```sh
gemini
```

Run `/mcp` to check the server connection and available tools. Try:

- "Use ZoneCruncher to find DNS records for google.com."
- "Use ZoneCruncher to look up IP address 8.8.8.8."
- "Use ZoneCruncher to find certificates associated with google.com."

Results depend on your account's access and the data available on the server. A reachable hosted server and a valid ZoneCruncher token are required; Gemini CLI's own Google authentication is separate.

## Change your token

```sh
gemini extensions config zonecruncher
```

Restart Gemini CLI after updating settings. `ZONECRUNCHER_API_TOKEN` is explicitly declared in the manifest so Gemini CLI can make it available to the extension. Keep credentials out of the manifest and version control.

## Development and distribution

Listing metadata and the icon are generated from `mcp/plugins/shared/`.
Edit those shared sources, then run `node plugins/build.mjs` from `mcp/`.
See `mcp/plugins/README.md` for the build and GitHub Actions artifact workflow.

To load edits directly from this directory, use `gemini extensions link ./plugins/gemini` instead of installing a copy, then restart Gemini CLI. For an installed copy, use `gemini extensions update zonecruncher` after changing its source.

For public installation, publish this directory as the root of its own Git repository. Users can then run:

```sh
gemini extensions install <repository-url>
```

Users of a built extension need no build or npm package. Creating these files does not publish it or deploy the MCP server.

See the official [extension reference](https://geminicli.com/docs/extensions/reference/) and [MCP configuration documentation](https://geminicli.com/docs/tools/mcp-server/).
