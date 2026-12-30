# FLuX

Open [index.html](index.html) in a browser to preview the page. No build or install is needed.

## Change a link

Edit the `href` of a link inside `<nav>` in [index.html](index.html). Use a full HTTPS URL. To add another platform, duplicate an existing social link, change its label, destination and `data-destination` analytics name, and point the image at a local icon in `assets/`. Keep the `target` and `rel` attributes intact.

The first link uses the `featured` class. The icon shortcuts and copy menu come from the same list. The share menu includes the page address when served over HTTP or HTTPS. A local file preview only offers the public destinations.

## Mobile links

Tapping a supported profile or community link on mobile opens an app and browser chooser. Desktop clicks, unrecognized links and browsers without JavaScript keep the original HTTPS links.

[mobile.js](mobile.js) builds the app targets from the links in the page. Android uses [package-specific intents](https://developer.chrome.com/docs/android/intents). On iOS, Roblox, Instagram and X use app links with custom schemes. [YouTube](https://support.google.com/youtube/answer/7174035) uses Universal Links. The browser option opens the original HTTPS address in a new tab. Device preferences and in-app browsers can override how a link opens.

On Android Chrome and iPhone Safari, test each app choice with its app installed and check the destination profile or community. Return to the page and try the browser choice. With an app unavailable, confirm that the visitor can still use the HTTPS link. Also test a shortcut and a link opened from an in-app browser.

## Deploy with Cloudflare Workers

[Production](https://personal-web.flu7xy.workers.dev/) uses Workers Static Assets. Workers Builds watches `main` on [FLu7Xy/Personal-Web](https://github.com/FLu7Xy/Personal-Web). The project root is `/`, the build command is `exit 0` and the deploy command is `npx wrangler deploy`. No local build is needed.

[.assetsignore](.assetsignore) lists the public files. Add a matching `!/` entry when adding a new asset. Keep [the font license](assets/OFL.txt) with the font. Cloudflare reads [_headers](_headers) separately. Keep the resource policy there in sync with the HTML policy used in local previews. The response header also blocks framing.

### Verify a push

1. After pushing, open the Worker's **Deployments** tab. Look for a successful build triggered by the push to `main` with the same commit as `git rev-parse --short HEAD`. A manual deployment only verifies that the build ran.
2. Run these read-only checks in PowerShell. Expect HTTPS 200 with the security headers, followed by 404 for the README. The final command should print the same revision as `git rev-parse HEAD`.

```powershell
$site = 'https://personal-web.flu7xy.workers.dev'
curl.exe -fsSI "$site/"
curl.exe -sS -o NUL -w "%{http_code}\n" "$site/README.md"
curl.exe -fsS -H "Accept: application/vnd.github.sha" https://api.github.com/repos/FLu7Xy/Personal-Web/commits/main
```

Share the HTTPS URL. [HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security) tells browsers to use HTTPS for the next year after a secure visit. It does not redirect a first HTTP request. The static site has no server-side HTTP redirect.

If moving to `links.flu7xy.workers.dev`, first plan how to keep the old address working. Update the production origin in [analytics.js](analytics.js), Umami's website domain, these checks and any public profile links together. Sharing and Android fallback links use the current site automatically.

## Activate Umami Cloud

1. Use the [free Hobby plan](https://umami.is/pricing) in [Umami Cloud](https://cloud.umami.is/) and choose **Websites → Add website**. Enter `personal-web.flu7xy.workers.dev` and save.
2. Open **Edit → Tracking code** and copy just the public `data-website-id` value. Paste it into the empty `data-website-id=""` on the `analytics.js` line in [index.html](index.html). The existing code calls [Umami's event API](https://docs.umami.is/docs/api/sending-stats) directly. Adding another tracker would count visits twice.
3. Push to `main`. After the deployment, visit the live page, tap a link and check Umami's Realtime view. To distinguish visits from social bios, append `?utm_source=instagram&utm_medium=bio` or `?utm_source=youtube&utm_medium=bio` to your page URL.

[analytics.js](analytics.js) records one page view on load. The four click events are `Open Synthesis Labs`, `Open YouTube`, `Open Instagram` and `Open X`. Filter by the `method` property for `app` or `browser`. Opening or dismissing the chooser and copying links do not count. Clicks indicate intent only. An app may fail to launch and a visitor may leave without joining.

Tracking runs only at the exact HTTPS production origin with a valid Website ID. It stays off when the browser signals Do Not Track or Global Privacy Control. The site sets no analytics cookies. It sends the page path, title, hostname, referring origin, screen resolution, language and optional campaign labels (`utm_source`, `utm_medium`, `utm_campaign`). The provider also receives normal network request information. Use non-personal campaign labels.

## Assets

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk) is bundled under the [SIL Open Font License](assets/OFL.txt).
- Platform marks come from [Simple Icons v14](https://github.com/simple-icons/simple-icons/tree/14.0.0).
- The [profile picture](assets/profile.webp) and [Synthesis Labs background](assets/banner.webp) are optimized copies of the FLuX profile and YouTube artwork.
- The [desktop](assets/aura.webp) and [mobile](assets/aura-small.webp) backgrounds use the edges of the glowing F artwork. The [footer emblem](assets/mark.svg) has a [glowing version](assets/glowing-f.svg) for browser tabs, with PNG variants for the [fallback icon](assets/glowing-f.png) and [home screen](assets/glowing-f-touch.png).
