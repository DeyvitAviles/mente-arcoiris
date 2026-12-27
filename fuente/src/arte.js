// ===== DIBUJOS (todo es SVG propio) =====
const O = '#43336b';
// Volumen: cada color plano se pinta con un degradado de luz (arriba) a sombra (abajo). Se crea una sola vez por color.
const tonos = new Set();
function mezclaCol(k, m, t) { const n = a => [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), A = n(k), B = n(m); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
function vol(k, redondo) {
  if (k[0] !== '#') return k; if (k.length === 4) k = '#' + [...k.slice(1)].map(h => h + h).join('');
  const [R, G, B] = [1, 3, 5].map(i => parseInt(k.slice(i, i + 2), 16)); if (R + G + B < 240) return k; // los trazos oscuros quedan planos
  const id = (redondo ? 'w' : 'v') + k.slice(1);
  if (!tonos.has(id)) {
    tonos.add(id); const claro = mezclaCol(k, '#ffffff', .34), osc = R + G + B > 700 ? mezclaCol(k, '#b3a2dd', .42) : mezclaCol(k, '#5a1f78', .24);
    document.querySelector('#tonos defs').insertAdjacentHTML('beforeend', redondo ? `<radialGradient id="${id}" cx=".36" cy=".28" r=".82"><stop offset="0" stop-color="${claro}"/><stop offset=".48" stop-color="${k}"/><stop offset="1" stop-color="${osc}"/></radialGradient>` : `<linearGradient id="${id}" x1=".3" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${claro}"/><stop offset=".45" stop-color="${k}"/><stop offset="1" stop-color="${osc}"/></linearGradient>`);
  }
  return `url(#${id})`;
}
const c = (x, y, r, f, s = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${r > 6 ? vol(f, 1) : f}" ${s}/>`;
const e = (x, y, rx, ry, f, s = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${rx > 6 ? vol(f, 1) : f}" ${s}/>`;
const r = (x, y, w, h, q, f, s = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${w > 700 || w < 5 ? f : vol(f)}" ${s}/>`;
const p = (d, f, s = '') => `<path d="${d}" fill="${vol(f)}" ${s}/>`;
const l = (d, col, w, s = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" ${s}/>`;
const g = (x, y, k, inner, s = '') => `<g transform="translate(${x} ${y}) scale(${k})" ${s}>${inner}</g>`;
const o = (inner, w = 3) => `<g stroke="${O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
const N = 'stroke="none"';
const ARCO = ['#f0443e', '#ff9a2e', '#ffd93b', '#43bf5b', '#3d9bf0', '#9257d6'];

// ---- Mente Arcoíris, el perrito blanco. Origen (0,0) = suelo, centro. Alto aprox. 270 ----
function perrito({ saluda = false, detective = false } = {}) {
  const banda = ARCO.map((k, i) => l(`M${-50 + i * 2} ${-140 + i * 6} Q0 ${-112 + i * 7} ${50 - i * 2} ${-140 + i * 6}`, k, 8, 'stroke-linecap="butt"')).join('');
  return `<g class="perro">
  ${e(0, 0, 92, 12, '#2b1f4d', 'opacity=".18"')}
  <g class="salta">
    <g class="cola">${o(p('M48 -22C92 -18 112 -52 100 -84C93 -100 76 -92 80 -78C84 -58 68 -50 46 -56Z', '#fff'), 5)}</g>
    ${saluda ? `<g class="pata">${l('M40 -88Q92 -104 116 -160', O, 48, 'stroke-linecap="round"') + l('M40 -88Q92 -104 116 -160', '#fff', 38, 'stroke-linecap="round"')}${c(118, -164, 8, '#ffb3c4')}</g>` : ''}
    ${o(p('M-60 -6C-84 -66 -52 -138 0 -138C52 -138 84 -66 60 -6Z', '#fff'), 5)}
    ${p('M22 -118C60 -90 66 -44 50 -8L32 -8C46 -48 42 -90 22 -118Z', '#e4def3')}
    ${o(e(-58, -10, 28, 15, '#fff') + e(58, -10, 28, 15, '#fff'), 5)}
    ${o(p('M-36 -66L-38 -12C-38 2 -4 2 -4 -12L-6 -58', '#fff') + (saluda ? '' : p('M36 -66L38 -12C38 2 4 2 4 -12L6 -58', '#fff')), 5)}
    ${o(l('M-26 -6V-13M-16 -6V-13' + (saluda ? '' : 'M26 -6V-13M16 -6V-13'), O, 3.5), 3.5)}
    ${l('M-52 -140Q0 -96 52 -140L42 -106Q0 -72 -42 -106Z', O, 9, 'stroke-linejoin="round"')}${banda}${o(c(0, -86, 15, '#ffd21f'), 4) + `<path d="${EST(0, -86, 8, 4)}" fill="#fff"/>`}
    <g class="cabeza">
      <g class="orejaI">${o(p('M-50 -252C-92 -272 -128 -222 -112 -164C-104 -140 -76 -150 -72 -196Z', '#cdbcf0'), 5)}</g>
      <g class="orejaD">${o(p('M50 -252C92 -272 128 -222 112 -164C104 -140 76 -150 72 -196Z', '#cdbcf0'), 5)}</g>
      ${o(p('M0 -266C54 -268 86 -236 84 -196C82 -152 48 -134 0 -134C-48 -134 -82 -152 -84 -196C-86 -236 -54 -268 0 -266Z', '#fff'), 5)}
      ${p('M48 -252C74 -236 82 -212 80 -190C76 -158 50 -141 14 -138C56 -152 68 -200 48 -252Z', '#ece7f7')}
      ${o(p('M-20 -264C-18 -284 -4 -290 0 -276C6 -292 22 -286 20 -264', '#fff'), 5)}
      ${[-57, 57].map(x => `<ellipse cx="${x}" cy="-175" rx="17" ry="11" fill="#ff8fae" opacity=".55"/>`).join('')}
      <g class="mira"><g class="ojos">${[-33, 33].map(x => e(x, -204, 14.5, 18, '#2b2140') + `<ellipse cx="${x}" cy="-197" rx="10" ry="9" fill="#7a4fd0" opacity=".75"/>` + `<ellipse cx="${x}" cy="-193" rx="6" ry="4" fill="#c9a8ff" opacity=".8"/>` + `<circle cx="${x + 4}" cy="-212" r="5.6" fill="#fff"/><circle cx="${x - 5}" cy="-198" r="2.8" fill="#fff"/>`).join('')}</g></g>
      ${l('M-44 -230Q-34 -238 -24 -233M24 -233Q34 -238 44 -230', '#b9aed3', 5, 'stroke-linecap="round"')}
      <g class="bocaA">${o(p('M-17 -168Q0 -160 17 -168Q16 -142 0 -142Q-16 -142 -17 -168Z', '#a8274a'), 3.5)}${e(0, -149, 8, 5, '#ff8fa6')}</g>
      <g class="bocaC">${l('M-20 -168Q-10 -156 0 -168Q10 -156 20 -168', O, 4.5, 'stroke-linecap="round" stroke-linejoin="round"')}</g>
      ${p('M-13 -186Q0 -192 13 -186Q12 -174 0 -170Q-12 -174 -13 -186Z', '#2b2140')}${e(-4, -184, 4, 2, '#8d80ad')}
      ${detective ? o(p('M-66 -240C-62 -302 62 -302 66 -240Z', '#c98a4b') + p('M-66 -242C-94 -240 -102 -226 -96 -220C-60 -236 60 -236 96 -220C102 -226 94 -240 66 -242C30 -250 -30 -250 -66 -242Z', '#a86a32') + l('M0 -286V-248M-34 -276Q-40 -262 -38 -247M34 -276Q40 -262 38 -247', '#a86a32', 5) + c(0, -288, 7, '#a86a32'), 5) : ''}
    </g>
  </g></g>`;
}

const lupa = (k = '#7a4fd0') => o(l('M22 22L50 50', O, 19) + l('M22 22L50 50', k, 11) + c(0, 0, 30, '#d8f3ff') + c(0, 0, 30, 'none', `stroke="${k}" stroke-width="7"`), 4) + l('M-16 -6Q-12 -18 0 -18', '#fff', 5, 'stroke-linecap="round"');

// ---- naturaleza ----
const nube = (x, y, k = 1) => g(x, y, k, p('M-60 18C-84 18 -84 -12 -58 -12C-54 -42 -12 -46 0 -24C18 -40 50 -26 46 -4C74 -4 74 18 54 18Z', '#fff') + p('M-60 18C-70 18 -76 12 -76 6C-40 12 30 12 67 6C66 14 62 18 54 18Z', '#d6ebfb'));
const sol = (x, y, k = 1) => g(x, y, k, `<circle r="120" fill="url(#brilloSol)"/>` + `<g class="gira">${Array.from({ length: 12 }, (_, i) => `<path d="M-8 -44L0 -64L8 -44Z" fill="#ffb01f" transform="rotate(${i * 30})"/>`).join('')}</g>` + c(0, 0, 41, '#ffd93b') + p('M29 -29A41 41 0 0 1 -29 29A44 44 0 0 0 29 -29Z', '#ffc21f') + c(-13, -5, 4.5, O) + c(13, -5, 4.5, O) + l('M-13 10Q0 23 13 10', O, 4, 'stroke-linecap="round"'));
const flor = (x, y, k = 1, col = '#ff6f91', cen = '#ffd93b') => g(x, y, k, l('M0 0V34', '#2f9a48', 5) + p('M0 26C10 10 24 14 22 20C18 30 6 32 0 30Z', '#43bf5b') + o([0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="8" ry="11" fill="${col}" transform="rotate(${a})"/>`).join('') + c(0, 0, 7, cen), 2));
const arbol = (x, y, k = 1, manz = true) => g(x, y, k, o(p('M-16 0C-10 -50 -14 -80 -20 -110L22 -110C14 -80 12 -40 20 0Z', '#a4683a') + p('M-84 -108C-116 -126 -108 -178 -72 -178C-76 -226 -14 -246 8 -218C44 -242 88 -212 78 -174C112 -168 110 -112 76 -106C48 -88 -56 -88 -84 -108Z', '#43b356')) + p('M76 -106C48 -90 -56 -90 -82 -108C-30 -112 50 -128 78 -174C108 -166 108 -114 76 -106Z', '#2f9a48') + (manz ? o([[-58, -140], [-18, -190], [32, -140], [44, -188], [-14, -128]].map(([a, b]) => c(a, b, 11, '#f0443e')).join(''), 2.5) : ''));
const pasto = (x, y, k = 1) => g(x, y, k, p('M-20 0Q-22 -18 -28 -24Q-12 -18 -10 -6Q-8 -26 0 -34Q8 -26 8 -6Q14 -18 28 -22Q20 -12 20 0Z', '#2f9a48'));
const pajaro = (x, y, k = 1, col = '#3d9bf0') => g(x, y, k, o(p('M-30 0C-30 -24 6 -30 18 -14L34 -8L20 0C14 22 -20 22 -30 0Z', col) + p('M-28 -4L-48 -12L-44 6Z', col) + p('M-12 -6C-10 -30 -30 -34 -36 -30C-34 -14 -26 -4 -12 -6Z', '#bfe3ff') + p('M24 -14L38 -8L24 -3Z', '#ff9a2e'), 2.5) + c(14, -10, 3, O));
const pato = (x, y, k = 1) => g(x, y, k, o(p('M-40 -8C-48 -30 -38 -28 -26 -18C-10 -26 2 -22 6 -30C-6 -54 32 -66 38 -40C42 -20 38 0 14 8C-12 12 -34 8 -40 -8Z', '#ffd93b') + p('M36 -44L56 -36L37 -30Z', '#ff9a2e') + l('M-20 -8Q-4 6 10 -10', O, 3), 3) + c(25, -42, 3.6, O));
const mariposa = (x, y, k = 1, col = '#b06af0') => g(x, y, k, o(e(-14, -8, 14, 12, col) + e(14, -8, 14, 12, col) + e(-10, 9, 10, 9, '#ffd93b') + e(10, 9, 10, 9, '#ffd93b') + e(0, 0, 4, 15, O) + l('M-2 -14L-8 -24M2 -14L8 -24', O, 2.5), 2.5));
const globo = (x, y, k = 1, col = '#f0443e') => g(x, y, k, l('M0 34Q8 60 -4 90', O, 2.5) + o(p('M0 34C-36 14 -34 -36 0 -36C34 -36 36 14 0 34ZM-6 40L0 32L6 40Z', col)) + e(-12, -16, 5, 9, '#fff', 'opacity=".7"'));
const pelota = (x, y, k = 1, a = '#f0443e', b = '#fff') => g(x, y, k, o(c(0, 0, 30, b) + p('M0 -30C-24 -14 -24 14 0 30C-40 30 -40 -30 0 -30Z', a) + p('M0 -30C24 -14 24 14 0 30C40 30 40 -30 0 -30Z', '#ffd93b') + c(0, -28, 5, '#3d9bf0')));
const casa = (x, y, k = 1, techo = '#f0443e') => g(x, y, k, o(r(-46, -66, 92, 66, 3, '#fff2d8') + p('M-60 -62L0 -114L60 -62Z', techo) + p('M-16 0V-30A16 16 0 0 1 16 -30V0Z', '#a4683a') + r(-38, -52, 18, 18, 2, '#8fd6ff') + r(22, -52, 18, 18, 2, '#8fd6ff')));

// niño/a de frente, origen en los pies, alto aprox. 150
function nino(x, y, k, { polo = '#ff6f91', pelo = '#6b3f24', largo = false, gorro = '', pantalon = '#3d6fd0', brazos = 'arriba' } = {}) {
  const pi = '#ffd2ab';
  const b = brazos === 'arriba' ? 'M-22 -72Q-44 -84 -46 -112M22 -72Q44 -84 46 -112' : 'M-22 -70Q-42 -58 -38 -36M22 -70Q42 -58 38 -36';
  return g(x, y, k,
    (largo ? o(p('M-36 -116C-50 -92 -44 -78 -32 -80L32 -80C44 -78 50 -92 36 -116Z', pelo)) : '') +
    l('M-12 -34V-8M12 -34V-8', O, 21, 'stroke-linecap="round"') + l('M-12 -34V-8M12 -34V-8', pantalon, 15, 'stroke-linecap="round"') +
    o(e(-15, -4, 14, 8, '#fff') + e(15, -4, 14, 8, '#fff')) +
    l(b, O, 17, 'stroke-linecap="round"') + l(b, pi, 11, 'stroke-linecap="round"') +
    o(p('M-22 -80L22 -80L27 -30L-27 -30Z', polo)) +
    o(c(0, -112, 34, pi) + p('M-35 -112C-38 -160 38 -160 35 -112C24 -118 18 -130 14 -134C0 -120 -24 -124 -35 -112Z', pelo)) +
    c(-12, -108, 4.5, O) + c(12, -108, 4.5, O) + e(-21, -98, 6, 4, '#ff9d9d') + e(21, -98, 6, 4, '#ff9d9d') + l('M-9 -97Q0 -87 9 -97', O, 3.5, 'stroke-linecap="round"') +
    (gorro ? o(p('M-35 -124C-34 -162 34 -162 35 -124Z', gorro) + p('M-40 -118Q0 -132 48 -120Q44 -130 34 -130L-36 -128Z', gorro)) : ''));
}


// ---- escenas extra de diferencias ----
const pezc = (x, y, k, col, al = '#fff') => g(x, y, k, o(p('M-26 0L-52 -20V20Z', col) + p('M-30 0C-14 -32 26 -28 36 0C26 28 -14 32 -30 0Z', col) + p('M-6 -21Q8 0 -6 21Q8 24 12 20Q24 0 12 -21Q4 -24 -6 -21Z', al)) + c(24, -5, 4.5, O));
const PLAYA = {
  n: 3, difs: { vela: [[424, 140], 58], sombrilla: [[116, 226], 70], cangrejo: [[424, 408], 46], bandera: [[318, 262], 34], estrella: [[212, 410], 36], nube: [[250, 60], 54], balde: [[566, 336], 38] },
  dibuja: d => r(0, 0, 600, 450, 0, '#9edcff') + sol(70, 66, .85) + (d('nube') ? '' : nube(250, 66, .85)) + nube(530, 50, .6) + r(0, 178, 600, 130, 0, '#3fa9ea') + l('M40 206Q60 196 80 206T120 206M250 200Q270 190 290 200M500 214Q520 204 540 214M330 236Q350 226 370 236', '#bfe8ff', 5, 'stroke-linecap="round"') +
    p('M0 284Q150 258 300 286T600 272V450H0Z', '#e9fbff') + p('M0 296Q150 270 300 298T600 284V450H0Z', '#ffe0a0') + p('M0 380Q220 340 600 392V450H0Z', '#ffd180') +
    o(p('M368 192H486Q478 226 454 228H400Q376 226 368 192Z', '#f0443e') + l('M424 192V84', O, 6) + p('M430 88Q478 128 482 180H430Z', d('vela') ? '#43bf5b' : '#fff') + p('M418 104Q386 138 378 180H418Z', '#ffd93b')) +
    l('M116 190V372', O, 11) + l('M116 190V372', '#fff', 5) + o(p('M24 236C30 150 202 150 208 236Q184 218 162 236Q138 218 116 236Q92 218 70 236Q46 218 24 236Z', d('sombrilla') ? '#9257d6' : '#ff6a5a') + p('M70 236C74 190 96 172 116 172C136 172 158 190 162 236Q138 218 116 236Q92 218 70 236Z', '#fff') + c(116, 168, 6, '#ffd93b')) +
    o(p('M40 366L160 366L176 384H26Z', '#4fb0f2')) + l('M58 366L46 384M92 366L88 384M128 366L134 384', '#fff', 7) +
    // castillo
    o((d('bandera') ? '' : l('M318 292V244', O, 4) + p('M318 244L348 254L318 266Z', '#f0443e')) + p('M262 384V312H278V322H290V312H302V290H312V300H324V290H334V312H346V322H358V312H374V384Z', '#f3b95f') + p('M304 384V356A14 14 0 0 1 332 356V384Z', '#a8641f') + r(274, 338, 12, 16, 3, '#a8641f') + r(350, 338, 12, 16, 3, '#a8641f')) +
    nino(516, 386, .95, { polo: '#43bf5b', gorro: '#ffd93b', pantalon: '#ff7eb0' }) +
    o(p('M546 324H586L580 358H552Z', d('balde') ? '#ff8a1f' : '#3d7ff0') + l('M546 324Q566 294 586 324', O, 4)) +
    (d('cangrejo') ? '' : g(424, 412, .95, o(l('M-24 8L-40 18M-22 14L-34 28M24 8L40 18M22 14L34 28', O, 5) + l('M-26 -4L-40 -18M26 -4L40 -18', O, 6) + c(-43, -24, 10, '#ff5a3c') + c(43, -24, 10, '#ff5a3c') + e(0, 4, 31, 20, '#ff5a3c') + l('M-9 -14V-24M9 -14V-24', O, 4)) + c(-9, -26, 5.5, '#fff', `stroke="${O}" stroke-width="3"`) + c(9, -26, 5.5, '#fff', `stroke="${O}" stroke-width="3"`) + l('M-8 8Q0 15 8 8', O, 3.5, 'stroke-linecap="round"'))) +
    o(p(EST(212, 410, 27, 13), d('estrella') ? '#4fb0f2' : '#ff8a3d')) + c(204, 408, 3, O) + c(219, 408, 3, O) + pelota(70, 420, .75, '#43bf5b')
};
const MAR = {
  n: 4, difs: { ventana: [[232, 112], 34], pez: [[452, 94], 42, [404, 170]], pulpo: [[474, 292], 58], coral: [[78, 356], 52], tortuga: [[118, 226], 48], perla: [[246, 392], 38], cofre: [[356, 372], 44], burbuja: [[336, 52], 30] },
  dibuja: d => r(0, 0, 600, 450, 0, '#2f9fe0') + r(0, 170, 600, 280, 0, '#2389cb') + r(0, 300, 600, 150, 0, '#1b74b4') + p('M60 0L150 0L90 400H-60ZM330 0L400 0L420 400H280Z', '#fff', 'opacity=".09"') +
    p('M0 392Q150 350 320 384T600 366V450H0Z', '#f5d78e') + p('M0 424Q200 394 600 416V450H0Z', '#e8c06a') +
    // submarino
    o(l('M196 58V30H222', O, 13) + l('M196 58V30H222', '#ffd93b', 7) + p('M166 74V58H232V74Z', '#ff9a2e') + p('M80 90L58 74V152L80 136Z', '#ff9a2e') + r(76, 72, 214, 82, 41, '#ffd93b') + c(128, 113, 17, '#bfeaff') + c(180, 113, 17, '#bfeaff') + (d('ventana') ? r(216, 97, 33, 33, 3, '#bfeaff') : c(232, 113, 17, '#bfeaff'))) + l('M100 140H262', '#ff9a2e', 7, 'stroke-linecap="round"') +
    [[312, 98, 8], [324, 78, 11], ...(d('burbuja') ? [] : [[338, 50, 16]])].map(([a, b, q]) => c(a, b, q, '#bfeaff', 'opacity=".75" stroke="#fff" stroke-width="3"')).join('') +
    (d('pez') ? pezc(404, 170, .8, '#ff7a3d') : pezc(452, 94, .8, '#ff7a3d')) + pezc(548, 170, .55, '#ff7eb0', '#ffd93b') + pezc(300, 232, .6, '#ffd93b', '#3d7ff0') +
    // tortuga
    g(118, 226, .95, o(e(-28, 20, 15, 8, '#8ed36a', 'transform="rotate(-30 -28 20)"') + e(26, 22, 15, 8, '#8ed36a', 'transform="rotate(30 26 22)"') + c(48, -4, 16, '#8ed36a') + p('M-42 12C-40 -40 34 -40 38 12Z', d('tortuga') ? '#c47a3a' : '#2f9a48') + l('M-20 -20L-8 12M14 -24L6 12', O, 3)) + c(53, -8, 3.6, O) + l('M48 4Q54 8 59 3', O, 3, 'stroke-linecap="round"')) +
    // coral y algas
    l('M78 404V330M78 376Q46 370 48 334M78 362Q110 356 108 318M48 352L30 338', O, 24, 'stroke-linecap="round"') + l('M78 404V330M78 376Q46 370 48 334M78 362Q110 356 108 318M48 352L30 338', d('coral') ? '#a765e0' : '#ff6f91', 17, 'stroke-linecap="round"') +
    l('M168 410Q150 380 168 350T164 296M190 410Q206 386 190 362T196 326M560 410Q580 370 560 336T566 272M584 410Q566 384 584 350', '#2fae6a', 12, 'stroke-linecap="round"') +
    // concha con perla
    g(246, 400, 1, o(p('M-34 0C-44 -46 44 -46 34 0Z', '#ffb3c4') + l('M-14 -4L-20 -30M0 -4V-34M14 -4L20 -30', O, 3) + p('M-34 0Q0 24 34 0Q0 10 -34 0Z', '#ff8fa6')) + (d('perla') ? '' : c(0, -4, 10, '#fff', `stroke="${O}" stroke-width="3"`))) +
    // cofre
    g(356, 400, 1, o(r(-40, -36, 80, 40, 4, '#a4683a') + p('M-40 -36C-40 -66 40 -66 40 -36Z', '#c98a4b') + r(-40, -40, 80, 9, 0, '#ffd93b') + (d('cofre') ? r(-9, -40, 18, 18, 3, '#e4524a') : c(0, -30, 10, '#ffd93b')))) +
    // pulpo
    g(474, 306, 1.08, o([-36, -18, 0, 18, 36].map((a, i) => l(`M${a * .8} 10Q${a * 1.5} 34 ${a * 1.2 + (i % 2 ? 9 : -9)} 56`, O, 21) + l(`M${a * .8} 10Q${a * 1.5} 34 ${a * 1.2 + (i % 2 ? 9 : -9)} 56`, '#b06af0', 15)).join('') + p('M-44 16C-56 -66 56 -66 44 16Z', '#b06af0')) + p('M-39 13H39V24H-39Z', '#b06af0') + c(-15, -14, 9, '#fff') + c(15, -14, 9, '#fff') + c(-14, -13, 5, O) + c(16, -13, 5, O) + (d('pulpo') ? o(e(0, 6, 7, 8, '#a8274a')) : l('M-12 2Q0 14 12 2', O, 4, 'stroke-linecap="round"')) + e(-28, 0, 6, 4, '#ff9fc8') + e(28, 0, 6, 4, '#ff9fc8'))
};
const FIESTA = {
  n: 5, difs: { vela: [[300, 176], 26], banderin: [[212, 62], 30], globo: [[62, 126], 40], cinta: [[82, 372], 42], cereza: [[348, 236], 26], vaso: [[424, 262], 32], gorro: [[500, 182], 34], regalo: [[518, 398], 40], glaseado: [[300, 282], 56], cuadro: [[424, 124], 36] },
  dibuja: d => r(0, 0, 600, 450, 0, '#c9f0e4') + Array.from({ length: 28 }, (_, i) => c(24 + (i % 7) * 92 + (i % 14 > 6 ? 46 : 0), 96 + Math.floor(i / 7) * 62, 6, '#aee3d3')).join('') + r(0, 340, 600, 110, 0, '#f4b183') + l('M0 394H600', '#e59c6a', 3) + r(0, 332, 600, 12, 0, '#fff') +
    l('M0 26Q300 86 600 26', O, 4) + o([[50, 36], [104, 44], [158, 50], [212, 54], [266, 56], [320, 56], [374, 54], [428, 50], [482, 43], [536, 36]].map(([x, y], i) => p(`M${x - 18} ${y}H${x + 18}L${x} ${y + 34}Z`, i === 3 && d('banderin') ? '#f0443e' : ARCO[(i * 5) % 6])).join('')) +
    globo(62, 130, .95, d('globo') ? '#ff9a2e' : '#3d9bf0') + globo(112, 152, .85, '#ff6f91') + globo(560, 130, .9, '#ffd93b') +
    o(r(390, 96, 68, 58, 4, '#fff')) + (d('cuadro') ? p(EST(424, 126, 20, 9), '#ffb01f') : p('M424 144C392 124 406 98 424 112C442 98 456 124 424 144Z', '#f0443e')) +
    nino(150, 372, 1.05, { polo: '#ff7eb0', largo: true, pantalon: '#6a57c9' }) + nino(500, 372, 1.05, { polo: '#3d7ff0', pelo: '#33261d', pantalon: '#3b4d8f' }) +
    o(p('M128 224L150 172L172 224Z', '#ffd93b') + p('M478 224L500 172L522 224Z', '#b06af0')) + c(150, 170, 7, '#f0443e') + c(500, 170, 7, '#ffd93b') + (d('gorro') ? l('M488 202H512M483 215H517', '#fff', 5) : c(496, 204, 4, '#fff') + c(508, 216, 4, '#fff') + c(490, 217, 4, '#fff')) +
    // mesa y torta
    o(p('M172 296H440L458 408H154Z', '#fff') + r(164, 288, 284, 18, 8, '#ff9fc0')) + l('M196 312L184 402M246 312L240 402M306 312V402M366 312L372 402M416 312L428 402', '#ffe0ec', 8) +
    o(e(300, 288, 88, 10, '#dfe6f5') + r(228, 246, 144, 42, 8, '#ffcf94') + r(252, 206, 96, 42, 8, '#ff9fc0') + p(d('glaseado') ? 'M228 254Q228 244 240 244H360Q372 244 372 254V262H228Z' : 'M228 254Q228 244 240 244H360Q372 244 372 254V262Q360 278 348 262Q336 278 324 262Q312 278 300 262Q288 278 276 262Q264 278 252 262Q240 278 228 262Z', '#fff')) +
    [264, 282, 300, 318, 336].map((x, i) => i === 2 && d('vela') ? '' : o(r(x - 4, 180, 8, 27, 2, ARCO[i])) + `<path d="M${x} 162Q${x + 9} 174 ${x} 179Q${x - 9} 174 ${x} 162Z" fill="#ffb01f"/>`).join('') +
    o(c(252, 240, 7, '#f0443e') + (d('cereza') ? '' : c(348, 240, 7, '#f0443e')) + c(300, 226, 7, '#fff')) +
    o(p('M410 246H438L434 288H414Z', d('vaso') ? '#ffd93b' : '#4fb0f2') + l('M426 246L434 226', O, 4) + p('M176 252H204L200 288H180Z', '#43bf5b')) +
    // regalos
    o(r(44, 358, 78, 62, 5, '#9257d6') + r(76, 358, 14, 62, 0, d('cinta') ? '#8fe0ff' : '#ffd93b') + p('M83 358C58 326 50 352 83 358C116 352 108 326 83 358Z', d('cinta') ? '#8fe0ff' : '#ffd93b')) + o(r(484, 372, 70, 54, 5, '#43bf5b') + r(484, 392, 70, 12, 0, '#fff') + p('M519 372C496 342 488 366 519 372C550 366 542 342 519 372Z', '#fff')) + (d('regalo') ? '' : c(500, 416, 5, '#ffd93b') + c(538, 382, 5, '#ffd93b') + c(500, 382, 5, '#ffd93b') + c(538, 416, 5, '#ffd93b')) + pelota(300, 428, .5)
};

// ===== ACTIVIDAD 1: escenas de 600 x 450. d(k) dice si esa diferencia está activa =====
const ESCENAS = [
  [{ // Nivel 1: el parque
    difs: {
      sol: [[82, 78], 48], polo: [[318, 238]], pelota: [[210, 392]], manz: [[508, 150], 80], pajaro: [[372, 74]], globo: [[122, 226]]
    },
    n: 3,
    dibuja: d => r(0, 0, 600, 450, 0, '#a5dcff') + nube(230, 70, .9) + nube(470, 42, .6) + sol(82, 78, d('sol') ? .58 : 1) +
      p('M0 250Q150 170 300 230T600 210V450H0Z', '#9fdc7a') + p('M0 300Q200 250 600 300V450H0Z', '#7ccb5a') +
      casa(60, 262, .62) + (d('pajaro') ? '' : pajaro(372, 74, 1.05)) + arbol(510, 320, 1.05, !d('manz')) +
      // resbaladera
      o(l('M352 240V384M392 240V384', O, 11) + l('M352 240V384M392 240V384M352 274H392M352 306H392M352 338H392', '#ffb01f', 6)) +
      o(p('M340 250C300 262 270 330 204 344C196 352 200 364 214 364C292 360 330 316 372 262Z', '#f0443e')) + l('M340 260C308 274 280 332 214 350', '#ff8a7a', 6, 'stroke-linecap="round"') +
      nino(324, 300, .92, { polo: d('polo') ? '#43bf5b' : '#ff7eb0', largo: true, pantalon: '#6a57c9' }) +
      nino(104, 392, .92, { polo: '#ffb01f', gorro: '#3d9bf0', pantalon: '#a4683a' }) + globo(146, 232, .9, d('globo') ? '#3d9bf0' : '#f0443e') +
      pelota(210, 396, .95, d('pelota') ? '#43bf5b' : '#f0443e') +
      flor(300, 398, .95) + flor(440, 392, 1, '#fff') + flor(560, 386, .9, '#b06af0') + pasto(376, 430) + pasto(40, 432) + mariposa(424, 340, .75)
  }, PLAYA],
  [{ // Nivel 2: la granja
    difs: {
      ventana: [[128, 160], 40], pato: [[336, 352], 44, [438, 366]], girasol: [[546, 268], 46], sombrero: [[268, 214], 44], oveja: [[448, 238], 46], pez: [[404, 418], 36], cometa: [[330, 72], 46]
    },
    n: 4,
    dibuja: d => r(0, 0, 600, 450, 0, '#b9e6ff') + sol(530, 66, .75) + nube(420, 60, .75) + nube(228, 48, .6) +
      p('M0 230Q170 150 340 220T600 190V450H0Z', '#b5e07f') + p('M0 278Q260 240 600 276V450H0Z', '#86cf62') +
      // granero
      o(r(40, 170, 176, 130, 3, '#e4524a') + p('M24 176L52 118L128 84L204 118L232 176Z', '#b93a3a') + r(92, 214, 72, 86, 3, '#fff2d8') + l('M92 214L164 300M164 214L92 300', '#e4524a', 6) + (d('ventana') ? r(108, 128, 40, 36, 3, '#ffe9a8') : c(128, 146, 20, '#ffe9a8'))) +
      l(d('ventana') ? 'M128 130V162M110 146H146' : 'M128 128V164M110 146H146', O, 3) +
      // cerca
      o([366, 412, 458, 504].map(x => p(`M${x} 292V236L${x + 9} 226L${x + 18} 236V292Z`, '#fff')).join('') + r(356, 246, 178, 10, 3, '#fff') + r(356, 270, 178, 10, 3, '#fff')) +
      // oveja
      g(448, 232, .9, o(l('M-20 24V44M20 24V44', O, 9) + p('M-46 6C-58 -14 -38 -32 -24 -26C-16 -44 14 -42 20 -28C42 -34 54 -10 42 6C44 28 16 36 0 26C-16 36 -48 28 -46 6Z', '#fff') + e(46, -12, 17, 20, d('oveja') ? '#ffcfa8' : '#5b5170') + e(32, -24, 9, 5, d('oveja') ? '#ffcfa8' : '#5b5170')) + c(50, -16, 3, '#fff') + c(50, -15, 1.8, '#000')) +
      // cometa
      l('M330 104Q318 150 292 170Q288 190 296 206', O, 2.5) + o(d('cometa') ? c(330, 72, 32, '#ff9a2e') + l('M298 72H362M330 40V104', O, 3) : p('M330 30L362 70L330 108L298 70Z', '#ff9a2e') + l('M298 70H362M330 30V108', O, 3)) +
      nino(268, 344, .95, { polo: '#3d9bf0', gorro: d('sombrero') ? '#b06af0' : '#ffd93b', pantalon: '#3b4d8f' }) +
      // laguna
      o(p('M236 392C250 344 330 330 420 336C510 332 580 356 588 394C590 436 500 446 408 444C310 446 232 436 236 392Z', '#6cc7f5')) + l('M280 408Q300 400 320 408M490 412Q510 404 530 412M456 432Q470 426 484 432', '#fff', 4, 'stroke-linecap="round"') +
      (d('pato') ? pato(438, 384, .95) : pato(332, 370, .95)) + pato(508, 412, .6) +
      (d('pez') ? '' : g(404, 420, .8, o(p('M-26 0C-10 -20 18 -16 26 0C18 16 -10 20 -26 0ZM-24 0L-44 -13V13Z', '#ff7a3d')) + c(14, -4, 3, O))) +
      g(546, 268, 1, l('M0 0V84', '#2f9a48', 7) + p('M0 60C20 36 42 44 38 54C30 70 10 72 0 70Z', '#43bf5b') + o(Array.from({ length: 10 }, (_, i) => `<ellipse cx="0" cy="-22" rx="9" ry="14" fill="${d('girasol') ? '#ff6f91' : '#ffd93b'}" transform="rotate(${i * 36})"/>`).join('') + c(0, 0, 15, '#8a5227'), 2.5)) +
      flor(40, 360, 1, '#ff6f91') + flor(92, 392, .95, '#fff') + flor(168, 372, .9, '#b06af0') + pasto(206, 432) + pasto(30, 438)
  }, MAR],
  [{ // Nivel 3: el dormitorio
    difs: {
      reloj: [[262, 74], 38], libro: [[416, 104], 30], lazo: [[178, 236], 32], estrella: [[128, 66], 30], cuadro: [[548, 80], 40], almohada: [[70, 252], 38], cajon: [[528, 330], 32], alfombra: [[300, 396], 36], lampara: [[528, 214], 42], zapato: [[214, 410], 34]
    },
    n: 5,
    dibuja: d => r(0, 0, 600, 450, 0, '#ffe0ec') + Array.from({ length: 8 }, (_, i) => r(i * 80, 0, 36, 330, 0, '#ffd3e4')).join('') + r(0, 326, 600, 124, 0, '#d99a62') + l('M0 366H600M0 408H600', '#c58348', 3) + r(0, 318, 600, 12, 0, '#fff') +
      // ventana de noche
      o(r(36, 26, 142, 122, 8, '#fff') + r(46, 36, 122, 102, 4, '#34408f')) + p('M82 60A24 24 0 1 0 98 98A28 28 0 0 1 82 60Z', '#ffe68a') + p(EST(146, 112, 7), '#ffe68a') + (d('estrella') ? '' : p(EST(128, 66, 12), '#ffe68a')) + l('M107 36V138', '#fff', 6) +
      // reloj
      o(c(262, 74, 32, '#fff') + c(262, 74, 32, 'none', 'stroke-width="7" stroke="#3d9bf0"')) + l(d('reloj') ? 'M262 74V52M262 74H246' : 'M262 74V52M262 74H278', O, 4.5, 'stroke-linecap="round"') +
      // repisa con libros
      o([['#f0443e', 34], ['#43bf5b', 44], [d('libro') ? '#ff9a2e' : '#3d9bf0', 38], ['#ffd93b', 46], ['#9257d6', 36]].map(([k, h], i) => r(368 + i * 19, 126 - h, 18, h, 2, k)).join('') + r(352, 126, 130, 12, 3, '#a4683a')) +
      // cuadro
      o(r(508, 40, 80, 80, 4, '#ffd93b') + r(518, 50, 60, 60, 2, '#e4f6ff')) + (d('cuadro') ? o(p('M548 60L570 100H526Z', '#f0443e')) : o(c(548, 80, 19, '#f0443e'))) +
      // cama
      o(r(8, 192, 24, 176, 8, '#a4683a') + r(330, 252, 20, 116, 8, '#a4683a') + r(24, 272, 312, 60, 10, '#fff') + e(76, 254, 48, 24, d('almohada') ? '#fff3a6' : '#fff') + p('M150 268C210 252 290 256 338 268V336H140C132 310 136 286 150 268Z', '#6ab5f7')) +
      [[180, 296], [230, 284], [284, 296], [206, 320], [258, 316], [312, 318]].map(([a, b]) => p(EST(a, b, 10), '#fff')).join('') +
      // osito
      g(178, 268, .92, o(c(-20, -76, 11, '#c98a4b') + c(20, -76, 11, '#c98a4b') + e(0, -20, 28, 26, '#c98a4b') + c(0, -56, 29, '#c98a4b') + e(-24, -4, 13, 10, '#c98a4b') + e(24, -4, 13, 10, '#c98a4b') + e(0, -48, 12, 9, '#f5d6ae') + p('M0 -30L-17 -39V-20ZM0 -30L17 -39V-20Z', d('lazo') ? '#43bf5b' : '#f0443e')) + c(-10, -62, 3.5, O) + c(10, -62, 3.5, O) + e(0, -52, 4, 3, O)) +
      // velador + lámpara
      o(r(470, 268, 116, 100, 6, '#f7b267') + r(482, 280, 92, 34, 4, '#ffcf94') + r(482, 322, 92, 34, 4, '#ffcf94') + c(528, 297, 6, '#a4683a') + (d('cajon') ? r(518, 334, 20, 10, 4, '#a4683a') : c(528, 339, 6, '#a4683a')) + r(523, 232, 10, 34, 2, '#a4683a') + e(528, 266, 24, 6, '#a4683a') + p('M508 184H548L566 234H490Z', '#9fe3c0') + (d('lampara') ? l('M500 210H556', '#fff', 6) : '')) +
      // alfombra
      o(e(330, 404, 150, 34, '#b58af0') + e(330, 404, 118, 23, '#d9c2ff')) + c(384, 404, 9, '#fff') + c(342, 412, 9, '#fff') + c(342, 394, 9, '#fff') + (d('alfombra') ? '' : c(298, 402, 9, '#fff')) + c(254, 404, 0, '#fff') +
      // zapatillas y pelota
      g(108, 412, 1, o(p('M-26 0C-26 -20 -8 -20 0 -10C12 -4 26 -6 26 6H-26Z', '#f0443e') + r(-28, 4, 56, 7, 3, '#fff'))) + g(150, 424, d('zapato') ? 1 : 1, '') +
      g(204, 420, 1, `<g transform="scale(${d('zapato') ? -1 : 1} 1)">` + o(p('M-26 0C-26 -20 -8 -20 0 -10C12 -4 26 -6 26 6H-26Z', '#f0443e') + r(-28, 4, 56, 7, 3, '#fff')) + '</g>') + pelota(540, 408, .85, '#3d9bf0')
  }, FIESTA]
];
function EST(x, y, R, q = R * .45, n = 5) { let s = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, h = i % 2 ? q : R; s += (i ? 'L' : 'M') + (x + h * Math.cos(a)).toFixed(1) + ' ' + (y + h * Math.sin(a)).toFixed(1); } return s + 'Z'; }
function POL(n, R, rot = -90) { return Array.from({ length: n }, (_, i) => { const a = (rot + i * 360 / n) * Math.PI / 180; return (i ? 'L' : 'M') + (R * Math.cos(a)).toFixed(1) + ' ' + (R * Math.sin(a)).toFixed(1); }).join('') + 'Z'; }

// ===== ACTIVIDAD 2 =====
const raton = () => o(l('M16 6C40 12 44 -8 34 -14', O, 7) + l('M16 6C40 12 44 -8 34 -14', '#ff9fb5', 3.5) + e(0, 8, 19, 18, '#c7bcd8') + c(-19, -24, 14, '#c7bcd8') + c(19, -24, 14, '#c7bcd8') + c(-19, -24, 7, '#ffb3c4', N) + c(19, -24, 7, '#ffb3c4', N) + e(0, -10, 22, 19, '#ded6ea') + e(-9, 25, 8, 5, '#ffb3c4') + e(9, 25, 8, 5, '#ffb3c4'), 2.5) + c(-8, -13, 3.8, O) + c(8, -13, 3.8, O) + c(0, -3, 3.8, '#ff6f91') + l('M-12 -3H-24M12 -3H24M-12 1L-22 5M12 1L22 5', O, 1.5);
const queso = () => o(p('M-30 6L22 -20L32 6V24H-30Z', '#ffd93b') + l('M-30 6H32', O, 3), 3) + c(-14, 15, 5, '#f2ae1c') + c(8, 14, 4, '#f2ae1c') + c(22, 17, 3.4, '#f2ae1c') + e(12, -5, 5, 3, '#f2ae1c');
const trampa = () => o(r(-30, -6, 60, 26, 4, '#c98a4b') + l('M-20 0V-22H8V0', '#8b93a8', 5) + p('M6 8L24 -2V12H6Z', '#ffd93b')) + l('M-24 8H0', '#8b93a8', 5);
const ratoCasa = () => o(p('M-44 34V-8C-44 -50 44 -50 44 -8V34Z', '#ffcf94') + p('M-54 -6C-50 -64 50 -64 54 -6C30 -20 -30 -20 -54 -6Z', '#f0443e') + p('M-17 34V12A17 17 0 0 1 17 12V34Z', '#7a4a28') + c(-29, 8, 7, '#8fd6ff') + c(29, 8, 7, '#8fd6ff')) + c(-24, -34, 5, '#fff') + c(6, -42, 5, '#fff') + c(32, -28, 4.5, '#fff');

const hongo = (x, y, k = 1) => g(x, y, k, o(p('M-7 0L-5 -18H5L7 0Z', '#fff2d8') + p('M-20 -14C-18 -40 18 -40 20 -14Z', '#e4524a'), 2.5) + c(-7, -24, 3.4, '#fff') + c(6, -28, 3, '#fff'));
const pino = (x, y, k = 1) => g(x, y, k, o(r(-5, -10, 10, 14, 0, '#7a4a28') + p('M0 -58L22 -30H12L26 -8H-26L-12 -30H-22Z', '#2f9a48'), 2.5));
const medalla = i => o(p('M-34 -20L-52 -96H-14L0 -50L14 -96H52L34 -20Z', ARCO[0]) + p('M-18 -30L-33 -96H-14L0 -50L14 -96H33L18 -30Z', ARCO[4]) + c(0, 26, 62, '#ffd21f') + c(0, 26, 48, '#fff3b0'), 5) + [() => g(-6, 18, .72, lupa()), () => g(0, 28, .95, queso()), () => g(0, 26, .72, PIEZAS.estrella('#ff8a1f')), () => g(-6, 26, .9, p('M-22 -8H-10L6 -22V22L-10 8H-22Z', '#6a35d0') + l('M15 -12Q24 0 15 12M23 -20Q38 0 23 20', '#6a35d0', 6, 'stroke-linecap="round"'))][i]();

// ===== ACTIVIDAD 3: piezas (caben en un radio de 40) =====
const PIEZAS = {
  circulo: k => o(c(0, 0, 36, k), 4), cuadrado: k => o(r(-33, -33, 66, 66, 6, k), 4), triangulo: k => o(p('M0 -36L39 32H-39Z', k), 4),
  estrella: k => o(p(EST(0, 2, 42, 19), k), 4), pentagono: k => o(p(POL(5, 39), k), 4), rombo: k => o(p('M0 -42L32 0L0 42L-32 0Z', k), 4), corazon: k => o(p('M0 36C-62 -4 -36 -46 0 -18C36 -46 62 -4 0 36Z', k), 4), hexagono: k => o(p(POL(6, 38, 0), k), 4),
  gato: () => o(p('M-32 -10L-30 -40L-10 -28H10L30 -40L32 -10C38 44 -38 44 -32 -10Z', '#ff9a2e')) + c(-13, -4, 5, O) + c(13, -4, 5, O) + p('M-5 7H5L0 13Z', '#ff6f91') + l('M0 13Q-6 21 -11 16M0 13Q6 21 11 16M-20 9H-38M20 9H38M-20 15L-36 20M20 15L36 20M-7 -26V-16M0 -27V-15M7 -26V-16', O, 2.6, 'stroke-linecap="round"'),
  pato: () => g(-3, 20, .82, pato(0, 0, 1)),
  pez: () => g(5, 0, 1, o(p('M-18 0C-4 -30 28 -24 36 0C28 24 -4 30 -18 0ZM-14 0L-42 -22V22Z', '#3d9bf0')) + c(20, -6, 4.5, O) + l('M4 -14Q12 0 4 14', O, 3)),
  rana: () => o(c(-17, -22, 13, '#43bf5b') + c(17, -22, 13, '#43bf5b') + e(0, 6, 38, 28, '#43bf5b')) + c(-17, -23, 5.5, O) + c(17, -23, 5.5, O) + l('M-20 10Q0 26 20 10', O, 3.5, 'stroke-linecap="round"') + e(-26, 4, 5, 3.5, '#ffb3c4') + e(26, 4, 5, 3.5, '#ffb3c4'),
  mariquita: () => o(c(0, -20, 16, O) + c(0, 6, 31, '#f0443e') + l('M0 -24V37', O, 4) + l('M-8 -33L-15 -42M8 -33L15 -42', O, 3)) + c(-14, -2, 6, O) + c(14, -2, 6, O) + c(-13, 18, 5, O) + c(13, 18, 5, O) + c(-5, -23, 2.6, '#fff') + c(5, -23, 2.6, '#fff'),
  manzana: () => o(l('M0 -22Q2 -36 10 -40', '#7a4a28', 5) + p('M0 -20C-20 -36 -40 -20 -36 4C-32 32 -14 40 0 33C14 40 32 32 36 4C40 -20 20 -36 0 -20Z', '#f0443e') + p('M6 -26C10 -42 28 -40 32 -36C28 -24 14 -20 6 -26Z', '#43bf5b')) + e(-19, -4, 5, 9, '#fff', 'opacity=".6"'),
  platano: () => o(p('M-36 -14C-24 22 12 24 34 -18L40 -30L30 -32C18 -6 -8 2 -30 -20Z', '#ffd93b')) + l('M30 -32L40 -30', '#7a4a28', 6),
  carro: () => o(p('M-40 14V-4L-24 -8L-14 -26H14L26 -8L40 -3V14Z', '#3d9bf0') + p('M-15 -8L-9 -20H-1V-8ZM5 -8V-20H11L18 -8Z', '#e4f6ff') + c(-20, 16, 11, O) + c(20, 16, 11, O)) + c(-20, 16, 4.5, '#fff') + c(20, 16, 4.5, '#fff'),
  globo: () => g(0, -10, .82, globo(0, 0, 1, '#b06af0')), pelota: () => pelota(0, 0, 1.15), flor: () => g(0, -4, 1.45, flor(0, -6, 1)),
  sol: () => g(0, 0, .64, sol(0, 0, 1)), luna: () => o(p('M10 -38A38 38 0 1 0 34 22A32 32 0 0 1 10 -38Z', '#ffe27a')), nube: () => o(p('M-28 20C-46 20 -46 -4 -27 -5C-24 -28 6 -30 13 -13C32 -18 44 0 32 8C36 18 30 20 24 20Z', '#fff'))
};
const COL = { rojo: '#f0443e', azul: '#3d7ff0', amarillo: '#ffd21f', verde: '#43bf5b', naranja: '#ff8a1f', morado: '#9257d6', rosado: '#ff7eb0' };
const pieza = q => { const [f, k] = q.split('-'); return PIEZAS[f](COL[k]); };

// ===== ACTIVIDAD 4: salón de clases (1280 x 720). ob() = objeto que se puede tocar =====
const ob = (id, nombre, inner) => `<g data-a="obj" data-v="${id}" class="ob" role="button" tabindex="0" aria-label="${nombre}">${inner}</g>`;
const silla = (x, col, osc, dir) => g(x, 640, 1, `<g transform="scale(${dir} 1)">` + o(l('M-32 -78V0M34 -78V0', O, 12) + l('M-32 -78V0M34 -78V0M-32 -34H34', osc, 6) + p('M-44 -212Q-46 -224 -32 -224Q-20 -224 -20 -212L-22 -84H-42Z', col) + r(-44, -94, 88, 20, 8, col), 4) + r(-58, -226, 114, 228, 0, 'transparent') + '</g>');
const libroC = (x, y, k, col, lom) => g(x, y, k, o(p('M-40 0L-28 -22H42L32 0Z', col) + p('M-40 0H32V7H-40Z', '#fff') + p('M-40 0L-28 -22H-18L-29 0Z', lom)) + p('M-8 -16H22L18 -6H-13Z', '#fff'));
function salon() {
  return r(-900, -900, 3080, 1400, 0, '#ffeec4') + Array.from({ length: 39 }, (_, i) => `<rect x="${-900 + i * 80}" y="-900" width="40" height="1330" fill="#ffe2a4" opacity=".6"/>`).join('') + r(-900, 430, 3080, 74, 0, '#ffc968') + `<path d="M-900 430H2180" stroke="#fff" stroke-width="5" opacity=".7"/>` + r(-900, 496, 3080, 14, 0, '#fff') + r(-900, 508, 3080, 900, 0, '#dc9d66') + l('M-900 560H2200M-900 626H2200M-900 700H2200M180 508L90 720M420 508L370 720M660 508V720M900 508L950 720M1130 508L1220 720', '#c98a52', 3) + `<path d="M40 508L250 508L430 720L120 720Z" fill="#fff6c9" opacity=".3"/>` +
    e(780, 650, 330, 40, '#8ad3c4') + e(780, 650, 290, 31, '#b2e6da') +
    ob('ventana', 'ventana', o(r(40, 112, 190, 220, 8, '#fff') + r(54, 126, 162, 192, 4, '#a5dcff')) + p('M54 270Q100 240 140 262T216 250V318H54Z', '#7ccb5a') + nube(120, 172, .5) + g(170, 292, .32, arbol(0, 0, 1)) + o(l('M135 126V318M54 222H216', '#fff', 8), 3) + o(r(30, 328, 210, 16, 5, '#fff'))) +
    ob('reloj', 'reloj', o(c(310, 176, 44, '#fff') + c(310, 176, 44, 'none', 'stroke="#9257d6" stroke-width="9"')) + [0, 90, 180, 270].map(a => `<path d="M310 143V151" stroke="${O}" stroke-width="4" transform="rotate(${a} 310 176)"/>`).join('') + l('M310 176V152M310 176L326 184', O, 5, 'stroke-linecap="round"')) +
    ob('pizarra', 'pizarra', o(r(392, 106, 470, 238, 10, '#b5763f') + r(408, 122, 438, 206, 4, '#2f7d5b') + r(392, 344, 470, 14, 4, '#d99a62')) + `<text x="560" y="212" font-size="80" style="fill:#dff5ea" letter-spacing="18">ABC</text>` + p(EST(760, 180, 26), 'none', 'stroke="#ffe68a" stroke-width="5"') + c(690, 270, 22, 'none', 'stroke="#ffb3c4" stroke-width="5"') + l('M450 268H620', '#dff5ea', 5, 'stroke-linecap="round" stroke-dasharray="26 14"') + r(500, 337, 34, 8, 3, '#fff') + r(560, 334, 48, 11, 3, '#7a6aa0')) +
    ob('estante', 'estante', o(r(1032, 130, 224, 430, 8, '#b5763f') + r(1048, 146, 192, 118, 3, '#8f5a2c') + r(1048, 280, 192, 118, 3, '#8f5a2c') + r(1048, 414, 192, 130, 3, '#8f5a2c'))) +
    ob('oso', 'osito', g(1098, 262, 1, o(c(-20, -76, 11, '#c98a4b') + c(20, -76, 11, '#c98a4b') + e(0, -20, 28, 22, '#c98a4b') + c(0, -56, 29, '#c98a4b') + e(-22, -6, 12, 9, '#e0a566') + e(22, -6, 12, 9, '#e0a566') + e(0, -48, 12, 9, '#f5d6ae')) + c(-10, -62, 3.5, O) + c(10, -62, 3.5, O) + e(0, -52, 4, 3, O))) +
    ob('globoT', 'globo terráqueo', g(1192, 262, 1, o(r(-24, -8, 48, 8, 3, '#7a4a28') + l('M0 -8V-18', O, 8) + c(0, -52, 34, '#4fb0f2')) + p('M-22 -72Q-6 -80 0 -68Q8 -56 -8 -50Q-20 -42 -28 -54ZM8 -46Q26 -52 26 -40Q18 -26 8 -30Z', '#5cc46b'))) +
    ob('carro', 'carrito', g(1098, 370, 1.05, PIEZAS.carro())) +
    ob('cubos', 'cubos', o(r(1164, 362, 34, 34, 4, '#f0443e') + r(1200, 362, 34, 34, 4, '#ffd93b') + r(1182, 327, 34, 34, 4, '#43bf5b'))) +
    ob('libros', 'libros', o([['#f0443e', 84], ['#3d9bf0', 96], ['#ffd93b', 78], ['#43bf5b', 92], ['#9257d6', 82], ['#ff9a2e', 94]].map(([k, h], i) => r(1058 + i * 26, 542 - h, 24, h, 2, k)).join(''))) +
    // escritorio con cajones
    ob('escritorio', 'escritorio', o(r(210, 452, 262, 182, 4, '#a86a32') + r(292, 474, 96, 162, 0, '#6f4320') + r(218, 480, 68, 44, 4, '#c98a4b') + r(218, 532, 68, 44, 4, '#c98a4b') + r(218, 584, 68, 44, 4, '#c98a4b') + r(396, 480, 68, 44, 4, '#c98a4b') + r(396, 532, 68, 44, 4, '#c98a4b') + r(396, 584, 68, 44, 4, '#c98a4b') + r(196, 436, 290, 22, 6, '#c98a4b')) + [502, 554, 606].map(y => c(252, y, 5, '#ffd93b') + c(430, y, 5, '#ffd93b')).join('')) +
    ob('cuadernoR', 'cuaderno rojo', libroC(272, 429, 1.05, '#f0443e', '#b52f2f')) + ob('lapiz', 'lápiz amarillo', r(318, 400, 88, 34, 0, 'transparent') + o(p('M326 420H378L394 427L378 434H326Z', '#ffd93b') + r(320, 420, 12, 14, 3, '#ff7eb0'), 2.5) + p('M388 424L395 427L388 430Z', O)) +
    ob('manzanaV', 'manzana verde', g(446, 410, .68, o(l('M0 -22Q2 -36 10 -40', '#7a4a28', 5) + p('M0 -20C-20 -36 -40 -20 -36 4C-32 32 -14 40 0 33C14 40 32 32 36 4C40 -20 20 -36 0 -20Z', '#9ad84a')))) +
    ob('tacho', 'tacho verde', o(p('M136 548H200L192 636H144Z', '#43bf5b') + r(128, 538, 80, 14, 6, '#2f9a48') + l('M156 564L160 624M180 564L176 624', '#2f9a48', 5))) +
    ob('sillaR', 'silla roja', silla(578, '#f0443e', '#b52f2f', 1)) + ob('sillaA', 'silla azul', silla(972, '#3d7ff0', '#2856b8', -1)) +
    ob('mesa', 'mesa', o(p('M648 478H668V640H648ZM882 478H902V640H882Z', '#d99a4f') + r(626, 456, 298, 26, 9, '#f2bd74'), 4)) +
    ob('pelota', 'pelota', pelota(714, 606, 1.12)) +
    ob('mochila', 'mochila', g(832, 638, 1, o(l('M-14 -84Q0 -108 14 -84', O, 11) + l('M-14 -84Q0 -108 14 -84', '#ff9a2e', 5) + p('M-40 0V-52C-40 -98 40 -98 40 -52V0Z', '#ff9a2e') + r(-27, -40, 54, 34, 7, '#ffc36b') + l('M-20 -30H20', O, 3) + l('M-26 -60H26', O, 3)) + c(0, -72, 6, '#fff'))) +
    ob('libroA', 'libro abierto', o(p('M690 450C708 434 730 438 742 448C754 438 778 434 794 450L786 424C772 416 754 418 742 426C730 418 712 416 698 424Z', '#fff') + l('M742 426V448', O, 3)) + l('M706 432Q720 428 732 434M752 434Q766 428 780 432', '#8d80ad', 2.5)) +
    ob('manzanaR', 'manzana roja', g(824, 429, .74, PIEZAS.manzana())) + ob('cuadernoA', 'cuaderno azul', libroC(884, 449, .72, '#3d9bf0', '#2856b8'));
}
