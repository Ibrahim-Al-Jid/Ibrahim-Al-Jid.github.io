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
