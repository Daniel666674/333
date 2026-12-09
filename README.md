# Sergio Deko — 333 (landing del EP)

Sitio estático (HTML + CSS + un poco de JS), sin dependencias ni build. Abre `index.html` en el navegador.

## Estructura

```
index.html            Contenido y estructura
css/style.css         Estilos (escritorio = réplica del mockup, móvil = una columna)
js/countdown.js       Cuenta regresiva en vivo
assets/img/           Fondo ilustrado, "333", foto y corona (extraídos del mockup)
assets/fonts/         Inter, Michroma, Arimo (autoalojadas)
```

## Lo que normalmente se edita

- **Fecha de lanzamiento**: en `index.html`, atributo `data-release` del bloque `.countdown`
  (formato ISO con zona horaria, ej. `2026-12-13T12:00:00-06:00`). Es un valor de ejemplo.
- **Links de plataformas y redes**: YouTube, Spotify, Instagram, TikTok y Facebook ya apuntan a las cuentas reales. Faltan Apple Music, Amazon Music y TIDAL (`href="#"` en el bloque "Disponible en" de `index.html`).
- **Páginas**: `index.html` (inicio), `el-ep.html`, `tracklist.html`, `acerca-de.html` y `contacto.html`. Comparten el mismo menú; si cambias un enlace del menú o de las redes, repítelo en las cinco.
- **Pendientes de contenido**: correo real en `contacto.html` (ahora `correo@ejemplo.com`) y biografía en `acerca-de.html`.
- **Botón "Escuchar ahora"**: apunta a `#disponible`; cámbialo al link principal del EP.
- **Textos / tracklist**: directamente en `index.html`.

## Cómo está construido el diseño

- En pantallas ≥ 1180 px cada elemento se posiciona con las coordenadas exactas del mockup (1672 × 941)
  y todo escala de forma fluida con el ancho de la ventana (`--u` en el CSS = 1 px del mockup).
- Debajo de 1180 px el contenido se reacomoda en una sola columna.
- El fondo ilustrado (`plate.jpg`) es el arte del mockup con el texto y los elementos de interfaz
  removidos; todo el texto, botones, íconos y el contador son HTML real.
