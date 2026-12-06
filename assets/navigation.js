if (typeof HTMLDialogElement !== "undefined" && HTMLDialogElement.prototype.showModal) {
  const root = document.documentElement;
  root.classList.add("menu-enabled");
  let pressedBackdrop = false;

  function closeDrawer(drawer) {
    if (!drawer.open) return;
    drawer.close();
    root.classList.remove("drawer-open");

    const toggle = document.querySelector(".menu-toggle");
    toggle.setAttribute("aria-expanded", "false");
    const returnFocus = toggle.getClientRects().length ? toggle : document.querySelector(".nav .wordmark");
    returnFocus.focus({ preventScroll: true });
  }

  document.addEventListener("pointerdown", (event) => {
    pressedBackdrop = event.target.id === "site-drawer";
  });

  document.addEventListener("click", (event) => {
    const drawer = document.querySelector("#site-drawer");
    if (!drawer) return;

    const toggle = event.target.closest(".menu-toggle");
    if (toggle && !drawer.open) {
      drawer.showModal();
      pressedBackdrop = false;
      drawer.scrollTop = 0;
      drawer.querySelector(".drawer-close").focus({ preventScroll: true });
      toggle.setAttribute("aria-expanded", "true");
      root.classList.add("drawer-open");
    } else if (event.target.closest("#site-drawer .drawer-close, #site-drawer a") ||
        (event.target === drawer && pressedBackdrop)) {
      closeDrawer(drawer);
    }
  });

  document.addEventListener("cancel", (event) => {
    if (event.target.id !== "site-drawer") return;
    event.preventDefault();
    closeDrawer(event.target);
  }, true);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const drawer = document.querySelector("#site-drawer[open]");
    if (!drawer) return;
    const first = drawer.querySelector(".drawer-head a");
    const last = drawer.querySelector(".drawer-links a:last-child");
    if (document.activeElement !== (event.shiftKey ? first : last)) return;

    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  });

  window.addEventListener("resize", () => {
    const drawer = document.querySelector("#site-drawer[open]");
    if (drawer && !document.querySelector(".menu-toggle").getClientRects().length) closeDrawer(drawer);
  });
}
