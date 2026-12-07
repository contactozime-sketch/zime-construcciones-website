// Fuente única de datos de la empresa (NAP). Debe coincidir exactamente con
// Google Business Profile y directorios. Completar los [dato pendiente].
export const site = {
  name: 'Zime Construcciones',
  legalName: '[dato pendiente]',
  url: 'https://zimeconstrucciones.com.mx',
  email: 'contacto@zimeconstrucciones.com.mx',
  phone: '[dato pendiente]',
  whatsapp: '[dato pendiente]', // formato 52XXXXXXXXXX
  address: {
    street: 'Calle Dolores s/n, local 10, Visitación', city: 'Melchor Ocampo', state: 'Estado de México', postalCode: '54890',
  } as null | {
    street: string; city: string; state: string; postalCode: string;
  }, // null = sin dirección pública
  areaServed: ['Melchor Ocampo', 'Estado de México', 'México'], // sede y cobertura
  locality: 'Melchor Ocampo',
  region: 'Estado de México',
  horario: '[dato pendiente]', // horario de atención
  avisoPrivacidad: false, // true al publicar el texto (renombrar src/pages/_aviso-de-privacidad.astro)
  social: [] as string[],
  foundingYear: null as null | number, // [dato pendiente]
};

export const whatsappLink = (text = 'Hola, quiero solicitar una cotización.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
