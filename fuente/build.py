# Genera index.html a partir de src/, mp3/ y font/.
# Uso: python3 fuente/build.py
import json,base64,os,glob
AQUI=os.path.dirname(os.path.abspath(__file__))
RAIZ=os.path.join(AQUI,'..')
SALIDA=os.path.join(RAIZ,'index.html')
SITIO='https://deyvitaviles.github.io/mente-arcoiris/'
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
R=lambda f:open(os.path.join(AQUI,'src',f),encoding='utf-8').read()
F=json.loads(R('lines.json'));V={k:b(os.path.join(AQUI,'mp3',k+'.mp3')) for k in F}
I={os.path.basename(f)[:-5]:b(f) for f in sorted(glob.glob(os.path.join(AQUI,'img3d','*.webp')))}
h=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<title>Mente Arcoíris</title>
<meta name="description" content="Juego educativo infantil para fortalecer la concentración en niños de 5 años. Un perrito blanco con voz guía cuatro actividades: encontrar diferencias entre dos imágenes, llevar a un ratoncito por un laberinto con flechas, completar secuencias arrastrando figuras y buscar objetos en un salón de clases siguiendo instrucciones. Dibujos animados de colores con arcoíris.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#4db8ff">
<meta property="og:type" content="website">
<meta property="og:title" content="Mente Arcoíris">
<meta property="og:description" content="Juegos para fortalecer la concentración en niños de 5 años.">
<meta property="og:url" content="{SITIO}">
<meta property="og:image" content="{SITIO}img/portada.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/png;base64,{b(os.path.join(RAIZ,'img','icono-64.png'))}">
<style>
@font-face{{font-family:Fredoka;font-weight:300 700;src:url(data:font/woff2;base64,{b(os.path.join(AQUI,'font','fredoka-latin-wght-normal.woff2'))}) format("woff2")}}
{R('estilo.css')}#s .tit tspan{{fill:inherit}}
</style></head><body>
<div id="carga"><div>{''.join(f'<i style="background:{k};animation-delay:-{i*.12:.2f}s"></i>' for i,k in enumerate(['#f0443e','#ff9a2e','#ffd93b','#43bf5b','#3d9bf0','#9257d6']))}</div>Cargando…</div>
<svg id="tonos" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="brilloSol"><stop offset="0" stop-color="#fff6c0" stop-opacity=".95"/><stop offset=".45" stop-color="#fff0a0" stop-opacity=".45"/><stop offset="1" stop-color="#fff0a0" stop-opacity="0"/></radialGradient></defs></svg>
<div id="marco"><svg id="s" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" aria-label="Mente Arcoíris"></svg><div id="telon"><i style="background:#f0443e"></i><i style="background:#ff9a2e"></i><i style="background:#ffd93b"></i><i style="background:#43bf5b"></i><i style="background:#3d9bf0"></i><i style="background:#9257d6"></i></div></div>
<script>
// Frases del perrito (texto) y su voz grabada (mp3 en base64)
const FRASES = {json.dumps(F,ensure_ascii=False,indent=1)};
const VOZ = {json.dumps(V,indent=1)};
// Dibujos 3D: medidas y zonas (DATOS) e imágenes webp en base64 (DIB)
const DATOS = {open(os.path.join(AQUI,'3d','datos.json')).read()};
const DIB = {json.dumps(I,indent=1)};
</script>
<script>
{R('arte.js')}
{R('juego.js')}
if (location.protocol === 'https:' && location.hostname.endsWith('github.io')) document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="img/icono-192.png">');
</script></body></html>'''
h=h.replace('#s .tit tspan{fill:inherit}','')
open(SALIDA,'w',encoding='utf-8',newline='\n').write(h);print(len(h))
