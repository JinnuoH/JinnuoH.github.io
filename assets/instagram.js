const instagram = document.querySelector(".instagram-embed");

function loadInstagram() {
  if (!instagram.open) return;

  instagram.removeEventListener("toggle", loadInstagram);
  const script = document.createElement("script");
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  script.addEventListener("error", () => {
    instagram.querySelector(".instagram-status").hidden = false;
  }, { once: true });
  document.head.append(script);
}

instagram.addEventListener("toggle", loadInstagram);
loadInstagram();
