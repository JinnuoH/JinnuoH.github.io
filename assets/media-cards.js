let galleryTransition;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const compactGallery = matchMedia("(max-width: 600px)");

document.addEventListener("click", event => {
  const summary = event.target.closest(".online-grid > .media-card > summary");
  if (!summary || event.defaultPrevented) return;
  event.preventDefault();

  const card = summary.parentElement;
  const opening = !card.open;
  const update = () => {
    if (opening) {
      for (const sibling of card.parentElement.querySelectorAll(".media-card[open]")) {
        if (sibling !== card) sibling.open = false;
      }
    }
    card.open = opening;
    const headerBottom = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
    if (opening && summary.getBoundingClientRect().top < headerBottom) {
      summary.scrollIntoView({ block: "start", behavior: "instant" });
    }
  };

  if (compactGallery.matches || reduceMotion.matches || !document.startViewTransition) {
    update();
    return;
  }
  galleryTransition?.skipTransition();
  galleryTransition = document.startViewTransition(update);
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
