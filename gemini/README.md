# ZETAlytics for Gemini CLI

![ZETAlytics](assets/zetalytics-icon.png)

Connect Gemini CLI to `https://zonecruncher.com/mcp` with browser sign-in. You’ll need Git, Gemini CLI and a ZETAlytics API token. For the newest Gemini models in the terminal, use the [ZETAlytics Antigravity plugin](../antigravity/README.md). [Google’s Gemini CLI transition notice](https://geminicli.com/)

## Install the extension

Run this command in a terminal from any directory:

```sh
gemini extensions install https://github.com/ZETAlytics/zetalytics-plugins
```

Review and confirm the installation when prompted.

## Start Gemini CLI

```sh
gemini
```

## Sign in to Zonecruncher

At the Gemini prompt, enter:

```text
/mcp auth Zonecruncher
```

Enter your ZETAlytics API token on the Zonecruncher sign-in page in your browser. Return to Gemini and run `/mcp list` to check the connection. Then try “Use Zonecruncher to look up historical DNS records for example.com.”
