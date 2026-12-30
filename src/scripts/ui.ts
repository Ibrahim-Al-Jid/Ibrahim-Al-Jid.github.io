// Page chrome: reading progress, the contents rail, copy-link. All of it is an
// enhancement: with scripting off the page is complete and readable.

const bar = document.getElementById('progress');
if (bar) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

// Contents rail on a case study: mark the section you are reading.
const rail = document.querySelector('.cs-contents');
if (rail) {
  const links = Array.from(rail.querySelectorAll('a'));
  const pairs = links
    .map((a) => [a, document.querySelector(a.getAttribute('href') || '')] as const)
    .filter(([, el]) => el);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        pairs.find(([, el]) => el === entry.target)?.[0].setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-15% 0px -70% 0px' },
  );
  pairs.forEach(([, el]) => io.observe(el as Element));
}

// Case-study copy-link control.
const copyBtn = document.querySelector('[data-copy-link]');
copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    const original = copyBtn.getAttribute('data-label') || copyBtn.textContent || '';
    copyBtn.textContent = copyBtn.getAttribute('data-copied') || 'Copied';
    window.setTimeout(() => { copyBtn.textContent = original; }, 1600);
  } catch {
    /* clipboard unavailable: the URL is in the address bar */
  }
});

// "/" jumps to the archive search from anywhere on the page, the way a search
// box on a documentation site does. Escape clears the filter and hands the
// focus back to the page. Neither runs while the reader is typing elsewhere.
const search = document.getElementById('archive-search') as HTMLInputElement | null;
if (search) {
  document.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement | null;
    const typing =
      !!target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      search.focus();
      search.select();
      return;
    }
    if (event.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      search.dispatchEvent(new Event('input', { bubbles: true }));
      search.blur();
    }
  });
}

// Copy the address instead of opening a mail client for someone who wants to
// paste it into their own. Falls back to selecting the text if the clipboard
// is unavailable.
const copyEmail = document.querySelector('[data-copy-email]') as HTMLButtonElement | null;
copyEmail?.addEventListener('click', async () => {
  const address = copyEmail.getAttribute('data-copy-email') || '';
  const label = copyEmail.getAttribute('data-copied') || 'Copied';
  const original = copyEmail.textContent || '';
  try {
    await navigator.clipboard.writeText(address);
    copyEmail.textContent = label;
  } catch {
    copyEmail.textContent = address;
  }
  window.setTimeout(() => {
    copyEmail.textContent = original;
  }, 1600);
});

// Archive preview: on a device with a real pointer, hovering a row shows what
// the project looks like. It follows the cursor, never takes the click, and
// does nothing at all on touch, where it would only get in the way.
const preview = document.getElementById('row-preview');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (preview && finePointer) {
  const img = preview.querySelector('img') as HTMLImageElement | null;
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.archive-row'));
  let raf = 0;
  let target: { x: number; y: number } | null = null;
  const place = () => {
    raf = 0;
    if (!target) return;
    const box = preview.getBoundingClientRect();
    const margin = 18;
    let x = target.x + margin;
    let y = target.y - box.height / 2;
    if (x + box.width > window.innerWidth - margin) x = target.x - box.width - margin;
    y = Math.min(Math.max(y, margin), window.innerHeight - box.height - margin);
    preview.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };
  rows.forEach((row) => {
    const src = row.getAttribute('data-image');
    if (!src || !img) return;
    row.addEventListener('pointerenter', (event) => {
      img.src = src;
      target = { x: event.clientX, y: event.clientY };
      preview.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(place);
    });
    row.addEventListener('pointermove', (event) => {
      target = { x: event.clientX, y: event.clientY };
      if (!raf) raf = requestAnimationFrame(place);
    });
    row.addEventListener('pointerleave', () => {
      target = null;
      preview.classList.remove('is-visible');
    });
  });
}
