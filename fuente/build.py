# Genera sitio-web/index.html a partir de src/, mp3/ y font/.
# Uso: python3 fuente/build.py
import json,base64,os
AQUI=os.path.dirname(os.path.abspath(__file__))
SALIDA=os.path.join(AQUI,'..','sitio-web','index.html')
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
R=lambda f:open(os.path.join(AQUI,'src',f),encoding='utf-8').read()
F=json.loads(R('lines.json'));V={k:b(os.path.join(AQUI,'mp3',k+'.mp3')) for k in F}
h=f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<title>Mente Arcoíris</title>
<meta name="claude:search" content="Juego educativo infantil para fortalecer la concentración en niños de 5 años. Un perrito blanco con voz guía cuatro actividades: encontrar diferencias entre dos imágenes, llevar a un ratoncito por un laberinto con flechas, completar secuencias arrastrando figuras y buscar objetos en un salón de clases siguiendo instrucciones. Dibujos animados de colores con arcoíris.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
@font-face{{font-family:Fredoka;font-weight:300 700;src:url(data:font/woff2;base64,{b(os.path.join(AQUI,'font','fredoka-latin-wght-normal.woff2'))}) format("woff2")}}
{R('estilo.css')}#s .tit tspan{{fill:inherit}}
</style></head><body>
<div id="marco"><svg id="s" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" aria-label="Mente Arcoíris"></svg><div id="telon"><i style="background:#f0443e"></i><i style="background:#ff9a2e"></i><i style="background:#ffd93b"></i><i style="background:#43bf5b"></i><i style="background:#3d9bf0"></i><i style="background:#9257d6"></i></div></div>
<script>
// Frases del perrito (texto) y su voz grabada (mp3 en base64)
const FRASES = {json.dumps(F,ensure_ascii=False,indent=1)};
const VOZ = {json.dumps(V,indent=1)};
</script>
<script>
{R('arte.js')}
{R('juego.js')}
</script></body></html>'''
h=h.replace('#s .tit tspan{fill:inherit}','')
open(SALIDA,'w',encoding='utf-8',newline='\n').write(h);print(len(h))
