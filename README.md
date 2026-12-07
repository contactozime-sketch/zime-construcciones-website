# zime-construcciones-website

Sitio web de Zime Construcciones, hecho con [Astro](https://astro.build) y Tailwind CSS.

## Desarrollo

Requiere Node 22.23.4 o superior.

```sh
npm install
npm run dev     # servidor local
npm run build   # genera el sitio en dist/
```

## Dónde editar

- Datos de la empresa: `src/data/site.ts` (teléfono, WhatsApp y horario se muestran al capturarlos)
- Servicios: `src/content/servicios/`
- Formulario de cotización: copiar `.env.example` a `.env` y definir `PUBLIC_FORMSPREE_ID`
