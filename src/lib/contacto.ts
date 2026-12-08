// Estado de los canales de contacto, leído de src/data/site.ts (fuente única).
import { site } from '../data/site';
import { isPending } from './servicios';

export const hasPhone = !isPending(site.phone);
export const hasWhatsapp = !isPending(site.whatsapp);
export const telHref = hasPhone ? `tel:${site.phone.replace(/[^\d+]/g, '')}` : undefined;
export const addressText = site.address ? `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}` : null;

// Consulta del mapa: nombre del negocio (para abrir su perfil de Google) más la dirección o la localidad
export const mapQuery = `${site.name}, ${addressText ?? `${site.locality}, ${site.region}`}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
