(() => {
  const menu = document.querySelector("#open-menu");
  const android = /Android/i.test(navigator.userAgent);
  const mobile = android || /iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    || matchMedia("(pointer: coarse) and (hover: none)").matches;
  if (!mobile || typeof menu.showModal !== "function") return;

  const app = menu.querySelector(".open-app");
  const web = menu.querySelector(".open-web");
  const hint = menu.querySelector('[role="status"]');

  // Only build app links for recognized profile paths. Never pass arbitrary
  // URL parameters, fragments or intent fields from a link into an app.
  function destination(href) {
    const { origin, pathname } = new URL(href);
    const path = origin + pathname;
    const group = path.match(/^https:\/\/www\.roblox\.com\/communities\/(\d+)(?:\/[^/]*)?\/?$/);
    if (group) return {
      pkg: "com.roblox.client",
      uri: "roblox://navigation/group?groupId=" + group[1],
      label: "Open in Roblox"
    };
    const instagram = path.match(/^https:\/\/www\.instagram\.com\/([\w.]+)\/?$/);
    if (instagram) return {
      pkg: "com.instagram.android",
      uri: android ? path : "instagram://user?username=" + instagram[1]
    };
    const x = path.match(/^https:\/\/x\.com\/(\w+)\/?$/);
    if (x) return {
      pkg: "com.twitter.android",
      uri: android ? path : "twitter://user?screen_name=" + x[1]
    };
    // YouTube uses HTTPS Universal Links on iOS.
    if (/^https:\/\/www\.youtube\.com\/@[\w.-]+\/?$/.test(path)) {
      return { pkg: "com.google.android.youtube", uri: path };
    }
  }

  function appURL(target) {
    if (!android) return target.uri;
    const [scheme, address] = target.uri.split("://");
    // Keep Chrome on this page if the package cannot handle the intent.
    const fallback = location.protocol === "https:" || location.protocol === "http:"
      ? "S.browser_fallback_url=" + encodeURIComponent(location.origin + location.pathname + "#open-menu") + ";"
      : "";
    return "intent://" + address + "#Intent;scheme=" + scheme + ";package=" + target.pkg + ";" + fallback + "end";
  }

  for (const link of document.querySelectorAll("nav a, .shortcuts a")) {
    const target = destination(link.href);
    if (!target) continue;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const label = link.getAttribute("aria-label") || link.querySelector("span").firstChild.textContent.trim();
      menu.querySelector("h2").textContent = label;
      menu.dataset.destination = link.dataset.destination || "";
      app.querySelector("img").src = link.querySelector("img").src;
      app.querySelector("span").textContent = target.label || "Open in app";
      app.href = appURL(target);
      web.href = link.href;
      hint.hidden = true;
      menu.showModal();
    });
  }

  // Let the visitor's second tap launch the app directly. No timed redirects.
  app.addEventListener("click", () => {
    hint.textContent = "If nothing opens, check that the app is installed or choose the browser.";
    hint.hidden = false;
  });
  web.addEventListener("click", () => menu.close());
})();
