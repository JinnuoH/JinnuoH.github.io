const mobileNavigation = matchMedia("(max-width: 760px)");
document.documentElement.classList.add("menu-enabled");

document.addEventListener("click", (event) => {
  const toggle = document.querySelector(".menu-toggle");
  if (!toggle || !mobileNavigation.matches) return;

  const expanded = toggle.getAttribute("aria-expanded") === "true";
  if (event.target.closest(".menu-toggle")) {
    toggle.setAttribute("aria-expanded", String(!expanded));
  } else if (expanded && (!event.target.closest("#main-navigation") || event.target.closest("#main-navigation a"))) {
    toggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  const toggle = document.querySelector('.menu-toggle[aria-expanded="true"]');
  if (event.key !== "Escape" || !toggle || !mobileNavigation.matches) return;

  toggle.setAttribute("aria-expanded", "false");
  toggle.focus();
});

mobileNavigation.addEventListener("change", () => {
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
});
