import { test, expect, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 960;

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  (page as Page & { errors: string[] }).errors = errors;
  await page.goto('/');
});

test('carga sin errores de consola y con los datos clave', async ({ page }) => {
  await expect(page).toHaveTitle(/Blue Eagle/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Gimnasio premium');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  await page.waitForLoadState('networkidle');
  expect((page as Page & { errors: string[] }).errors).toEqual([]);
});

test('no hay scroll horizontal', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('todas las imágenes tienen alt y dimensiones', async ({ page }) => {
  const bad = await page
    .locator('img')
    .evaluateAll((imgs) =>
      imgs
        .filter(
          (img) =>
            !img.hasAttribute('alt') || (!img.getAttribute('width') && !img.closest('dialog')),
        )
        .map((img) => img.outerHTML.slice(0, 80)),
    );
  expect(bad).toEqual([]);
});

test('enlaces de compra de los planes van a la tienda en pestaña nueva', async ({ page }) => {
  const links = page.locator('#precios a[href*="tienda.blueeagle.example"]');
  expect(await links.count()).toBe(9);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('menú móvil abre, navega y se cierra con Escape', async ({ page }) => {
  test.skip(!isMobile(page), 'Solo en móvil');
  const open = page.getByRole('button', { name: 'Abrir menú' });
  await open.click();
  const menu = page.getByRole('dialog', { name: 'Menú' });
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await menu.getByRole('link', { name: /Precios/ }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator('#precios')).toBeInViewport();
});

test('menú de escritorio visible y botón de menú oculto', async ({ page }) => {
  test.skip(isMobile(page), 'Solo en escritorio');
  await expect(page.getByRole('navigation', { name: 'Principal', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Abrir menú' })).toBeHidden();
});

test('barra inferior aparece tras el hero y se oculta en el pie', async ({ page }) => {
  test.skip(!isMobile(page), 'Solo en móvil');
  const bar = page.locator('[data-mobile-bar]');
  await expect(bar).not.toHaveClass(/is-visible/);
  await page.locator('#informacion').evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await expect(bar).toHaveClass(/is-visible/);
  await expect
    .poll(async () => {
      const box = await bar.boundingBox();
      return box ? box.y + box.height : Infinity;
    })
    .toBeLessThanOrEqual(page.viewportSize()!.height + 1);
  await page.locator('[data-footer]').evaluate((el) => el.scrollIntoView({ block: 'end' }));
  await expect(bar).not.toHaveClass(/is-visible/);
});

test('las zonas táctiles miden al menos 44 px en móvil', async ({ page }) => {
  test.skip(!isMobile(page), 'Solo en móvil');
  const small = await page
    .locator('main a.btn, main button, header button, [data-mobile-bar] a')
    .evaluateAll((els) =>
      els
        .filter((el) => (el as HTMLElement).offsetParent !== null)
        .map((el) => ({
          el: el.textContent?.trim().slice(0, 30),
          h: el.getBoundingClientRect().height,
        }))
        .filter((r) => r.h > 0 && r.h < 44),
    );
  expect(small).toEqual([]);
});

test('más opciones de precios se despliega', async ({ page }) => {
  const details = page.locator('details.more');
  await details.locator('summary').click();
  await expect(details).toHaveAttribute('open', '');
  await expect(details.getByRole('link', { name: /Pase de 1 día/ })).toBeVisible();
});

test('galería: visor con teclado y cierre devolviendo el foco', async ({ page }) => {
  const first = page.locator('[data-lightbox-open="0"]');
  await first.scrollIntoViewIfNeeded();
  await first.click();
  const viewer = page.getByRole('dialog', { name: 'Foto ampliada' });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('[data-lightbox-count]')).toHaveText('1 / 5');
  await page.keyboard.press('ArrowRight');
  await expect(viewer.locator('[data-lightbox-count]')).toHaveText('2 / 5');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();
});

test('galería se desplaza con las flechas', async ({ page }) => {
  test.skip(isMobile(page), 'Las flechas solo se muestran con ratón');
  const track = page.locator('#gallery-track');
  await track.scrollIntoViewIfNeeded();
  const before = await track.evaluate((el) => el.scrollLeft);
  await page.getByRole('button', { name: 'Foto siguiente' }).first().click();
  await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(before);
});

test('el mapa de Google no se carga hasta pulsar el botón', async ({ page }) => {
  await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Ver mapa interactivo' }).click();
  await expect(page.locator('iframe[src*="google.com/maps"]')).toHaveCount(1);
});

test('páginas legales existen y no se indexan', async ({ page }) => {
  for (const path of ['/aviso-legal', '/privacidad', '/cookies']) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new RegExp(`${path}$`),
    );
  }
});
