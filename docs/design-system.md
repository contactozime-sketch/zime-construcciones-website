# Sistema de diseño — Zime Construcciones

Fuente de verdad de los tokens: bloque `@theme` en `src/styles/global.css` (Tailwind v4 no usa `tailwind.config`).

## Dirección
Grafito azulado + ámbar de señalización + concreto cálido. Tipografía condensada de rotulación industrial para títulos y una sans técnica para lectura. Radios chicos (2–8 px) y bordes marcados, como pieza metálica; cuadrícula de plano como textura.

## Logo
Original en `media-src/logo-zime-original.jpg` (el anterior, en `media-src/logo-anterior.webp`). Versiones: `logo.webp` (completo con lema, pie de página sobre blanco), `logo-barra-oscuro.webp` y `logo-barra-amarillo.webp` (barra, sin lema), `public/favicon.*`, `public/images/logo-zime.png` y `og-default.jpg`. Pendiente: pedir al diseñador el archivo vectorial (SVG).
Colores del logo: azul marino `#0f1e3d`, naranja `#f57f11`, ámbar `#f9b040` (la paleta del sitio aún no se ha alineado).

## Tokens
| Token | Valor | Uso |
|---|---|---|
| `surface-dark` | `#14181d` | Fondos oscuros (hero, proceso, contacto, footer) |
| `surface-raised` | `#1d242b` | Tarjetas sobre oscuro |
| `surface` | `#f7f4ee` | Secciones de contenido |
| `surface-alt` | `#e6e3dc` | Fondos alternos (concreto) |
| `brand-primary` / `-hover` | `#f2a93b` / `#ffbe5c` | Botón principal y acentos **sobre oscuro** |
| `brand-strong` | `#8f5a00` | Ámbar como texto/icono **sobre claro** |
| `text` / `text-muted` | `#14181d` / `#4a545d` | Texto sobre claro |
| `text-on-dark` / `text-muted-on-dark` | `#f7f4ee` / `#b9c0c6` | Texto sobre oscuro |
| `border-steel` / `border-soft` / `border-on-dark` | `#5e6b76` / `#d3cfc6` / `#2d3640` | Bordes |
| `success` `warning` `danger` `info` (+ `-bg`) | ver `global.css` | Estados de formulario y alertas |
| `whatsapp` | `#25d366` | Solo botón flotante |

Por qué dos ámbares: `#f2a93b` tiene 8.9:1 sobre carbón pero falla como texto sobre claro; `#8f5a00` cumple AA ahí (5.3:1).

**Tipografía.** Display: Big Shoulders Display 700/800. Texto: IBM Plex Sans 400/600. Alojadas con `@fontsource` (latin), `font-display: swap`.

| Rol | Tamaño | Interlineado | Peso | Tracking |
|---|---|---|---|---|
| H1 | `clamp(2.5rem, 8vw, 5rem)` | 0.95 | 800 | 0.005em, mayúsculas |
| H2 | `clamp(2rem, 5vw, 3.25rem)` | 1 | 800 | 0.01em, mayúsculas |
| H3 | 1.5rem | 1.1 | 700 | 0.02em, mayúsculas |
| Cuerpo | 1rem | 1.65 | 400 | normal |
| Etiqueta (`.eyebrow`) | 0.75rem | 1.2 | 600 | 0.2em, mayúsculas |
| Botón (`.btn`) | 0.875rem | 1.2 | 600 | 0.08em, mayúsculas |

**Espaciado, radios, sombras, breakpoints.** Escala de 4 px de Tailwind; secciones `py-16 / sm:py-24`; contenedor `max-w-6xl`. Radios `sm 2 / md 4 / lg 8`. Sombras `card` y `lift`. Breakpoints: 640, 768, 1024, 1440 (mobile-first).

## Contraste (WCAG AA: 4.5:1 texto, 3:1 UI)
| Par (texto / fondo) | Ratio | AA texto (4.5) | AA UI (3) |
|---|---|---|---|
| Texto principal / surface (`#14181d` / `#f7f4ee`) | 16.24:1 | Pasa | Pasa |
| Texto principal / surface-white (`#14181d` / `#ffffff`) | 17.82:1 | Pasa | Pasa |
| Texto principal / surface-alt (`#14181d` / `#e6e3dc`) | 13.91:1 | Pasa | Pasa |
| text-muted / surface (`#4a545d` / `#f7f4ee`) | 7.04:1 | Pasa | Pasa |
| text-muted / surface-alt (`#4a545d` / `#e6e3dc`) | 6.03:1 | Pasa | Pasa |
| text-muted / white (`#4a545d` / `#ffffff`) | 7.73:1 | Pasa | Pasa |
| text-on-dark / surface-dark (`#f7f4ee` / `#14181d`) | 16.24:1 | Pasa | Pasa |
| text-muted-on-dark / surface-dark (`#b9c0c6` / `#14181d`) | 9.69:1 | Pasa | Pasa |
| text-muted-on-dark / surface-raised (`#b9c0c6` / `#1d242b`) | 8.52:1 | Pasa | Pasa |
| brand-primary / surface-dark (`#f2a93b` / `#14181d`) | 8.92:1 | Pasa | Pasa |
| brand-primary / surface-raised (`#f2a93b` / `#1d242b`) | 7.85:1 | Pasa | Pasa |
| brand-strong / surface (`#8f5a00` / `#f7f4ee`) | 5.27:1 | Pasa | Pasa |
| brand-strong / surface-alt (`#8f5a00` / `#e6e3dc`) | 4.51:1 | Pasa | Pasa |
| brand-strong / white (`#8f5a00` / `#ffffff`) | 5.78:1 | Pasa | Pasa |
| Botón primario: surface-dark / brand-primary (`#14181d` / `#f2a93b`) | 8.92:1 | Pasa | Pasa |
| Botón primario hover: surface-dark / brand-primary-hover (`#14181d` / `#ffbe5c`) | 10.84:1 | Pasa | Pasa |
| Botón oscuro: text-on-dark / surface-dark (`#f7f4ee` / `#14181d`) | 16.24:1 | Pasa | Pasa |
| success / success-bg (`#1b7041` / `#e5f3ea`) | 5.33:1 | Pasa | Pasa |
| warning / warning-bg (`#8f5a00` / `#fbf0da`) | 5.12:1 | Pasa | Pasa |
| danger / danger-bg (`#b3261e` / `#fbe8e6`) | 5.54:1 | Pasa | Pasa |
| info / info-bg (`#1f5f8b` / `#e4f0f8`) | 5.91:1 | Pasa | Pasa |
| danger / surface (error en form) (`#b3261e` / `#f7f4ee`) | 5.95:1 | Pasa | Pasa |
| success / surface (`#1b7041` / `#f7f4ee`) | 5.56:1 | Pasa | Pasa |
| border-steel / surface (UI 3:1) (`#5e6b76` / `#f7f4ee`) | 4.98:1 | Pasa | Pasa |
| WhatsApp: surface-dark / whatsapp (`#14181d` / `#25d366`) | 8.99:1 | Pasa | Pasa |
| Overlay hero peor caso: blanco / (carbón 75% sobre blanco) (`#f7f4ee` / `#4c4f52`) | 7.51:1 | Pasa | Pasa |

## Lista de verificación antes de publicar

**Accesibilidad**
- [ ] Recorrer todo con teclado: orden lógico, foco visible, menú móvil se cierra con Esc.
- [ ] Probar con `prefers-reduced-motion` activo (sin video, sin animaciones).
- [ ] Imágenes de obra con alt descriptivo; decorativas con `alt=""`.
- [ ] Lector de pantalla en el formulario: errores anunciados, `aria-live` del estado.
- [ ] Áreas táctiles ≥ 44 px en 375 px.

**Rendimiento (móvil)**
- [ ] Lighthouse móvil: LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- [ ] Poster optimizado (WebP/JPG, < 150 KB). Video MP4/WebM < 4 MB escritorio, ~1.5 MB móvil (`hero-mobile.*`).
- [ ] Fotos de obra en WebP/AVIF con `width`/`height` y `loading="lazy"` bajo el pliegue.
- [ ] Verificar que el video no se descarga con ahorro de datos ni en redes 2G/3G.

**SEO técnico**
- [ ] Un solo H1 por página; encabezados, URLs, `title` y `metaDescription` sin cambios.
- [ ] `sitemap-index.xml` y `robots.txt` correctos; canonical y Open Graph.
- [ ] JSON-LD `Organization`; agregar `LocalBusiness` al tener dirección pública.
- [ ] NAP idéntico al de Google Business Profile.

**Imágenes y licencias**
- [ ] Fotos de Pavimentos de concreto (`pavimentos-de-concreto*.jpg`): confirmar autoría y revisar privacidad: aparecen trabajadores con el rostro parcialmente visible (galería 3), conos y rotulación de terceros (galería 4). Pedir autorización o difuminar.
- [ ] Fotos de Terracerías (`terracerias*.jpg`): confirmar autoría. Placas de dos camiones ya pixeladas en `terracerias.jpg`. Al fondo hay un anuncio espectacular y un camión de terceros; en galería se ven marcas de maquinaria (CAT, CASE).
- [ ] Fotos de Obra civil (`obra-civil*.jpg`): confirmar autoría y permiso del cliente (se ve su planta industrial al fondo; un cono con rotulación de terceros en la galería 5).
- [ ] Fotos de Laminación (`laminacion*.jpg`): confirmar autoría y permiso del cliente (se ven sus naves y alrededores; marca Genie en un elevador, galería 3).
- [ ] Fotos de Estructura metálica (`estructura-metalica*.jpg`): confirmar autoría y permiso del cliente. En la principal se reconoce el rostro de dos trabajadores: pedir autorización o difuminar. Visibles: marca Genie (galería 1), logotipo en la ropa de una persona (galería 3) y texto escrito en un cono (galería 2). La foto anterior quedó en `media-src/`.
- [ ] Confirmar la licencia o autoría de `src/assets/images/servicios/pintura-vial.jpg` (no traen metadatos). Si no son fotos propias o con licencia comercial, sustituir por fotos de obra de Zime.
- [ ] Texto alternativo en `imagenAlt` y `galeria[].alt` de cada servicio con foto.

**Cancelería de cristal templado y azotea**
- [ ] Más fotos de cancelería (hoy hay una; la galería muestra 3 marcadores). Confirmar autoría y permiso.
- [ ] Fotos de azotea sin clasificar en `media-src/azotea-por-clasificar/` (se desconoce qué trabajo fue; no publicadas).

**Pisos epóxicos**
- [ ] Confirmar autoría y permiso del cliente: se ven sus instalaciones, rótulos y marcas de maquinaria; hay rostros parcialmente visibles (principal y galería 5). Una séptima foto con un trazo verde no se publicó.

**Mantenimientos**
- [ ] Confirmar autoría y permiso de las fotos. `mantenimientos-galeria-2.jpg` es de muy baja resolución (240×320): sustituir por el original.

**Casos de proyecto**
- [ ] Borrar `src/content/proyectos/ejemplo-nave-industrial.md` y la carpeta `src/assets/images/proyectos/ejemplo-nave-industrial/` (datos ficticios; en producción ya se excluyen solos).
- [ ] Cada caso real: `borrador: false`, foto `portada` con alt descriptivo, y revisar cada foto: sin personas identificables, logotipos de terceros ni placas de vehículos.
- [ ] `/proyectos/` se indexa solo con 3 o más casos reales (si no, `noindex` y fuera del sitemap).

**Contenido pendiente**
- [ ] Teléfono, WhatsApp y dirección en `src/data/site.ts` (activa tel:, wa.me y mapa).
- [ ] `PUBLIC_FORMSPREE_ID` en `.env` y prueba de envío real.
- [ ] Testimonios reales, casos de proyecto con foto, video/poster del hero.
- [ ] `/aviso-de-privacidad/` con el texto real (la casilla del formulario enlaza a esa página).
- [ ] Probar el envío real del formulario (hasta ahora solo con Formspree simulado) y revisar que el correo llegue a `contacto@zimeconstrucciones.com.mx`.
- [ ] Con el ID de Formspree configurado y sin teléfono/WhatsApp, verificar que las tarjetas «Llamar» y «WhatsApp» sigan mostrando el marcador y no un enlace.
- [x] Imagen Open Graph por defecto (`/images/og-default.jpg`, 1200×630): generada con el logo nuevo.
- [ ] Quitar los `[dato pendiente]` visibles.
