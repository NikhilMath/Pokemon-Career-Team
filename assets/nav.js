// On every page: search over everything (series, parts, what each part
// covered, and planned series), the theme filters on the home page, and the
// "have I done it already?" tools on series pages and covered.html.
// Without this script every page still works as plain links.
(() => {
  const me = document.currentScript;
  // The same key the build writes on every covered item: lowercase letters
  // and digits only, accents folded (é counts as e).
  const keyOf = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const tokens = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  // Close but not the same: every word of one is a whole word of the other
  // ("New York City" and "New York"; not "art" and "earth", or 2 and 21).
  const near = (a, b) => {
    const A = tokens(a), B = tokens(b);
    if (!A.length || !B.length) return false;
    const [few, many] = A.length <= B.length ? [A, B] : [B, A];
    return few.every((t) => many.includes(t));
  };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const flash = (btn, text) => {
    const original = btn.dataset.label ?? (btn.dataset.label = btn.textContent);
    btn.textContent = text;
    clearTimeout(btn.timer);
    btn.timer = setTimeout(() => { btn.textContent = original; }, 1600);
  };
  const copy = async (btn, text) => {
    try { await navigator.clipboard.writeText(text); flash(btn, 'Copied'); } catch { flash(btn, 'Couldn’t copy'); }
  };

  // ---------- Search ----------

  // The index is only fetched the first time search opens.
  let catalog = null;
  const loadCatalog = () => catalog ?? (catalog = new Promise((resolve, reject) => {
    if (window.CATALOG) return resolve(window.CATALOG);
    const s = document.createElement('script');
    s.src = me.dataset.catalog;
    s.onload = () => resolve(window.CATALOG);
    s.onerror = () => { catalog = null; reject(new Error('catalog')); };
    document.head.append(s);
  }));

  let dialog = null, input = null, list = null;

  function results(data, q) {
    const key = keyOf(q);
    const out = [];
    if (!key) {
      for (const s of data.series) out.push({ text: s.name, sub: `${s.parts.length} part${s.parts.length === 1 ? '' : 's'} · ${s.status}`, url: s.url, kind: 'Series' });
      return out;
    }
    const starts = [], contains = [];
    const add = (label, hit) => {
      const k = keyOf(label);
      if (k.startsWith(key)) starts.push(hit); else if (k.includes(key) || near(q, label)) contains.push(hit);
    };
    for (const s of data.series) {
      add(s.name, { text: s.name, sub: `${s.parts.length} part${s.parts.length === 1 ? '' : 's'} · ${s.status}`, url: s.url, kind: 'Series' });
      for (const p of s.parts) {
        add(`${s.name} part ${p.n}`, { text: `${s.name}, Part ${p.n}`, sub: p.title, url: p.url, kind: 'Part' });
        for (const [label, hash, color] of p.items) {
          add(label, { text: label, sub: `${s.name}, Part ${p.n}`, url: p.url + hash, kind: 'Done', color });
        }
      }
    }
    for (const name of data.planned) add(name, { text: name, sub: 'Planned series, not started yet', url: 'index.html#shelf-planned', kind: 'Planned' });
    return [...starts, ...contains].slice(0, 40);
  }

  function render(data) {
    const q = input.value.trim();
    const hits = results(data, q);
    list.replaceChildren();
    if (!hits.length) {
      list.append(el('li', 'none', `Nothing called “${q}” has been covered in any series.`));
      return;
    }
    hits.forEach((h, i) => {
      const li = el('li');
      const a = el('a');
      a.href = h.url;
      if (h.color) a.style.setProperty('--c', h.color);
      a.append(el('span', `kind kind-${h.kind.toLowerCase()}`, h.kind), el('strong', '', h.text), el('span', 'sub', h.sub));
      if (i === 0 && q) a.classList.add('first');
      li.append(a);
      list.append(li);
    });
  }

  function build() {
    dialog = el('dialog', 'search');
    const form = el('form');
    form.method = 'dialog';
    input = el('input');
    input.type = 'search';
    input.placeholder = 'Search series, parts and everything covered';
    input.setAttribute('aria-label', 'Search');
    input.autocomplete = 'off';
    const close = el('button', 'copy', 'Close');
    close.type = 'submit';
    form.append(input, close);
    list = el('ul', 'results');
    dialog.append(form, list);
    document.body.append(dialog);
    // A tap on the backdrop closes it.
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    input.addEventListener('input', () => loadCatalog().then(render));
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const first = list.querySelector('a');
      if (first && input.value.trim()) { dialog.close(); location.href = first.href; }
    });
    // Following a result to another slide of the page you're on.
    list.addEventListener('click', (e) => { if (e.target.closest('a')) dialog.close(); });
  }

  function openSearch() {
    if (!dialog) build();
    if (!dialog.showModal) return false;
    dialog.showModal();
    input.select();
    list.replaceChildren(el('li', 'none', 'Loading…'));
    loadCatalog().then(render, () => { list.replaceChildren(el('li', 'none', 'Search couldn’t load. Try the Covered page.')); });
    return true;
  }

  document.querySelectorAll('[data-search]').forEach((b) => b.addEventListener('click', (e) => {
    if (openSearch()) e.preventDefault();
  }));
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return;
    if (openSearch()) e.preventDefault();
  });

  // ---------- Home: one theme at a time ----------

  const filters = document.querySelector('.filters');
  if (filters) {
    filters.hidden = false;
    const chips = [...filters.querySelectorAll('.chip')];
    const cards = [...document.querySelectorAll('.cards .card')];
    const show = (group) => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === group)));
      cards.forEach((c) => { c.hidden = !!group && c.dataset.group !== group; });
      document.querySelectorAll('.shelf').forEach((sh) => {
        const n = sh.querySelectorAll('.card:not([hidden])').length;
        sh.hidden = !n;
        sh.querySelector('.n').textContent = n;
      });
    };
    chips.forEach((c) => c.addEventListener('click', () => show(c.dataset.filter)));
    // A link to a shelf (search sends planned series here) shows every theme.
    const shelfLink = () => { if (location.hash.startsWith('#shelf-')) { show(''); document.getElementById(location.hash.slice(1))?.scrollIntoView(); } };
    shelfLink();
    window.addEventListener('hashchange', shelfLink);
  }

  // ---------- "Have I done it already?" ----------

  // Filters a list of covered things as you type and says plainly whether
  // it's been done. `where` names the list ("Cities", "any series").
  function checker(input, verdict, items, where, onChange) {
    input.hidden = false;
    input.addEventListener('input', () => {
      const q = input.value.trim(), key = keyOf(q);
      let shown = 0, exact = null;
      for (const li of items) {
        const hit = !key || li.dataset.key.includes(key) || near(q, li.dataset.label ?? li.textContent);
        li.hidden = !hit;
        if (hit) shown++;
        if (key && li.dataset.key === key) exact = li;
      }
      verdict.hidden = !key;
      verdict.className = `verdict ${exact ? 'done' : shown ? 'maybe' : 'new'}`;
      verdict.textContent = exact ? `Already done: ${exact.textContent.trim().replace(/\s+/g, ' ')}.`
        : shown ? `${shown} close match${shown === 1 ? '' : 'es'} below. Nothing is called exactly “${q}”.`
          : `Not covered yet in ${where}.`;
      onChange?.();
    });
  }

  const ledger = document.querySelector('[data-ledger]');
  if (ledger) {
    const ul = ledger.querySelector('.ledger-list');
    const items = [...ul.children];
    const label = (li) => li.querySelector('a').firstChild.textContent.trim();
    checker(ledger.querySelector('.filter'), ledger.querySelector('.verdict'), items, ledger.dataset.name);

    ledger.querySelector('.ledger-tools').hidden = false;
    const sort = ledger.querySelector('[data-sort]');
    sort.addEventListener('click', () => {
      const az = sort.getAttribute('aria-pressed') !== 'true';
      sort.setAttribute('aria-pressed', String(az));
      ul.append(...[...items].sort(az ? (a, b) => label(a).localeCompare(label(b)) : (a, b) => a.dataset.i - b.dataset.i));
    });
    const copyList = ledger.querySelector('[data-copy-list]');
    copyList.addEventListener('click', () => copy(copyList, [...ul.children].map(label).join('\n')));

    // Paste the requests from the comments: each one is new, already done,
    // or close to something that was.
    const box = ledger.querySelector('.checker');
    box.hidden = false;
    const out = box.querySelector('.checked');
    const copyNew = box.querySelector('[data-copy-new]');
    let fresh = [];
    box.querySelector('[data-check]').addEventListener('click', () => {
      const asked = box.querySelector('textarea').value.split(/[\n,;]+/).map((s) => s.replace(/^\s*(?:[-*•]+|\d+[.)])\s*/, '').trim()).filter(Boolean);
      out.replaceChildren();
      fresh = [];
      const seen = new Set();
      for (const text of asked) {
        const key = keyOf(text);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        const exact = items.find((li) => li.dataset.key === key);
        const close = exact ? null : items.find((li) => near(text, label(li)));
        const li = el('li', exact ? 'done' : close ? 'maybe' : 'new');
        const part = (hit) => hit.querySelector('span').textContent;
        li.append(el('strong', '', text), el('span', '', exact ? `Already done in ${part(exact)}` : close ? `Maybe: ${label(close)} is in ${part(close)}` : 'New'));
        out.append(li);
        if (!exact && !close) fresh.push(text);
      }
      copyNew.hidden = !fresh.length;
    });
    copyNew.addEventListener('click', () => copy(copyNew, fresh.join('\n')));
  }

  const coveredFilter = document.querySelector('[data-covered-filter]');
  if (coveredFilter) {
    const items = [...document.querySelectorAll('.all-covered .chips > li')];
    checker(coveredFilter, document.querySelector('.intro .verdict'), items, 'any series', () => {
      document.querySelectorAll('.covered-series ol > li').forEach((li) => { li.hidden = !li.querySelector('.chips > li:not([hidden])'); });
      document.querySelectorAll('.covered-series').forEach((s) => { s.hidden = !s.querySelector('.chips > li:not([hidden])'); });
    });
  }
})();
