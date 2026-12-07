// Fotos de /contacto/ y /cotizar/: src/assets/images/contacto/hero.(jpg|png|webp|avif)
const imgs = import.meta.glob<ImageMetadata>('/src/assets/images/contacto/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });
export const fotoContacto = (nombre: string): ImageMetadata | undefined =>
  Object.entries(imgs).find(([p]) => p.split('/').pop()!.replace(/\.[^.]+$/, '') === nombre)?.[1];
