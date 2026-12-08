/* The persistent "customer field": 200 dots, each = 5,000 customers.
   30 teal dots = 150,000 (the top 15%), 170 grey dots = 850,000.
   Re-arranged between named states with the GSAP Flip plugin. */
(function () {
  const N = 200, COLS = 20, ROWS = 10;
  const TEAL = '#22D3B5', GREY = '#8FA0D0';

  // deterministic scatter: 3 teal dots per row, one in each third of the row
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tealSet = new Set();
  for (let row = 0; row < ROWS; row++) {
    [[0, 6], [7, 13], [14, 19]].forEach(([a, b]) => tealSet.add(row * COLS + a + Math.floor(rnd() * (b - a + 1))));
  }
  const tealIdx = [...tealSet].sort((a, b) => a - b);
  const greyIdx = [...Array(N).keys()].filter(i => !tealSet.has(i));
  // random split of the 30 teal dots into two groups of 15 (fixed seed)
  const shuffled = tealIdx.slice();
  for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
  const groupA = new Set(shuffled.slice(0, 15));

  const G = { x0: 958, y0: 262, gap: 28 };
  const grid = i => ({ x: G.x0 + (i % COLS) * G.gap, y: G.y0 + Math.floor(i / COLS) * G.gap });
  const block = (k, cols, x0, y0, gap) => ({ x: x0 + (k % cols) * gap, y: y0 + Math.floor(k / cols) * gap });

  const glow = '0 0 14px rgba(34,211,181,.75)', none = '0 0 0 rgba(34,211,181,0)';
  const S = {
    cover: i => Object.assign(grid(i), tealSet.has(i) ? { sz: 12, bg: TEAL, o: .55, sh: none } : { sz: 12, bg: GREY, o: .32, sh: none }),
    grid: i => Object.assign(grid(i), { sz: 12, bg: GREY, o: .42, sh: none }),
    lit: i => Object.assign(grid(i), tealSet.has(i) ? { sz: 14, bg: TEAL, o: 1, sh: glow } : { sz: 12, bg: GREY, o: .36, sh: none }),
    rise: i => {
      if (tealSet.has(i)) return Object.assign(block(tealIdx.indexOf(i), 15, 1058, 352, 28), { sz: 14, bg: TEAL, o: 1, sh: glow });
      return Object.assign(block(greyIdx.indexOf(i), 17, 1030, 486, 28), { sz: 12, bg: GREY, o: .4, sh: none });
    },
    value: i => {
      if (tealSet.has(i)) { const k = tealIdx.indexOf(i); return Object.assign(block(k, 3, 950, 678, 12.6), { sz: 10, bg: TEAL, o: 1, sh: glow }); }
      return Object.assign(block(greyIdx.indexOf(i), 34, 1036, 739, 13.6), { sz: 9, bg: GREY, o: .5, sh: none });
    },
    pool: i => {
      if (tealSet.has(i)) return Object.assign(block(tealIdx.indexOf(i), 6, 728, 268, 29), { sz: 16, bg: TEAL, o: 1, sh: glow });
      return Object.assign(grid(i), { sz: 12, bg: GREY, o: 0, sh: none });
    },
    split: i => {
      if (tealSet.has(i)) {
        const inA = groupA.has(i), list = shuffled.filter(j => groupA.has(j) === inA), k = list.indexOf(i);
        return Object.assign(block(k, 5, inA ? 420 : 1044, 268, 34), { sz: 18, bg: TEAL, o: 1, sh: glow });
      }
      return Object.assign(grid(i), { sz: 12, bg: GREY, o: 0, sh: none });
    }
  };

  function styleFor(p) {
    return { left: (p.x - p.sz / 2) + 'px', top: (p.y - p.sz / 2) + 'px', width: p.sz + 'px', height: p.sz + 'px', backgroundColor: p.bg, opacity: p.o, boxShadow: p.sh };
  }
  function make(container) {
    const dots = [];
    for (let i = 0; i < N; i++) {
      const d = document.createElement('i');
      d.className = 'dot' + (tealSet.has(i) ? ' t' : '');
      Object.assign(d.style, styleFor(S.grid(i)), { opacity: 0 });
      container.appendChild(d); dots.push(d);
    }
    return dots;
  }

  let dots = [], current = 'hidden', running = null;
  function init(container) { dots = make(container); }

  function to(name, opts = {}) {
    if (!dots.length) return;
    if (running) { running.progress(1); running = null; }
    const instant = opts.instant;
    if (name === 'hidden') {
      current = name;
      if (instant) gsap.set(dots, { opacity: 0 });
      else running = gsap.to(dots, { opacity: 0, duration: .6, ease: 'power2.inOut' });
      return running;
    }
    const L = dots.map((_, i) => S[name](i));
    current = name;
    if (instant) { dots.forEach((d, i) => Object.assign(d.style, styleFor(L[i]))); return null; }
    const state = Flip.getState(dots, { props: 'backgroundColor,opacity,boxShadow' });
    dots.forEach((d, i) => Object.assign(d.style, styleFor(L[i])));
    const xs = L.map(p => p.x), minX = Math.min(...xs), spanX = (Math.max(...xs) - minX) || 1;
    const wave = opts.wave;
    running = Flip.from(state, {
      duration: opts.duration || 1.3,
      ease: opts.ease || 'power2.inOut',
      stagger: wave ? ((i) => (L[i].x - minX) / spanX * 1.0) : ((i) => (tealSet.has(i) ? 0 : .25) + (i % 20) * .006)
    });
    return running;
  }

  // static copy for print pages
  function renderStatic(container, name) {
    const ds = make(container);
    if (name && name !== 'hidden') ds.forEach((d, i) => Object.assign(d.style, styleFor(S[name](i))));
  }

  window.FIELD = { init, to, renderStatic, get current() { return current; }, tealIdx, greyIdx };
})();
