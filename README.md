# FLuX

Open [index.html](index.html) in a browser to preview the page. No build or install is needed.

## Change a link

Edit the `href` of a link inside `<nav>` in [index.html](index.html). Use a full HTTPS URL. To add another platform, duplicate an existing social link, change its label and destination, and point the image at a local icon in `assets/`. Keep the `target` and `rel` attributes intact.

The first link uses the `featured` class. The icon shortcuts and copy menu come from the same list. The share menu includes the page address when served over HTTP or HTTPS. A local file preview only offers the public destinations.

## Hosting

Serve `index.html`, `style.css`, `share.js`, and the `assets/` folder together over HTTPS. Relative paths support hosting under a project subdirectory.

The page loads only local resources. It uses a restrictive content security policy and sends [outbound links without a referrer](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/noreferrer). If the host supports custom response headers, add the following for protection against embedding and MIME type sniffing. [Frame restrictions require an HTTP response header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

```http
Content-Security-Policy: frame-ancestors 'none'
X-Content-Type-Options: nosniff
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

## Assets

- [Space Grotesk](https://github.com/floriankarsten/space-grotesk) is bundled under the [SIL Open Font License](assets/OFL.txt).
- Platform marks come from [Simple Icons v14](https://github.com/simple-icons/simple-icons/tree/14.0.0). The FLuX monogram is in [mark.svg](assets/mark.svg).
- The built-in image generator produced the background, exported as [desktop](assets/chrome.webp) and [mobile](assets/chrome-small.webp) WebP files.

<details>
<summary>Background prompt</summary>

Use case: stylized-concept. Wide 16:10 abstract wallpaper for a premium modern developer's social profile. An elegant and very minimal high-end 3D render, almost black. Floating fluid ribbons of satin-polished black titanium and liquid chrome, catching brilliant electric blue, blue-violet and cool silver rim lighting, flow diagonally sinuously across the FAR LEFT and FAR RIGHT only. Soft studio highlights, complex layered folds, elegantly swept mirror curves. Like a macro photograph of an abstract twisting liquid metal sculpture. Right edge has a very large sweeping S shaped folded metal ribbon flowing in from the upper right, bending around the right edge through to the bottom right. Left edge has a lower sweeping folded wave rising from bottom left, arcing to middle left. A few fine razor sharp light lines over broader almost-black areas, ethereal subtle indigo-blue reflected glow. Asymmetric balanced dramatic composition. The middle 45 percent is EMPTY nearly pure black negative space from top to bottom, edges softly disappearing into black, so centered interface can go there later. This is an ultra refined minimalist contemporary tech aesthetic. Smooth curves and gradients, luminous and glossy. NO text, NO icons, NO UI, NO logos, no characters, no anime, no stars or particles, no scenery, no rainbow, no pinks or reds, no illustration, no concentric circles. Full bleed.

</details>
