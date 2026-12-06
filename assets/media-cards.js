const wideProfiles = matchMedia("(width > 650px)");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const cardAnimations = new WeakMap();
let scrollSection;

function reserveScrollSpace(section, limit = Infinity) {
  const page = document.scrollingElement;
  if (!page.scrollTop) {
    section.style.minBlockSize = "";
    return;
  }

  // Keep enough document below the viewport to avoid a jump when a card shrinks.
  const roomBelow = Math.max(0, page.scrollHeight - page.clientHeight - page.scrollTop);
  const minimum = Math.max(0, Math.min(limit, Math.ceil(section.getBoundingClientRect().height - roomBelow)));
  section.style.minBlockSize = minimum ? `${minimum}px` : "";
}

window.addEventListener("scroll", () => {
  if (!scrollSection?.isConnected || !scrollSection.style.minBlockSize) return;
  reserveScrollSpace(scrollSection, parseFloat(scrollSection.style.minBlockSize));
}, { passive: true });

document.addEventListener("click", event => {
  const summary = event.target.closest(".online details > summary");
  if (!summary || event.defaultPrevented || event.button !== 0) return;
  scrollSection = summary.closest(".online");
  reserveScrollSpace(scrollSection);
  if (!summary.classList.contains("media-summary") || !wideProfiles.matches || reduceMotion.matches || !summary.animate) return;

  event.preventDefault();
  const card = summary.parentElement;
  const cards = Array.from(card.parentElement.children);
  const before = cards.map(item => item.getBoundingClientRect());
  cards.forEach(item => cardAnimations.get(item)?.cancel());

  const opening = !card.open;
  if (opening) cards.forEach(item => { if (item !== card) item.open = false; });
  card.open = opening;

  // Project each card from its previous position and size to the new grid.
  const after = cards.map(item => item.getBoundingClientRect());
  cards.forEach((item, index) => {
    const old = before[index];
    const next = after[index];
    const x = old.left - next.left;
    const y = old.top - next.top;
    const width = old.width / next.width;
    const height = old.height / next.height;
    const animation = item.animate([
      { transform: `translate(${x}px, ${y}px) scale(${width}, ${height})` },
      { transform: "none" },
    ], { duration: 340, easing: "cubic-bezier(.22, .75, .25, 1)" });
    cardAnimations.set(item, animation);
  });
});

let instagramLoaded = false;
document.addEventListener("toggle", event => {
  const card = event.target;
  if (!(card instanceof HTMLDetailsElement) || !card.open) return;

  if (card.matches(".instagram-inline") && !instagramLoaded && card.querySelector(".instagram-media")) {
    instagramLoaded = true;
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.addEventListener("error", () => {
      instagramLoaded = false;
      script.remove();
    });
    document.head.append(script);
  }

  if (card.id === "youtube") {
    const video = card.querySelector("template");
    if (!video) return;
    const frame = video.content.firstElementChild.cloneNode();
    frame.src = frame.dataset.src;
    video.replaceWith(frame);
  }
}, true);
