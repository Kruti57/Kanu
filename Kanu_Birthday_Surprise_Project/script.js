(() => {
  "use strict";

  const gate = document.getElementById("gate");
  const stage = document.getElementById("stage");
  const gift = document.getElementById("gift");
  const pages = Array.from(document.querySelectorAll(".book .pg"));
  const prev = document.getElementById("pv");
  const next = document.getElementById("nx");
  const dots = Array.from(document.querySelectorAll("#dots b"));
  const book = document.getElementById("book");
  const corner = document.getElementById("corner");
  const peel = document.getElementById("peel");
  const closePeel = document.getElementById("pc");
  const wish = document.getElementById("wish");
  let currentPage = 0;

  function openSurprise() {
    gate.classList.add("off");
    stage.classList.add("on");
    document.body.classList.add("surprise-open");
    showPage(0);
  }

  function showPage(index) {
    currentPage = Math.max(0, Math.min(index, pages.length - 1));
    pages.forEach((page, i) => {
      page.classList.toggle("turned", i < currentPage);
      page.style.zIndex = String(pages.length - i);
    });
    if (prev) prev.disabled = currentPage === 0;
    if (next) next.disabled = currentPage === pages.length - 1;
    dots.forEach((dot, i) => dot.classList.toggle("on", i === currentPage));
  }

  gift?.addEventListener("click", openSurprise);
  prev?.addEventListener("click", () => showPage(currentPage - 1));
  next?.addEventListener("click", () => showPage(currentPage + 1));

  // Allow tapping a visible book page to turn forward.
  pages.forEach((page, index) => {
    page.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      if (index === currentPage && currentPage < pages.length - 1) {
        showPage(currentPage + 1);
      }
    });
  });

  // Swipe support for phones and tablets.
  let touchStartX = 0;
  book?.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  book?.addEventListener("touchend", (event) => {
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 45) showPage(currentPage + (delta < 0 ? 1 : -1));
  }, { passive: true });

  document.querySelectorAll(".bl").forEach((balloon) => {
    balloon.addEventListener("click", () => {
      if (wish) {
        wish.textContent = balloon.dataset.w || "A little happiness for you 💖";
        wish.classList.remove("pop");
        void wish.offsetWidth;
        wish.classList.add("pop");
      }
      balloon.classList.add("pop");
      window.setTimeout(() => balloon.classList.remove("pop"), 500);
    });
  });

  corner?.addEventListener("click", () => peel?.classList.add("on"));
  closePeel?.addEventListener("click", () => peel?.classList.remove("on"));
  peel?.addEventListener("click", (event) => {
    if (event.target === peel) peel.classList.remove("show");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") peel?.classList.remove("on");
    if (!stage?.classList.contains("visible")) return;
    if (event.key === "ArrowRight") showPage(currentPage + 1);
    if (event.key === "ArrowLeft") showPage(currentPage - 1);
  });

  showPage(0);
})();
