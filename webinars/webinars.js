(() => {
  const modal = document.getElementById("webinar-modal");
  if (!modal) return;
  const openers = document.querySelectorAll("[data-open-webinar]");
  const closers = modal.querySelectorAll("[data-close-webinar]");
  let lastFocus = null;
  const openModal = (id, updateUrl = true) => {
    if (id !== "online-business-growth") return;
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("webinar-modal-open");
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("webinar", id);
      history.pushState({ webinar: id }, "", url);
    }
    window.setTimeout(() => modal.querySelector(".webinar-modal-close")?.focus(), 30);
  };
  const closeModal = (updateUrl = true) => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("webinar-modal-open");
    if (updateUrl && new URLSearchParams(location.search).has("webinar")) {
      const url = new URL(location.href);
      url.searchParams.delete("webinar");
      history.replaceState({}, "", url);
    }
    lastFocus?.focus?.();
  };
  openers.forEach(button => button.addEventListener("click", () => openModal(button.dataset.openWebinar)));
  closers.forEach(button => button.addEventListener("click", () => closeModal()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    if (event.key === "Tab" && modal.classList.contains("is-open")) {
      const items = [...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("popstate", () => {
    const id = new URLSearchParams(location.search).get("webinar");
    if (id) openModal(id, false); else closeModal(false);
  });
  const selected = new URLSearchParams(location.search).get("webinar");
  if (selected) openModal(selected, false);
})();