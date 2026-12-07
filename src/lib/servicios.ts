// Fotos de servicio: src/assets/images/servicios/
//  - foto principal: <slug>.(jpg|png|webp)   ej. estructura-metalica.jpg
//  - galería: cualquier nombre, referenciado en `galeria.archivo` del .md
const imgs = import.meta.glob<ImageMetadata>('/src/assets/images/servicios/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' });

/** Busca por nombre completo (con extensión) o por slug (sin extensión). */
export const imagenDe = (nombre: string): ImageMetadata | undefined =>
  Object.entries(imgs).find(([p]) => {
    const f = p.split('/').pop()!;
    return f === nombre || f.replace(/\.[^.]+$/, '') === nombre;
  })?.[1];

export const isPending = (v?: string | null) => !v || v.trim().startsWith('[');
