import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    nombre: z.string(),
    h1: z.string().optional(),
    orden: z.number(),
    title: z.string().max(60),
    metaDescription: z.string().max(160),
    descripcionCorta: z.string(),
    keywordPrincipal: z.string(),
    keywordsSecundarias: z.array(z.string()).default([]),
    incluye: z.array(z.string()).default([]),
    tiposDeProyecto: z.array(z.string()).default([]),
    beneficios: z.array(z.string()).default([]),
    encabezados: z.object({ incluye: z.string(), tipos: z.string(), beneficios: z.string() }).optional(),
    ctaTitulo: z.string().optional(),
    ctaTexto: z.string().optional(),
    ctaBoton: z.string().optional(),
    relacionados: z.array(z.string()).default([]), // slugs de otros servicios
    // Plantilla visual de servicio (todo opcional; la foto principal es src/assets/images/servicios/<slug>.jpg)
    imagenAlt: z.string().optional(),
    imagenPosicion: z.string().optional(), // encuadre de la foto principal (object-position), p. ej. "50% 70%"; por defecto "50% 35%"
    datosClave: z.array(z.object({ etiqueta: z.string(), valor: z.string() })).default([]), // tira bajo el H1
    fichaTecnica: z.array(z.object({ etiqueta: z.string(), valor: z.string() })).default([]),
    proceso: z.array(z.object({ titulo: z.string(), texto: z.string() })).default([]),
    galeria: z.array(z.object({ archivo: z.string(), alt: z.string() })).default([]), // archivos en src/assets/images/servicios/
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    borrador: z.boolean().default(true),
  }),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    // Obligatorios para publicar un caso
    tipo: z.string(),                 // tipo de proyecto. H1 = "<tipo> en <municipio>"
    servicio: z.string(),             // slug del servicio principal
    municipio: z.string(),
    estado: z.string(),
    problema: z.string(),
    solucion: z.string(),             // qué se hizo
    resultado: z.string(),
    fecha: z.coerce.date(),           // fecha de ejecución
    portada: z.object({ archivo: z.string(), alt: z.string() }), // src/assets/images/proyectos/<slug>/<archivo>
    // Opcionales (si faltan, la ficha muestra [dato pendiente])
    alcance: z.string().optional(),
    superficie: z.string().optional(),
    periodo: z.string().optional(),
    clienteTipo: z.string().optional(),
    galeria: z.array(z.object({ archivo: z.string(), alt: z.string() })).default([]),
    relacionados: z.array(z.string()).default([]), // slugs de otros casos (si no hay, se eligen solos)
    title: z.string().max(60).optional(),           // por defecto: "<tipo> en <municipio> | Zime"
    metaDescription: z.string().max(160).optional(),
    // Control de publicación
    ejemplo: z.boolean().default(false), // datos ficticios: solo existen en desarrollo
    borrador: z.boolean().default(true),
  }),
});

export const collections = { servicios, proyectos };
