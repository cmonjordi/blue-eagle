// Genera el PNG del logo, favicons, iconos de la PWA y la imagen para redes sociales (Open Graph).
// Uso: node scripts/generate-icons.mjs
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const logoSvg = 'src/assets/logo.svg';
// El logo se dibuja en SVG; lo rasterizamos a alta densidad para que salga nítido.
const logo = await sharp(logoSvg, { density: 1200 }).png().toBuffer();
// PNG que usan los componentes con <Image> (360 px de ancho, sirve hasta 3x)
await sharp(logo).resize(360).png({ compressionLevel: 9 }).toFile('src/assets/logo.png');
const bg = { r: 7, g: 11, b: 20, alpha: 1 };
await mkdir('public/icons', { recursive: true });

const padded = async (size, scale, out) => {
  const inner = Math.round(size * scale);
  const img = await sharp(logo)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: img, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(out);
};

await sharp(logo)
  .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile('public/icons/icon-32.png');
await padded(180, 0.7, 'public/icons/apple-touch-icon.png');
await padded(192, 0.7, 'public/icons/icon-192.png');
await padded(512, 0.7, 'public/icons/icon-512.png');
await padded(512, 0.55, 'public/icons/icon-maskable-512.png');

// Imagen para compartir: foto de la sala, capa oscura y logo
const photo = await sharp('src/assets/gallery/sala-principal.jpg')
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .composite([
    {
      input: Buffer.from(
        '<svg width="1200" height="630"><rect width="1200" height="630" fill="#070b14" fill-opacity="0.55"/></svg>',
      ),
    },
  ])
  .toBuffer();
const ogLogo = await sharp(logo).resize(260).toBuffer();
await sharp(photo)
  .composite([{ input: ogLogo, gravity: 'center' }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og.jpg');

console.log('Iconos e imagen OG generados.');
