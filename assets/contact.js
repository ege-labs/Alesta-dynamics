(() => {
  const f = document.getElementById('contact-form'), s = document.getElementById('status'), b = f.querySelector('button');
  f.addEventListener('submit', async e => {
    e.preventDefault(); b.disabled = true; s.className = ''; s.textContent = 'Sending…';
    try {
      const r = await fetch(f.action, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); s.textContent = 'Message sent. Ege will reply to the address you gave.';
    } catch { s.className = 'bad'; s.textContent = 'The message was not sent. Your text is still here: try again, or use one of the direct links.'; }
    b.disabled = false;
  });
})();
