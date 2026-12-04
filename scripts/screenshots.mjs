// Capturas de la web compilada para docs/despues.
// Uso: npm run build && npx astro preview --port 4322 (en otra terminal) && node scripts/screenshots.mjs
import { chromium, devices } from '@playwright/test';

const base = 'http://localhost:4322/';
const out = 'docs/despues/';
const browser = await chromium.launch();

// Muestra todos los bloques animados y carga las imágenes diferidas antes de la captura completa
const scrollThrough = async (page) => {
  await page.evaluate(async () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    const imgs = [...document.querySelectorAll('img')];
    imgs.forEach((img) => (img.loading = 'eager'));
    await Promise.all(imgs.map((img) => img.decode().catch(() => {})));
  });
  await page.waitForTimeout(800);
};

for (const [width, height] of [
  [1280, 800],
  [768, 1024],
  [375, 812],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}${width}-pantalla.jpg`, quality: 80, type: 'jpeg' });
  await scrollThrough(page);
  await page.screenshot({ path: `${out}${width}.jpg`, fullPage: true, quality: 70, type: 'jpeg' });
  await page.close();
}

const ctx = await browser.newContext({ ...devices['iPhone 15'] });
const phone = await ctx.newPage();
await phone.goto(base, { waitUntil: 'networkidle' });

await phone.getByRole('button', { name: 'Abrir menú' }).click();
await phone.waitForTimeout(500);
await phone.screenshot({ path: `${out}menu.jpg`, quality: 80, type: 'jpeg' });
await phone.keyboard.press('Escape');

await phone.locator('#precios').evaluate((el) => el.scrollIntoView({ block: 'start' }));
await phone.waitForTimeout(900);
await phone.screenshot({ path: `${out}precios.jpg`, quality: 80, type: 'jpeg' });

await phone.locator('[data-lightbox-open="0"]').scrollIntoViewIfNeeded();
await phone.locator('[data-lightbox-open="0"]').click();
await phone.waitForTimeout(700);
await phone.screenshot({ path: `${out}visor.jpg`, quality: 80, type: 'jpeg' });

await browser.close();
console.log('Capturas guardadas en docs/despues/');
