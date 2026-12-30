const links = document.querySelectorAll("nav a");
const shortcuts = document.querySelector(".shortcuts");
const share = document.querySelector(".share");
const dialog = document.querySelector("#share-menu");
const statusLine = dialog.querySelector('[role="status"]');
const fallback = dialog.querySelector("input");

function addCopyOption(label, url, image) {
  const option = document.createElement("button");
  option.type = "button";
  option.setAttribute("aria-label", "Copy link to " + label);
  const icon = image.cloneNode();
  icon.removeAttribute("class");
  option.append(icon, label);
  option.addEventListener("click", async () => {
    fallback.hidden = true;
    try {
      await navigator.clipboard.writeText(url);
      statusLine.textContent = label + " link copied!";
    } catch {
      fallback.value = url;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      statusLine.textContent = "Copy the selected link below.";
    }
  });
  dialog.querySelector(".choices").append(option);
}

// Only share the page address when hosted. Exclude tracking parameters and fragments.
if (location.protocol === "https:" || location.protocol === "http:") {
  addCopyOption("This page", location.origin + location.pathname, document.querySelector(".avatar"));
}

for (const link of links) {
  const label = link.querySelector("span").firstChild.textContent.trim();
  const image = link.querySelector("img");
  addCopyOption(label, link.href, image);
  if (!link.classList.contains("featured")) {
    const shortcut = link.cloneNode();
    shortcut.setAttribute("aria-label", label);
    shortcut.append(image.cloneNode());
    shortcuts.append(shortcut);
  }
}
shortcuts.hidden = shortcuts.childElementCount === 0;

if (typeof dialog.showModal === "function") {
  share.hidden = false;
  share.addEventListener("click", () => {
    fallback.hidden = true;
    statusLine.textContent = "Choose a link to copy.";
    dialog.showModal();
  });
  for (const menu of document.querySelectorAll("dialog")) {
    menu.querySelector(".close").addEventListener("click", () => menu.close());
    menu.addEventListener("click", (event) => {
      if (event.target === menu) menu.close();
    });
  }
}
