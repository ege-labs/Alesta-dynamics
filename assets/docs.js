/* Shows a repository's README inside the site. */
(async () => {
  const USER = 'ege-labs', out = document.getElementById('readme'), title = document.getElementById('repo-title'), gh = document.getElementById('repo-link');
  const repo = new URLSearchParams(location.search).get('repo') || '';
  if (!/^[\w.-]+$/.test(repo) || /^\.+$/.test(repo)) { location.replace('index.html#work'); return; }
  // Not part of the open-source engineering work, so no page here.
  if (['heritage', 'alesta-dynamics', 'ege-labs.github.io'].includes(repo.toLowerCase())) { location.replace('index.html#work'); return; }
  const name = repo.replace(/[-_]+/g, ' ');
  title.textContent = name; document.title = `${name} | Alesta Dynamics`;
  gh.href = `https://github.com/${USER}/${repo}`;
  document.getElementById('repo-flag').innerHTML = flagSVG(flagFor(repo), 'aria-hidden="true"');
  const empty = (h, p) => {
    const a = document.createElement('h2'), b = document.createElement('p'); a.textContent = h; b.textContent = p; out.replaceChildren(a, b);
  };
  try {
    let res, branch;
    for (branch of ['main', 'master']) { res = await fetch(`https://raw.githubusercontent.com/${USER}/${repo}/${branch}/README.md`); if (res.ok) break; }
    if (res.status === 404) return empty('No write-up yet', 'This project has no README so far. The repository on GitHub has the current files.');
    if (!res.ok) throw new Error(res.status);
    const md = await res.text();
    if (!md.replace(/^#.*$/m, '').trim()) return empty('No write-up yet', 'This project has no written documentation so far. The repository on GitHub has the current files.');
    const frag = DOMPurify.sanitize(marked.parse(md), { RETURN_DOM_FRAGMENT: true });
    const raw = `https://raw.githubusercontent.com/${USER}/${repo}/${branch}/`, web = `https://github.com/${USER}/${repo}/blob/${branch}/`;
    frag.querySelectorAll('img').forEach(i => {
      const s = i.getAttribute('src') || '';
      // A github.com/…/blob/… address is a web page, not a picture: use the raw file.
      i.src = /^https?:/.test(s) ? s.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:blob|raw)\//, 'https://raw.githubusercontent.com/$1/') : new URL(s.replace(/^\//, ''), raw).href;
      i.removeAttribute('height'); i.loading = 'lazy';
    });
    frag.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (!/^(https?:|mailto:|#)/.test(h)) a.href = new URL(h.replace(/^\//, ''), web).href; });
    const h1 = frag.querySelector('h1'); if (h1 && h1 === frag.firstElementChild) h1.remove();
    out.replaceChildren(frag);
  } catch { empty('The documentation did not load', 'GitHub is not answering right now. Try again in a minute, or open the repository directly.'); }
})();
