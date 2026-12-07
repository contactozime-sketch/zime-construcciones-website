// Contenido de /nosotros/. Los [dato pendiente] se reemplazan con datos reales; no inventar cifras.
export const nosotros = {
  title: 'Sobre Zime Construcciones | Constructora en Melchor Ocampo',
  description: 'Quiénes somos, cómo trabajamos y con qué experiencia. Constructora con sede en Melchor Ocampo.',
  h1: 'Zime Construcciones, constructora en Melchor Ocampo',
  // Primer párrafo actual (declaración destacada)
  intro: 'Zime Construcciones es una empresa mexicana de construcción e infraestructura con sede en Melchor Ocampo, Estado de México. Atiende proyectos en el Estado de México y en toda la república. Ejecuta pavimentos de concreto, terracerías, estructura metálica, mantenimientos, obra civil, laminación y pintura vial.',
  // Subtítulo del hero: primeras dos frases del párrafo anterior
  lead: 'Empresa mexicana de construcción e infraestructura con sede en Melchor Ocampo, Estado de México. Atiende proyectos en el Estado de México y en toda la república.',
  // Alt de las fotos: completar al agregarlas (descripción real de la imagen)
  alt: {
    hero: 'Obra ejecutada por Zime Construcciones',
    quienes: 'Obra ejecutada por Zime Construcciones',
  },
  // Del párrafo [dato pendiente: experiencia, año de fundación, quién la dirige, formación o experiencia del equipo, tipo de clientes ...]
  quienes: [
    { etiqueta: 'Experiencia en el Estado de México', valor: '[dato pendiente]' },
    { etiqueta: 'Año de fundación', valor: '[dato pendiente]' },
    { etiqueta: 'Quién la dirige', valor: '[dato pendiente]' },
    { etiqueta: 'Formación o experiencia del equipo', valor: '[dato pendiente]' },
    { etiqueta: 'Tipo de clientes atendidos', valor: '[dato pendiente]' },
  ],
  // Principios: mismos textos que "Cómo trabajamos en obra" de la página principal
  principios: [
    { titulo: 'Un responsable por obra', texto: 'Una persona responde por la obra de principio a fin. No tiene que repetir su proyecto a cada área.' },
    { titulo: 'Alcance por escrito', texto: 'Antes de empezar, usted recibe qué se va a hacer, con qué materiales y qué queda fuera. Los cambios se acuerdan antes de ejecutarse, no después.' },
    { titulo: 'Revisiones durante la ejecución', texto: 'Se verifican niveles, compactación y acabados durante la ejecución, no solo al final.' },
  ],
  principiosCierre: 'Si algo cambia en el camino, usted lo sabe antes de que se ejecute.',
  equipoNota: '[dato pendiente: personas clave, con foto y cargo, solo con autorización]',
  equipo: [1, 2, 3].map((n) => ({ nombre: '[Nombre]', cargo: '[cargo]', foto: `equipo-${n}` })),
  cobertura: {
    sede: 'Melchor Ocampo, Estado de México',
    zonas: ['Estado de México', 'Toda la república'],
    zonasPendiente: '[dato pendiente: estados y zonas de atención]',
  },
  datos: [
    { value: '+5', label: 'años de experiencia', icon: 'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4' },
    { value: '+10', label: 'proyectos realizados', icon: 'M4 20V9l8-5 8 5v11M9 20v-6h6v6' },
    { value: '', pendiente: true, label: 'estados atendidos', icon: 'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z' },
    { value: 'B2B', label: 'empresas e instituciones', icon: 'M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 10h2m4 0h2' },
  ],
};
