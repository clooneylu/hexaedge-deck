/* 4-point homography solved in JS, turned into a CSS matrix3d.
   Elements that use it need transform-origin: 0 0 and must sit at left:0; top:0. */
(function () {
  // Solve the 8 unknowns of H (h33 = 1) mapping src[i] -> dst[i] with Gaussian elimination.
  function solve(src, dst) {
    const A = [], b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    const n = 8;
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
      const d = A[c][c] || 1e-12;
      for (let r = 0; r < n; r++) {
        if (r === c) continue;
        const f = A[r][c] / d;
        if (!f) continue;
        for (let k = c; k < n; k++) A[r][k] -= f * A[c][k];
        b[r] -= f * b[c];
      }
    }
    const h = b.map((v, i) => v / A[i][i]);
    return [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
  }
  function isAxisRect(q) {
    const e = 0.5;
    return Math.abs(q[0][1] - q[1][1]) < e && Math.abs(q[2][1] - q[3][1]) < e &&
      Math.abs(q[0][0] - q[3][0]) < e && Math.abs(q[1][0] - q[2][0]) < e;
  }
  // CSS transform string mapping rect (0,0,w,h) onto quad (tl,tr,br,bl)
  function rectToQuad(w, h, quad) {
    if (isAxisRect(quad)) {
      // pure scale + translate: keep it 2D so text stays crisp
      const sx = (quad[1][0] - quad[0][0]) / w, sy = (quad[3][1] - quad[0][1]) / h;
      return `matrix(${sx},0,0,${sy},${quad[0][0]},${quad[0][1]})`;
    }
    return toCSS(solve([[0, 0], [w, 0], [w, h], [0, h]], quad));
  }
  function quadToQuad(a, b) {
    if (isAxisRect(a) && isAxisRect(b)) {
      const sx = (b[1][0] - b[0][0]) / (a[1][0] - a[0][0]), sy = (b[3][1] - b[0][1]) / (a[3][1] - a[0][1]);
      return `matrix(${sx},0,0,${sy},${b[0][0] - sx * a[0][0]},${b[0][1] - sy * a[0][1]})`;
    }
    return toCSS(solve(a, b));
  }
  function toCSS(H) {
    const m = [H[0][0], H[1][0], 0, H[2][0], H[0][1], H[1][1], 0, H[2][1], 0, 0, 1, 0, H[0][2], H[1][2], 0, H[2][2]];
    return `matrix3d(${m.map(v => +v.toFixed(10)).join(',')})`;
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpQuad = (a, b, t) => a.map((p, i) => [lerp(p[0], b[i][0], t), lerp(p[1], b[i][1], t)]);
  const rectQuad = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  window.HOMO = { solve, toCSS, rectToQuad, quadToQuad, lerp, lerpQuad, rectQuad, isAxisRect };
})();
