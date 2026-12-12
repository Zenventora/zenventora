(() => {
  const modal = document.getElementById("webinar-modal");
  if (!modal) return;
  const openers = document.querySelectorAll("[data-open-webinar]");
  const dateInput = document.getElementById("webinar_date");
  const getIndiaDateTime = () => {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    return Object.fromEntries(parts.filter(part => part.type !== "literal").map(part => [part.type, part.value]));
  };
  const toIsoDate = (year, month, day) => [year, month, day].join("-");
  const getNextAvailableSunday = () => {
    const now = getIndiaDateTime();
    const todayIso = toIsoDate(now.year, now.month, now.day);
    const todayUtc = new Date(todayIso + "T00:00:00Z");
    const isSunday = todayUtc.getUTCDay() === 0;
    const minutesNow = Number(now.hour) * 60 + Number(now.minute);
    if (isSunday && minutesNow < 15 * 60) return todayIso;
    const daysUntilSunday = (7 - todayUtc.getUTCDay()) % 7 || 7;
    todayUtc.setUTCDate(todayUtc.getUTCDate() + daysUntilSunday);
    return toIsoDate(String(todayUtc.getUTCFullYear()), String(todayUtc.getUTCMonth() + 1).padStart(2, "0"), String(todayUtc.getUTCDate()).padStart(2, "0"));
  };
  const validateWebinarDate = () => {
    if (!dateInput) return true;
    const value = dateInput.value;
    const minDate = getNextAvailableSunday();
    const selected = value ? new Date(value + "T00:00:00Z") : null;
    let message = "";
    if (!value) message = "Please choose your preferred Sunday.";
    else if (!selected || Number.isNaN(selected.getTime()) || selected.toISOString().slice(0, 10) !== value) message = "Please choose a valid date.";
    else if (selected.getUTCDay() !== 0) message = "Webinar sessions are available only on Sundays.";
    else if (value < minDate) message = "Past dates and closed sessions cannot be selected. Please choose an upcoming Sunday.";
    dateInput.setCustomValidity(message);
    return !message;
  };
  if (dateInput) {
    dateInput.min = getNextAvailableSunday();
    dateInput.addEventListener("change", validateWebinarDate);
    dateInput.addEventListener("input", validateWebinarDate);
    dateInput.addEventListener("focus", () => { dateInput.min = getNextAvailableSunday(); });
    const webinarForm = dateInput.closest("form");
    webinarForm?.addEventListener("submit", event => {
      dateInput.min = getNextAvailableSunday();
      if (!validateWebinarDate()) {
        event.preventDefault();
        dateInput.reportValidity();
        dateInput.focus();
      }
    }, true);
  }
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