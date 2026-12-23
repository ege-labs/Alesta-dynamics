/* International Code of Signals, letters A–Z, drawn on a 120 × 100 field. */
(() => {
  const B = '#0A3CE0', R = '#D42A1C', Y = '#FFD21F', K = '#0B1026', W = '#FFFFFF';
  const r = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const all = f => r(0, 0, 120, 100, f);
  const cols = a => a.map((c, i) => r(i * 120 / a.length, 0, 120 / a.length + .2, 100, c)).join('');
  const rows = a => a.map((c, i) => r(0, i * 100 / a.length, 120, 100 / a.length + .2, c)).join('');
  const saltire = f => `<path d="M0 0L120 100M120 0L0 100" stroke="${f}" stroke-width="22"/>`;
  const quarters = (a, b, c, d) => r(0, 0, 60, 50, a) + r(60, 0, 60, 50, b) + r(0, 50, 60, 50, c) + r(60, 50, 60, 50, d);
  const F = {
    A: p('M0 0H60V100H0Z', W) + p('M60 0H120L92 50L120 100H60Z', B),
    B: p('M0 0H120L92 50L120 100H0Z', R),
    C: rows([B, W, R, W, B]), D: rows([Y, B, B, Y]), E: rows([B, R]),
    F: all(W) + p('M60 0L120 50L60 100L0 50Z', R),
    G: cols([Y, B, Y, B, Y, B]), H: cols([W, R]),
    I: all(Y) + `<circle cx="60" cy="50" r="25" fill="${K}"/>`,
    J: rows([B, W, B]), K: cols([Y, B]), L: quarters(Y, K, K, Y),
    M: all(B) + saltire(W),
    N: Array.from({ length: 16 }, (_, i) => r(i % 4 * 30, (i >> 2) * 25, 30.2, 25.2, (i + (i >> 2)) % 2 ? W : B)).join(''),
    O: all(R) + p('M0 0L120 100H0Z', Y),
    P: all(B) + r(40, 33, 40, 34, W), Q: all(Y),
    R: all(R) + r(48, 0, 24, 100, Y) + r(0, 38, 120, 24, Y),
    S: all(W) + r(40, 33, 40, 34, B), T: cols([R, W, B]),
    U: quarters(R, W, W, R), V: all(W) + saltire(R),
    W: all(B) + r(20, 20, 80, 60, W) + r(42, 38, 36, 24, R),
    X: all(W) + r(48, 0, 24, 100, B) + r(0, 38, 120, 24, B),
    Y: all(Y) + [0, 1, 2, 3, 4].map(i => p(`M${i * 44} 0h22L${i * 44 - 98} 100h-22Z`, R)).join(''),
    Z: p('M0 0L60 50L0 100Z', K) + p('M0 0H120L60 50Z', Y) + p('M120 0V100L60 50Z', B) + p('M0 100H120L60 50Z', R)
  };
  window.flagSVG = (letter, attrs = '') => {
    const k = F[letter] ? letter : 'P';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="200" viewBox="0 0 120 100" ${attrs}>${F[k]}</svg>`;
  };
  window.flagFor = name => (String(name).toUpperCase().match(/[A-Z]/) || ['P'])[0];
})();
