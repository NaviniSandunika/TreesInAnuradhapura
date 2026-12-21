/**
 * Shared page behaviour: the reading progress bar and footnote previews on
 * chapters, the top bar that hides while scrolling down on small screens,
 * and closing chapter menus when clicking outside them.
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

/*
 * Footnote previews: hovering or focusing a note number shows the note in a
 * small popup, so readers need not jump to the end of the chapter. On touch
 * screens a tap opens the popup instead of jumping; a link inside it still
 * leads to the note in the list.
 */
const notesSection = document.querySelector('.chapter-notes');

if (notesSection) {
  const popup = document.createElement('div');
  popup.className = 'fn-popup';
  popup.id = 'fn-popup';
  popup.setAttribute('role', 'tooltip');
  popup.hidden = true;
  document.body.append(popup);

  let current = null;
  let showTimer = 0;
  let hideTimer = 0;
  let lastPointer = 'mouse';

  const place = (ref) => {
    const gap = 8;
    const box = ref.getBoundingClientRect();
    const width = popup.offsetWidth;
    const height = popup.offsetHeight;
    const left = Math.min(
      Math.max(gap, box.left + box.width / 2 - width / 2),
      window.innerWidth - width - gap,
    );
    // Below the number when there is room, otherwise above it.
    const below = box.bottom + gap + height <= window.innerHeight;
    popup.style.left = `${left}px`;
    popup.style.top = `${below ? box.bottom + gap : Math.max(gap, box.top - gap - height)}px`;
  };

  const show = (ref) => {
    clearTimeout(hideTimer);
    if (current === ref) return;
    const note = document.getElementById(ref.hash.slice(1));
    if (!note) return;
    hide();
    const body = note.cloneNode(true);
    body.removeAttribute('id');
    body.querySelector('.fn-back')?.remove();
    const label = document.createElement('a');
    label.className = 'fn-popup-label';
    label.href = ref.hash;
    label.textContent = ref.textContent;
    label.title = notesSection.dataset.openLabel;
    label.setAttribute('aria-label', `${notesSection.dataset.openLabel} ${ref.textContent}`);
    const text = document.createElement('span');
    text.innerHTML = body.innerHTML.trim();
    popup.replaceChildren(label, ' ', text);
    popup.hidden = false;
    place(ref);
    ref.setAttribute('aria-describedby', popup.id);
    current = ref;
  };

  function hide() {
    clearTimeout(showTimer);
    if (!current) return;
    current.removeAttribute('aria-describedby');
    popup.hidden = true;
    current = null;
  }

  const hideSoon = () => {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hide, 250);
  };

  const refOf = (target) => target.closest?.('.fnref');

  document.addEventListener('pointerdown', (event) => {
    lastPointer = event.pointerType;
  });

  document.addEventListener('pointerover', (event) => {
    if (event.pointerType !== 'mouse') return;
    const ref = refOf(event.target);
    if (ref) {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      showTimer = setTimeout(() => show(ref), 120);
    } else if (popup.contains(event.target)) {
      clearTimeout(hideTimer);
    }
  });

  document.addEventListener('pointerout', (event) => {
    if (event.pointerType !== 'mouse') return;
    const from = refOf(event.target) || (popup.contains(event.target) && popup);
    const to = event.relatedTarget;
    if (from && !(to && (from.contains(to) || popup.contains(to)))) hideSoon();
  });

  document.addEventListener('focusin', (event) => {
    const ref = refOf(event.target);
    // Keyboard focus only: a tap or click also focuses the link, and is handled below.
    if (ref && ref.matches(':focus-visible')) show(ref);
    else if (!popup.contains(event.target)) hide();
  });

  document.addEventListener('click', (event) => {
    const ref = refOf(event.target);
    if (ref && lastPointer !== 'mouse') {
      // Touch and pen: a tap previews the note; tapping the same number again closes it.
      event.preventDefault();
      if (current === ref) hide();
      else show(ref);
    } else if (!popup.contains(event.target)) {
      hide();
    }
  });

  // Following the link inside the popup jumps to the note; close the popup.
  popup.addEventListener('click', (event) => {
    if (event.target.closest('a')) hide();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && current) {
      const ref = current;
      hide();
      if (popup.contains(document.activeElement)) ref.focus();
    }
  });

  // The popup is placed against the viewport: it follows its number while the
  // page scrolls, and closes once the number leaves the screen.
  const follow = () => {
    if (!current) return;
    const box = current.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) hide();
    else place(current);
  };
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow);
}
