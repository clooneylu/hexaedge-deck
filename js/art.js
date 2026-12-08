/* Generic product drawings, reused from reference/opening_sequence_preview.html.
   No brand logos, no photos. Teal accents in the original art were changed to sky blue,
   because teal is reserved in this deck for "the 15%" and for expected lift. */
(function () {
  const svg = b => `<svg viewBox="30 0 190 190" aria-hidden="true"><ellipse cx="125" cy="168" rx="62" ry="9" fill="#0E1B4D" opacity=".10"/>${b}</svg>`;
  function batteries(color, n, x0, gap, w, h) { let s = ''; for (let i = 0; i < n; i++) { const x = x0 + i * gap; s += `<rect x="${x}" y="80" width="${w}" height="${h}" rx="3" fill="#2A3A6E"/><rect x="${x}" y="80" width="${w}" height="9" rx="3" fill="${color}"/>`; } return s; }
  const ACC = '#5BB8FF';
  const art = {
    bananaBag: svg(`<path d="M88 52 L162 52 L176 160 Q125 172 74 160 Z" fill="#fff" fill-opacity=".75" stroke="#B9C9DE" stroke-width="2"/><path d="M82 112 Q120 150 172 104 Q168 128 128 146 Q100 150 82 112Z" fill="#F6C945"/><path d="M84 90 Q122 128 172 82 Q168 106 128 124 Q102 128 84 90Z" fill="#FAD961"/><path d="M86 68 Q122 104 168 62 Q164 86 128 102 Q104 106 86 68Z" fill="#F6C945"/><rect x="108" y="40" width="34" height="16" rx="4" fill="#51627A"/>`),
    aaaPack: svg(`<rect x="55" y="62" width="140" height="96" rx="10" fill="#1F6FEB"/><rect x="66" y="72" width="118" height="50" rx="6" fill="#fff" fill-opacity=".94"/>${batteries('#5BB8FF', 6, 73, 19, 12, 36)}<rect x="66" y="132" width="70" height="8" rx="4" fill="#fff" fill-opacity=".55"/><circle cx="170" cy="140" r="15" fill="#fff"/><text x="170" y="145" text-anchor="middle" font-size="14" font-weight="700" fill="#1F6FEB" font-family="DM Sans, Arial">36</text>`),
    aaPack: svg(`<rect x="55" y="62" width="140" height="96" rx="10" fill="#0E1B4D"/><rect x="66" y="72" width="118" height="50" rx="6" fill="#fff" fill-opacity=".94"/>${batteries('#1F6FEB', 4, 82, 26, 16, 36)}<rect x="66" y="132" width="70" height="8" rx="4" fill="#fff" fill-opacity=".45"/><circle cx="170" cy="140" r="15" fill="#fff"/><text x="170" y="145" text-anchor="middle" font-size="14" font-weight="700" fill="#0E1B4D" font-family="DM Sans, Arial">48</text>`),
    bunch: svg(`<path d="M118 40 q7-10 15 0 l-4 24 h-9z" fill="#8A7A4B"/>` + [-36, -12, 12, 36].map((a, i) => `<path transform="rotate(${a} 125 62)" d="M125 62 C98 92 94 132 120 168 C112 132 118 98 134 64 Z" fill="${i % 2 ? '#FAD961' : '#F6C945'}"/>`).join('')),
    speaker: svg(`<path d="M60 118 v24 a65 18 0 0 0 130 0 v-24Z" fill="#2B3A6B"/><ellipse cx="125" cy="118" rx="65" ry="18" fill="#3B4F8F"/><ellipse cx="125" cy="118" rx="48" ry="11" fill="#2B3A6B"/><path d="M60 140 a65 18 0 0 0 130 0" fill="none" stroke="#5BB8FF" stroke-width="5"/><circle cx="110" cy="117" r="3" fill="#8FA6E0"/><circle cx="125" cy="119" r="3" fill="#8FA6E0"/><circle cx="140" cy="117" r="3" fill="#8FA6E0"/>`),
    bottle: svg(`<rect x="95" y="46" width="60" height="24" rx="6" fill="#0E1B4D"/><rect x="88" y="66" width="74" height="100" rx="14" fill="#1F6FEB"/><rect x="88" y="92" width="74" height="54" fill="#fff"/><circle cx="125" cy="124" r="9" fill="${ACC}"/><circle cx="111" cy="108" r="4.5" fill="${ACC}"/><circle cx="125" cy="103" r="4.5" fill="${ACC}"/><circle cx="139" cy="108" r="4.5" fill="${ACC}"/>`),
    jar: svg(`<rect x="76" y="58" width="98" height="24" rx="8" fill="${ACC}"/><rect x="70" y="78" width="110" height="88" rx="16" fill="#CFE8FF" stroke="#9CC6EE" stroke-width="2"/><circle cx="96" cy="94" r="7" fill="#C9A27A"/><circle cx="118" cy="90" r="7" fill="#C9A27A"/><circle cx="142" cy="95" r="7" fill="#C9A27A"/><circle cx="160" cy="90" r="6" fill="#C9A27A"/><rect x="70" y="106" width="110" height="38" fill="#fff"/><path d="M125 112 q11 14 0 24 q-11 -10 0 -24z" fill="#1F6FEB"/>`),
    shake: svg(`<g transform="translate(12.5 17.5) scale(.9)"><rect x="106" y="34" width="38" height="18" rx="5" fill="#0E1B4D"/><path d="M100 52 h50 l8 22 v82 a10 10 0 0 1 -10 10 h-46 a10 10 0 0 1 -10 -10 v-82z" fill="#5BB8FF"/><rect x="92" y="92" width="66" height="50" fill="#0E1B4D"/><rect x="108" y="115" width="34" height="5" rx="2" fill="#fff"/><rect x="104" y="108" width="6" height="19" rx="2" fill="#fff"/><rect x="140" y="108" width="6" height="19" rx="2" fill="#fff"/></g>`),
    wipes: svg(`<rect x="66" y="66" width="118" height="94" rx="16" fill="#EAF6FF" stroke="#9CC6EE" stroke-width="2"/><rect x="98" y="54" width="54" height="18" rx="9" fill="${ACC}"/><path d="M84 114 q13 -15 26 0 t26 0 t26 0" stroke="#1F6FEB" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="84" y="136" width="60" height="6" rx="3" fill="#9CC6EE"/>`),
    dogfood: svg(`<path d="M80 66 L170 66 L178 160 Q125 172 72 160 Z" fill="#0E1B4D"/><path d="M80 66 Q125 52 170 66 L170 78 Q125 64 80 78Z" fill="#1F6FEB"/><circle cx="125" cy="118" r="26" fill="#fff"/><rect x="111" y="114" width="28" height="8" rx="3" fill="#1F6FEB"/><circle cx="111" cy="113" r="5" fill="#1F6FEB"/><circle cx="111" cy="123" r="5" fill="#1F6FEB"/><circle cx="139" cy="113" r="5" fill="#1F6FEB"/><circle cx="139" cy="123" r="5" fill="#1F6FEB"/>`)
  };
  /* Today's site-wide best-sellers (2022, by line items) and Customer A's five most-bought
     products before 2022 (by product code) — register section 3. */
  const TODAY = [['Dole Bananas, 2 lb bag', 'bananaBag'], ['Amazon Basics AAA batteries, 36-pack', 'aaaPack'], ['Amazon Basics AA batteries, 48-pack', 'aaPack'], ['Bananas, one bunch', 'bunch'], ['Echo Dot, 3rd gen', 'speaker']];
  const AFTER = [["Vet's Best Aches + Pains", 'bottle', '13'], ["Vet's Best Seasonal Allergy soft chews", 'jar', '11'], ['GNC protein shake', 'shake', '9'], ["Pogi's dog grooming wipes", 'wipes', '8'], ['Purina Pro Plan dry dog food', 'dogfood', '8']];

  function tilesHTML() {
    return TODAY.map((t, i) => `<div class="tile"><div class="inner"><div class="face front"><div class="art">${art[t[1]]}</div><div class="nm">${t[0]}</div></div><div class="face back"><div class="art">${art[AFTER[i][1]]}</div><div class="nm">${AFTER[i][0]}</div><div class="cnt">${AFTER[i][2]}×<small>bought</small></div></div></div></div>`).join('');
  }
  function miniRow(list) {
    return list.map(t => `<div class="mini"><div class="mart">${art[t[1]]}</div><div class="mnm">${t[0]}</div></div>`).join('');
  }
  window.ART = { art, TODAY, AFTER, tilesHTML, miniRow };
})();
