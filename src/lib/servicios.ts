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

export const areasDeServicios = [
  {
    nombre: 'Obra Civil e Infraestructura',
    descripcion: 'Preparación de terreno, urbanización, pavimentos y mantenimiento de infraestructura.',
    slugs: [
      'pavimentos-de-concreto',
      'terracerias',
      'mantenimientos',
      'obra-civil',
      'pintura-vial',
    ],
  },
  {
    nombre: 'Construcción Industrial',
    descripcion: 'Soluciones para naves, bodegas, talleres y recintos industriales.',
    slugs: [
      'naves-industriales',
      'estructura-metalica',
      'laminacion',
      'pintura-vial',
      'pisos-epoxicos',
      'instalaciones-electricas',
    ],
  },
  {
    nombre: 'Sector Salud',
    descripcion: 'Construcción, remodelación y equipamiento de clínicas y espacios de atención médica.',
    slugs: [
      'sector-salud',
      'diseno-arquitectonico',
      'obra-civil',
      'remodelaciones',
      'acabados',
      'pisos',
      'plomeria',
      'instalaciones-electricas',
      'canceleria-de-cristal-templado',
    ],
  },
  {
    nombre: 'Mantenimiento Preventivo Residencial',
    descripcion: 'Cuidado, prevención y rehabilitación de casas, departamentos y locales residenciales.',
    slugs: [
      'mantenimiento-preventivo',
      'mantenimiento-correctivo',
      'diseno-arquitectonico',
      'remodelaciones',
      'acabados',
      'plomeria',
      'carpinteria',
      'pisos',
      'obra-civil',
      'herreria',
      'pintura',
      'tablaroca',
      'impermeabilizacion',
    ],
  },
  {
    nombre: 'Construcción y Remodelación Residencial',
    descripcion: 'Servicios integrales para diseñar, ampliar, remodelar y terminar viviendas y locales.',
    slugs: [
      'diseno-arquitectonico',
      'remodelaciones',
      'acabados',
      'pisos',
      'carpinteria',
      'herreria',
      'pintura',
      'tablaroca',
      'canceleria-de-cristal-templado',
    ],
  },
] as const;
