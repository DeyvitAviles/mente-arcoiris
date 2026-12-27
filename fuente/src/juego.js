// ===== MOTOR =====
const S = document.getElementById('s'), marco = document.getElementById('marco');
const $ = q => S.querySelector(q), $$ = q => [...S.querySelectorAll(q)];
const azar = n => Math.floor(Math.random() * n);
const mezcla = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = azar(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const espera = ms => new Promise(f => setTimeout(f, ms));
let girado = false;
function ajusta() { // en celular vertical el juego se gira para usar toda la pantalla
  const W = innerWidth, H = innerHeight; girado = H > W && matchMedia('(pointer:coarse)').matches;
  marco.style.width = (girado ? H : W) + 'px'; marco.style.height = (girado ? W : H) + 'px';
  marco.style.transform = girado ? `translateX(${W}px) rotate(90deg)` : '';
}
addEventListener('resize', ajusta); ajusta();
function punto(ev) { // pantalla -> lienzo 1280x720
  const W = innerWidth, H = innerHeight, x = girado ? ev.clientY : ev.clientX, y = girado ? W - ev.clientX : ev.clientY, w = girado ? H : W, h = girado ? W : H, k = Math.min(w / 1280, h / 720);
  return [(x - (w - 1280 * k) / 2) / k, (y - (h - 720 * k) / 2) / k];
}

const tactil = matchMedia('(pointer:coarse)').matches;
function pantallaCompleta() { // en celular y tablet: toda la pantalla y de lado
  try { const q = document.documentElement.requestFullscreen?.(); q?.then(() => screen.orientation?.lock?.('landscape')).catch(() => { }); } catch { }
}
let lugar = 'caratula', enHistorial = false; // el botón Atrás del celular vuelve al menú en vez de cerrar el juego
function marcaHistorial() { if (!enHistorial) try { history.pushState({ juego: 1 }, ''); enHistorial = true; } catch { } }
addEventListener('popstate', () => { enHistorial = false; if (lugar === 'juego') menu(); else if (lugar === 'menu') caratula(); });
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
addEventListener('contextmenu', ev => ev.preventDefault());

// ----- progreso -----
let logro = {}; try { logro = JSON.parse(localStorage.getItem('mente-arcoiris') || '{}') || {}; } catch { }
const guarda = () => { try { localStorage.setItem('mente-arcoiris', JSON.stringify(logro)); } catch { } };

// ----- sonido -----
let ac, maestro, fuente, mudo = false, fin = null; const cache = {};
function audio() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch { } }
function sale() { if (!maestro) { maestro = ac.createGain(); maestro.connect(ac.destination); maestro.gain.value = mudo ? 0 : 1; } return maestro; }
function nota(f, t = 0, d = .18, tipo = 'triangle', v = .16) {
  if (!ac) return; const a = ac.createOscillator(), b = ac.createGain(), t0 = ac.currentTime + t;
  a.type = tipo; a.frequency.value = f; b.gain.setValueAtTime(0, t0); b.gain.linearRampToValueAtTime(v, t0 + .015); b.gain.exponentialRampToValueAtTime(.001, t0 + d); a.connect(b).connect(sale()); a.start(t0); a.stop(t0 + d + .02);
}
const son = {
  toque: () => nota(520, 0, .09), bien: () => [660, 880, 1320].forEach((f, i) => nota(f, i * .09, .25)), mal: () => { nota(300, 0, .16, 'sine'); nota(230, .13, .22, 'sine'); },
  paso: () => nota(420 + azar(120), 0, .08, 'sine', .12), fiesta: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => nota(f, i * .12, .3))
};
function guau() { // ladrido
  if (!ac) return; [0, .2].forEach(t => { const a = ac.createOscillator(), f = ac.createBiquadFilter(), b = ac.createGain(), t0 = ac.currentTime + t; a.type = 'sawtooth'; a.frequency.setValueAtTime(420, t0); a.frequency.exponentialRampToValueAtTime(760, t0 + .04); a.frequency.exponentialRampToValueAtTime(260, t0 + .14); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.4; b.gain.setValueAtTime(.001, t0); b.gain.linearRampToValueAtTime(.42, t0 + .02); b.gain.exponentialRampToValueAtTime(.001, t0 + .16); a.connect(f).connect(b).connect(sale()); a.start(t0); a.stop(t0 + .18); });
}
// música suave de fondo: baja sola cuando el perrito habla y se apaga en la actividad de escuchar
let musica = true, callado = false, volM, pulso = 0, sigT = 0; try { musica = localStorage.getItem('mente-musica') !== 'no'; } catch { }
const ACORDES = [[262, 330, 392], [220, 262, 330], [175, 220, 262], [196, 247, 294]], MELO = [659, 0, 784, 0, 880, 784, 659, 0, 523, 0, 659, 0, 587, 0, 0, 0, 698, 0, 659, 0, 523, 0, 440, 0, 587, 0, 494, 0, 392, 0, 0, 0];
function tono(f, t, d, v, tipo) { const a = ac.createOscillator(), b = ac.createGain(); a.type = tipo; a.frequency.value = f; b.gain.setValueAtTime(0, t); b.gain.linearRampToValueAtTime(v, t + .02); b.gain.exponentialRampToValueAtTime(.0008, t + d); a.connect(b).connect(volM); a.start(t); a.stop(t + d + .03); }
setInterval(() => {
  if (!ac || ac.state !== 'running') return;
  if (!volM) { volM = ac.createGain(); volM.gain.value = 0; volM.connect(sale()); }
  const quiere = musica && !callado && !document.hidden; volM.gain.setTargetAtTime(!quiere ? 0 : S.classList.contains('habla') ? .35 : 1.6, ac.currentTime, .25);
  if (sigT < ac.currentTime) sigT = ac.currentTime + .05;
  while (sigT < ac.currentTime + .35) { if (quiere) { const A4 = ACORDES[Math.floor(pulso / 8) % 4], m = MELO[pulso % 32]; tono(A4[[0, 1, 2, 1][pulso % 4]], sigT, .42, .03, 'sine'); if (pulso % 8 === 0) tono(A4[0] / 2, sigT, 1.9, .05, 'sine'); if (m && Math.floor(pulso / 32) % 3 !== 2) tono(m, sigT, .55, .034, 'triangle'); } pulso++; sigT += .27; }
}, 120);
async function voz(k) {
  if (!VOZ[k] || !ac) return null;
  if (!cache[k]) { const b = atob(VOZ[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); cache[k] = await ac.decodeAudioData(u.buffer); }
  return cache[k];
}
let turno = 0; // cada frase nueva cancela la anterior
function calla() { turno++; if (fuente) { try { fuente.stop(); } catch { } fuente = null; } S.classList.remove('habla'); if (fin) { fin(); fin = null; } }
async function di(k) {
  calla(); const t = turno; globoTexto(FRASES[k]); S.classList.add('habla');
  let b = null; try { b = await voz(k); } catch { }
  if (t !== turno) return;
  await new Promise(f => {
    fin = f; let ms = 900 + FRASES[k].length * 55;
    if (b) { ms = b.duration * 1000 + 80; fuente = ac.createBufferSource(); fuente.buffer = b; fuente.connect(sale()); fuente.start(); }
    setTimeout(() => { if (t === turno) f(); }, window.RAPIDO ? 5 : ms);
  });
  if (t === turno) { S.classList.remove('habla'); fin = null; }
}

// ----- piezas de pantalla -----
let glo = null;
function parte(t, n) { const L = []; let a = ''; for (const w of t.split(' ')) { if ((a + ' ' + w).trim().length > n && a) { L.push(a); a = w; } else a = (a + ' ' + w).trim(); } if (a) L.push(a); return L; }
function txt(x, y, t, z, s = '') { return `<text x="${x}" y="${y}" font-size="${z}" ${s}>${t}</text>`; }
// globo de diálogo; lado: 'i' (cola a la izquierda) o 'b' (cola abajo)
function globoD(x, y, w, h, z, lado = 'i', cy = .5) {
  glo = { x, y, w, h, z };
  const cola = lado === 'i' ? `M${x + 4} ${y + h * cy - 18}L${x - 34} ${y + h * cy + 12}L${x + 4} ${y + h * cy + 20}` : `M${x + w * cy - 20} ${y + h - 4}L${x + w * cy + 4} ${y + h + 32}L${x + w * cy + 22} ${y + h - 4}`;
  return `<g class="deco"><rect x="${x + 2}" y="${y + 10}" width="${w}" height="${h}" rx="30" fill="#2b1f4d" opacity=".16"/>${o(`<path d="${cola}Z" fill="#fff"/>` + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#fff"/>`, 5)}<path d="${cola}Z" fill="#fff"/><g id="gt"></g></g>`;
}
function globoTexto(t) {
  const G = $('#gt'); if (!G || !glo) return; let z = glo.z, L;
  for (; ; z -= 2) { L = parte(t, Math.floor((glo.w - 40) / (z * .5))); if (L.length * z * 1.18 < glo.h - 8 || z < 16) break; }
  const y0 = glo.y + glo.h / 2 - (L.length - 1) * z * .59 + z * .34;
  G.innerHTML = L.map((a, i) => txt(glo.x + glo.w / 2, y0 + i * z * 1.18, a, z)).join('');
}
function boton(x, y, w, h, t, a, v = '', col = '#ff6a3d', som = '#c9431b', z = 34, cl = '') {
  return `<g class="btn" data-a="${a}" data-v="${v}" role="button" tabindex="0" aria-label="${t}"><g class="${cl}"><rect x="${x - 7}" y="${y + 3}" width="${w + 14}" height="${h + 17}" rx="${h / 2 + 7}" fill="#2b1f4d" opacity=".22"/><rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 20}" rx="${h / 2 + 7}" fill="#fff"/><rect x="${x}" y="${y + 7}" width="${w}" height="${h}" rx="${h / 2}" fill="${som}"/>${r(x, y, w, h, h / 2, col)}<rect x="${x + 22}" y="${y + 7}" width="${w - 44}" height="${h * .24}" rx="${h * .12}" fill="#fff" opacity=".42"/>${txt(x + w / 2, y + h / 2 + z * .35 + 3, t, z, `style="fill:${som}"`)}${txt(x + w / 2, y + h / 2 + z * .35, t, z, 'style="fill:#fff"')}</g></g>`;
}
function redondo(x, y, a, nom, ic, col = '#fff', v = '') { return `<g class="btn" data-a="${a}" data-v="${v}" role="button" tabindex="0" aria-label="${nom}"><g><circle cx="${x}" cy="${y + 6}" r="33" fill="#2b1f4d" opacity=".28"/><circle cx="${x}" cy="${y}" r="33" fill="#fff"/>${c(x, y, 28, col === '#fff' ? '#efe8ff' : col)}${g(x, y, 1, ic)}</g></g>`; }
const IC = {
  casa: p('M-19 1L0 -17L19 1H13V16H-13V1Z', '#6a35d0'),
  voz: p('M-16 -6H-8L3 -15V15L-8 6H-16Z', '#6a35d0') + l('M9 -8Q15 0 9 8M15 -14Q25 0 15 14', '#6a35d0', 4, 'stroke-linecap="round"'),
  mudo: p('M-16 -6H-8L3 -15V15L-8 6H-16Z', '#8d80ad') + l('M10 -7L22 7M22 -7L10 7', '#f0443e', 5, 'stroke-linecap="round"'),
  mus: l('M-8 12V-13L14 -18V7', '#6a35d0', 5, 'stroke-linejoin="round"') + e(-13, 12, 7, 5.5, '#6a35d0') + e(9, 7, 7, 5.5, '#6a35d0'),
  full: l('M-15 -6V-15H-6M6 -15H15V-6M15 6V15H6M-6 15H-15V6', '#6a35d0', 5, 'stroke-linecap="round" stroke-linejoin="round"'),
  nene: c(0, -8, 8, '#6a35d0') + p('M-15 17C-15 -3 15 -3 15 17Z', '#6a35d0'),
  rep: l('M13 -9A16 16 0 1 0 16 4', '#6a35d0', 5, 'stroke-linecap="round"') + p('M18 -18V-3L5 -7Z', '#6a35d0')
};
const estrella = (x, y, R, on) => `<path d="${EST(x, y, R, R * .5)}" fill="${on ? '#ffd21f' : '#fff'}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round" ${on ? '' : 'opacity=".75"'}/>`;
const JUEGOS = [
  { t: 'Detectives de imágenes', c: '#ff7a59', d: '#d4502f', l: '#ffe3cf', n: 3, niv: ['Pequeños detectives', 'Detectives observadores', 'Detectives expertos'] },
  { t: 'Encuentra el camino correcto', c: '#2fb7a3', d: '#1c8576', l: '#d5f7ea', n: 3, niv: ['Primer recorrido', 'Exploradores del laberinto', 'Grandes exploradores'] },
  { t: '¿Qué figura sigue?', c: '#4a86f0', d: '#2c5cb8', l: '#dbe8ff', n: 2, niv: ['Descubrimos las secuencias', 'Expertos en secuencias'] },
  { t: 'Escucha, observa y responde', c: '#a765e0', d: '#7a3cb0', l: '#f1e0ff', n: 2, niv: ['Escuchamos y encontramos', 'Escuchamos y recordamos'] }
];
function barra(i, n) {
  const J = JUEGOS[i];
  const onda = y => `M-900 -900H2180V${y}` + 'q-22 17 -44 0'.repeat(70) + 'V-900Z';
  return `<g class="deco"><path d="${onda(83)}" fill="#2b1f4d" opacity=".16"/><path d="${onda(77)}" fill="${J.d}"/><path d="${onda(71)}" fill="${J.c}"/><rect x="-900" y="0" width="3080" height="26" fill="#fff" opacity=".13"/></g>` + redondo(48, 40, 'menu', 'Ir al menú', IC.casa) +
    `<text x="100" y="34" font-size="27" style="fill:#fff;text-anchor:start">${J.t}</text><text x="100" y="65" font-size="22" style="fill:#fff;text-anchor:start" font-weight="500">Nivel ${n}: ${J.niv[n - 1]}</text>` +
    J.niv.map((_, k) => { const x = 1064 - (J.n - 1 - k) * 74, on = k + 1 === n; return `<g class="btn" data-a="nivel" data-v="${i},${k + 1}" role="button" tabindex="0" aria-label="Nivel ${k + 1}"><g><circle cx="${x}" cy="45" r="32" fill="#2b1f4d" opacity=".22"/><circle cx="${x}" cy="40" r="32" fill="#fff"/>${c(x, 40, 27, on ? '#ffd21f' : '#efe8ff')}${txt(x, 51, k + 1, 32)}${(logro[i] || [])[k] ? estrella(x + 24, 18, 13, true) : ''}</g></g>`; }).join('') +
    redondo(1150, 40, 'repite', 'Repetir la indicación', IC.rep) + redondo(1230, 40, 'mudo', 'Sonido', mudo ? IC.mudo : IC.voz);
}
const dog = (x, y, k, op) => `<g data-a="perro" aria-label="Mente Arcoíris">${g(x, y, k, perrito(op), 'id="perro"')}</g>`;
function chispas(x, y, n = 14, R = 110) { // estrellitas que saltan desde un punto
  const id = 'ch' + Math.random().toString(36).slice(2); S.insertAdjacentHTML('beforeend', `<g id="${id}" class="deco" transform="translate(${x} ${y})">${Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + Math.random() * .4, q = R * (.6 + Math.random() * .6); return `<path class="chispa" d="${EST(0, 0, 9 + azar(9))}" fill="${ARCO[i % 6]}" stroke="#fff" stroke-width="2.5" style="--x:${(Math.cos(a) * q).toFixed()}px;--y:${(Math.sin(a) * q).toFixed()}px"/>`; }).join('')}</g>`);
  setTimeout(() => document.getElementById(id)?.remove(), 900);
}
function centro(el) { const b = el.getBoundingClientRect(); return punto({ clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 }); }
addEventListener('pointermove', ev => { // el perrito mira el dedo o el mouse
  const m = $('.mira'), P = $('#perro .ojos'); if (!m || !P) return; const [x, y] = punto(ev), [a, b] = centro(P), h = Math.hypot(x - a, y - b) || 1, k = Math.min(1, h / 160);
  $('#perro .mira').style.transform = `translate(${((x - a) / h * 7 * k).toFixed(1)}px,${((y - b) / h * 6 * k).toFixed(1)}px)`;
});
function feliz() { const P = $('#perro .perro'); if (!P) return; P.classList.remove('feliz'); void P.getBoundingClientRect(); P.classList.add('feliz'); }

// ----- escenas y toques -----
let E = 0, A = {}, consigna = null, ult = null; // E cambia con cada pantalla: así se cancelan esperas viejas
const telon = document.getElementById('telon');
function pinta(h, acc = {}, cambia = true) {
  calla(); E++; A = acc; callado = false; lugar = 'juego'; S.innerHTML = h;
  if (cambia) { telon.classList.remove('va'); void telon.offsetWidth; telon.classList.add('va'); }
  return E;
}
const base = {
  menu: () => menu(), entra: v => intro(+v), nivel: v => { const [i, n] = v.split(',').map(Number); empieza(i, n); },
  perro: () => { guau(); feliz(); const [x, y] = centro($('#perro .cabeza')); chispas(x, y, 10, 130); },
  musica: () => { musica = !musica; try { localStorage.setItem('mente-musica', musica ? 'si' : 'no'); } catch { } const b = $('[data-a=musica]'); if (b) b.setAttribute('opacity', musica ? 1 : .5); },
  full: () => { try { document.fullscreenElement ? document.exitFullscreen() : pantallaCompleta(); } catch { } },
  repite: () => consigna && consigna(), mudo: () => { mudo = !mudo; if (ac) sale().gain.value = mudo ? 0 : 1; const b = $('[data-a=mudo] > g > g'); if (b) b.innerHTML = mudo ? IC.mudo : IC.voz; }
};
function accion(b, ev) { audio(); const a = b.dataset.a; if (base[a]) son.toque(); (A[a] || base[a] || (() => { }))(b.dataset.v, b, ev); }
S.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (b) accion(b, ev); else if (A.fondo) { audio(); A.fondo(ev); } });
addEventListener('keydown', ev => {
  if ((ev.key === 'Enter' || ev.key === ' ') && document.activeElement?.dataset?.a) { ev.preventDefault(); accion(document.activeElement); }
  const f = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[ev.key]; if (f !== undefined && A.flecha) { ev.preventDefault(); audio(); A.flecha(f); }
});
addEventListener('pointerdown', audio);
let nOk = 0; const elogia = () => di('ok' + (nOk++ % 4 + 1));

// ===== PAISAJE COMÚN =====
const arcoiris = (x, y, R, w) => ARCO.map((k, i) => `<path d="M${x - R + i * w} ${y}A${R - i * w} ${R - i * w} 0 0 1 ${x + R - i * w} ${y}" fill="none" stroke="${k}" stroke-width="${w + 1}"/>`).join('');
const TEMAS = { dia: ['#2f9cf5', '#8fdcff', '#fff3cf', '#9fdcea', '#b9ea7e', '#6fcf55', '#4fb548', '#ffe9b0'], tarde: ['#7a4fd0', '#ff8f7a', '#ffe3a3', '#e59ab0', '#d9d96a', '#9fc850', '#7eb044', '#ffe3b0'], noche: ['#1b1b5e', '#4b3fa8', '#a988e8', '#4a4fa6', '#3f8f8a', '#2f7a72', '#24645f', '#7d8fc8'] };
const botones = (x, ...q) => q.map((k, i) => ({ mudo: () => redondo(x, 44 + i * 78, 'mudo', 'Sonido', mudo ? IC.mudo : IC.voz), musica: () => `<g opacity="${musica ? 1 : .5}" data-a="musica">` + redondo(x, 44 + i * 78, 'musica', 'Música', IC.mus) + '</g>', full: () => document.fullscreenEnabled ? redondo(x, 44 + i * 78, 'full', 'Pantalla completa', IC.full) : '', nuevo: () => redondo(x, 44 + i * 78, 'nuevo', 'Nuevo jugador', IC.nene) })[k]()).join('');
const mata = (x, y, k, col) => g(x, y, k, c(-34, 0, 26, col) + c(34, 2, 24, col) + c(0, -12, 34, col) + `<rect x="-60" y="6" width="118" height="24" rx="12" fill="${col}"/>`);
const paisaje = (tema = 'dia', arco = 6, sx = 1110) => {
  const [a, b, h, lejos, m1, m2, m3, cam] = TEMAS[tema], no = tema === 'noche', matas = no ? '#2f7a72' : '#3fae4c';
  const loma = (d, k, luz) => p(d + 'V1700H-900Z', k) + `<path d="${d}" fill="none" stroke="${luz}" stroke-width="7" opacity="${no ? .16 : .45}"/>`;
  return `<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset=".85" stop-color="${h}"/></linearGradient></defs><g class="deco">` +
    r(-900, -900, 3080, 901, 0, a) + `<rect x="-900" y="0" width="3080" height="720" fill="url(#cielo)"/>` +
    (no ? Array.from({ length: 46 }, (_, i) => `<path class="titila" style="animation-delay:-${(i * .37 % 2.4).toFixed(2)}s" d="${EST((i * 211) % 1640 - 180, 20 + (i * 97) % 400, 5 + i % 4 * 2)}" fill="#fff2a8"/>`).join('') + `<circle cx="470" cy="84" r="170" fill="url(#brilloSol)" opacity=".7"/>` + g(470, 84, 1.25, p('M10 -38A38 38 0 1 0 34 22A32 32 0 0 1 10 -38Z', '#ffe27a')) :
      `<g class="rayos">${Array.from({ length: 14 }, (_, i) => `<path d="M1110 84L1040 -1100L1180 -1100Z" fill="#fff" opacity=".07" transform="rotate(${i * 360 / 14} 1110 84)"/>`).join('')}</g>` +
      ARCO.map((k, i) => { const R = 575 - i * 29; return `<path d="M${640 - R} 640A${R} ${R} 0 0 1 ${640 + R} 640" fill="none" stroke="${i < arco ? k : '#fff'}" stroke-width="30" ${i < arco ? '' : 'opacity=".42"'}/>`; }).join('') +
      (arco ? `<path d="M73 640A567 567 0 0 1 1207 640" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>` + (arco > 5 ? `<path d="M206 640A434 434 0 0 1 1074 640" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/>` : '') : '') +
      `<g class="pasea" opacity=".7">${nube(-160, 90, 1)}${nube(1420, 110, 1.3)}</g><g class="pasea">${nube(150, 170, 1.3)}</g><g class="pasea" style="animation-delay:-20s">${nube(1130, 230, 1.5)}</g>` + nube(420, 60, .8) + sol(sx, 84, 1.05) + `<g class="vuela">${pajaro(0, 130, .9)}</g><g class="vuela" style="animation-delay:-13s">${pajaro(0, 230, .6, '#ff7eb0')}</g>`) +
    `<path d="M-900 520Q-700 400 -500 480T-120 450T220 470T560 440T900 470T1240 430T1620 470T2180 440V1700H-900Z" fill="${lejos}" opacity=".85"/>` +
    loma('M-900 560Q-300 430 180 540T900 510T2180 560', m1, '#fff') + pino(420, 528, .6) + pino(452, 532, .75) + pino(860, 520, .65) + casa(1010, 540, .55, '#ff7a59') + `<path d="M1002 540C980 566 1080 574 1030 596C960 624 760 640 820 720C840 750 1010 750 990 700C980 640 1130 640 1120 592C1110 566 1010 570 1018 540Z" fill="${cam}" opacity=".9"/>` +
    loma('M-900 640Q-420 560 60 604T640 640T1240 600T2180 620', m2, '#fff') + `<path d="M790 638C760 670 740 700 736 760H1010C990 700 1000 660 1030 624C960 634 860 640 790 638Z" fill="${cam}" opacity=".9"/>` +
    mata(-40, 610, 1.1, matas) + arbol(90, 616, 1.05) + arbol(1200, 606, .9) + pino(180, 600, 1) + pino(1096, 596, .85) + mata(1290, 612, 1.2, matas) + arbol(-190, 640, 1.2) + arbol(1470, 640, 1.2) +
    loma('M-900 720Q-300 670 200 694T760 712T1300 690T2180 720', m3, '#fff') +
    [[30, 684], [236, 676], [470, 690], [1060, 688], [1166, 676], [1260, 690], [-120, 690], [1390, 694]].map(([x, y], i) => flor(x, y, .72, ['#ff6f91', '#fff', '#b06af0', '#ff9a2e'][i % 4], i % 4 === 3 ? '#fff' : '#ffd93b')).join('') + pasto(130, 716, 1) + pasto(560, 720, .9) + pasto(1110, 716, 1) + pasto(-60, 716, 1.1) + pasto(1330, 716, 1.1) +
    (no ? Array.from({ length: 16 }, (_, i) => `<g class="flota" style="animation-delay:-${i * .4}s"><circle cx="${-80 + i * 96}" cy="${470 + (i * 83) % 190}" r="5" fill="#fff46b"/><circle cx="${-80 + i * 96}" cy="${470 + (i * 83) % 190}" r="15" fill="#fff46b" opacity=".25"/></g>`).join('') : `<g class="flota">${mariposa(270, 520, 1)}</g><g class="flota" style="animation-delay:-1.2s">${mariposa(1010, 620, .9, '#ff7eb0')}</g>`) + `</g>`;
};
// fondo suave con figuras para las actividades 1 y 3
const fondo = (a, b, fig) => `<defs><linearGradient id="fon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><g class="deco"><rect x="-900" y="0" width="3080" height="720" fill="url(#fon)"/><rect x="-900" y="719" width="3080" height="900" fill="${b}"/>${Array.from({ length: 44 }, (_, i) => `<g transform="translate(${-860 + i * 70} ${130 + (i * 173) % 560}) rotate(${i * 47 % 60 - 30}) scale(${.7 + i % 3 * .25})" opacity=".3">${fig(i)}</g>`).join('')}</g>`;

// ===== CARÁTULA =====
function caratula() {
  const T = 'Mente Arcoíris'; let x = 0;
  const cols = ['#f0443e', '#ff8a1f', '#ffc400', '#35b14e', '#2f8bef', '#9257d6'];
  const an = { M: 118, e: 76, n: 77, t: 53, ' ': 34, A: 96, r: 55, c: 68, o: 78, 'í': 38, i: 36, s: 64 }, tot = [...T].reduce((q, h) => q + an[h], 0); x = 640 - tot / 2; let n = 0;
  const letras = [...T].map((h, i) => { const X = x + an[h] / 2, Y = 146 - Math.sin((X - 640 + tot / 2) / tot * Math.PI) * 20 + 10, R = (X - 640) / tot * 13; x += an[h]; return h === ' ' ? null : { h, X, Y, R, i, k: cols[n++ % 6] }; }).filter(Boolean);
  const capa = f => letras.map(q => `<g transform="translate(${q.X} ${q.Y}) rotate(${q.R})"><g class="letra" style="--i:${q.i}">${f(q)}</g></g>`).join(''), L = (q, dy, k, w) => `<text y="${dy}" font-size="134" font-weight="700" style="fill:${k}" ${w ? `stroke="${k}" stroke-width="${w}" stroke-linejoin="round"` : ''}>${q.h}</text>`;
  pinta(paisaje('dia', 6, 1128) + `<g class="deco" transform="translate(622 100) scale(.93) translate(-640 -100)">${capa(q => L(q, 16, '#2b1f4d', 40))}${capa(q => L(q, 9, '#6a35d0', 36))}${capa(q => L(q, 0, '#fff', 31))}${capa(q => L(q, 5, mezclaCol(q.k, '#3a1060', .4)) + L(q, 0, vol(q.k)))}</g>` +
    dog(640, 585, 1.32, { saluda: true }) + flor(380, 600, 1.4) + flor(320, 640, 1.2, '#b06af0') + flor(900, 604, 1.4, '#fff') + flor(966, 640, 1.2, '#ff9a2e') + pasto(250, 690, 1.4) + pasto(1040, 690, 1.4) +
    botones(1230, 'mudo', 'musica', 'full') + boton(490, 600, 300, 92, '¡A jugar!', 'jugar', '', '#ff5d8f', '#c42f62', 46, 'late'), { jugar: () => { if (tactil && !document.fullscreenElement) pantallaCompleta(); menu(true); } });
  lugar = 'caratula';
}

// ===== MENÚ =====
const MINI = [
  () => r(-105, -58, 98, 92, 10, '#a5dcff') + r(7, -58, 98, 92, 10, '#a5dcff') + r(-105, 4, 98, 30, 8, '#7ccb5a') + r(7, 4, 98, 30, 8, '#7ccb5a') + g(-56, 14, .42, arbol(0, 0, 1)) + g(56, 14, .42, arbol(0, 0, 1, false)) + g(8, -6, .9, lupa()),
  () => l('M-88 -30H-20V20H40V-26H70', '#1c8576', 40, 'stroke-linejoin="round" stroke-linecap="round"') + l('M-88 -30H-20V20H40V-26H70', '#c9f5ea', 30, 'stroke-linejoin="round" stroke-linecap="round"') + g(-84, -26, .95, raton()) + g(78, -26, 1, queso()),
  () => ['circulo-rojo', 'cuadrado-azul', 'circulo-rojo'].map((q, i) => g(-88 + i * 58, -12, .62, pieza(q))).join('') + r(60, -38, 52, 52, 10, '#fff', `stroke="${O}" stroke-width="3" stroke-dasharray="8 6"`) + txt(86, 0, '?', 38),
  () => g(-52, 44, .42, perrito()) + l('M-2 -36Q10 -20 -2 -4M14 -48Q34 -20 14 8', '#a765e0', 7, 'stroke-linecap="round"') + g(76, -14, 1.1, pelota(0, 0, 1))
];
function menu(primera) {
  const pos = [[318, 158], [752, 158], [318, 424], [752, 424]], hechos = JUEGOS.reduce((a, J, i) => a + J.niv.filter((_, k) => (logro[i] || [])[k]).length, 0), luz = Math.floor(hechos * 6 / 10), antes = logro.luz || 0;
  logro.luz = luz; guarda();
  const t = pinta(paisaje('dia', luz) + (luz === 6 && antes < 6 ? papeles() : '') + dog(158, 676, 1.05, {}) + globoD(30, 110, 262, 236, 29, 'b', .46) +
    JUEGOS.map((J, i) => { const [x, y] = pos[i]; return `<g class="btn" data-a="entra" data-v="${i}" role="button" tabindex="0" aria-label="${J.t}"><g><g class="entra" style="--i:${i}"><rect x="${x - 4}" y="${y + 8}" width="422" height="256" rx="38" fill="#2b1f4d" opacity=".25"/><rect x="${x - 4}" y="${y - 6}" width="422" height="262" rx="38" fill="#fff"/><rect x="${x + 5}" y="${y + 10}" width="404" height="238" rx="30" fill="${J.d}"/>${r(x + 5, y + 3, 404, 238, 30, J.c)}<rect x="${x + 17}" y="${y + 15}" width="380" height="138" rx="22" fill="${J.l}"/>${g(x + 207, y + 92, 1.15, MINI[i]()) + (J.niv.every((_, k) => (logro[i] || [])[k]) ? g(x + 372, y + 56, .56, medalla(i)) : '')}${txt(x + 207, y + 188, J.t, 28, 'style="fill:#fff"')}${J.niv.map((_, k) => estrella(x + 207 + (k - (J.n - 1) / 2) * 44, y + 219, 17, (logro[i] || [])[k])).join('')}</g></g></g>`; }).join('') +
    botones(1230, 'mudo', 'musica', 'full', 'nuevo'), { nuevo: otroNino });
  lugar = 'menu'; marcaHistorial();
  if (luz > antes) { feliz(); son.fiesta(); chispas(640, 90, 22, 260); di(luz === 6 ? 'todo' : 'color'); } else di(primera ? 'hola' : 'menu');
}

function otroNino() { // borra las estrellas para que juegue otro niño
  pinta(paisaje('dia', 0) + dog(330, 668, 1.6, { saluda: true }) + globoD(580, 150, 600, 190, 38, 'i', .62) + boton(620, 440, 260, 88, 'Sí', 'si', '', '#35b14e', '#1f7f35', 42) + boton(920, 440, 260, 88, 'No', 'menu', '', '#ff5d8f', '#c42f62', 42), { si: () => { son.fiesta(); logro = {}; guarda(); caratula(); } });
  di('nuevo');
}

// ===== INICIO DE CADA ACTIVIDAD =====
function intro(i) {
  const J = JUEGOS[i], cosa = [
    () => g(960, 440, 2.1, lupa()), () => g(870, 470, 2.2, raton()) + g(1075, 455, 1.7, ratoCasa()) + g(980, 575, 1.4, queso()),
    () => ['circulo-rojo', 'cuadrado-azul', 'circulo-rojo'].map((q, k) => g(800 + k * 120, 460, 1.25, pieza(q))).join('') + r(1112, 412, 96, 96, 16, '#fff', `stroke="${O}" stroke-width="5" stroke-dasharray="12 9"`) + txt(1160, 484, '?', 66),
() => ''][i]();
  pinta((i === 3 ? `<g class="deco">${salon()}</g>` : paisaje(['noche', 'dia', 'tarde'][i])) + dog(330, 668, 1.75, { detective: i === 0, saluda: i !== 0 }) + globoD(560, 110, 600, 230, 36, 'i', .62) + `<g class="deco pop">${cosa}</g>` +
    boton(800, 596, 360, 88, '¡Empezar!', 'va', '', J.c, J.d, 44, 'late') + redondo(48, 44, 'menu', 'Ir al menú', IC.casa) + botones(1230, 'mudo', 'musica'), { va: () => empieza(i, 1) });
  di('intro' + (i + 1));
}
const empieza = (i, n) => [juego1, juego2, juego3, juego4][i](n);

// ===== FIN DE NIVEL Y CIERRE =====
const papeles = () => `<g class="deco">${Array.from({ length: 44 }, (_, i) => `<g transform="translate(${20 + azar(1240)} 0)"><rect class="papel" width="${10 + azar(10)}" height="${16 + azar(10)}" rx="3" fill="${ARCO[i % 6]}" style="animation-delay:-${(Math.random() * 3.4).toFixed(2)}s"/></g>`).join('')}</g>`;
const globosSuben = () => `<g class="deco">${[80, 260, 560, 760, 1010, 1210].map((x, i) => `<g class="sube" style="animation-delay:-${i * 1.3}s">${globo(x, 0, 1.5, ARCO[i])}</g>`).join('')}</g>`;
async function gana(i, n) {
  (logro[i] = logro[i] || [])[n - 1] = 1; guarda(); const J = JUEGOS[i], t = E;
  await espera(window.RAPIDO ? 5 : 500); if (t !== E) return;
  if (n === J.n) {
    pinta(paisaje() + papeles() + globosSuben() + dog(330, 676, 1.95, { saluda: true, detective: i === 0 }) + globoD(590, 120, 620, 220, 38, 'i', .62) +
      `<g class="deco pop">${g(712, 442, 1.05, medalla(i))}${J.niv.map((_, k) => estrella(990 + (k - (J.n - 1) / 2) * 118, 448, 52, (logro[i] || [])[k])).join('')}</g>` +
      boton(620, 552, 290, 86, 'Otra vez', 'nivel', i + ',1', J.c, J.d, 38) + boton(930, 552, 290, 86, 'Otro juego', 'menu', '', '#ff5d8f', '#c42f62', 38));
    $('#perro .perro').classList.add('baila'); feliz(); son.fiesta(); chispas(900, 440, 24, 300); return di('fin' + (i + 1));
  }
  pinta(paisaje() + papeles() + dog(400, 676, 1.75, { detective: i === 0 }) + globoD(640, 130, 540, 180, 40, 'i', .7) + `<g class="deco pop">${estrella(910, 430, 82, true)}</g>` +
    boton(720, 556, 380, 92, 'Siguiente nivel', 'nivel', `${i},${n + 1}`, J.c, J.d, 42, 'late') + redondo(48, 44, 'menu', 'Ir al menú', IC.casa));
  feliz(); son.fiesta(); di('nivel');
}

// ===== ACTIVIDAD 1: DETECTIVES DE IMÁGENES =====
const ultima = [];
function juego1(n, cual = ultima[n] === undefined ? azar(2) : 1 - ultima[n]) {
  ultima[n] = cual; const Z = ESCENAS[n - 1][cual], act = new Set(mezcla(Object.keys(Z.difs)).slice(0, Z.n)), k = 1.03, X = [14, 648], Y = 98; let ok = new Set(), malas = 0;
  const vista = (j, d) => `<g data-a="mira" data-v="${j}" aria-label="Imagen ${j + 1}">${`<clipPath id="q${j}"><rect width="600" height="450" rx="20"/></clipPath>`}<g transform="translate(${X[j]} ${Y}) scale(${k})"><rect x="-6" y="4" width="612" height="456" rx="26" fill="#2b1f4d" opacity=".2"/><g clip-path="url(#q${j})">${Z.dibuja(d)}</g><rect width="600" height="450" rx="20" fill="none" stroke="#fff" stroke-width="11"/><g id="m${j}" class="deco"></g></g></g>`;
  const cuenta = () => Array.from({ length: Z.n }, (_, i) => g(836 + i * 88, 634, 1, c(0, 0, 38, i < ok.size ? '#ffd21f' : '#fff', `stroke="${O}" stroke-width="4"`) + (i < ok.size ? l('M-16 0L-4 13L18 -13', '#2f9a48', 9, 'stroke-linecap="round" stroke-linejoin="round"') : g(-5, -5, .55, lupa('#b9aee0'))))).join('');
  const t = pinta(fondo('#fff0d2', '#ffcf94', i => i % 2 ? lupa('#ffb27a') : `<path d="${EST(0, 0, 26, 12)}" fill="#fff"/>`) + barra(0, n) + vista(0, () => false) + vista(1, q => act.has(q)) + dog(110, 712, .5, { detective: true }) + globoD(214, 584, 530, 104, 27) + `<g id="cta" class="deco">${cuenta()}</g>`, {
    mira: (v, b, ev) => {
      if (!ev || !ev.clientX && !ev.clientY) return; const [px, py] = punto(ev), j = +v, x = (px - X[j]) / k, y = (py - Y) / k;
      if (ok.size === Z.n) return;
      const lejos = q => { const [a, , b2] = Z.difs[q]; return Math.min(...[a, b2].filter(Boolean).map(P => Math.hypot(x - P[0], y - P[1]))); };
      const pega = [...act].filter(q => lejos(q) < (Z.difs[q][1] || 38) + 12).sort((q, w) => ok.has(q) - ok.has(w) || lejos(q) - lejos(w))[0]; // la más cercana que falte
      if (!pega) {
        malas++; son.mal(); const M = $('#m' + j); M.insertAdjacentHTML('beforeend', `<g transform="translate(${x} ${y})"><g class="tiembla">${l('M-12 -12L12 12M12 -12L-12 12', '#fff', 13, 'stroke-linecap="round"') + l('M-12 -12L12 12M12 -12L-12 12', '#f0443e', 7, 'stroke-linecap="round"')}</g></g>`); const el = M.lastChild; setTimeout(() => el.remove(), 800);
        if (malas % 4 === 0) { const q = [...act].find(q => !ok.has(q)), P = Z.difs[q][0]; $('#m0').insertAdjacentHTML('beforeend', `<g transform="translate(${P[0]} ${P[1]})"><g class="late">${c(0, 0, Z.difs[q][1] || 38, '#fff46b', 'opacity=".6"')}</g></g>`); const h = $('#m0').lastChild; setTimeout(() => h.remove(), 4000); di('pista'); } else di('no' + (malas % 2 + 1));
        return;
      }
      if (ok.has(pega)) return; ok.add(pega);
      const [a, rr = 38, b2] = Z.difs[pega];[[0, a], [1, b2 || a]].forEach(([q, P]) => $('#m' + q).insertAdjacentHTML('beforeend', `<g transform="translate(${P[0]} ${P[1]})"><g class="pop">${c(0, 0, rr, 'none', 'stroke="#fff" stroke-width="12"') + c(0, 0, rr, 'none', 'stroke="#e0228a" stroke-width="7"')}</g></g>`));
      $('#cta').innerHTML = cuenta(); chispas(px, py); son.bien(); feliz(); const f = elogia(); if (ok.size === Z.n) f.then(() => t === E && gana(0, n));
    }
  });
  window.PRUEBA = { act, Z, X, Y, k };
  (consigna = () => di('n1' + n))();
}

// ===== ACTIVIDAD 2: LABERINTO =====
const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
function creaLab(C, F, trampas, minimo) {
  for (let v = 0; ; v++) {
    const ab = Array.from({ length: C * F }, () => [0, 0, 0, 0]), vis = new Set([0]), pila = [0], padre = {};
    while (pila.length) { const a = pila[pila.length - 1], x = a % C, y = Math.floor(a / C), op = [0, 1, 2, 3].filter(d => { const X = x + DIR[d][0], Y = y + DIR[d][1]; return X >= 0 && Y >= 0 && X < C && Y < F && !vis.has(Y * C + X); }); if (!op.length || a === C * F - 1) { pila.pop(); continue; } const d = op[azar(op.length)], b = a + DIR[d][0] + DIR[d][1] * C; ab[a][d] = 1; ab[b][(d + 2) % 4] = 1; padre[b] = a; vis.add(b); pila.push(b); }
    const ruta = [C * F - 1]; while (ruta[0] !== 0) ruta.unshift(padre[ruta[0]]);
    const hojas = ab.map((q, i) => i).filter(i => i && i !== C * F - 1 && ab[i].reduce((a, b) => a + b) === 1);
    if ((hojas.length >= trampas && ruta.length >= minimo && ruta.length <= minimo + 6) || v > 400) return { ab, ruta, trampas: new Set(mezcla(hojas).slice(0, trampas)) };
  }
}
function juego2(n) {
  const [C, F, nt, mn] = [[4, 3, 1, 6], [6, 4, 3, 10], [8, 5, 5, 14]][n - 1], L = creaLab(C, F, nt, mn), T = Math.min(850 / C, 590 / F), x0 = 20 + (870 - T * C) / 2, y0 = 100 + (605 - T * F) / 2, meta = C * F - 1;
  const cx = i => x0 + (i % C + .5) * T, cy = i => y0 + (Math.floor(i / C) + .5) * T, esc = Math.min(1.35, T / 95);
  const [suelo, borde, vera, piso, panel] = [['#8ed36a', '#4a9a34', '#5fae42', '#fff6dc', '#fff2c9'], ['#eab65f', '#a8641f', '#c98a3a', '#fff4dc', '#ffe3b8'], ['#34388a', '#1b1e57', '#5a5fc0', '#dfe2ff', '#c9ccff']][n - 1];
  let d = ''; L.ab.forEach((q, i) => { if (q[1]) d += `M${cx(i)} ${cy(i)}H${cx(i + 1)}`; if (q[2]) d += `M${cx(i)} ${cy(i)}V${cy(i + C)}`; });
  const via = (w, k) => l(d, k, w, 'stroke-linecap="round" stroke-linejoin="round"');
  const deco = []; for (let i = 0; i < C * F; i++) if (i % C < C - 1 && i < C * (F - 1) && azar(3)) deco.push(g(cx(i) + T / 2, cy(i) + T / 2 - 2, esc * .55, [() => azar(2) ? flor(0, -6, 1, ['#ff6f91', '#fff', '#ffd93b'][azar(3)], '#ff9a2e') : pasto(0, 14, 1.2), () => azar(2) ? hongo(0, 16, 1.1) : pino(0, 22, .95), () => `<g class="titila" style="animation-delay:-${azar(24) / 10}s">${p(EST(0, 0, 13 + azar(8)), '#ffe27a')}</g>`][n - 1]()));
  let pos = 0, vino = null, ocup = false, malas = 0; const PX = 1085, PY = 566;
  const flecha = f => { const [a, b] = DIR[f]; return `<g class="btn" data-a="flecha" data-v="${f}" role="button" tabindex="0" aria-label="${['Arriba', 'Derecha', 'Abajo', 'Izquierda'][f]}"><g><g transform="translate(${PX + a * 104} ${PY + b * 84 + 4})"><rect x="-51" y="-41" width="102" height="93" rx="26" fill="#fff"/><rect x="-45" y="-29" width="90" height="75" rx="21" fill="#c9431b"/>${r(-45, -36, 90, 74, 21, '#ff7a3d')}<rect x="-34" y="-31" width="68" height="16" rx="8" fill="#fff" opacity=".35"/><path d="M0 -26L28 4H12V26H-12V4H-28Z" fill="#fff" transform="rotate(${f * 90}) scale(.95)"/></g></g></g>`; };
  const t = pinta(r(-900, -900, 3080, 2600, 0, suelo) + `<g class="deco">${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${-420 + (i * 137) % 1340}" cy="${120 + (i * 89) % 620}" rx="${30 + i % 4 * 14}" ry="${14 + i % 3 * 6}" fill="${i % 2 ? '#fff' : vera}" opacity="${i % 2 ? .13 : .22}"/>`).join('')}</g>` + r(920, 86, 1300, 1500, 0, panel) + r(916, 86, 8, 1500, 0, vera) + barra(1, n) + `<g class="deco">` + `<g transform="translate(0 9)">${via(T * .66, mezclaCol(borde, '#1b0f3a', .35))}</g>` + via(T * .66, borde) + via(T * .55, piso) + `<g opacity=".5">${l(d, vera, 4, 'stroke-linecap="round" stroke-dasharray="2 16"')}</g>` + deco.join('') + `<g id="huellas"></g>` +
    [...L.trampas].map(i => g(cx(i), cy(i), esc * .82, trampa())).join('') + g(cx(meta), cy(meta) - 4 * esc, esc * .92, ratoCasa()) + g(cx(meta) + 26 * esc, cy(meta) + 28 * esc, esc * .6, queso()) +
    `<g id="rat" style="transition:transform .3s linear;transform:translate(${cx(0)}px,${cy(0)}px)"><g class="flota">${g(0, -2, esc * .92, raton())}</g></g></g>` +
    dog(1010, 420, .62, {}) + globoD(944, 100, 316, 134, 25, 'b', .22) + [0, 1, 2, 3].map(flecha).join(''), {
    flecha: async v => {
      if (ocup) return; const f = +v; if (!L.ab[pos][f]) { son.mal(); malas++; di('pared'); return; }
      ocup = true; calla(); const ini = pos, h = pos; let camino = [pos];
      do { pos += DIR[f][0] + DIR[f][1] * C; camino.push(pos); son.paso(); mueve(); huella(camino[camino.length - 2], pos); await espera(window.RAPIDO ? 1 : 310); if (t !== E) return; } while (L.ab[pos][f] && pos !== meta && !L.ab[pos][(f + 1) % 4] && !L.ab[pos][(f + 3) % 4]);
      if (L.trampas.has(pos)) { son.mal(); $('#rat').firstChild.classList.replace('flota', 'tiembla'); di('trampa'); await espera(window.RAPIDO ? 1 : 900); if (t !== E) return; pos = ini; mueve(); $('#rat').firstChild.classList.replace('tiembla', 'flota'); ocup = false; return; }
      if (pos === meta) { son.bien(); feliz(); chispas(cx(meta), cy(meta), 20, 150); await di('casita'); if (t === E) gana(1, n); return; }
      ocup = false; const sal = L.ab[pos].reduce((a, b) => a + b); if (sal === 1 && pos) { son.mal(); di('sinsalida'); }
    }
  });
  function mueve() { $('#rat').style.transform = `translate(${cx(pos)}px,${cy(pos)}px)`; }
  function huella(a, b) { $('#huellas').insertAdjacentHTML('beforeend', [.3, .7].map(q => c(cx(a) + (cx(b) - cx(a)) * q, cy(a) + (cy(b) - cy(a)) * q, 5 * esc, '#ffb27a')).join('')); }
  window.PRUEBA = { L, C, DIR, get ocup() { return ocup; }, get pos() { return pos; } };
  (consigna = () => di('n2' + n))();
}

// ===== ACTIVIDAD 3: SECUENCIAS =====
const RONDAS = 4;
function serie(n, usadas) {
  if (n === 1) for (; ;) {
    const F = mezcla(['circulo', 'cuadrado', 'triangulo', 'estrella', ['pentagono', 'hexagono'][azar(2)], 'rombo', 'corazon']), K = mezcla(Object.keys(COL)), a = F[0] + '-' + K[0], b = azar(4) ? F[1] + '-' + K[1] : F[0] + '-' + K[1], key = a + b; if (usadas.has(key)) continue; usadas.add(key);
    const L = azar(2) ? 4 : 5, s = Array.from({ length: L }, (_, i) => i % 2 ? b : a), ok = L % 2 ? b : a; return { s, ok, op: mezcla([a, b, F[2] + '-' + K[azar(2)]]) };
  }
  for (; ;) {
    const G = [['gato', 'pato', 'pez', 'rana', 'mariquita'], ['manzana', 'platano', 'carro', 'pelota', 'flor', 'globo'], ['sol', 'luna', 'nube', 'flor', 'mariquita']], q = mezcla(G[azar(3)]).slice(0, 3), key = q.join(); if (usadas.has(key)) continue; usadas.add(key);
    const L = 6 + azar(3), s = Array.from({ length: L }, (_, i) => q[i % 3]); return { s, ok: q[L % 3], op: mezcla(q) };
  }
}
function juego3(n) {
  const usadas = new Set(); let ronda = 0; const demo = n === 1;
  const pantalla = (R, esDemo) => {
    const m = R.s.length + 1, paso = Math.min(150, 1160 / m), k = Math.min(1.35, paso / 96), x0 = 640 - (m - 1) * paso / 2, Y = 214, H = [x0 + (m - 1) * paso, Y], OX = i => 610 + i * 200, OY = 520; let listo = false, arr = null;
    const t = pinta(fondo('#e3efff', '#a9cbff', i => `<path d="${[EST(0, 0, 28, 13), POL(4, 26), POL(3, 28), POL(6, 26)][i % 4]}" fill="#fff"/>`) + barra(2, n) + `<rect x="26" y="118" width="1228" height="212" rx="38" fill="#2b1f4d" opacity=".18"/><rect x="26" y="106" width="1228" height="212" rx="38" fill="#fff"/><rect x="38" y="118" width="1204" height="188" rx="28" fill="#f3f7ff" stroke="#bcd3ff" stroke-width="4"/>` + `<g class="deco">` +
      R.s.map((q, i) => g(x0 + i * paso, Y, k, `<g class="pop ola" style="--i:${i};animation-delay:${i * .09}s">${pieza(q)}</g>`)).join('') + r(H[0] - 45 * k, Y - 45 * k, 90 * k, 90 * k, 14, '#eef4ff', `stroke="#4a86f0" stroke-width="5" stroke-dasharray="12 9" id="hueco"`) + txt(H[0], Y + 18 * k, '?', 52 * k, 'id="preg"') + `</g>` +
      dog(180, 700, .98, {}) + globoD(330, 336, 790, 100, 32, 'i', .72) + `<rect x="500" y="452" width="620" height="140" rx="40" fill="#2f66cf" opacity=".35"/>` + `<g class="deco">${Array.from({ length: RONDAS }, (_, i) => estrella(740 + i * 60, 656, 24, i < ronda)).join('')}</g>` +
      R.op.map((q, i) => `<g data-a="op" data-v="${i}" role="button" tabindex="0" aria-label="${q.replace('-', ' ')}" style="touch-action:none"><g class="pz" id="o${i}" style="transform:translate(${OX(i)}px,${OY}px)"><rect x="-56" y="-48" width="112" height="112" rx="28" fill="#2b1f4d" opacity=".25"/>${r(-56, -56, 112, 112, 28, '#fff')}${g(0, 0, 1.15, pieza(q))}</g></g>`).join(''), { op: v => !arr && suelta(+v, true) }, !ronda);
    const pon = (i, x, y, anim) => { const G = $('#o' + i); G.style.transition = anim ? 'transform .45s' : ''; G.style.transform = `translate(${x}px,${y}px)`; };
    async function suelta(i, dentro) {
      if (listo || (esDemo && dentro !== 'demo')) return pon(i, OX(i), OY, true);
      if (!dentro) return pon(i, OX(i), OY, true);
      if (R.op[i] === R.ok) {
        listo = true; pon(i, H[0], H[1], true); await espera(window.RAPIDO ? 1 : 460); if (t !== E) return; $('#preg').remove(); $$('#o' + i + ' > rect').forEach(q => q.setAttribute('visibility', 'hidden')); son.bien(); feliz(); chispas(H[0], H[1]); $$('.ola').forEach(q => { q.classList.remove('pop'); q.style.animationDelay = ''; q.classList.add('onda'); });
        if (esDemo) return; ronda++; await elogia(); if (t !== E) return; ronda < RONDAS ? sig() : gana(2, n);
      } else { pon(i, H[0], H[1], true); son.mal(); di('no3'); await espera(window.RAPIDO ? 1 : 600); if (t === E) pon(i, OX(i), OY, true); }
    }
    $$('[data-a=op]').forEach((el, i) => {
      el.addEventListener('pointerdown', ev => { if (listo || esDemo) return; el.setPointerCapture(ev.pointerId); arr = { i, p: punto(ev), m: false }; });
      el.addEventListener('touchmove', ev => ev.preventDefault(), { passive: false }); // si no, el celular lo toma como deslizar la página y suelta la figura
      el.addEventListener('pointermove', ev => { if (!arr || arr.i !== i) return; const q = punto(ev); if (Math.hypot(q[0] - arr.p[0], q[1] - arr.p[1]) > 8) arr.m = true; if (arr.m) pon(i, q[0], q[1]); });
      const fin = ev => { if (!arr || arr.i !== i) return; const a = arr, q = punto(ev); if (a.m) { suelta(i, Math.hypot(q[0] - H[0], q[1] - H[1]) < 120); setTimeout(() => arr = null, 30); } else arr = null; };
      el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', () => { if (arr) { arr = null; pon(i, OX(i), OY, true); } });
    });
    window.PRUEBA = { R, OX, OY, H, esDemo };
    return { t, suelta };
  };
  const sig = () => { pantalla(serie(n, usadas)); consigna = () => di(ronda ? 'sigue' : 'n3' + n); consigna(); };
  if (!demo) return sig();
  (async () => { // el perrito resuelve la primera como ejemplo
    const R = { s: ['estrella-naranja', 'circulo-rojo', 'estrella-naranja', 'circulo-rojo'], ok: 'estrella-naranja', op: ['circulo-rojo', 'estrella-naranja', 'cuadrado-azul'] }, q = pantalla(R, true); consigna = null;
    await di('demo1'); if (q.t !== E) return; q.suelta(1, 'demo'); await espera(window.RAPIDO ? 5 : 500); if (q.t !== E) return; await di('demo2'); await espera(window.RAPIDO ? 5 : 600); if (q.t === E) sig();
  })();
}

// ===== ACTIVIDAD 4: ESCUCHA, OBSERVA Y RESPONDE =====
const PISTAS = [
  ['i_pizarra', 'i_sillaA', 'i_sillaR', 'i_mesa', 'i_reloj', 'i_ventana', 'i_estante', 'i_mochila', 'i_pelota', 'i_escritorio'],
  ['j_pelota', 'j_cuadernoR', 'j_mochila', 'j_manzanaR', 'j_oso', 'j_reloj', 'j_carro', 'j_tacho']
];
function juego4(n) {
  const lista = mezcla(PISTAS[n - 1]).slice(0, 5); let i = 0, malas = 0, libre = false; const puntos = () => lista.map((_, k) => estrella(1010 + k * 52, 682, 22, k < i)).join('');
  const t = pinta(salon() + barra(3, n) + dog(74, 706, .56, {}) + globoD(160, 652, 780, 60, 25) + `<g id="cta" class="deco">${puntos()}</g><g id="brillo" class="deco"></g>`, {
    fondo: ev => { if (libre && cerca(ev)) A.obj(lista[i].slice(2)); },
    obj: async (v, b, ev) => {
      if (!libre) return; const bien = lista[i].slice(2);
      if (v !== bien && ['mesa', 'escritorio', 'estante'].includes(v) && ev && cerca(ev)) v = bien; // el dedo cayó en el mueble, al borde del objeto correcto
      b = v === bien ? $(`[data-v=${bien}]`) : b;
      if (v === bien) {
        libre = false; malas = 0; i++; son.bien(); feliz(); marca(b, '#2fd15a'); chispas(...centro(b)); b.classList.add('brinca'); setTimeout(() => b.classList.remove('brinca'), 900); $('#cta').innerHTML = puntos(); await elogia(); if (t !== E) return;
        $('#brillo').innerHTML = ''; i < lista.length ? pide() : gana(3, n);
      } else {
        malas++; son.mal(); b.classList.add('tiembla'); setTimeout(() => b.classList.remove('tiembla'), 400); const a = i; if (malas % 3 === 0) { marca($(`[data-v=${bien}]`), '#ffe600', true); await di('pista'); } else await di('no4');
        if (t === E && a === i && libre && !S.classList.contains('habla')) { di(lista[i]); }
      }
    }
  });
  function cerca(ev) { const q = $(`[data-v=${lista[i].slice(2)}]`).getBBox(), [x, y] = punto(ev), m = tactil ? 24 : 10; return ev.clientX + ev.clientY > 0 && x > q.x - m && x < q.x + q.width + m && y > q.y - m && y < q.y + q.height + m; }
  callado = true; // sin música: aquí hay que escuchar
  function marca(b, k, temp) { const q = b.getBBox(), h = $('#brillo'); h.innerHTML = r(q.x - 8, q.y - 8, q.width + 16, q.height + 16, 20, 'none', `stroke="${k}" stroke-width="9" class="late"`); if (temp) setTimeout(() => { if (t === E && libre) h.innerHTML = ''; }, 4000); }
  const pide = () => { libre = true; consigna = () => i < lista.length && di(lista[i]); consigna(); };
  window.PRUEBA = { lista, get i() { return i; }, get libre() { return libre; } };
  (async () => { await di('n4' + n); if (t === E) pide(); })(); consigna = null;
}
document.getElementById('carga')?.remove();
caratula();
