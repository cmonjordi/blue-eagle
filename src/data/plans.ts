import { site } from './site';

/** Tienda de ejemplo: el proyecto es ficticio. */
const shop = (id: string) => `${site.links.shopBase}/${id}`;

export type Plan = {
  id: string;
  name: string;
  badge: string;
  /** Precio en euros. */
  price: number;
  /** Precio sin descuento, en euros. */
  regularPrice: number;
  period: string;
  /** Descuento anunciado, en euros. */
  discount: number;
  /** Meses que cubre, para calcular el precio por mes. */
  months: number;
  description: string;
  cta: string;
  href: string;
  featured?: boolean;
};

export const planFeatures = [
  'Acceso libre a la sala de máquinas',
  'Acceso libre a la sala posing',
  'Vestuarios y taquillas',
  'Entrenamientos gratis en la app',
] as const;

export const plans: readonly Plan[] = [
  {
    id: 'mensual',
    name: 'Plan mensual',
    badge: 'El más popular',
    price: 34.9,
    regularPrice: 39.9,
    discount: 5,
    period: 'mes',
    months: 1,
    description: 'La experiencia completa, sin compromiso.',
    cta: 'Compra 1 mes',
    href: shop('mensual'),
    featured: true,
  },
  {
    id: 'trimestral',
    name: 'Plan trimestral',
    badge: 'Apuesta segura',
    price: 89.9,
    regularPrice: 99.9,
    discount: 10,
    period: '3 meses',
    months: 3,
    description: 'Para tener un plan a medio plazo.',
    cta: 'Compra 3 meses',
    href: shop('trimestral'),
  },
  {
    id: 'anual',
    name: 'Plan anual',
    badge: 'El más rentable',
    price: 329,
    regularPrice: 389,
    discount: 60,
    period: 'año',
    months: 12,
    description: 'Para comprometerte con tu cuerpo.',
    cta: 'Compra 12 meses',
    href: shop('anual'),
  },
];

export const extraPlans = [
  { label: 'Pase de 1 día', price: 8, href: shop('pase-1-dia') },
  { label: 'Pase de 1 semana', price: 15, href: shop('pase-1-semana') },
  { label: 'Pase de 2 semanas', price: 25, href: shop('pase-2-semanas') },
  { label: 'Pase de 10 días', price: 39, href: shop('pase-10-dias') },
  { label: 'Plan semestral', price: 169, href: shop('semestral') },
] as const;

const euro = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
});

export const formatEuro = (value: number) => euro.format(value);
