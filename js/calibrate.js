/* ?calibrate — shows the last frame of vid2 with four draggable corner handles.
   Prints the JSON for assets/quad.json (and the line for assets/quad.js).
   "Use in this browser" stores the corners in localStorage; the deck prefers them over quad.js. */
(function () {
  if (window.DECK_MODE !== 'calibrate') return;
  const Q = window.QUAD || { videoSize: [1440, 1440], corners: [[136, 238], [1389, 238], [1389, 1063], [136, 1063]] };
  const [VW, VH] = Q.videoSize;
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('hexaedge.quad') || 'null'); } catch (e) { }
  let pts = (saved && saved.corners ? saved.corners : Q.corners).map(p => p.slice());

  document.getElementById('viewport').style.display = 'none';
  const root = document.createElement('div'); root.id = 'calib';
  root.innerHTML = `
    <div class="cv"><img src="assets/frames/vid2_last.jpg" alt="Last frame of vid2"><div class="warp"></div></div>
    <div class="side">
      <h2 style="font:700 22px Sora,sans-serif;margin-bottom:8px">Calibrate the laptop screen</h2>
      <p>Drag the four amber handles onto the corners of the flat screen (top-left, top-right, bottom-right, bottom-left). The blue grid shows how the 1280×720 page will be warped.</p>
      <p style="margin-top:8px;color:#B9C6E6">Auto-detected corners come from <code>assets/quad.json</code> / <code>assets/quad.js</code>. ${saved ? '<b style="color:#FFB547">A browser override is active.</b>' : ''}</p>
      <p style="margin-top:14px">JSON for <code>assets/quad.json</code>:</p>
      <textarea id="cjson" spellcheck="false"></textarea>
      <p style="margin-top:8px">Line for <code>assets/quad.js</code>:</p>
      <textarea id="cjs" spellcheck="false" style="height:90px"></textarea>
      <div>
        <button id="ccopy">Copy JSON</button><button id="cuse">Use in this browser</button><button id="creset" style="background:#2A3A7A">Reset to auto-detected</button><button id="copen" style="background:#2A3A7A">Open slide 4 (screen step)</button>
      </div>
      <p id="cmsg" style="margin-top:10px;color:#22D3B5"></p>
    </div>`;
  document.body.appendChild(root);
  const cv = root.querySelector('.cv'), warp = root.querySelector('.warp');
  const size = () => Math.min(innerHeight - 40, innerWidth - 420);
  let S = 1;
  const handles = pts.map((p, i) => { const h = document.createElement('div'); h.className = 'h'; h.title = ['top-left', 'top-right', 'bottom-right', 'bottom-left'][i]; cv.appendChild(h); return h; });
  function layout() {
    const px = size(); cv.style.width = px + 'px'; cv.style.height = (px * VH / VW) + 'px'; S = px / VW; render();
  }
  function render() {
    handles.forEach((h, i) => { h.style.left = pts[i][0] * S + 'px'; h.style.top = pts[i][1] * S + 'px'; });
    warp.style.transform = HOMO.toCSS(HOMO.solve([[0, 0], [1280, 0], [1280, 720], [0, 720]], pts.map(p => [p[0] * S, p[1] * S])));
    const r = pts.map(p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]);
    const json = { source: 'frames/vid2_last.png', video: 'vid2.mp4', videoSize: [VW, VH], order: 'tl,tr,br,bl', corners: r, method: 'manual: index.html?calibrate' };
    root.querySelector('#cjson').value = JSON.stringify(json, null, 2);
    root.querySelector('#cjs').value = '/* Generated from quad.json. Edit quad.json or use index.html?calibrate, then paste here too. */\nwindow.QUAD = ' + JSON.stringify({ videoSize: [VW, VH], corners: r, source: 'frames/vid2_last.png' }) + ';';
    console.log('quad.json', JSON.stringify(json));
  }
  handles.forEach((h, i) => {
    h.addEventListener('pointerdown', e => {
      h.setPointerCapture(e.pointerId); h.style.cursor = 'grabbing';
      const move = ev => { const b = cv.getBoundingClientRect(); pts[i] = [Math.max(0, Math.min(VW, (ev.clientX - b.left) / S)), Math.max(0, Math.min(VH, (ev.clientY - b.top) / S))]; render(); };
      const up = () => { h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.style.cursor = 'grab'; };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up);
    });
  });
  const msg = t => { root.querySelector('#cmsg').textContent = t; };
  root.querySelector('#ccopy').onclick = () => { const t = root.querySelector('#cjson'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => msg('Copied. Paste into assets/quad.json (and the second box into assets/quad.js).'), () => { document.execCommand('copy'); msg('Copied.'); }); };
  root.querySelector('#cuse').onclick = () => { localStorage.setItem('hexaedge.quad', JSON.stringify({ videoSize: [VW, VH], corners: pts })); msg('Saved for this browser. The deck now uses these corners.'); };
  root.querySelector('#creset').onclick = () => { localStorage.removeItem('hexaedge.quad'); pts = Q.corners.map(p => p.slice()); render(); msg('Back to the auto-detected corners from quad.js.'); };
  root.querySelector('#copen').onclick = () => { location.href = 'index.html?slide=4&step=4'; };
  addEventListener('resize', layout);
  const img = root.querySelector('img'); if (img.complete) layout(); else img.onload = layout;
  layout();
})();
