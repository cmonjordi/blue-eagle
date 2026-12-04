/** Visor de fotos a pantalla completa con <dialog>: teclado, flechas y deslizar. */
type Photo = { src: string; alt: string };

export function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog || dialog.dataset.ready) return;
  dialog.dataset.ready = 'true';

  const img = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const count = dialog.querySelector<HTMLElement>('[data-lightbox-count]');
  const raw = dialog.querySelector('[data-lightbox-data]')?.textContent ?? '[]';
  const photos = JSON.parse(raw) as Photo[];
  if (!img || !photos.length) return;

  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (i: number) => {
    index = (i + photos.length) % photos.length;
    const photo = photos[index];
    if (!photo) return;
    img.src = photo.src;
    img.alt = photo.alt;
    if (count) count.textContent = `${index + 1} / ${photos.length}`;
    // Precarga la siguiente
    const next = photos[(index + 1) % photos.length];
    if (next) new Image().src = next.src;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]').forEach((button) => {
    button.addEventListener('click', () => {
      opener = button;
      show(Number(button.dataset.lightboxOpen ?? 0));
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll<HTMLButtonElement>('[data-lightbox-step]').forEach((button) => {
    button.addEventListener('click', () => show(index + Number(button.dataset.lightboxStep)));
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') show(index + 1);
    if (event.key === 'ArrowLeft') show(index - 1);
  });

  // Cerrar al tocar fuera de la foto (para navegadores sin closedby)
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Deslizar con el dedo
  let startX = 0;
  let startY = 0;
  img.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
    },
    { passive: true },
  );
  img.addEventListener(
    'touchend',
    (event) => {
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) dialog.close();
    },
    { passive: true },
  );

  dialog.addEventListener('close', () => opener?.focus());
}
