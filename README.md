# Mente Arcoíris

Juego educativo para fortalecer la concentración en niños de 5 años. Un perrito blanco guía con su voz cuatro actividades:

1. **Detectives de imágenes:** encontrar las diferencias (3 niveles).
2. **Encuentra el camino correcto:** laberintos con flechas (3 niveles).
3. **¿Qué figura sigue?:** completar secuencias (2 niveles).
4. **Escucha, observa y responde:** buscar objetos siguiendo instrucciones (2 niveles).

**Jugar:** https://deyvitaviles.github.io/mente-arcoiris/

Funciona en celular y computadora, desde el navegador y sin internet.

## Carpetas

- `index.html`: el juego completo en un solo archivo. GitHub Pages lo publica desde la rama `main`. No se edita a mano.
- `img/` y `manifest.webmanifest`: la portada que se ve al compartir el enlace y el ícono para instalar el juego en el celular.
- `fuente/src/`: el código (`juego.js`), los dibujos (`arte.js`), los estilos (`estilo.css`) y las frases del perrito (`lines.json`).
- `fuente/mp3/`: la voz grabada, un archivo por cada frase de `lines.json`.
- `fuente/font/`: la letra Fredoka y su licencia (SIL Open Font License).

## Generar el juego

Después de cambiar algo en `fuente/`, se vuelve a generar con Python 3, sin instalar nada más:

```
python3 fuente/build.py
```

Si cambia el texto de una frase en `lines.json`, también hay que volver a grabar su mp3.

Las voces se generaron con el modelo [Kokoro](https://github.com/hexgrad/kokoro) (licencia Apache 2.0).
