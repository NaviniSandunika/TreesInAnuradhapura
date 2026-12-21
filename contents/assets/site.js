/**
 * Chapter pages: keeps the section menu in step with scrolling, drives the
 * previous and next arrows, and closes chapter menus when clicking outside.
 *
 * Scroll-snapping and keyboard scrolling are plain CSS and browser behaviour.
 */

const sections = Array.from(document.querySelectorAll('.chapter-sections > .section'));
const menu = document.getElementById('chapter-menu');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Marks the menu item for the given section id as the current one. */
function setActive(id) {
  if (!menu) return;
  for (const item of menu.querySelectorAll('[data-menuanchor]')) {
    const active = item.dataset.menuanchor === id;
    item.classList.toggle('active', active);
    if (active) {
      item.setAttribute('aria-current', 'true');
    } else {
      item.removeAttribute('aria-current');
    }
  }
}

function activeId() {
  return menu?.querySelector('li.active')?.dataset.menuanchor;
}

/** Scrolls to the section `step` places away from the current one. */
function go(step) {
  const index = sections.findIndex((section) => section.id === activeId());
  const target = sections[Math.min(sections.length - 1, Math.max(0, index + step))];
  target?.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
}

menu?.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-step]');
  if (!link) return;
  event.preventDefault();
  go(Number(link.dataset.step));
});

if ('IntersectionObserver' in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      if (visible.length === 0) return;
      const best = visible.reduce((a, b) => (b.intersectionRatio > a.intersectionRatio ? b : a));
      setActive(best.target.id);
    },
    { threshold: [0.25, 0.5, 0.75] },
  );
  sections.forEach((section) => observer.observe(section));
}

setActive(location.hash ? location.hash.slice(1) : sections[0]?.id);
window.addEventListener('hashchange', () => setActive(location.hash.slice(1)));

/* Reading mode: a thin bar at the top shows how far through the chapter you are. */
const progressBar = document.querySelector('.reading-progress-bar');
const chapter = document.querySelector('.chapter-sections.reading');

if (progressBar && chapter) {
  let queued = false;
  const update = () => {
    queued = false;
    const top = chapter.getBoundingClientRect().top + window.scrollY;
    const length = chapter.offsetHeight - window.innerHeight;
    const done = length > 0 ? (window.scrollY - top) / length : 1;
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, done))})`;
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}

document.addEventListener('click', (event) => {
  for (const details of document.querySelectorAll('details.chapter-menu[open]')) {
    if (!details.contains(event.target)) details.open = false;
  }
});
