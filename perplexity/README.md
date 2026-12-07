# ZoneCruncher for Perplexity Computer

Use ZETALytics passive DNS, IP and certificate data in Perplexity Computer with your ZETALytics account.

1. Open **Plugins → Add custom → Upload plugin or skill** and select `zonecruncher-perplexity.zip` from the **Build plugins** artifacts. Upload the ZIP directly.
2. Open the imported plugin. Check that the `zonecruncher` connector and the `zonecruncher` and `report-unanswered-request` skills are listed.
3. Connect `zonecruncher` and complete OAuth using your ZETALytics API token on the ZoneCruncher sign-in page.
4. In a Computer task, ask “Use ZoneCruncher to find historical DNS records for example.com.”

Once the package is in the public marketplace repository, you can also select **Import plugin from GitHub** and paste the URL of its `perplexity` folder.

If the connector is missing after import, check your organization’s custom connector permissions. [Perplexity custom plugin guide](https://www.perplexity.ai/help-center/en/articles/2026100802-create-or-upload-a-custom-plugin)
