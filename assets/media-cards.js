let instagramLoaded = false;
document.addEventListener("toggle", event => {
  const card = event.target;
  if (!(card instanceof HTMLDetailsElement) || !card.open) return;

  if (card.matches(".media-card")) {
    const summary = card.querySelector(".media-summary");
    const headerBottom = document.querySelector(".masthead")?.getBoundingClientRect().bottom ?? 0;
    if (summary.getBoundingClientRect().top < headerBottom) {
      summary.scrollIntoView({ block: "start" });
    }
  }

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
