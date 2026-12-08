/* Slide definitions. Each slide: steps[] of (tl, c, instant) => void.
   A step adds its motion to the GSAP timeline `tl`. With instant=true the engine jumps
   the timeline straight to its end (print, deep links, going back, reduced motion). */
(function () {
  const AXIS = { color: '#B9C6E6', fontFamily: 'DM Sans', fontSize: 22, lineHeight: 28 };
  const VAL = { color: '#FFFFFF', fontFamily: 'DM Sans', fontSize: 26, fontWeight: 700 };
  const BASE = { show: true, lineStyle: { color: 'rgba(185,198,230,.32)', width: 1.5 } };
  const EXP_FILL = 'rgba(34,211,181,.20)', TEAL = '#22D3B5';

  const fmt = {
    int: v => Math.round(v).toLocaleString('en-US'),
    pct: v => Math.round(v) + '%',
    'pct+': v => '+' + Math.round(v) + '%',
    musd: v => '$' + Math.round(v) + 'M',
    p2: v => v.toFixed(2) + '%'
  };
  function count(tl, el, to, f, dur, pos, instant) {
    const o = { v: 0 };
    if (!instant) el.textContent = fmt[f](0);
    tl.to(o, { v: to, duration: dur, ease: 'power2.out', onUpdate: () => { el.textContent = fmt[f](o.v); }, onComplete: () => { el.textContent = fmt[f](to); } }, pos);
  }
  function draw(tl, paths, pos, each, dur, instant) {
    paths.forEach(p => { const L = p.getTotalLength ? p.getTotalLength() : 1000; p.style.strokeDasharray = L + ' ' + L; p.style.strokeDashoffset = instant ? 0 : L; });
    tl.to(paths, { strokeDashoffset: 0, duration: dur || .6, ease: 'power2.inOut', stagger: each || .15 }, pos);
  }
  const titleIn = (tl, c) => tl.from(c.$('.title'), { autoAlpha: 0, y: 18, duration: .8, ease: 'power3.out' }, 0);
  const footIn = (tl, c, pos) => tl.from(c.$$('.foot'), { autoAlpha: 0, duration: .6 }, pos == null ? .6 : pos);

  /* ---------------- Slide 4 helpers ---------------- */
  const VIDEO_FAILED = window.VIDEO_FAILED = { v1: false, v2: false };
  function quadOnStage() {
    let q = window.QUAD;
    try { const o = JSON.parse(localStorage.getItem('hexaedge.quad') || 'null'); if (o && o.corners && o.corners.length === 4) q = o; } catch (e) { }
    const [vw] = q.videoSize || [1440, 1440];
    const s = 900 / vw; // video box is 900x900 at (350,0) on the stage
    return q.corners.map(([x, y]) => [350 + x * s, y * s]);
  }

  const SLIDES = [
    /* 1 ------------------------------------------------------------- */
    {
      title: 'Start with your top 15% of customers', speaker: '[Speaker 1]', time: '5 s',
      notes: 'No notes: hand straight to slide 2.',
      field: ['cover'],
      steps: [(tl, c) => {
        tl.from(c.$('.cover-title'), { autoAlpha: 0, y: 26, duration: 1.3, ease: 'power3.out' }, .1)
          .from(c.$$('.cover-sub,.cover-meta,.logo-slot'), { autoAlpha: 0, duration: .9, stagger: .15 }, .7);
        footIn(tl, c, 1.2);
      }]
    },
    /* 2 ------------------------------------------------------------- */
    {
      title: 'Six analysts who worked through five years of your sales data', speaker: '[Speaker 1]', time: '20 s',
      notes: 'We are team HexaEdge. Your CTO asked us to look at personal recommendations. We worked from five years of your sales data and tested our rules on two years they had never seen.',
      steps: [(tl, c) => {
        titleIn(tl, c);
        tl.from(c.$$('.member'), { autoAlpha: 0, y: 46, duration: .8, stagger: .09, ease: 'power3.out' }, .3)
          .from(c.$$('.why p'), { autoAlpha: 0, y: 14, duration: .6, stagger: .2 }, 1.1);
        footIn(tl, c, 1.4);
      }]
    },
    /* 3 ------------------------------------------------------------- */
    {
      title: 'Personalizing for 15% of customers could add about $186M a year', speaker: '[Speaker 1]', time: '50 s',
      notes: 'Our proposal is small and safe. Start with the 150,000 most engaged customers, about 15 percent. For them we expect sales to rise about 20 percent, roughly 186 million dollars a year. Everyone else stays as is. For the Webmaster: it is two fields your site reads, no model at checkout.',
      field: [[['grid', 0], ['lit', .7, { wave: true, duration: 1.1 }]]],
      steps: [(tl, c, I) => {
        titleIn(tl, c);
        const n = c.$$('[data-count]');
        tl.from(c.$('.r1'), { autoAlpha: 0, y: 16, duration: .5 }, .9);
        count(tl, n[0], 150000, 'int', 1.2, .9, I);
        tl.from(c.$('.r2'), { autoAlpha: 0, y: 16, duration: .5 }, 2.0);
        count(tl, n[1], 20, 'pct+', .9, 2.0, I);
        tl.from(c.$('.r3'), { autoAlpha: 0, y: 16, duration: .5 }, 3.0);
        count(tl, n[2], 186, 'musd', 1.5, 3.0, I);
        tl.from(c.$('.dots-legend'), { autoAlpha: 0, duration: .6 }, 1.8)
          .from(c.$$('.quiet p'), { autoAlpha: 0, y: 10, duration: .6, stagger: .5 }, 4.6);
        footIn(tl, c, 4.6);
      }]
    },
    /* 4 ------------------------------------------------------------- */
    {
      title: 'Same customer, same page: now it shows what she actually buys', speaker: '[Speaker 2]', time: '2 min',
      notes: 'Meet Customer A. She is a real customer from your data, anonymised. She ordered from you on 118 different days in 2022. This is what your site shows her today: bananas, batteries, the same list everyone sees. Now the same page with her own items on it. We tested this on past purchases: the list of the best sellers covers 0.36 percent of what customers buy next, a customer\'s own list covers 3.33 percent, about nine times more. If sales for the top group rise 20 percent, that is about 186 million dollars a year. This is expected, not measured.',
      stepNames: ['Persona', 'Room (video 1)', 'Push-in (video 2)', 'Screen lights up', 'Hit-rate bar', 'The flip', 'Sales chart'],
      hidePageno: [3, 4],
      printSteps: [0, 4, 5, 6], thumbStep: 5,
      setup(c) {
        c.$('.tiles').innerHTML = ART.tilesHTML();
        c.v1 = c.$('.v1'); c.v2 = c.$('.v2'); c.still = c.$('.still'); c.vbox = c.$('.vbox');
        c.cam = c.$('.cam'); c.wrap = c.$('.pagewrap'); c.page = c.$('.page');
        c.persona = c.$('.persona'); c.foot = c.$('.stagefoot'); c.amb = c.$('.ambient');
        c.setFoot = t => { c.foot.textContent = t; };
        c.useStills = PARAMS.has('novideo') || c.root.dataset.print === '1';
        [c.v1, c.v2].forEach(v => { if (!v) return; v.muted = true; v.addEventListener('error', () => { VIDEO_FAILED[v === c.v1 ? 'v1' : 'v2'] = true; }); });
        // camera geometry
        c.Q0 = quadOnStage(); c.Q1 = HOMO.rectQuad(0, 0, 1600, 900); c.Q2 = HOMO.rectQuad(192, 172, 1216, 684);
        const qw = (Math.hypot(c.Q0[1][0] - c.Q0[0][0], c.Q0[1][1] - c.Q0[0][1]) + Math.hypot(c.Q0[2][0] - c.Q0[3][0], c.Q0[2][1] - c.Q0[3][1])) / 2;
        const qh = (Math.hypot(c.Q0[3][0] - c.Q0[0][0], c.Q0[3][1] - c.Q0[0][1]) + Math.hypot(c.Q0[2][0] - c.Q0[1][0], c.Q0[2][1] - c.Q0[1][1])) / 2;
        c.h0 = 1280 * qh / qw; // page height on the laptop screen, so the page is not stretched
        c.camT = { t: 0 };
        c.apply = t => {
          let quad, h;
          if (t <= 1) { quad = HOMO.lerpQuad(c.Q0, c.Q1, t); h = HOMO.lerp(c.h0, 720, t); }
          else { quad = HOMO.lerpQuad(c.Q1, c.Q2, t - 1); h = 720; }
          c.wrap.style.height = h + 'px';
          c.wrap.style.transform = HOMO.rectToQuad(1280, h, quad);
          if (t <= 1) c.cam.style.transform = HOMO.quadToQuad(c.Q0, quad);
        };
        // ambient glow at the sides of the square video, drawn from the visible frame
        const ctx2 = c.amb.getContext('2d');
        c.drawAmb = () => {
          const src = [c.still, c.v2, c.v1].find(e => e && +getComputedStyle(e).opacity > .5 && (e.tagName === 'IMG' ? e.complete && e.naturalWidth : e.readyState >= 2));
          if (src) { try { ctx2.drawImage(src, 0, 0, 64, 36); } catch (e) { } }
        };
        let raf = 0; const loop = () => { c.drawAmb(); raf = requestAnimationFrame(loop); };
        c.startAmb = () => { if (!raf) loop(); };
        c.stopAmb = () => { cancelAnimationFrame(raf); raf = 0; };
        c.still.addEventListener('load', () => c.drawAmb());
        c.cleanups.push(() => { c.stopAmb(); [c.v1, c.v2].forEach(v => { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { } }); });
        c.showStill = src => { c.still.src = src; gsap.set(c.still, { opacity: 1 }); [c.v1, c.v2].forEach(v => { try { v.pause(); } catch (e) { } }); };
        c.play = (tl, which, I, at) => {
          const v = which === 'v1' ? c.v1 : c.v2, other = which === 'v1' ? c.v2 : c.v1;
          const last = `assets/frames/${which === 'v1' ? 'vid1' : 'vid2'}_last.jpg`;
          if (I) { tl.call(() => { gsap.set([c.v1, c.v2], { opacity: 0 }); c.showStill(last); }, null, at); return; }
          if (c.useStills || VIDEO_FAILED[which]) { c.fakeMove(tl, which, at); return; }
          tl.call(() => {
            gsap.set(other, { opacity: 0 }); gsap.set(v, { opacity: 1 });
            try { v.currentTime = 0; } catch (e) { }
            const p = v.play();
            const fail = () => { VIDEO_FAILED[which] = true; gsap.to(c.still, { opacity: 1, duration: .6 }); c.still.src = last; };
            if (p && p.then) p.then(() => gsap.set(c.still, { opacity: 0 })).catch(fail); else gsap.set(c.still, { opacity: 0 });
          }, null, at);
          tl.to({}, { duration: ((v.duration && isFinite(v.duration)) ? v.duration : 5.04) + .12 });
          tl.call(() => c.showStill(last));
        };
        // fallback without video: still frames, a crossfade and a slow scale
        c.fakeMove = (tl, which, at) => {
          const from = which === 'v1' ? 'assets/frames/vid1_first.jpg' : 'assets/frames/vid1_last.jpg';
          const to = which === 'v1' ? 'assets/frames/vid1_last.jpg' : 'assets/frames/vid2_last.jpg';
          let top;
          tl.call(() => {
            gsap.set([c.v1, c.v2], { opacity: 0 }); c.showStill(from);
            top = new Image(); top.src = to; top.className = 'fake'; top.style.cssText = 'opacity:0';
            c.vbox.appendChild(top);
          }, null, at);
          if (which === 'v1') {
            tl.fromTo(c.still, { scale: 1 }, { scale: 1.05, duration: 3.2, ease: 'power1.inOut', transformOrigin: '50% 40%' });
            tl.to({}, { duration: 1.4, onStart: () => gsap.to(top, { opacity: 1, duration: 1.4 }) }, '-=1.4');
          } else {
            // push toward the laptop screen in img4 (screen centre ~ 67% / 44%)
            tl.fromTo(c.still, { scale: 1, x: 0 }, { scale: 2.6, x: -132, duration: 2.8, ease: 'power2.in', transformOrigin: '67.7% 44%' });
            tl.to({}, { duration: 1.0, onStart: () => gsap.to(top, { opacity: 1, duration: 1.0 }) }, '-=1.0');
          }
          tl.call(() => { c.showStill(to); gsap.set(c.still, { scale: 1, x: 0 }); c.vbox.querySelectorAll('.fake').forEach(e => e.remove()); });
        };
        c.showChart = I => {
          const ch = c.chart(c.$('.chart'));
          ch.setOption({
            animation: !I, animationDuration: 1300, animationEasing: 'cubicOut',
            grid: { left: 20, right: 20, top: 56, bottom: 56 },
            xAxis: { type: 'category', data: ['Today', 'With buy-again lists'], axisLabel: Object.assign({ margin: 18 }, AXIS), axisLine: BASE, axisTick: { show: false } },
            yAxis: { type: 'value', show: false, max: 1180, min: 0, splitLine: { show: false } },
            series: [
              { type: 'bar', stack: 't', barWidth: 230, data: [929, 929], itemStyle: { color: '#1F6FEB' }, label: { show: true, position: 'inside', formatter: '$929M', ...VAL } },
              { type: 'bar', stack: 't', barWidth: 230, data: [null, 186], itemStyle: { color: EXP_FILL, borderColor: TEAL, borderWidth: 3, borderType: 'dashed', borderRadius: [12, 12, 0, 0] }, label: { show: true, position: 'top', formatter: p => p.value ? '+$186M expected' : '', ...VAL, color: TEAL } }
            ]
          });
        };
      },
      steps: [
        // 1. persona
        (tl, c) => {
          tl.call(() => c.setFoot('Customer A: real, anonymised customer; illustrated.'), null, 0)
            .from(c.$('.persona img'), { autoAlpha: 0, x: -50, duration: 1.1, ease: 'power3.out' }, .1)
            .from(c.$('.halo'), { autoAlpha: 0, duration: 1.4 }, .1)
            .from(c.$('.facts h2'), { autoAlpha: 0, y: 16, duration: .6 }, .5)
            .from(c.$$('.fact'), { autoAlpha: 0, y: 26, duration: .7, stagger: .9, ease: 'power3.out' }, 1.1)
            .from(c.foot, { autoAlpha: 0, duration: .5 }, 1.0);
        },
        // 2. room: crossfade to img3 / vid1
        (tl, c, I) => {
          tl.to(c.persona, { autoAlpha: 0, duration: .7 }, 0)
            .call(() => { c.setFoot(''); c.still.src = 'assets/frames/vid1_first.jpg'; gsap.set(c.still, { opacity: 1 }); }, null, 0)
            .to(c.cam, { autoAlpha: 1, duration: 1.0 }, .3)
            .to(c.amb, { autoAlpha: .6, duration: 1.2 }, .3)
            .call(() => { c.drawAmb(); if (!I) c.startAmb(); }, null, .3);
          c.play(tl, 'v1', I, 1.3);
        },
        // 3. push-in: vid2 ends static on the blank screen
        (tl, c, I) => { c.play(tl, 'v2', I, 0); if (I) tl.call(() => c.drawAmb()); },
        // 4. screen lights up, then the camera moves into the page
        (tl, c) => {
          tl.call(() => { c.camT.t = 0; c.apply(0); }, null, 0)
            .to(c.wrap, { autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, .1)
            .to(c.camT, { t: 1, duration: 2.0, ease: 'power3.inOut', onUpdate: () => c.apply(c.camT.t) }, 1.9)
            .to(c.cam, { autoAlpha: 0, duration: 1.1, ease: 'power2.in' }, 2.5)
            .to(c.amb, { autoAlpha: 0, duration: 1.0 }, 2.2)
            .call(() => c.stopAmb(), null, 3.9);
        },
        // 5. hit-rate bar 1
        (tl, c, I) => {
          tl.fromTo(c.$('.meter'), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, 0)
            .to(c.$('.b1'), { width: '10.8%', duration: .9, ease: 'power2.out' }, .5);
          count(tl, c.$('.v1n'), .36, 'p2', .9, .5, I);
        },
        // 6. the flip
        (tl, c, I) => {
          tl.to(c.$('.hdA'), { opacity: 0, duration: .4 }, 0).to(c.$('.hdB'), { opacity: 1, duration: .4 }, .3)
            .to(c.$$('.inner'), { rotateY: 180, duration: 1.0, stagger: .16, ease: 'power2.inOut' }, 0)
            .to(c.page, { backgroundColor: '#EEF4FD', duration: 1.0 }, .2)
            .to(c.$('.fA'), { opacity: 0, duration: .3 }, .2).to(c.$('.fB'), { opacity: 1, duration: .3 }, .5)
            .fromTo(c.$('.chip'), { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: .6, ease: 'power3.out' }, 1.3)
            .to(c.$('.r2'), { opacity: 1, duration: .3 }, 1.9)
            .to(c.$('.b2'), { width: '100%', duration: 1.1, ease: 'power2.out' }, 2.1);
          count(tl, c.$('.v2n'), 3.33, 'p2', 1.1, 2.1, I);
          tl.call(() => c.page.classList.add('flipped'), null, 1.0)
            .to(c.$('.x9'), { scale: 1, opacity: 1, duration: .5, ease: 'back.out(2)' }, 3.3)
            .to(c.camT, { t: 2, duration: 1.2, ease: 'power2.inOut', onUpdate: () => c.apply(c.camT.t) }, 4.3)
            .fromTo(c.$('.s4-title'), { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, 4.9);
        },
        // 7. sales chart
        (tl, c, I) => {
          tl.to(c.$('.chartlayer'), { autoAlpha: 1, duration: .7 }, 0)
            .call(() => c.showChart(I), null, .35)
            .to(c.$('.formula'), { opacity: 1, duration: .6 }, 1.9);
        }
      ]
    },
    /* 5 ------------------------------------------------------------- */
    {
      title: 'Your most engaged 15% bring in 43% of sales and see the average page', speaker: '[Speaker 2]', time: '35 s',
      notes: 'These are the customers who order about every five days. They are 15 percent of customers and bring 43 percent of sales, and spend about $6,200 a year against $1,400 for everyone else. Today they see exactly the same page as everyone else.',
      field: [[['lit', 0, { duration: 1 }], ['rise', 1.1, { duration: 1.4 }]]],
      setup(c) {
        c.spendChart = I => {
          const ch = c.chart(c.$('.spendchart'));
          ch.setOption({
            animation: !I, animationDuration: 1200, animationEasing: 'cubicOut',
            grid: { left: 168, right: 120, top: 8, bottom: 8 },
            yAxis: { type: 'category', inverse: true, data: ['Top 15%', 'Everyone else'], axisLabel: Object.assign({ margin: 18 }, AXIS), axisLine: BASE, axisTick: { show: false } },
            xAxis: { type: 'value', show: false, max: 6400, splitLine: { show: false } },
            series: [{ type: 'bar', barWidth: 30, data: [{ value: 6193, itemStyle: { color: TEAL, borderRadius: [0, 8, 8, 0] } }, { value: 1429, itemStyle: { color: '#6F82B8', borderRadius: [0, 8, 8, 0] } }], label: { show: true, position: 'right', distance: 14, formatter: p => '$' + p.value.toLocaleString('en-US'), ...VAL } }]
          });
        };
      },
      steps: [(tl, c, I) => {
        titleIn(tl, c);
        tl.from(c.$('.big'), { autoAlpha: 0, y: 20, duration: .7 }, .5);
        count(tl, c.$('.big .num'), 43, 'pct', 1.2, .5, I);
        tl.from(c.$('.spend h3'), { autoAlpha: 0, duration: .5 }, 1.5)
          .call(() => c.spendChart(I), null, 1.6)
          .from(c.$('.small'), { autoAlpha: 0, y: 10, duration: .6 }, 2.6)
          .from(c.$$('.flabel'), { autoAlpha: 0, duration: .6, stagger: .2 }, 2.4);
        footIn(tl, c, 2.6);
      }]
    },
    /* 6 ------------------------------------------------------------- */
    {
      title: 'We look at the last 12 months and ask four yes/no questions', speaker: '[Speaker 3]', time: '45 s',
      notes: 'This part is short on purpose. We only need each customer\'s last twelve months of orders and four yes or no questions. The groups are stable: 61 percent are in the same group two years later, against 31 percent by chance, and 97 percent are in the same or the next group. The details are in the appendix.',
      steps: [(tl, c, I) => {
        titleIn(tl, c);
        const qs = c.$$('.q'), grp = c.$$('.grp'), cn = c.$$('.cn'), cy = c.$$('.cy'), nd = c.$$('.nd'), yn = c.$$('.yn');
        [...cn, ...cy].forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L + ' ' + L; p.style.strokeDashoffset = I ? 0 : L; });
        for (let k = 0; k < 4; k++) {
          const t = .5 + k * .75;
          tl.from(nd[k], { autoAlpha: 0, scale: 0, transformOrigin: '50% 50%', duration: .35 }, t)
            .from(qs[k], { autoAlpha: 0, x: -14, duration: .5 }, t)
            .to(cy[k], { strokeDashoffset: 0, duration: .35, ease: 'power2.inOut' }, t + .3)
            .from(yn[4 + k], { autoAlpha: 0, duration: .3 }, t + .3)
            .from(grp[k], { autoAlpha: 0, x: -12, duration: .4 }, t + .55)
            .to(cn[k], { strokeDashoffset: 0, duration: .45, ease: 'power2.inOut' }, t + .45)
            .from(yn[k], { autoAlpha: 0, duration: .3 }, t + .5);
        }
        tl.from(grp[4], { autoAlpha: 0, x: -12, duration: .4 }, 3.9);
        const pr = c.$$('.proof');
        tl.from(pr[0], { autoAlpha: 0, y: 16, duration: .6 }, 4.3);
        count(tl, pr[0].querySelector('.num'), 61, 'pct', 1.0, 4.3, I);
        tl.from(pr[1], { autoAlpha: 0, y: 16, duration: .6 }, 5.0);
        count(tl, pr[1].querySelector('.num'), 97, 'pct', 1.0, 5.0, I);
        footIn(tl, c, 4.6);
      }]
    },
    /* 7 ------------------------------------------------------------- */
    {
      title: 'Each group gets one clear offer, and the best customers get perks, not discounts', speaker: '[Speaker 3]', time: '40 s',
      notes: 'The best customers buy anyway, so we give them convenience and perks, not discounts. Each other group gets one clear offer. These are proposals for the CMO to shape; we have no promotion history in the data. (Click a band to open or close it.)',
      setup(c) {
        c.$$('.band').forEach(b => b.addEventListener('click', e => {
          e.stopPropagation();
          const open = b.dataset.open === '1';
          b.dataset.open = open ? '0' : '1';
          gsap.to(b, { width: open ? 380 : 1408, duration: .6, ease: 'power3.inOut' });
          gsap.to(b.querySelector('.gline'), { opacity: open ? 0 : 1, duration: open ? .2 : .5, delay: open ? 0 : .25 });
        }));
      },
      steps: [
        (tl, c) => {
          titleIn(tl, c);
          tl.from(c.$$('.band'), { autoAlpha: 0, x: -30, duration: .6, stagger: .12, ease: 'power3.out' }, .4);
          footIn(tl, c, 1.0);
        },
        (tl, c) => {
          c.$$('.band').forEach((b, k) => {
            b.dataset.open = '1';
            tl.to(b, { width: 1408, duration: .7, ease: 'power3.inOut' }, k * .35)
              .to(b.querySelector('.gline'), { opacity: 1, duration: .5 }, k * .35 + .3);
          });
        }
      ]
    },
    /* 8 ------------------------------------------------------------- */
    {
      title: 'A customer\'s own favorites predict the next purchase about 9 times better than best-sellers', speaker: '[Speaker 4]', time: '45 s',
      notes: 'To check whether personal lists make sense, we looked backwards. We built each customer\'s list from their old purchases and checked it against what they bought later. It beats the best-seller list by about nine times. That is a test on past purchases, not a sales result. (If asked: for the most engaged customers it is about 10.6 times. Lists by group alone barely help, 1.15 times; the value is each customer\'s own history.)',
      setup(c) {
        c.$('.row.best').innerHTML = ART.miniRow(ART.TODAY);
        c.$('.row.own').innerHTML = ART.miniRow(ART.AFTER);
        c.bars = I => {
          const ch = c.chart(c.$('.bars'));
          ch.setOption({
            animation: !I, animationDuration: 1300, animationEasing: 'cubicOut',
            grid: { left: 10, right: 10, top: 60, bottom: 82 },
            xAxis: { type: 'category', data: ['Best-seller list\n(same for everyone)', 'Each customer\'s\nown list'], axisLabel: Object.assign({ margin: 20, interval: 0 }, AXIS), axisLine: BASE, axisTick: { show: false } },
            yAxis: { type: 'value', show: false, max: 3.8, min: 0, splitLine: { show: false } },
            series: [{ type: 'bar', barWidth: 170, data: [{ value: .36, itemStyle: { color: '#8FA0D0', borderRadius: [10, 10, 0, 0] } }, { value: 3.33, itemStyle: { color: '#5BB8FF', borderRadius: [10, 10, 0, 0] } }], label: { show: true, position: 'top', distance: 12, formatter: p => p.value.toFixed(2) + '%', ...VAL } }]
          });
        };
      },
      steps: [(tl, c, I) => {
        titleIn(tl, c);
        tl.call(() => c.bars(I), null, .4)
          .from(c.$('.x'), { autoAlpha: 0, scale: .85, transformOrigin: '0% 50%', duration: .7, ease: 'back.out(1.6)' }, 1.7)
          .from(c.$$('.rows .rowlab, .rows .row'), { autoAlpha: 0, y: 12, duration: .5, stagger: .18 }, 2.4);
        footIn(tl, c, 2.0);
      }]
    },
    /* 9 ------------------------------------------------------------- */
    {
      title: 'The top 15% hold about three quarters of the value; everyone else adds little per customer', speaker: '[Speaker 4]', time: '55 s',
      notes: 'If it works as assumed, the top 15 percent add about 186 million dollars a year, about $1,240 per customer. The other 850,000 would add 36 to 61 million, only $43 to $71 each. So three quarters or more of the gain comes from the top 15 percent. Even at half the lift, the top group still pays; the slider shows it. (Click the teal bar for the arithmetic.) Hand-off to the Webmaster.',
      field: [[['value', .2, { duration: 1.5 }]]],
      setup(c) {
        const TOT = { 10: '$129M to $154M', 15: '$175M to $200M', 20: '$222M to $247M' };
        c.L = 20;
        const top = L => Math.round(928.95 * L / 100);
        c.opt = (L, I) => ({
          animation: !I, animationDuration: 1100, animationDurationUpdate: 600, animationEasing: 'cubicOut',
          grid: { left: 10, right: 10, top: 56, bottom: 74 },
          xAxis: { type: 'category', data: ['Top 15%\n150,000 customers', 'Everyone else\n850,000 customers'], axisLabel: Object.assign({ margin: 16 }, AXIS), axisLine: BASE, axisTick: { show: false } },
          yAxis: { type: 'value', show: false, max: 215, min: 0, splitLine: { show: false } },
          series: [
            { name: 'top', type: 'bar', stack: 's', barWidth: 180, data: [928.95 * L / 100, null], itemStyle: { color: EXP_FILL, borderColor: TEAL, borderWidth: 3, borderType: 'dashed', borderRadius: [12, 12, 0, 0] }, label: { show: true, position: 'top', formatter: p => p.value ? `about $${top(L)}M expected` : '', ...VAL, color: TEAL } },
            { name: 'lo', type: 'bar', stack: 's', barWidth: 180, data: [null, 36], itemStyle: { color: 'rgba(34,211,181,.12)', borderColor: TEAL, borderWidth: 2.5, borderType: 'dashed' }, label: { show: false }, silent: true },
            { name: 'hi', type: 'bar', stack: 's', barWidth: 180, data: [null, 25], itemStyle: { color: 'rgba(34,211,181,.04)', borderColor: 'rgba(34,211,181,.6)', borderWidth: 2.5, borderType: 'dashed', borderRadius: [12, 12, 0, 0] }, label: { show: true, position: 'top', formatter: p => p.value ? '$36M to $61M expected' : '', ...VAL, color: TEAL }, silent: true }
          ]
        });
        c.make = I => {
          c.ch = c.chart(c.$('.vchart'));
          c.ch.setOption(c.opt(c.L, I));
          c.ch.on('click', p => { if (p.seriesName === 'top') c.toggleMath(); });
        };
        c.mathOpen = false;
        c.toggleMath = force => {
          c.mathOpen = force == null ? !c.mathOpen : force;
          gsap.to(c.$('.math'), { opacity: c.mathOpen ? 1 : 0, y: c.mathOpen ? 0 : 8, duration: .5 });
        };
        c.setLift = (L, I) => {
          c.L = L;
          c.$('.lv').textContent = L + '%'; c.$('.lift').textContent = L + '%';
          c.$('.tot').textContent = '$' + top(L) + 'M'; c.$('.o1').textContent = 'about $' + top(L) + 'M'; c.$('.o2').textContent = TOT[L];
          if (c.ch) c.ch.setOption(c.opt(L, I));
          gsap.to(c.$$('.share, .percust'), { opacity: L === 20 ? 1 : .35, duration: .4 });
          gsap.to(c.$('.note20'), { opacity: L === 20 ? 0 : 1, duration: .4 });
        };
        const inp = c.$('input[type=range]');
        inp.addEventListener('input', e => { e.stopPropagation(); c.setLift(+inp.value); });
        c.$('.slider').addEventListener('click', e => e.stopPropagation());
      },
      steps: [
        (tl, c, I) => {
          titleIn(tl, c);
          tl.from(c.$('.vpanel'), { autoAlpha: 0, y: 24, duration: .7, ease: 'power3.out' }, .3)
            .call(() => c.make(I), null, .6)
            .from(c.$('.percust'), { autoAlpha: 0, y: 10, duration: .6 }, 1.6)
            .from(c.$('.share'), { autoAlpha: 0, y: 14, duration: .6 }, 2.2)
            .from(c.$('.slider'), { autoAlpha: 0, y: 14, duration: .6 }, 2.8)
            .from(c.$$('.flabel'), { autoAlpha: 0, duration: .6 }, 1.8);
          footIn(tl, c, 2.0);
        },
        (tl, c) => { tl.call(() => { c.mathOpen = true; }, null, 0).fromTo(c.$('.math'), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5 }, 0); }
      ]
    },
    /* 10 ------------------------------------------------------------ */
    {
      title: 'One monthly job, two fields, and your checkout just reads them', speaker: '[Speaker 5]', time: '50 s',
      notes: 'For the Webmaster: a batch job runs once a month and writes two fields per customer: the segment and the buy-again list. Checkout and email only read those fields. Nothing runs at checkout, so nothing can slow it down. If the job fails, the page can fall back to today\'s list. One thing to settle: the same product appears under several codes in the data, so we propose a simple matching rule. (Click the Monthly job box for the fallback.) (Only if asked about speed: Part 1 quoted about 2 seconds to score 5,046 customers on a laptop. That figure is inherited and we have not re-checked it.)',
      setup(c) {
        c.popOpen = false;
        c.togglePop = f => { c.popOpen = f == null ? !c.popOpen : f; gsap.to(c.$('.pop'), { autoAlpha: c.popOpen ? 1 : 0, y: c.popOpen ? 0 : -8, duration: .4 }); };
        c.$('.node.job').addEventListener('click', e => { e.stopPropagation(); c.togglePop(); });
      },
      steps: [
        (tl, c, I) => {
          titleIn(tl, c);
          const nodes = c.$$('.node'), e = c.$$('.e');
          e.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L + ' ' + L; p.style.strokeDashoffset = I ? 0 : L; });
          tl.from(nodes[0], { autoAlpha: 0, y: 14, duration: .5 }, .4)
            .to(e[0], { strokeDashoffset: 0, duration: .5, ease: 'power2.inOut' }, .8)
            .from(nodes[1], { autoAlpha: 0, y: 14, duration: .5 }, 1.1)
            .to([e[1], e[2]], { strokeDashoffset: 0, duration: .5, ease: 'power2.inOut' }, 1.6)
            .from(c.$$('.flabel, .field'), { autoAlpha: 0, x: -10, duration: .45, stagger: .12 }, 1.9)
            .to([e[3], e[4]], { strokeDashoffset: 0, duration: .55, ease: 'power2.inOut' }, 2.4)
            .from([nodes[2], nodes[3]], { autoAlpha: 0, x: -10, duration: .45, stagger: .12 }, 2.75)
            .from(c.$('.nomodel'), { autoAlpha: 0, y: 18, duration: .8, ease: 'power3.out' }, 3.3)
            .from(c.$$('.owners'), { autoAlpha: 0, y: 8, duration: .5, stagger: .2 }, 3.9)
            .from(c.$('.codes'), { autoAlpha: 0, duration: .6 }, 4.5);
          footIn(tl, c, 4.5);
        },
        (tl, c) => { tl.call(() => { c.popOpen = true; }, null, 0).fromTo(c.$('.pop'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: .45 }, 0); }
      ]
    },
    /* 11 ------------------------------------------------------------ */
    {
      title: 'We keep recommendations helpful, not creepy: six rules', speaker: '[Speaker 5]', time: '35 s',
      notes: 'We use only items a customer already bought from you, never show group names, cap frequency, give a one-click opt-out, leave out sensitive categories, and watch complaints and unsubscribes. (Click the switch on the mock page to turn recommendations off.)',
      setup(c) {
        c.$('.banner .row').innerHTML = ART.miniRow(ART.AFTER.slice(0, 5));
        const sw = c.$('.switch'), knob = sw.querySelector('i'), banner = c.$('.banner'), st = c.$('.swstate');
        let on = true;
        c.$('.switchrow').addEventListener('click', e => {
          e.stopPropagation(); on = !on;
          sw.setAttribute('aria-checked', String(on)); st.textContent = on ? 'On' : 'Off';
          gsap.to(sw, { backgroundColor: on ? '#1F6FEB' : '#B7C2D6', duration: .3 });
          gsap.to(knob, { left: on ? 33 : 3, duration: .3, ease: 'power2.inOut' });
          if (on) gsap.fromTo(banner, { height: 0, opacity: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }, { height: 'auto', opacity: 1, marginTop: 18, paddingTop: 16, paddingBottom: 16, duration: .55, ease: 'power2.inOut' });
          else gsap.to(banner, { height: 0, opacity: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0, duration: .5, ease: 'power2.inOut' });
        });
      },
      steps: [(tl, c) => {
        titleIn(tl, c);
        tl.from(c.$('.mock'), { autoAlpha: 0, x: 40, duration: .8, ease: 'power3.out' }, .3)
          .from(c.$$('.rules li'), { autoAlpha: 0, x: -18, duration: .5, stagger: .45, ease: 'power3.out' }, .7)
          .from(c.$('.mocknote'), { autoAlpha: 0, duration: .5 }, 1.1);
        footIn(tl, c, 2.0);
      }]
    },
    /* 12 ------------------------------------------------------------ */
    {
      title: 'About 20 weeks, with clear owners for marketing and for the website', speaker: '[Speaker 6]', time: '50 s',
      notes: 'Roughly 20 weeks: agree offers and fields first, build in weeks 2 to 6, soft launch to a small slice, then a 12-week measured rollout and a review. For change management we cover four things: people, process, communication and training. Owners are placeholders until you name them.',
      steps: [
        (tl, c) => {
          titleIn(tl, c);
          tl.set(c.$('.lanes'), { y: 120 }, 0).set(c.$('.cm'), { autoAlpha: 0, y: 30 }, 0)
            .from(c.$$('.lane, .axis, .axisline, .timing'), { autoAlpha: 0, duration: .5, stagger: .05 }, .3)
            .from(c.$$('.lanes .bar'), { scaleX: 0, autoAlpha: 0, duration: .6, stagger: .32, ease: 'power3.out' }, .8)
            .from(c.$('.milestone'), { autoAlpha: 0, x: 10, duration: .5 }, 2.9);
          footIn(tl, c, 1.4);
        },
        (tl, c) => {
          tl.to(c.$('.lanes'), { y: 0, duration: .9, ease: 'power3.inOut' }, 0)
            .to(c.$('.cm'), { autoAlpha: 1, y: 0, duration: .7, ease: 'power3.out' }, .6)
            .from(c.$$('.col'), { autoAlpha: 0, y: 20, duration: .5, stagger: .15 }, .8);
        }
      ]
    },
    /* 13 ------------------------------------------------------------ */
    {
      title: 'A 12-week test will show whether the lift is real', speaker: '[Speaker 6]', time: '35 s',
      notes: 'We do not ask you to believe the 20 percent. We split the 150,000 at random: half keep today\'s page, half get the new one. We watch spend per customer, and guard discounts, checkout speed and unsubscribes. We review at week 4 and decide at week 12.',
      field: [[['pool', .2, { duration: 1.3 }]], [['split', 0, { duration: 1.6, ease: 'power3.inOut' }]]],
      steps: [
        (tl, c) => {
          titleIn(tl, c);
          tl.from(c.$('.split-lab'), { autoAlpha: 0, duration: .6 }, .8)
            .set(c.$$('.glab, .measures, .tline, .rule'), { autoAlpha: 0 }, 0);
          footIn(tl, c, 1.0);
        },
        (tl, c) => {
          tl.fromTo(c.$$('.glab'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .15 }, 1.0)
            .fromTo(c.$('.measures'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .6 }, 1.6)
            .fromTo(c.$('.tline'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .6 }, 2.1)
            .from(c.$$('.tline .ms'), { autoAlpha: 0, y: 8, duration: .4, stagger: .25 }, 2.2)
            .fromTo(c.$('.rule'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .6 }, 2.9);
        }
      ]
    },
    /* 14 ------------------------------------------------------------ */
    {
      title: 'We ask for three decisions today', speaker: '[Speaker 6]', time: '45 s',
      notes: 'Three decisions: the CMO approves offers and a budget for the top 15 percent, the Webmaster confirms two fields and a start date, and together you agree to review after 12 weeks. Then you decide what happens for the other 850,000. And Customer A? Next time she comes, her page remembers her.',
      steps: [
        (tl, c) => {
          titleIn(tl, c);
          tl.from(c.$$('.dec'), { autoAlpha: 0, y: 30, duration: .7, stagger: .55, ease: 'power3.out' }, .5);
          footIn(tl, c, 1.5);
        },
        (tl, c) => {
          tl.fromTo(c.$('.img'), { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
            .fromTo(c.$('.shade'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 0)
            .fromTo(c.$('.close'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out' }, 1.3);
        }
      ]
    }
  ];

  const APX = [
    'We cleaned the data before we used it',
    '61% of customers stay in the same group after two years, and 97% stay within one step',
    'Even if the lift is half as big, the top 15% still pays',
    'The same product can sit under several codes',
    'What we assumed and what we did not measure'
  ];
  APX.forEach(t => SLIDES.push({
    title: t, speaker: 'Appendix', time: 'not presented', appendix: true,
    notes: 'Appendix: not presented. Use it to answer questions.',
    steps: [(tl, c) => {
      titleIn(tl, c);
      tl.from(c.$$('.trio > div, .list li, table, .side, .how, .big, .rule'), { autoAlpha: 0, y: 14, duration: .5, stagger: .07 }, .3);
      footIn(tl, c, .8);
    }]
  }));

  window.SLIDES = SLIDES;
})();
