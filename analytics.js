(() => {
  const website = document.currentScript.dataset.websiteId.trim();
  const validId = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(website);
  const host = location.hostname;
  const preview = host === "localhost" || host === "[::1]" || host.startsWith("127.")
    || host.endsWith(".localhost") || /\.\w[\w-]*\.pages\.dev$/.test(host);
  if (!validId || location.protocol !== "https:" || preview
      || navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  // Keep only campaign labels and the referring origin. Drop full URLs, fragments
  // and unrelated parameters, including the app chooser's fallback fragment.
  const incoming = new URLSearchParams(location.search);
  const campaign = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = incoming.get(key);
    if (value && /^[a-z0-9_-]{1,64}$/i.test(value)) campaign.set(key, value);
  }
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const page = {
    website,
    hostname: host,
    url: location.pathname + (campaign.size ? "?" + campaign : ""),
    title: document.title,
    language: navigator.language,
    screen: screen.width + "x" + screen.height,
    referrer: referrer && referrer.origin !== location.origin ? referrer.origin : ""
  };

  // Send only to Umami's public event endpoint. Navigation never waits on it.
  function send(event = {}) {
    fetch("https://gateway.umami.is/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      body: JSON.stringify({ type: "event", payload: { ...page, ...event } })
    }).catch(() => {
      // Offline visitors and people using blockers can still use every link.
    });
  }

  send();
  document.addEventListener("click", (event) => {
    // Opening the mobile chooser cancels the original click. Count only the
    // final selection so closing the chooser never counts as an outbound tap.
    if (event.defaultPrevented) return;
    const link = event.target.closest("a");
    if (!link) return;
    const destination = link.closest("[data-destination]")?.dataset.destination;
    if (!destination) return;
    const method = link.classList.contains("open-app") ? "app" : "browser";
    send({ name: "Open " + destination, data: { destination, method } });
  });
})();
