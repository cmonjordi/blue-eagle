# Blue Eagle — web de un gimnasio (proyecto de portfolio)

Web de una página de Blue Eagle, un gimnasio **ficticio** en Valencia. Es una pieza de portfolio: todos los datos de contacto, precios, reseñas y datos legales son inventados. Objetivo de la página: que la visita compre un plan o escriba por WhatsApp. Público local, mayoría en móvil. Idioma: español.

## Stack

Astro 7 (estático) · TypeScript estricto · CSS propio con tokens (sin framework) · sin backend ni formularios · Desplegada en Vercel (cabeceras de seguridad y caché en `vercel.json`).

## Comandos

- Instalar: `npm install`
- Dev: `npm run dev` (en el móvil, en la misma wifi: `npm run dev -- --host`)
- Build: `npm run build` (incluye `astro check`)
- Tests: `npm run build && npm test` (Playwright sobre la build: escritorio, iPhone SE, iPhone 15, Pixel 7)
- Lint y formato: `npm run lint` / `npm run format`
- Logo PNG, iconos y la imagen para redes: `node scripts/generate-icons.mjs` (después de cambiar `src/assets/logo.svg` o la foto principal)

## Dónde está cada cosa

- Precios, descuentos y enlaces de compra: `src/data/plans.ts`
- Horarios, teléfono, correo, redes, dirección y dominio: `src/data/site.ts` (alimenta también el JSON-LD y el pie)
- Reseñas: `src/data/reviews.ts` (de ejemplo, ficticias).
- Secciones: `src/components/` (una por sección) · Diseño: `src/styles/tokens.css`
- Capturas: `docs/despues/`
- Fotos y vídeo: de stock con licencia libre (Pexels y Unsplash); créditos en `README.md`.

## Marca

Azul noche `#070b14` + azul eléctrico `#2f5bff`; azul hielo `--highlight` solo para detalles (estrellas, plan destacado). Logo: águila geométrica en `src/assets/logo.svg`. Titulares en Barlow Condensed en mayúsculas (servida desde la propia web); el texto, con la fuente del sistema. Tono cercano, «familia», «templo», «nido».

## Reglas

- Diseño desde 375 px. Zonas táctiles ≥ 44 px (lo comprueba un test).
- Mantener Lighthouse móvil en 100/100/100/100: imágenes con `<Picture>`/`<Image>` de `astro:assets`, nunca `<img>` a mano con archivos grandes.
- CSP generada por Astro (`security.csp` en `astro.config.mjs`): **nada de `style="..."` en línea**, porque lo bloquea. Para variaciones, usa clases o `data-*`. Si añades un dominio externo, añádelo a sus directivas.
- Clases de CSS que se pasan a `<Icon>` u otro componente: en el `<style>` del padre, con `:global(.clase)`, porque los estilos scoped no llegan al hijo.
- El mapa de Google solo se carga cuando el usuario lo pide (sin cookies de terceros antes de eso).
- Commits pequeños en español.
- Nada de datos reales: ni teléfonos, ni correos, ni enlaces a cuentas o tiendas de negocios existentes. Dominios y correos con `.example`.

## No hacer

- No añadir analítica ni píxeles sin banner de consentimiento ni sin actualizar `/cookies`.
- No reproducir el vídeo del hero con audio ni quitarle `muted`/`playsinline`; no subir un vídeo sin comprimir (el actual pesa 1,1 MB).
