/* Six flags in the wind, spelling ALESTA. Read each pole top to bottom, left to right. */
(() => {
  const cv = document.getElementById('hoist');
  if (!cv) return;
  const cx = cv.getContext('2d'), word = 'ALESTA';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const imgs = [...word].map(l => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(flagSVG(l)); return i; });
  const off = document.createElement('canvas'), ox = off.getContext('2d');
  let W, H, D, run = 0, seen = true;
  const size = () => {
    D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * D; cv.height = H * D; frame(performance.now());
  };
  const cloth = (img, x, y, w, h, t, ph) => {
    const amp = h * .075, pad = amp * 2.2, step = 2;
    off.width = (w + 4) * D; off.height = (h + pad * 2) * D; ox.scale(D, D);
    for (let i = 0; i < w; i += step) {
      const u = i / w, a = u * 6.2 - t * 2.1 + ph, dy = Math.sin(a) * amp * Math.min(1, u * 1.6) + u * u * h * .05;
      ox.globalCompositeOperation = 'source-over';
      ox.drawImage(img, u * 240, 0, step / w * 240, 200, i, pad + dy, step + .6, h);
      const s = Math.cos(a) * Math.min(1, u * 2 + .25);
      ox.globalCompositeOperation = 'source-atop';
      ox.fillStyle = s > 0 ? `rgba(11,16,38,${s * .24})` : `rgba(255,255,255,${-s * .2})`;
      ox.fillRect(i, 0, step, h + pad * 2);
    }
    cx.drawImage(off, x, y - pad, w + 4, h + pad * 2);
  };
  function frame(ms) {
    if (!(W > 60 && H > 60)) return;
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
    const t = still.matches ? 1.2 : ms / 1000, per = W < 720 ? 2 : 1, poles = 6 / per;
    const g = W < 720 ? 18 : Math.max(24, W * .05), cell = (W - g * 2) / poles;
    const w = Math.min(cell * .86, (H * (per === 2 ? .4 : .66)) * 1.2), h = w / 1.2;
    for (let c = 0; c < poles; c++) {
      const x = g + c * cell + (per === 1 ? 0 : cell * .04), top = h * .13;
      cx.fillStyle = '#0B1026'; cx.fillRect(x - 5, top - h * .06, 5, H);
      cx.beginPath(); cx.arc(x - 2.5, top - h * .06, 6, 0, 7); cx.fill();
      for (let k = 0; k < per; k++) {
        const n = c * per + k;
        if (imgs[n].complete && imgs[n].naturalWidth) cloth(imgs[n], x, top + k * h * 1.14, w, h, t, n * 1.3);
      }
    }
  }
  const loop = ms => { frame(ms); run = !still.matches && seen && !document.hidden ? requestAnimationFrame(loop) : 0; };
  const kick = () => { if (!run) run = requestAnimationFrame(loop); };
  Promise.all(imgs.map(i => i.decode().catch(() => { }))).then(kick);
  new ResizeObserver(size).observe(cv);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }).observe(cv);
  document.addEventListener('visibilitychange', kick); still.addEventListener('change', kick);
})();
