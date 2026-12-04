// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// PENDIENTE: confirmar el dominio definitivo (también en src/data/site.ts).
export default defineConfig({
  site: 'https://blueeagle.example',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  // Sin Markdown: se desactiva Shiki (usa estilos en línea incompatibles con la CSP)
  markdown: { syntaxHighlight: false },
  prefetch: { prefetchAll: false },
  // CSP con hashes de los scripts y estilos en línea, generada por Astro en cada página.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.google.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
});
