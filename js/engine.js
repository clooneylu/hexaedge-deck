/* Slide engine.
   → / space / click: next step, then next slide.  ←: previous step.  N notes, F fullscreen, G overview.
   ?print renders every slide in its final state.  ?slide=7&step=end deep-links.  ?novideo uses stills.
   ?calibrate opens the screen-corner tool (js/calibrate.js). */
(function () {
  const P = window.PARAMS = new URLSearchParams(location.search);
  const MODE = P.has('calibrate') ? 'calibrate' : P.has('print') ? 'print' : 'live';
  window.DECK_MODE = MODE;
  const REDUCED = P.has('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const defs = window.SLIDES;
  const slidesEl = document.getElementById('slides');
  let sections = [...slidesEl.querySelectorAll(':scope > .slide')];
  const templates = sections.map(s => s.outerHTML);
  const N = sections.length;
  // the sections only serve as templates; live slides are fresh clones (clean state every time)
  sections.forEach(s => s.remove());
  sections = [];
  const MAIN = defs.filter(d => !d.appendix).length; // 14
  if (defs.length !== N) console.warn('slide definitions', defs.length, 'vs sections', N);

  /* ---------- helpers ---------- */
  /* Optional images (logo, team photos, heatmap). The markup holds only a slot with
     data-try="a.svg|a.png": the first file that loads replaces the slot with an <img>.
     If none loads, a [placeholder] slot stays visible and an empty slot is removed,
     so a broken image is never shown. Each list is probed once per page load. */
  const probes = {};
  function findImage(list) {
    if (!probes[list]) probes[list] = new Promise(done => {
      const files = list.split('|'); let k = 0; const im = new Image();
      const next = () => { if (k >= files.length) return done(null); const f = files[k++]; im.onload = () => done(f); im.onerror = next; im.src = f; };
      next();
    });
    return probes[list];
  }
  function tryImages(root) {
    return Promise.all([...root.querySelectorAll('[data-try]')].map(slot => findImage(slot.dataset.try).then(src => {
      if (!src) { if (!slot.classList.contains('ph')) slot.remove(); return; }
      const img = new Image();
      img.alt = slot.dataset.alt || ''; if (slot.dataset.cls) img.className = slot.dataset.cls;
      img.src = src; slot.replaceWith(img);
      if (img.classList.contains('heat')) root.classList.add('has-heat');
    })));
  }
  function fresh(i, forPrint) {
    const tmp = document.createElement('div'); tmp.innerHTML = templates[i];
    const el = tmp.firstElementChild;
    if (forPrint) {
      el.dataset.print = '1';
      el.querySelectorAll('video').forEach(v => { v.removeAttribute('src'); v.preload = 'none'; v.removeAttribute('poster'); });
    }
    return el;
  }
  function makeCtx(el, i) {
    const c = { root: el, i, $: s => el.querySelector(s), $$: s => [...el.querySelectorAll(s)], charts: [], cleanups: [] };
    c.chart = node => { const ch = echarts.init(node, null, { renderer: 'svg' }); c.charts.push(ch); return ch; };
    if (defs[i].setup) defs[i].setup(c);
    return c;
  }
  function dispose(c) {
    if (!c) return;
    c.cleanups.forEach(f => { try { f(); } catch (e) { } });
    c.charts.forEach(ch => { try { ch.dispose(); } catch (e) { } });
  }
  function runStep(c, k, instant) {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    defs[c.i].steps[k](tl, c, instant);
    if (instant) { tl.progress(1); tl.kill(); return null; }
    return tl;
  }
  const lastStep = i => defs[i].steps.length - 1;
  const normField = e => (typeof e === 'string' ? [[e, 0, {}]] : e.map(x => (typeof x === 'string' ? [x, 0, {}] : [x[0], x[1] || 0, x[2] || {}])));
  function fieldAt(i, k) {
    const f = defs[i].field || []; let name = 'hidden';
    for (let s = 0; s <= k; s++) if (f[s]) { const L = normField(f[s]); name = L[L.length - 1][0]; }
    return name;
  }

  /* ---------- PRINT MODE ---------- */
  if (MODE === 'print') {
    document.body.classList.add('print');
    if (P.has('pdf')) document.body.classList.add('pdf');
    const vp = document.getElementById('viewport');
    vp.innerHTML = '';
    const pages = [];
    for (let i = 0; i < N; i++) {
      const keys = defs[i].printSteps || [lastStep(i)];
      keys.forEach((k, j) => {
        const pg = document.createElement('div'); pg.className = 'ppage';
        pg.dataset.slide = i + 1; pg.dataset.step = k + 1; pg.dataset.thumb = (defs[i].thumbStep != null ? defs[i].thumbStep === k : j === keys.length - 1) ? '1' : '0';
        pg.innerHTML = '<div class="pbg"><div class="light l1"></div><div class="light l2"></div><div class="light l3"></div></div><div class="pfield"></div>';
        FIELD.renderStatic(pg.querySelector('.pfield'), fieldAt(i, k));
        const el = fresh(i, true); el.classList.add('active');
        pg.appendChild(el);
        const no = document.createElement('span'); no.className = 'pageno'; no.style.zIndex = 9; if ((defs[i].hidePageno || []).includes(k)) no.style.display = 'none'; no.textContent = (i + 1) + (keys.length > 1 ? String.fromCharCode(97 + j) : '');
        pg.appendChild(no);
        vp.appendChild(pg);
        pages.push({ pg, el, i, k });
      });
    }
    document.fonts.ready.then(() => Promise.all(pages.map(({ el }) => tryImages(el)))).then(() => {
      pages.forEach(({ el, i, k }) => {
        const c = makeCtx(el, i);
        for (let s = 0; s <= k; s++) runStep(c, s, true);
      });
      // wait for images to settle, then signal the exporter
      const imgs = [...document.images];
      Promise.all(imgs.map(im => im.complete ? 1 : new Promise(r => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); })))
        .then(() => setTimeout(() => { window.__deckReady = true; document.body.dataset.ready = '1'; }, 400));
    });
    return;
  }
  if (MODE === 'calibrate') return; // calibrate.js takes over

  /* ---------- LIVE MODE ---------- */
  const stage = document.getElementById('stage');
  function fit() { const s = Math.min(innerWidth / 1600, innerHeight / 900); stage.style.transform = `translate(-50%,-50%) scale(${s})`; }
  addEventListener('resize', fit); fit();
  FIELD.init(document.getElementById('field'));
  if (!REDUCED) {
    gsap.to('#bg .l1', { x: 160, y: 90, duration: 54, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('#bg .l2', { x: -140, y: -70, duration: 66, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('#bg .l3', { x: -120, y: 120, duration: 60, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  const cur = { i: -1, k: -1, el: null, c: null, tl: null };
  let fieldCalls = [];
  function killFieldCalls() { fieldCalls.forEach(d => d.kill()); fieldCalls = []; }
  function playField(i, k, delay) {
    const f = (defs[i].field || [])[k];
    if (!f) { if (k === 0) fieldCalls.push(gsap.delayedCall(delay, () => FIELD.to('hidden'))); return; }
    normField(f).forEach(([name, d, o]) => fieldCalls.push(gsap.delayedCall(delay + d, () => FIELD.to(name, o))));
  }

  function goTo(i, k, animate) {
    i = Math.max(0, Math.min(N - 1, i)); k = Math.max(0, Math.min(lastStep(i), k));
    if (REDUCED) animate = false;
    killFieldCalls();
    if (cur.tl) { cur.tl.kill(); cur.tl = null; }
    const sameSlide = i === cur.i;
    const stepForward = sameSlide && animate && k === cur.k + 1;
    if (stepForward) {
      cur.tl = runStep(cur.c, k, false); cur.tl.play();
      playField(i, k, 0);
    } else {
      const old = cur.el, oldC = cur.c;
      const el = fresh(i, false);
      if (sameSlide && old) { old.replaceWith(el); dispose(oldC); }
      else {
        slidesEl.appendChild(el);
        if (old) {
          if (animate) gsap.to(old, { autoAlpha: 0, duration: .4, onComplete: () => { old.remove(); dispose(oldC); } });
          else { old.remove(); dispose(oldC); }
        }
      }
      el.classList.add('active'); gsap.set(el, { autoAlpha: 1 });
      tryImages(el);
      const c = makeCtx(el, i);
      cur.el = el; cur.c = c;
      if (animate && k === 0) {
        cur.tl = runStep(c, 0, false);
        cur.tl.delay(old && !sameSlide ? .25 : 0).play();
        playField(i, 0, old && !sameSlide ? .1 : 0);
      } else {
        for (let s = 0; s <= k; s++) runStep(c, s, true);
        FIELD.to(fieldAt(i, k), { instant: !animate });
      }
    }
    cur.i = i; cur.k = k;
    chrome();
  }
  function next() {
    if (cur.tl && cur.tl.isActive()) { cur.tl.progress(1); return; } // first press finishes the motion
    if (cur.k < lastStep(cur.i)) goTo(cur.i, cur.k + 1, true);
    else if (cur.i === MAIN - 1) toast('End of the main deck · G opens the overview and the appendix');
    else if (cur.i < N - 1) goTo(cur.i + 1, 0, true);
  }
  function prev() {
    if (cur.k > 0) goTo(cur.i, cur.k - 1, false);
    else if (cur.i > 0) goTo(cur.i - 1, lastStep(cur.i - 1), false);
  }

  /* ---------- chrome: page number, notes, URL ---------- */
  const pageno = document.querySelector('#chrome .pageno');
  const notes = document.getElementById('notes');
  function chrome() {
    const d = defs[cur.i];
    pageno.textContent = d.appendix ? `Appendix ${cur.i + 1 - MAIN}` : `${cur.i + 1} / ${MAIN}`;
    gsap.to(pageno, { autoAlpha: (d.hidePageno || []).includes(cur.k) ? 0 : 1, duration: .3 });
    notes.querySelector('.spk').textContent = d.speaker;
    const sn = d.stepNames ? ` · ${d.stepNames[cur.k]}` : '';
    notes.querySelector('.meta').textContent = `Slide ${cur.i + 1} of ${N}${d.appendix ? ' (appendix)' : ''} · step ${cur.k + 1} of ${d.steps.length}${sn} · about ${d.time}`;
    notes.querySelector('.nt').textContent = d.notes;
    try {
      const q = new URLSearchParams(location.search); q.set('slide', cur.i + 1); q.set('step', cur.k + 1);
      history.replaceState(null, '', '?' + q.toString());
    } catch (e) { }
    if (grid.classList.contains('on')) buildGrid();
  }
  let toastT;
  function toast(t) {
    const h = document.getElementById('help'); h.textContent = t; document.body.classList.add('show-help');
    clearTimeout(toastT); toastT = setTimeout(() => document.body.classList.remove('show-help'), 2600);
  }

  /* ---------- grid overview ---------- */
  const grid = document.getElementById('grid');
  function buildGrid() {
    const card = (d, i) => `<button class="card${i === cur.i ? ' cur' : ''}" data-i="${i}"><div class="th" style="background-image:url('assets/thumbs/slide-${String(i + 1).padStart(2, '0')}.jpg')"></div><div class="cap"><b>${d.appendix ? 'A' + (i + 1 - MAIN) : i + 1}</b>${d.title}<br><span style="color:#8FA0D0">${d.speaker} · ${d.time}</span></div></button>`;
    grid.innerHTML = `<h2>Main deck (about 10 minutes) · Esc or G to close</h2><div class="cards">${defs.map((d, i) => d.appendix ? '' : card(d, i)).join('')}</div><h2>Appendix (not presented)</h2><div class="cards">${defs.map((d, i) => d.appendix ? card(d, i) : '').join('')}</div>`;
  }
  grid.addEventListener('click', e => {
    const b = e.target.closest('.card'); if (!b) return;
    grid.classList.remove('on'); goTo(+b.dataset.i, 0, true);
  });
  function toggleGrid() { if (!grid.classList.contains('on')) buildGrid(); grid.classList.toggle('on'); }

  /* ---------- input ---------- */
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input,textarea')) { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; if (e.target.type === 'range') return; }
    const k = e.key;
    if (grid.classList.contains('on')) { if (k === 'Escape' || k === 'g' || k === 'G') toggleGrid(); return; }
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter') { e.preventDefault(); next(); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === 'n' || k === 'N') notes.classList.toggle('on');
    else if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => { }); else document.exitFullscreen(); }
    else if (k === 'g' || k === 'G') toggleGrid();
    else if (k === 'Home') goTo(0, 0, true);
    else if (k === 'End') goTo(MAIN - 1, lastStep(MAIN - 1), false);
  });
  stage.addEventListener('click', e => {
    if (e.target.closest('[data-interactive],a,button,input,label,select')) return;
    next();
  });

  /* ---------- start ---------- */
  const s0 = Math.max(1, Math.min(N, parseInt(P.get('slide') || '1', 10) || 1)) - 1;
  const st = P.get('step');
  const k0 = st === 'end' ? lastStep(s0) : Math.max(1, parseInt(st || '1', 10) || 1) - 1;
  document.fonts.ready.then(() => {
    goTo(s0, k0, !(P.has('slide') || P.has('step')) || (k0 === 0 && !P.has('step')));
    if (!P.has('slide')) toast('→ / space / click: next · ←: back · N notes · F fullscreen · G overview');
  });
  window.DECK = { goTo: (s, k, a) => goTo(s - 1, (k === 'end' ? lastStep(s - 1) : (k || 1) - 1), !!a), next, prev, get state() { return { slide: cur.i + 1, step: cur.k + 1 }; } };
})();
