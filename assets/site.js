(() => {
  const track = document.getElementById('track');
  const frames = [...track.querySelectorAll('.frame')];
  const dots = [...document.querySelectorAll('.dots button')];
  const thumbs = [...document.querySelectorAll('.thumb')];
  const prev = document.querySelector('.nav.prev');
  const next = document.querySelector('.nav.next');
  const count = document.getElementById('count');
  const label = document.getElementById('current-label');
  const downloadOne = document.getElementById('download-one');
  const saveOne = document.getElementById('save-one');
  const saveAll = document.getElementById('save-all');
  const zipAll = document.getElementById('zip-all');

  let current = 0;

  function show(i) {
    current = i;
    const { label: text, png, name } = frames[i].dataset;
    count.textContent = i + 1;
    label.textContent = text;
    downloadOne.href = png;
    downloadOne.setAttribute('download', name);
    prev.disabled = i === 0;
    next.disabled = i === frames.length - 1;
    dots.forEach((d, n) => d.setAttribute('aria-selected', String(n === i)));
    thumbs.forEach((t, n) => (n === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
  }

  function go(i, smooth = true) {
    i = Math.max(0, Math.min(frames.length - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    show(i);
  }

  // Swiping (or trackpad scrolling) the phone updates the current slide.
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      if (!track.clientWidth) return;
      const i = Math.min(frames.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
      if (i !== current) show(i);
    });
  }, { passive: true });

  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
  thumbs.forEach((t, n) => t.addEventListener('click', () => {
    go(n, false);
    document.querySelector('.viewer').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    // Not while typing, or while search is open over the page.
    if (e.target.closest?.('input, textarea, select') || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });
  window.addEventListener('resize', () => go(current, false));

  show(0);

  // The row of this series' parts starts scrolled to the one that's open.
  const pill = document.querySelector('.pills [aria-current]');
  if (pill) pill.parentElement.scrollLeft = pill.offsetLeft - (pill.parentElement.clientWidth - pill.offsetWidth) / 2;

  // "In this part" names jump to their slide.
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
    go(Number(b.dataset.go), false);
    document.querySelector('.viewer').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));

  // A link to one slide (cities-part-2.html#03-boise, from search or a
  // series' covered list) opens on that slide.
  const fromHash = () => {
    const i = frames.findIndex((f) => f.id && f.id === decodeURIComponent(location.hash.slice(1)));
    if (i > 0) go(i, false);
  };
  fromHash();
  window.addEventListener('load', fromHash);
  window.addEventListener('hashchange', fromHash);

  // Phones: once the buttons at the top have scrolled away, the same four
  // things you do with every part stay in reach along the bottom. Each
  // button presses the real one, so they behave exactly the same.
  const quickbar = document.getElementById('quickbar');
  const mainActions = document.getElementById('main-actions');
  if (quickbar && mainActions && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { quickbar.hidden = e.isIntersecting; }).observe(mainActions);
    quickbar.querySelectorAll('[data-proxy]').forEach((q) => {
      const targets = () => q.dataset.proxy.split(' ').map((id) => document.getElementById(id)).filter((t) => t && !t.hidden);
      q.addEventListener('click', () => {
        const [t, fallback] = targets();
        if (!t) return;
        // If sharing failed, the next press goes to the plain download.
        if (/Couldn/.test(t.textContent) && fallback) { fallback.click(); return; }
        t.click();
        // "Ready, tap again" and a failed share show here too, in short.
        const mirror = () => { q.textContent = /Ready/.test(t.textContent) ? 'Tap again' : /Couldn/.test(t.textContent) ? 'Download' : q.dataset.label; };
        if (!q.watching) { q.watching = new MutationObserver(mirror); q.watching.observe(t, { childList: true, characterData: true, subtree: true }); }
      });
    });
  }

  // Copy buttons for the TikTok title and description.
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    const original = btn.textContent;
    let timer = 0;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(document.getElementById(btn.dataset.copy).textContent);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = btn.closest('.quickbar') ? 'Failed' : 'Couldn’t copy';
      }
      clearTimeout(timer);
      timer = setTimeout(() => { btn.textContent = original; }, 1600);
    });
  });

  // On phones, the share sheet's "Save Image(s)" puts slides straight into
  // the camera roll, which is where TikTok's photo picker looks.
  const touch = matchMedia('(pointer: coarse)').matches;
  let canShareFiles = false;
  try {
    canShareFiles = touch && !!navigator.canShare &&
      navigator.canShare({ files: [new File([new Blob()], 'slide.png', { type: 'image/png' })] });
  } catch {}

  // The YouTube Shorts video: on phones, the share sheet's "Save Video" puts
  // it in the camera roll, where the YouTube app's Shorts picker looks.
  const saveVideo = document.getElementById('save-video');
  let canShareVideo = false;
  try {
    canShareVideo = touch && !!saveVideo && !!navigator.canShare &&
      navigator.canShare({ files: [new File([new Blob()], 'video.mp4', { type: 'video/mp4' })] });
  } catch {}
  if (canShareVideo) {
    let video = null;
    saveVideo.hidden = false;
    saveVideo.addEventListener('click', async () => {
      const original = saveVideo.dataset.label ?? (saveVideo.dataset.label = saveVideo.textContent);
      try {
        video ??= fetch(saveVideo.dataset.src)
          .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.blob(); })
          .then((b) => new File([b], saveVideo.dataset.name, { type: 'video/mp4' }));
        await navigator.share({ files: [await video] });
        saveVideo.textContent = original;
      } catch (err) {
        if (err.name === 'NotAllowedError') saveVideo.textContent = 'Ready, tap again';
        else if (err.name !== 'AbortError') { video = null; saveVideo.textContent = 'Couldn’t share, use Download'; }
      }
    });
  }

  if (!canShareFiles) return;

  const cache = new Map();
  const fileFor = ({ png, name }) => {
    if (!cache.has(png)) {
      cache.set(png, fetch(png)
        .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.blob(); })
        .then((b) => new File([b], name, { type: 'image/png' })));
    }
    return cache.get(png);
  };

  async function share(slides, btn) {
    const original = btn.dataset.label ?? (btn.dataset.label = btn.textContent);
    try {
      const files = await Promise.all(slides.map(fileFor));
      await navigator.share({ files });
      btn.textContent = original;
    } catch (err) {
      // Browsers drop the tap's permission if the download took too long;
      // the files are cached now, so a second tap opens the sheet instantly.
      if (err.name === 'NotAllowedError') btn.textContent = 'Ready, tap again';
      else if (err.name !== 'AbortError') btn.textContent = 'Couldn’t share, use Download';
    }
  }

  saveOne.hidden = false;
  saveAll.hidden = false;
  zipAll.classList.remove('primary');
  zipAll.textContent = 'Get .zip';
  saveOne.addEventListener('click', () => share([frames[current].dataset], saveOne));
  saveAll.addEventListener('click', () => share(frames.map((f) => f.dataset), saveAll));
})();
