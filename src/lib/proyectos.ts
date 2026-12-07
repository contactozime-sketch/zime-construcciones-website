// Casos de proyecto: helpers de datos, fotos y SEO. Un caso = 1 archivo .md + 1 carpeta de fotos.
//   src/content/proyectos/<slug>.md
//   src/assets/images/proyectos/<slug>/<portada y galería>.jpg
import { getCollection, type CollectionEntry } from 'astro:content';

export type Proyecto = CollectionEntry<'proyectos'>;
/** Con menos casos reales que esto, el índice se queda en noindex y fuera del sitemap. */
export const MIN_CASOS_INDEXABLE = 3;

const imgs = import.meta.glob<ImageMetadata>('/src/assets/images/proyectos/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });
export const fotoProyecto = (slug: string, archivo: string): ImageMetadata | undefined =>
  Object.entries(imgs).find(([p]) => p.endsWith(`/proyectos/${slug}/${archivo}`))?.[1];
/** Foto suelta de la carpeta raíz (p. ej. hero.jpg del índice). */
export const fotoIndice = (nombre: string): ImageMetadata | undefined =>
  Object.entries(imgs).find(([p]) => new RegExp(`/proyectos/${nombre}\\.[a-z]+$`).test(p))?.[1];

/** Casos publicados, más recientes primero. Los ficticios (ejemplo) solo existen en desarrollo. */
export async function getProyectos(): Promise<Proyecto[]> {
  const all = await getCollection('proyectos', (p) => !p.data.borrador && (!p.data.ejemplo || import.meta.env.DEV));
  return all.sort((a, b) => +b.data.fecha - +a.data.fecha);
}
export const esIndexable = (casos: Proyecto[]) => casos.filter((p) => !p.data.ejemplo).length >= MIN_CASOS_INDEXABLE;

export const tituloCaso = (p: Proyecto) => `${p.data.tipo} en ${p.data.municipio}`;
export const metaTitle = (p: Proyecto) => p.data.title ?? `${tituloCaso(p)} | Zime`;

const clip = (t: string, max: number) => {
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[.,;:\s]+$/, '') + '…';
};
export const metaDescription = (p: Proyecto) => {
  if (p.data.metaDescription) return p.data.metaDescription;
  const queSeHizo = p.data.solucion.trim().split(/(?<=[.!?])\s/)[0];
  return clip(`${queSeHizo} Obra en ${p.data.municipio}, ${p.data.estado}.`, 160);
};
export const parrafos = (t: string) => t.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);

/** Casos relacionados: primero los indicados, luego del mismo servicio, luego los más recientes. */
export function relacionadosDe(p: Proyecto, todos: Proyecto[], n = 2): Proyecto[] {
  const otros = todos.filter((o) => o.id !== p.id);
  const elegidos = p.data.relacionados.map((id) => otros.find((o) => o.id === id)).filter((x): x is Proyecto => Boolean(x));
  const resto = [...otros.filter((o) => o.data.servicio === p.data.servicio), ...otros].filter((o) => !elegidos.includes(o));
  return [...new Set([...elegidos, ...resto])].slice(0, n);
}
