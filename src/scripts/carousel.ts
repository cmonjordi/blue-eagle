/**
 * Carrusel con scroll-snap nativo (se desliza con el dedo sin JS).
 * El JS solo añade: posición inicial, puntos indicadores, flechas y teclado.
 *
 * Marcado:
 *   [data-carousel][data-start?]
 *     [data-carousel-track] > [data-carousel-item]*
 *     [data-carousel-dots]? > *
 *     [data-carousel-prev]? [data-carousel-next]?
 *     [data-carousel-status]?  (región aria-live con «X de N»)
 */

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function setup(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  if (!track) return;
  const items = [...track.querySelectorAll<HTMLElement>('[data-carousel-item]')];
  if (!items.length) return;

  const dots = [...(root.querySelector('[data-carousel-dots]')?.children ?? [])];
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const status = root.querySelector<HTMLElement>('[data-carousel-status]');
  let current = -1;

  const isScrollable = () => track.scrollWidth - track.clientWidth > 4;

  // Alineación del snap de cada elemento: 'start' (galería) o 'center' (precios)
  const align = () =>
    getComputedStyle(items[0] as HTMLElement).scrollSnapAlign.includes('center')
      ? 'center'
      : 'start';
  const padStart = () => parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;

  /** Posición de un elemento dentro del carril, en px desde su borde izquierdo. */
  const offsetOf = (item: HTMLElement) =>
    item.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;

  const targetFor = (item: HTMLElement) =>
    align() === 'center'
      ? offsetOf(item) - (track.clientWidth - item.offsetWidth) / 2
      : offsetOf(item) - padStart();

  const scrollToIndex = (index: number, smooth = true) => {
    const item = items[Math.max(0, Math.min(items.length - 1, index))];
    if (!item) return;
    track.scrollTo({
      left: targetFor(item),
      behavior: smooth && !reduceMotion() ? 'smooth' : 'auto',
    });
  };

  const update = () => {
    let closest = 0;
    let best = Infinity;
    items.forEach((item, i) => {
      const distance = Math.abs(targetFor(item) - track.scrollLeft);
      if (distance < best) {
        best = distance;
        closest = i;
      }
    });
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    if (isScrollable() && atEnd && align() === 'center') closest = items.length - 1;
    if (prev) prev.disabled = atStart;
    if (next) next.disabled = atEnd;
    if (closest === current) return;
    current = closest;
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));
    if (status) status.textContent = `${current + 1} de ${items.length}`;
  };

  let frame = 0;
  track.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true },
  );

  prev?.addEventListener('click', () => scrollToIndex(current - 1));
  next?.addEventListener('click', () => scrollToIndex(current + 1));

  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(current - 1);
    }
  });

  const start = Number(root.dataset.start ?? 0);
  if (start > 0 && isScrollable()) scrollToIndex(start, false);
  update();

  new ResizeObserver(() => {
    current = -1;
    update();
  }).observe(track);
}

export function initCarousels() {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    if (root.dataset.carouselReady) return;
    root.dataset.carouselReady = 'true';
    setup(root);
  });
}
