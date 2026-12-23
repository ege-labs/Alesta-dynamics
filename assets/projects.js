/* Project list: starts from the copy in the page, then refreshes from GitHub. */
(() => {
  const USER = 'ege-labs';
  // Repositories that should not appear on the site.
  const HIDE = ['ege-labs.github.io', 'Alesta-dynamics', 'Heritage'];
  // Optional picture and text per repository. Anything not listed gets its signal flag.
  const EXTRA = {
    'Anti-Vibration-Legs': { title: 'Anti-Vibration Legs', photo: 'assets/anti-vibration-legs.jpg', alt: 'Black 3D-printed frame with four block feet joined to a round hub' }
  };
  const FALLBACK = [
    { name: 'Anti-Vibration-Legs', description: 'Anti-Vibration Legs for 3D-Printers', created_at: '2026-09-13T12:00:00Z', updated_at: '2026-09-13T17:20:53Z' }
  ];
  const box = document.getElementById('projects'), note = document.getElementById('sync');
  if (!box) return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const day = (d, o) => new Date(d).toLocaleDateString('en-GB', o);
  const card = r => {
    const x = EXTRA[r.name] || {}, a = el('article', 'project'), m = el('div', 'media'), t = el('div', 'text');
    if (x.photo) { const i = el('img'); i.src = x.photo; i.alt = x.alt; i.width = 1600; i.height = 1200; m.append(i); }
    else { const l = flagFor(r.name); m.classList.add('flag'); if ('ACDEGJKMNPSTWXZ'.includes(l)) m.classList.add('dark'); m.innerHTML = flagSVG(l, `role="img" aria-label="Signal flag ${l}"`); }
    t.append(el('h3', '', x.title || r.name.replace(/[-_]+/g, ' ')),
      el('p', '', r.description || 'No description yet. The files are open on GitHub.'),
      el('p', 'dates', `Repository opened ${day(r.created_at, { month: 'long', year: 'numeric' })}, last updated ${day(r.updated_at, { day: 'numeric', month: 'long', year: 'numeric' })}`));
    const act = el('p', 'actions'), q = encodeURIComponent(r.name);
    const link = (h, s, c) => { const k = el('a', c, s); k.href = h; act.append(k); };
    const docs = [`project_details.html?repo=${q}`, 'Read the documentation'], gh = [`https://github.com/${USER}/${q}`, 'View on GitHub'];
    if (!r.description) docs[1] = 'Open the project page';
    link(...docs, 'btn');
    link(...gh, 'more');
    t.append(act); a.append(m, t); return a;
  };
  // Photographed projects lead, the rest follow in order of last update.
  const show = list => box.replaceChildren(...list.filter(r => !r.fork && !HIDE.includes(r.name))
    .sort((a, b) => !!(EXTRA[b.name] || {}).photo - !!(EXTRA[a.name] || {}).photo).map(card));
  show(FALLBACK);
  fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=100`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(list => { show(list); note.textContent = 'This list updates itself from GitHub.'; })
    .catch(() => { note.textContent = 'GitHub is not answering right now, so this is a saved copy of the list.'; });
})();
