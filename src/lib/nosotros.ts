// Fotos de /nosotros/: src/assets/images/nosotros/<nombre>.(jpg|png|webp|avif)
//  - hero.jpg          → fondo del hero y imagen Open Graph
//  - quienes-somos.jpg → foto de "Quiénes somos"
//  - equipo-1.jpg … equipo-3.jpg → fotos del equipo (solo con autorización)
const imgs = import.meta.glob<ImageMetadata>('/src/assets/images/nosotros/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });
export const fotoNosotros = (nombre: string): ImageMetadata | undefined =>
  Object.entries(imgs).find(([p]) => p.split('/').pop()!.replace(/\.[^.]+$/, '') === nombre)?.[1];
