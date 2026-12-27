# Mente Arcoíris

Juego educativo para fortalecer la concentración en niños de 5 años. Un perrito blanco guía con su voz cuatro actividades:

1. **Detectives de imágenes:** encontrar las diferencias (3 niveles).
2. **Encuentra el camino correcto:** laberintos con flechas (3 niveles).
3. **¿Qué figura sigue?:** completar secuencias (2 niveles).
4. **Escucha, observa y responde:** buscar objetos siguiendo instrucciones (2 niveles).

**Jugar:** https://deyvitaviles.github.io/mente-arcoiris/

**Diapositivas:** https://deyvitaviles.github.io/mente-arcoiris/diapositivas/

Funciona en celular y computadora, desde el navegador y sin internet.

## Carpetas

- `index.html`: el juego completo en un solo archivo. GitHub Pages lo publica desde la rama `main`. No se edita a mano.
- `img/` y `manifest.webmanifest`: la portada que se ve al compartir el enlace y el ícono para instalar el juego en el celular.
- `diapositivas/`: la presentación que explica cómo funciona el juego, con animaciones y notas para exponer. No depende del juego.
- `fuente/src/`: el código (`juego.js`), la colocación de los dibujos (`arte.js`), los estilos (`estilo.css`) y las frases del perrito (`lines.json`).
- `fuente/3d/`: los personajes, objetos y escenas modelados con Blender (Python), y `datos.json`, con las medidas de cada imagen y las zonas que se tocan.
- `fuente/img3d/`: las imágenes que salen de esos modelos, en WebP.
- `fuente/mp3/`: la voz grabada, un archivo por cada frase de `lines.json`.
- `fuente/font/`: la letra Fredoka y su licencia (SIL Open Font License).

## Generar el juego

Después de cambiar algo en `fuente/`, se vuelve a generar con Python 3, sin instalar nada más:

```
python3 fuente/build.py
```

Si cambia el texto de una frase en `lines.json`, también hay que volver a grabar su mp3.

## Cambiar un dibujo 3D

Hace falta Blender para Python (`pip install bpy`). Los programas trabajan en `/tmp/b3d`:

```
mkdir -p /tmp/b3d && cp fuente/3d/* /tmp/b3d/ && cd /tmp/b3d
python spr.py arbol raton        # objetos y perrito (sin nombres: todos)
python esc.py parque d 4         # una escena de diferencias
python gran.py salon f           # salón, paisajes y cuartos
python lab.py 0 1 2              # suelos de los laberintos
```

Con todas las imágenes hechas, `python3 fuente/3d/empaca.py /tmp/b3d` las convierte y anota sus medidas (usa Pillow y NumPy), y después se genera el juego.

La voz se generó con [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) (licencia Apache 2.0). No imita a ninguna persona real: se creó a partir de una descripción.
