// Page chrome: reading progress and scroll reveals. Both are enhancements:
// with scripting off the page is complete and readable.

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

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll('.reveal');
if (targets.length) {
  if (reduced) {
    targets.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' }
    );
    targets.forEach((el) => io.observe(el));
  }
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
