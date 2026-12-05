const cards = [...document.querySelectorAll(".online-grid > details")];
if (cards.length && !("name" in HTMLDetailsElement.prototype)) {
  for (const card of cards) {
    card.addEventListener("toggle", () => {
      if (!card.open) return;
      for (const other of cards) {
        if (other !== card) other.open = false;
      }
    });
  }
}

const instagram = document.querySelector(".instagram-inline");
const youtube = document.getElementById("youtube");

function loadOnOpen(card, load) {
  if (!card) return;

  function onToggle() {
    if (!card.open) return;
    card.removeEventListener("toggle", onToggle);
    load();
  }

  card.addEventListener("toggle", onToggle);
  onToggle();
}

if (instagram?.querySelector(".instagram-media")) {
  loadOnOpen(instagram, () => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.head.append(script);
  });
}

const video = youtube?.querySelector("template");
if (video) {
  loadOnOpen(youtube, () => {
    const frame = video.content.firstElementChild.cloneNode();
    frame.src = frame.dataset.src;
    video.replaceWith(frame);
  });
}
