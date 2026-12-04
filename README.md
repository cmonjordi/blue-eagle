# Blue Eagle

Web de una página para un gimnasio **ficticio** en Valencia. Es un proyecto de portfolio: diseño, copy y desarrollo.

**Web publicada:** https://blue-eagle-chi.vercel.app

> Blue Eagle no es un negocio real. Teléfonos, correos, precios, reseñas y datos legales son de ejemplo.

## Qué incluye

- Diseño _mobile first_ desde 375 px, con barra de acción inferior en móvil.
- Hero con vídeo que se carga después de la página y se pausa cuando no se ve.
- Precios, galería con visor accesible por teclado, reseñas y contacto.
- Mapa de Google que solo se carga si el usuario lo pide (sin cookies antes).
- JSON-LD de negocio local, Open Graph, sitemap y páginas legales.
- CSP generada en la build y Lighthouse móvil 100/100/100/100 como objetivo.
- Tests con Playwright en escritorio, iPhone SE, iPhone 15 y Pixel 7.

## Stack

Astro · TypeScript estricto · CSS propio con tokens (sin framework) · Playwright.

## Comandos

```bash
npm install
npm run dev
npm run build && npm test
```

## Créditos

Fotos y vídeo de stock con licencia libre:

- Vídeo del hero: [Pexels](https://www.pexels.com/video/man-in-dark-gym-performing-upper-body-workout-31445381/)
- Galería: [sala](https://www.pexels.com/photo/dimly-lit-modern-gym-with-equipment-reflection-29392546/), [zona funcional](https://www.pexels.com/photo/gym-equipment-inside-the-fitness-gym-9545914/), [mancuernas](https://www.pexels.com/photo/black-dumbbell-lot-260352/), [posing](https://www.pexels.com/photo/strong-ethnic-sportsman-showing-biceps-and-reflecting-in-gym-mirror-6456023/), [polea](https://www.pexels.com/photo/photo-woman-bodybuilder-using-cable-and-pulley-machine-while-facing-mirror-1480520/) (Pexels)
- Valencia: [Unsplash](https://unsplash.com/photos/view-from-above-of-urban-buildings-and-streets-zT4_Fn4gOuY)

Tipografía: Barlow Condensed (SIL Open Font License).
