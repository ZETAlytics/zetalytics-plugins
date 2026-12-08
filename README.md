# ZETALytics plugins

Query over 2 trillion ZETALytics passive DNS records with Zonecruncher, including historical domain, IP and nameserver records.

Starting with version 0.7.0, the connector name is `Zonecruncher`. When upgrading, use this capitalization in sign-in commands and tool permissions, and reconnect if prompted. The plugin install ID is `zetalytics`.

These plugins also work in supported desktop apps, including Claude and Codex. Desktop menus can vary by version. Perplexity uses a web import.

## Codex CLI

```sh
codex plugin marketplace add ZETAlytics/zetalytics-plugins
codex plugin add zetalytics@zetalytics
codex mcp login Zonecruncher
```

Enter your ZETALytics API token on the Zonecruncher sign-in page, then start a new session with `codex`. [Codex setup](codex/README.md)

If you installed the older `zonecruncher` plugin, install `zetalytics` from the refreshed marketplace and reconnect when prompted.

## Other clients

- [Claude](claude/README.md) — the repository includes a root Claude marketplace.
- [Gemini CLI](gemini/README.md) — run `gemini extensions install https://github.com/ZETAlytics/zetalytics-plugins` in your terminal.
- [Antigravity](antigravity/README.md)
- [Perplexity](perplexity/README.md)

These packages connect to the hosted MCP server. They contain no credentials
and do not run a local MCP server.
