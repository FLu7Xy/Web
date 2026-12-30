# FLuX

Open [index.html](index.html) in a browser to preview the page. No build or install is needed.

## Change a link

Edit the `href` of a link inside `<nav>` in [index.html](index.html). Use a full HTTPS URL. To add another platform, duplicate an existing social link, change its label, destination and `data-destination` analytics name, and point the image at a local icon in `assets/`. Keep the `target` and `rel` attributes intact.

The first link uses the `featured` class. The icon shortcuts and copy menu come from the same list. The share menu includes the page address when served over HTTP or HTTPS. A local file preview only offers the public destinations.

## Mobile links

Tapping a supported profile or community link on mobile opens an app and browser chooser. Desktop clicks, unrecognized links and browsers without JavaScript keep the original HTTPS links.

[mobile.js](mobile.js) builds the app targets from the links in the page. Android uses [package-specific intents](https://developer.chrome.com/docs/android/intents). On iOS, Roblox, Instagram and X use app links with custom schemes. [YouTube](https://support.google.com/youtube/answer/7174035) uses Universal Links. The browser option opens the original HTTPS address in a new tab. Device preferences and in-app browsers can override how a link opens.

## Deploy on Cloudflare Pages

1. Push the site to the `main` branch of `FLu7Xy/Personal-Web`.
2. In [Cloudflare](https://dash.cloudflare.com/), open **Workers & Pages → Create application → Pages → Import an existing Git repository**. Connect the repository and select **Begin setup**.
3. Choose `main` for production, **None** for the framework, `exit 0` for the build command and `.` for the output directory. Leave the root directory at its default. The site lives in the repository root.
4. Select **Save and Deploy**. Use the production `pages.dev` hostname or your custom domain for analytics. Later pushes to `main` redeploy automatically.

All scripts, fonts and artwork are local. [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) reads the extra response headers in [_headers](_headers). If you use a different host, serve the HTML, CSS, three JavaScript files and `assets/` together over HTTPS and apply equivalent [headers](https://developers.cloudflare.com/pages/configuration/headers/).

## Activate Umami Cloud

1. Open [Umami Cloud](https://cloud.umami.is/) and choose **Websites → Add website**. Enter the production hostname without a protocol or path and save.
2. Open **Edit → Tracking code** and copy just the public `data-website-id` value. Paste it into the empty `data-website-id=""` on the `analytics.js` line in [index.html](index.html). The existing code calls [Umami's event API](https://docs.umami.is/docs/api/sending-stats) directly. Adding another tracker would count visits twice.
3. Push to `main`. After the deployment, visit the live page, tap a link and check Umami's Realtime view. To distinguish visits from social bios, append `?utm_source=instagram&utm_medium=bio` or `?utm_source=youtube&utm_medium=bio` to your page URL.

[analytics.js](analytics.js) records one page view on load. The four click events are `Open Synthesis Labs`, `Open YouTube`, `Open Instagram` and `Open X`. Filter by the `method` property for `app` or `browser`. Opening or dismissing the chooser and copying links do not count. Clicks indicate intent only. An app may fail to launch and a visitor may leave without joining.

Tracking stays off with an empty or invalid ID, on local file previews, on HTTP, on localhost, on Cloudflare Pages preview subdomains and when the browser signals Do Not Track or Global Privacy Control. The site sets no analytics cookies. It sends the page path, title, hostname, referring origin, screen resolution, language and optional campaign labels (`utm_source`, `utm_medium`, `utm_campaign`). The provider also receives normal network request information. Use non-personal campaign labels.

## Assets

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk) is bundled under the [SIL Open Font License](assets/OFL.txt).
- Platform marks come from [Simple Icons v14](https://github.com/simple-icons/simple-icons/tree/14.0.0).
- The [profile picture](assets/profile.webp) and [Synthesis Labs background](assets/banner.webp) are optimized copies of the FLuX profile and YouTube artwork.
- The [desktop](assets/aura.webp) and [mobile](assets/aura-small.webp) backgrounds use the edges of the glowing F artwork. The [footer emblem](assets/mark.svg) has a [glowing version](assets/glowing-f.svg) for browser tabs, with PNG variants for the [fallback icon](assets/glowing-f.png) and [home screen](assets/glowing-f-touch.png).
