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
  const openOne = document.getElementById('open-one');
  const saveOne = document.getElementById('save-one');
  const saveAll = document.getElementById('save-all');
  const zipAll = document.getElementById('zip-all');

  const fileName = (png) => png.split('/').pop();
  let current = 0;

  function show(i) {
    current = i;
    const { label: text, png } = frames[i].dataset;
    count.textContent = i + 1;
    label.textContent = text;
    downloadOne.href = png;
    downloadOne.setAttribute('download', fileName(png));
    openOne.href = png.replace('export/', 'slides/').replace(/\.png$/, '.html');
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
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });
  window.addEventListener('resize', () => go(current, false));

  show(0);

  const zonesToggle = document.getElementById('zones-toggle');
  zonesToggle.addEventListener('click', () => {
    const on = document.querySelector('.phone').classList.toggle('show-zones');
    zonesToggle.setAttribute('aria-pressed', String(on));
    zonesToggle.textContent = on ? 'Hide TikTok zones' : 'Show TikTok zones';
  });

  // On phones, the share sheet's "Save Image(s)" puts slides straight into
  // the camera roll, which is where TikTok's photo picker looks.
  const touch = matchMedia('(pointer: coarse)').matches;
  let canShareFiles = false;
  try {
    canShareFiles = touch && !!navigator.canShare &&
      navigator.canShare({ files: [new File([new Blob()], 'slide.png', { type: 'image/png' })] });
  } catch {}
  if (!canShareFiles) return;

  const cache = new Map();
  const fileFor = (png) => {
    if (!cache.has(png)) {
      cache.set(png, fetch(png)
        .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.blob(); })
        .then((b) => new File([b], fileName(png), { type: 'image/png' })));
    }
    return cache.get(png);
  };

  async function share(pngs, btn) {
    const original = btn.dataset.label ?? (btn.dataset.label = btn.textContent);
    try {
      const files = await Promise.all(pngs.map(fileFor));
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
  saveOne.addEventListener('click', () => share([frames[current].dataset.png], saveOne));
  saveAll.addEventListener('click', () => share(frames.map((f) => f.dataset.png), saveAll));
})();
