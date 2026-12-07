// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';

// Casos reales publicados (borrador: false y sin ejemplo: true). Con menos de 3, /proyectos/ queda fuera del sitemap.
const dirCasos = './src/content/proyectos';
const casosReales = fs.existsSync(dirCasos)
  ? fs.readdirSync(dirCasos).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
      .map((f) => fs.readFileSync(`${dirCasos}/${f}`, 'utf8'))
      .filter((t) => /^borrador:\s*false/m.test(t) && !/^ejemplo:\s*true/m.test(t)).length
  : 0;

export default defineConfig({
  site: 'https://zimeconstrucciones.com.mx',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => casosReales >= 3 || !/\/proyectos\/$/.test(page) })],
  vite: { plugins: [tailwindcss()] },
});
