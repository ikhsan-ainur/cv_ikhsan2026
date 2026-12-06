document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  const closeMenu = (returnFocus) => {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
    if (returnFocus) menuToggle.focus();
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 767px)").matches) {
      closeMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (!window.matchMedia("(max-width: 767px)").matches) closeMenu(false);
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const achievements = document.querySelectorAll("[data-kategori]");
const filterStatus = document.querySelector("[data-filter-status]");
const emptyState = document.querySelector("[data-empty-state]");

if (filterButtons.length && achievements.length && filterStatus && emptyState) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });

      achievements.forEach((achievement) => {
        const isVisible = filter === "semua" || achievement.dataset.kategori === filter;
        achievement.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      filterStatus.textContent = `Menampilkan ${visibleCount} entri.`;
      emptyState.hidden = visibleCount > 0;
    });
  });
}

// Each thumbnail remains an ordinary link to the source when dialogs are unavailable.
if (document.querySelector("[data-preview]") && typeof HTMLDialogElement !== "undefined") {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-labelledby", "viewer-caption");
  viewer.innerHTML = `
    <div class="viewer-bar">
      <h2 id="viewer-caption" aria-live="polite"></h2>
      <button type="button" data-close>Tutup</button>
    </div>
    <img class="viewer-image" alt="">
    <div class="viewer-actions">
      <a class="text-link" data-source></a>
      <div class="viewer-controls">
        <button type="button" data-previous>Sebelumnya</button>
        <button type="button" data-next>Berikutnya</button>
      </div>
    </div>`;
  document.body.append(viewer);

  const caption = viewer.querySelector("h2");
  const image = viewer.querySelector("img");
  const source = viewer.querySelector("[data-source]");
  const controls = viewer.querySelector(".viewer-controls");
  let gallery = [];
  let current = 0;

  function showItem(index) {
    current = (index + gallery.length) % gallery.length;
    const link = gallery[current];
    const thumbnail = link.querySelector("img");
    image.src = thumbnail.currentSrc || thumbnail.src;
    image.alt = thumbnail.alt;
    caption.textContent = link.dataset.preview;
    source.href = link.href;
    source.textContent = link.pathname.toLowerCase().endsWith(".pdf") ? "Buka PDF lengkap" : "Buka gambar asli";
    controls.hidden = gallery.length < 2;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-preview]");
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    gallery = Array.from(link.closest("section").querySelectorAll("a[data-preview]"))
      .filter((item) => !item.closest("[hidden]"));
    showItem(gallery.indexOf(link));
    viewer.showModal();
  });

  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.querySelector("[data-previous]").addEventListener("click", () => showItem(current - 1));
  viewer.querySelector("[data-next]").addEventListener("click", () => showItem(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showItem(current + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
}
