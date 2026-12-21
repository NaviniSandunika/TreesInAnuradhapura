/**
 * Shared page behaviour: the reading progress bar on chapters, the top bar
 * that hides while scrolling down on small screens, and closing chapter
 * menus when clicking outside them.
 */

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

/*
 * Small screens: hide the top bar while scrolling down, so it does not cover
 * the text, and show it again on any scroll up or near the top of the page.
 */
const navbar = document.querySelector('.navbar-fixed-top');
const smallScreen = window.matchMedia('(width <= 1026px)');

if (navbar) {
  let lastY = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    const nearTop = y <= 100;
    // Ignore small movements, so touch jitter does not make the bar flicker.
    if (!nearTop && Math.abs(y - lastY) <= 8) return;
    const menuOpen = navbar.querySelector('details[open]');
    document.body.classList.toggle(
      'nav-hidden',
      smallScreen.matches && !menuOpen && !nearTop && y > lastY,
    );
    lastY = y;
  };
  window.addEventListener('scroll', update, { passive: true });
  // Keyboard users tabbing into the hidden bar bring it back.
  navbar.addEventListener('focusin', () => document.body.classList.remove('nav-hidden'));
}

document.addEventListener('click', (event) => {
  for (const details of document.querySelectorAll('details.chapter-menu[open]')) {
    if (!details.contains(event.target)) details.open = false;
  }
});
