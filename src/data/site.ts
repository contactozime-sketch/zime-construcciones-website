// Fuente única de datos de la empresa (NAP). Debe coincidir exactamente con
// Google Business Profile y directorios. Completar los [dato pendiente].
export const site = {
  name: 'Zime Construcciones',
  legalName: '[dato pendiente]',
  url: 'https://zimeconstrucciones.com.mx',
  email: 'contacto@zimeconstrucciones.com.mx',
  phone: '55 4571 5557',
  whatsapp: '525545715557', // formato 52XXXXXXXXXX
  address: null as null | {
    street: string; city: string; state: string; postalCode: string;
  }, // null = sin dirección pública
  areaServed: ['México'], // cobertura nacional
  locality: 'México',
  region: 'República Mexicana',
  horario: '[dato pendiente]', // horario de atención
  avisoPrivacidad: false, // true al publicar el texto (renombrar src/pages/_aviso-de-privacidad.astro)
  social: [] as string[],
  foundingYear: null as null | number, // [dato pendiente]
};

export const whatsappLink = (text = 'Hola, quiero solicitar una cotización.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
