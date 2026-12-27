// ===== DIBUJOS =====
// Personajes, paisajes y objetos están modelados en 3D (fuente/3d) y aquí se colocan como imágenes.
// Los botones, globos de texto y caminos del laberinto son SVG.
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

// Imagen 3D n en el lienzo; DATOS.spr[n] = [x, y, ancho, alto] respecto a su origen
const IMG = {}; // n -> dirección de la imagen (la llena cargaDibujos)
const img = (n, [x, y, w, h], s = '') => `<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" ${s}/>`;
const spr = (n, s) => img(n, DATOS.spr[n], s);
const pon3 = n => (x, y, k = 1) => g(x, y, k, spr(n));
async function cargaDibujos() {
  await Promise.all(Object.keys(DIB).map(async n => {
    const datos = 'data:image/webp;base64,' + DIB[n], prueba = async u => { const i = new Image(); i.src = u; await i.decode(); return u; };
    try { const b = atob(DIB[n]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); IMG[n] = await prueba(URL.createObjectURL(new Blob([u], { type: 'image/webp' }))); }
    catch { IMG[n] = datos; }
    DIB[n] = '';
  }));
}

// ---- Mente Arcoíris, el perrito blanco. Origen (0,0) = suelo, centro. Alto aprox. 270 ----
// Está armado por partes que nunca se cambian de imagen: solo se mueven (cola, orejas, patita, cabeza, ojos y boca).
function perrito({ saluda = false, detective = false } = {}) {
  const q = (n, cl) => `<g class="${cl || n}">${spr('perro_' + n)}</g>`;
  return `<g class="perro"><ellipse class="sombra" cx="0" cy="-4" rx="92" ry="15" fill="#2b1f4d" opacity=".2"/><g class="salta">${q('cola')}<g class="cuerpo">${spr(saluda ? 'perro_cuerpoS' : 'perro_cuerpo')}</g>
  <g class="cabeza">${q('orejaI')}${q('orejaD')}${spr('perro_cabeza')}<g class="mira">${q('ojos')}</g>${q('ojosF')}${q('boca')}${detective ? spr('perro_gorro') : ''}</g>${saluda ? q('brazo') : ''}</g></g>`;
}

// ---- objetos ----
const lupa = () => spr('lupa'), raton = () => spr('raton'), queso = () => spr('queso'), trampa = () => spr('trampa'), ratoCasa = () => spr('ratocasa'), medalla = i => spr('medalla' + i);
const nube = pon3('nube'), sol = pon3('sol'), pasto = pon3('pasto'), hongo = pon3('hongo'), pino = pon3('pino'), pelota = pon3('pelota');
const flor = (x, y, k = 1, col = 'rosa') => g(x, y, k, spr('flor_' + col));
const arbol = (x, y, k = 1, manz = true) => g(x, y, k, spr(manz ? 'arbol' : 'arbolS'));
const pajaro = (x, y, k = 1, col = 'azul') => g(x, y, k, spr('pajaro_' + col));
const mariposa = (x, y, k = 1, col = 'morada') => g(x, y, k, spr('mari_' + col));
const globo = (x, y, k = 1, i = 0) => g(x, y, k, spr('globo_' + i));

// ===== ACTIVIDAD 1: escenas de 600 x 450 =====
// Cada escena es una imagen completa más un recorte por cada diferencia. d(k) dice si esa diferencia está activa.
const escena = (nom, n) => {
  const E3 = DATOS.esc[nom], difs = {}; for (const k in E3) difs[k] = E3[k].z; // [centro, radio, centro en la otra imagen si el objeto se movió]
  return { nom, n, difs, dibuja: d => img('e_' + nom, [0, 0, 600, 450]) + Object.keys(E3).filter(d).map(k => img(`d_${nom}_${k}`, E3[k].i)).join('') };
};
const ESCENAS = [[escena('parque', 3), escena('playa', 3)], [escena('granja', 4), escena('mar', 4)], [escena('dormitorio', 5), escena('fiesta', 5)]];
function EST(x, y, R, q = R * .45, n = 5) { let s = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, h = i % 2 ? q : R; s += (i ? 'L' : 'M') + (x + h * Math.cos(a)).toFixed(1) + ' ' + (y + h * Math.sin(a)).toFixed(1); } return s + 'Z'; }
function POL(n, R, rot = -90) { return Array.from({ length: n }, (_, i) => { const a = (rot + i * 360 / n) * Math.PI / 180; return (i ? 'L' : 'M') + (R * Math.cos(a)).toFixed(1) + ' ' + (R * Math.sin(a)).toFixed(1); }).join('') + 'Z'; }


// ===== ACTIVIDAD 3: piezas (caben en un radio de 40) =====
const DIBUJO = { globo: () => g(0, -9, .86, spr('globo_5')), pelota: () => pelota(0, 0, 1.2), flor: () => g(0, -7, 1.35, spr('flor_rosa')), sol: () => g(0, 0, .68, spr('sol')), luna: () => spr('luna'), nube: () => g(0, 0, .56, spr('p_nube')) };
const COL = ['rojo', 'azul', 'amarillo', 'verde', 'naranja', 'morado', 'rosado'];
const pieza = q => { const [f, k] = q.split('-'); return k ? spr(`f_${f}_${k}`) : DIBUJO[f] ? DIBUJO[f]() : spr('p_' + f); };

// ===== ACTIVIDAD 4: salón de clases (1280 x 720). ob() = zona que se puede tocar =====
const OBJETOS = { ventana: 'ventana', reloj: 'reloj', pizarra: 'pizarra', estante: 'estante', oso: 'osito', globoT: 'globo terráqueo', carro: 'carrito', cubos: 'cubos', libros: 'libros', escritorio: 'escritorio', cuadernoR: 'cuaderno rojo', lapiz: 'lápiz amarillo', manzanaV: 'manzana verde', tacho: 'tacho verde', mesa: 'mesa', sillaR: 'silla roja', sillaA: 'silla azul', pelota: 'pelota', mochila: 'mochila', libroA: 'libro abierto', manzanaR: 'manzana roja', cuadernoA: 'cuaderno azul' };
const ob = id => { const [x, y, w, h] = DATOS.salon[id]; return `<g data-a="obj" data-v="${id}" class="ob" role="button" tabindex="0" aria-label="${OBJETOS[id]}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/></g>`; };
const salon = () => r(-900, -900, 3080, 900, 0, '#ffe6b0') + r(-900, 700, 3080, 900, 0, '#dfa066') + spr('g_salon') + Object.keys(OBJETOS).map(ob).join('');
