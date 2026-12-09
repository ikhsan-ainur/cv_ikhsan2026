document.documentElement.classList.add("js");
const localized = (english, indonesian) => window.cvLanguage?.() === 'en' ? english : indonesian;

document.querySelector('[data-copy-email]')?.addEventListener('click', async () => {
  const status = document.querySelector('[data-copy-status]');
  try { await navigator.clipboard.writeText('ikhsannainurrohman@gmail.com'); status.textContent = localized('Email copied.', 'Email tersalin.'); }
  catch { status.textContent = localized('Select and copy this email: ikhsannainurrohman@gmail.com', 'Pilih dan salin email ini: ikhsannainurrohman@gmail.com'); }
});
const projectFilters = document.querySelectorAll('[data-project-filter]');
projectFilters.forEach(button => button.addEventListener('click', () => {
  projectFilters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let count = 0;
  document.querySelectorAll('[data-project-category]').forEach(item => {
    item.hidden = button.dataset.projectFilter !== 'semua' && !item.dataset.projectCategory.split(' ').includes(button.dataset.projectFilter);
    if (!item.hidden) count++;
  });
  document.querySelector('[data-project-status]').textContent = localized(`Showing ${count} projects.`, `Menampilkan ${count} proyek.`);
}));
window.addEventListener('hashchange', () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target?.closest('[hidden]')) {
    document.querySelector('[data-project-filter="semua"]')?.click();
    document.querySelector('[data-filter="semua"]')?.click();
    target.scrollIntoView();
  }
});
let printDetails = [];
window.addEventListener('beforeprint', () => {
  printDetails = [...document.querySelectorAll('details')].map(el => [el, el.open]);
  printDetails.forEach(([el]) => el.open = true);
});
window.addEventListener('afterprint', () => printDetails.forEach(([el, open]) => el.open = open));

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const menuBreakpoint = "(max-width: 991px)";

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
    if (event.target instanceof HTMLAnchorElement && window.matchMedia(menuBreakpoint).matches) {
      closeMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu(true);
    }
  });

  window.addEventListener("resize", () => {
    if (!window.matchMedia(menuBreakpoint).matches) closeMenu(false);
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

      filterStatus.textContent = localized(`Showing ${visibleCount} ${visibleCount === 1 ? 'entry' : 'entries'}.`, `Menampilkan ${visibleCount} entri.`);
      emptyState.hidden = visibleCount > 0;
    });
  });
}

// Each photo remains an ordinary link to the source when dialogs are unavailable.
const previewSelector = 'a[data-preview], .documentation-card .documentation-cover:not([href$=".pdf"]), .documentation-photos a';
if (document.querySelector(previewSelector) && typeof HTMLDialogElement !== "undefined") {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-labelledby", "viewer-caption");
  viewer.innerHTML = `
    <div class="viewer-bar">
      <h2 id="viewer-caption" aria-live="polite"></h2>
      <button type="button" class="viewer-close" data-close aria-label="${localized('Close', 'Tutup')}"><span aria-hidden="true">×</span></button>
    </div>
    <img class="viewer-image" alt="">
    <div class="viewer-actions">
      <a class="text-link" data-source></a>
      <div class="viewer-controls">
        <button type="button" data-previous>${localized('Previous', 'Sebelumnya')}</button>
        <button type="button" data-next>${localized('Next', 'Berikutnya')}</button>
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
    image.src = thumbnail ? (thumbnail.currentSrc || thumbnail.src) : link.href;
    image.alt = thumbnail?.alt || link.textContent.trim();
    const itemLabel = link.dataset.preview || (thumbnail?.alt || link.textContent.trim());
    const documentationTitle = link.closest('.documentation-card')?.querySelector('h3')?.textContent.trim();
    caption.textContent = documentationTitle ? `${documentationTitle} — ${itemLabel}` : itemLabel;
    source.href = link.href;
    source.textContent = link.pathname.toLowerCase().endsWith(".pdf") ? localized('Open full PDF', 'Buka PDF lengkap') : localized('Open original image', 'Buka gambar asli');
    controls.hidden = gallery.length < 2;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest(previewSelector);
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    gallery = Array.from((link.closest(".achievement-card") || link.closest(".documentation-card") || link.closest("section")).querySelectorAll(previewSelector))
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
  document.addEventListener('languagechange', () => {
    viewer.querySelector('[data-close]').setAttribute('aria-label', localized('Close', 'Tutup'));
    viewer.querySelector('[data-previous]').textContent = localized('Previous', 'Sebelumnya');
    viewer.querySelector('[data-next]').textContent = localized('Next', 'Berikutnya');
    if (viewer.open && gallery.length) showItem(current);
  });
}


// Reveal only once. The HTML remains readable without JavaScript.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealTargets = document.querySelectorAll('.home-hero-copy, .portrait-stack, .section-heading, .project-list > li, .achievement-card, .skill-grid > a, .timeline-item, .project-card, .campus-card, .education-grid > div, [data-reveal], [data-reveal-direction], .intro-portrait, .editorial-heading, .experience-row, .featured-project, .project-index-item, .capability-intro, .award-feature, .award-list > article');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
  revealTargets.forEach((target, index) => {
    target.classList.add('reveal');
    const group = target.closest('.intro-copy, .project-index, .experience-list, .award-list');
    const siblings = group ? Array.from(group.querySelectorAll('[data-reveal], .project-index-item, .experience-row, article')) : [];
    const delay = Math.max(0, siblings.indexOf(target));
    target.style.setProperty('--reveal-delay', Math.min(delay * 65, 260) + 'ms');
    observer.observe(target);
  });
  // Keyboard focus must never land on an invisible reveal target.
  document.addEventListener('focusin', event => {
    let target = event.target instanceof Element ? event.target : null;
    while (target) {
      if (target.classList.contains('reveal')) {
        target.style.setProperty('transition-duration', '0s');
        target.classList.add('is-visible');
        target.style.setProperty('--reveal-delay', '0ms');
        const revealed = target;
        requestAnimationFrame(() => revealed.style.removeProperty('transition-duration'));
        observer.unobserve(target);
      }
      target = target.parentElement;
    }
  });
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      document.documentElement.classList.remove('reveal-ready');
      observer.disconnect();
    }
  });
}

// A subtle reading indicator and active in-page links; never hijack scrolling.
const header = document.querySelector('.site-header');
const progress = document.createElement('div');
progress.className = 'reading-progress';
progress.setAttribute('aria-hidden', 'true');
header?.append(progress);
const topLink = document.querySelector('.back-to-profile');
if (topLink) {
  document.body.classList.add('has-back-to-profile');
  topLink.addEventListener('focus', () => topLink.classList.add('is-visible'));
  topLink.addEventListener('blur', () => requestAnimationFrame(updateReadingProgress));
}
let lastAnchorOffset = 0;
let scrollScheduled = false;
function updateReadingProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0) + ')';
  header?.classList.toggle('is-scrolled', window.scrollY > 16);
  const headerHeight = header?.getBoundingClientRect().height || 0;
  const offset = Math.ceil(headerHeight + 16);
  if (document.body.classList.contains('home-v2') && offset !== lastAnchorOffset) {
    document.documentElement.style.setProperty('scroll-padding-top', offset + 'px');
    lastAnchorOffset = offset;
  }
  if (topLink) topLink.classList.toggle('is-visible', window.scrollY > 500 || document.activeElement === topLink);
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateReadingProgress); }
}, { passive: true });
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();
document.addEventListener('click', event => {
  if (menuToggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.site-header')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav?.classList.remove('is-open');
  }
});
// Announce the initial archive count as well as subsequent filter results.
const initialProjectStatus = document.querySelector('[data-project-status]');
if (initialProjectStatus) initialProjectStatus.textContent = localized('Showing ' + document.querySelectorAll('[data-project-category]').length + ' projects.', 'Menampilkan ' + document.querySelectorAll('[data-project-category]').length + ' proyek.');
document.addEventListener('languagechange', () => {
  if (initialProjectStatus) initialProjectStatus.textContent = localized('Showing ' + document.querySelectorAll('[data-project-category]:not([hidden])').length + ' projects.', 'Menampilkan ' + document.querySelectorAll('[data-project-category]:not([hidden])').length + ' proyek.');
  if (filterStatus) {
    const count = document.querySelectorAll('[data-kategori]:not([hidden])').length;
    filterStatus.textContent = localized(`Showing ${count} ${count === 1 ? 'entry' : 'entries'}.`, `Menampilkan ${count} entri.`);
  }
  const copyStatus = document.querySelector('[data-copy-status]');
  if (copyStatus) copyStatus.textContent = '';
});


// Smooth native details enhancement. Native keyboard/print/no-JS behavior remains.
const detailsAnimations = new Map();
const enhancedDetails = document.querySelectorAll('.home-v2 .capability-details details, .experience-details');
function settleDetails(details, state) {
  const running = detailsAnimations.get(details);
  if (running) { running.animation.cancel(); detailsAnimations.delete(details); }
  details.open = state;
  details.style.removeProperty('height');
  details.style.removeProperty('overflow');
}
enhancedDetails.forEach(details => {
  const summary = details.querySelector('summary');
  const body = details.querySelector('.capability-body, .experience-details-body');
  if (!summary || !body || typeof details.animate !== 'function') return;
  summary.addEventListener('click', event => {
    if (event.defaultPrevented || motionPreference.matches || document.hidden) return;
    event.preventDefault();
    const running = detailsAnimations.get(details);
    const expanding = running ? !running.expanding : !details.open;
    const from = details.getBoundingClientRect().height;
    if (running) { running.animation.cancel(); detailsAnimations.delete(details); }
    details.style.height = from + 'px';
    details.style.overflow = 'hidden';
    details.open = true;
    const borders = parseFloat(getComputedStyle(details).borderTopWidth) + parseFloat(getComputedStyle(details).borderBottomWidth);
    const collapsed = summary.getBoundingClientRect().height + borders;
    const expanded = collapsed + body.getBoundingClientRect().height;
    const animation = details.animate({ height: [from + 'px', (expanding ? expanded : collapsed) + 'px'] }, {
      duration: 300, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards'
    });
    detailsAnimations.set(details, { animation, expanding });
    animation.onfinish = () => {
      if (detailsAnimations.get(details)?.animation === animation) settleDetails(details, expanding);
    };
  });
});
function settleAllDetails() {
  Array.from(detailsAnimations.entries()).forEach(([details, state]) => settleDetails(details, state.expanding));
}
window.addEventListener('resize', settleAllDetails);
motionPreference.addEventListener('change', event => { if (event.matches) settleAllDetails(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) settleAllDetails(); });

// A small engineering tool follows the pointer without replacing the native cursor.
if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const toolCursor = document.createElement('div');
  toolCursor.className = 'tool-cursor';
  toolCursor.setAttribute('aria-hidden', 'true');
  toolCursor.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7.5a6 6 0 0 1-7.8 5.74l-6.1 6.1a2.1 2.1 0 0 1-3-3l6.1-6.1A6 6 0 0 1 18 2l-3.5 3.5 1 3 3 1L21 7.5Z"/></svg>';
  document.body.append(toolCursor);

  let pointerFrame = 0;
  let pointerX = 0;
  let pointerY = 0;
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    toolCursor.classList.add('is-visible');
    toolCursor.classList.toggle('is-interactive', event.target instanceof Element && !!event.target.closest('a,button,summary,[role="button"]'));
    if (pointerFrame) return;
    pointerFrame = requestAnimationFrame(() => {
      const x = Math.min(pointerX + 16, window.innerWidth - 34);
      const y = Math.min(pointerY + 16, window.innerHeight - 34);
      toolCursor.style.transform = `translate3d(${Math.max(0, x)}px, ${Math.max(0, y)}px, 0)`;
      pointerFrame = 0;
    });
  }, { passive: true });
  document.addEventListener('pointerout', event => {
    if (!event.relatedTarget) toolCursor.classList.remove('is-visible');
  });
  window.addEventListener('blur', () => toolCursor.classList.remove('is-visible'));
}
