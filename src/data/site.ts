/**
 * Datos del negocio: una sola fuente para la página, el JSON-LD y el pie.
 * Proyecto de portfolio: Blue Eagle es ficticio y todos los datos de contacto son de ejemplo.
 */

const shopBase = 'https://tienda.blueeagle.example';

export const site = {
  name: 'Blue Eagle',
  legalName: 'Blue Eagle Fitness, S.L. (ficticio)',
  /** Dominio de producción (Vercel). Correo y tienda siguen en .example: son ficticios. */
  url: 'https://blue-eagle-chi.vercel.app',
  title: 'Blue Eagle · Gimnasio premium en Valencia',
  description:
    'Gimnasio de bodybuilding en Valencia: equipamiento premium, sala posing y trato cercano. Abierto de 6:30 a 22:30. Sin matrícula, desde 34,90 €/mes.',
  locale: 'es_ES',
  themeColor: '#070b14',

  address: {
    street: 'Calle de Ejemplo, 1',
    locality: 'Valencia',
    region: 'Valencia',
    postalCode: '46001',
    country: 'ES',
  },

  phone: {
    display: '600 000 000',
    e164: '+34600000000',
  },
  email: 'hola@blueeagle.example',

  links: {
    /** Sin número: abre WhatsApp para elegir contacto, sin escribir a nadie real. */
    whatsapp: 'https://wa.me/?text=Hola%20Blue%20Eagle%2C%20quiero%20m%C3%A1s%20info',
    instagram: 'https://www.instagram.com/',
    instagramHandle: '@blueeagle.demo',
    android: 'https://play.google.com/store/apps',
    ios: 'https://www.apple.com/es/app-store/',
    shop: `${shopBase}/planes`,
    shopBase,
    reviews: 'https://www.google.com/maps',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Valencia',
    mapEmbed: 'https://www.google.com/maps?q=Valencia&z=13&output=embed',
  },
} as const;

export type OpeningSlot = {
  label: string;
  /** Días en formato schema.org para el JSON-LD. */
  days: readonly string[];
  opens: string;
  closes: string;
};

/** Horario de la sala. */
export const gymHours: readonly OpeningSlot[] = [
  {
    label: 'Lunes a sábado',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '06:30',
    closes: '22:30',
  },
  { label: 'Domingos y festivos', days: ['Sunday'], opens: '09:00', closes: '14:00' },
];

/** Horario de atención al cliente (presencial). */
export const serviceHours: readonly OpeningSlot[] = [
  {
    label: 'Lunes a viernes, mañanas',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '13:00',
  },
  {
    label: 'Lunes a viernes, tardes',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '16:00',
    closes: '20:00',
  },
];

export const navLinks = [
  { href: '#informacion', label: 'Información' },
  { href: '#precios', label: 'Precios' },
  { href: '#instalaciones', label: 'Instalaciones' },
  { href: '#contacto', label: 'Contacto' },
] as const;
