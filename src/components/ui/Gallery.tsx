import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ProjectImage } from '../../data/projects';

const AUTOPLAY_MS = 6000;

export default function Gallery({ images, name }: { images: ProjectImage[]; name: string }) {
  const { t, lang } = useApp();
  const reduce = useReducedMotion();

  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [lightbox, setLightbox] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  /** El autoplay se apaga en cuanto el visitante toma el control */
  const [manual, setManual] = useState(false);
  const dragged = useRef(false);

  const count = images.length;

  const go = useCallback(
    (dir: number, byUser = true) => {
      if (byUser) setManual(true);
      setSlide(([current]) => [(current + dir + count) % count, dir]);
    },
    [count],
  );

  const goTo = useCallback(
    (next: number) => {
      setManual(true);
      setSlide(([current]) => [next, next > current ? 1 : -1]);
    },
    [],
  );

  // En una pestaña de fondo no tiene sentido seguir pasando imágenes
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Avance automático hasta que el visitante interactúe
  useEffect(() => {
    if (reduce || manual || paused || lightbox || tabHidden || count < 2) return;
    const id = setTimeout(() => go(1, false), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [reduce, manual, paused, lightbox, tabHidden, count, index, go]);

  // Precarga la siguiente imagen para que el salto sea instantáneo
  useEffect(() => {
    if (count < 2) return;
    const next = new Image();
    next.src = images[(index + 1) % count].src;
  }, [index, images, count]);

  // Flechas del teclado mientras el lightbox está abierto
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [lightbox, go]);

  if (count === 0) return null;

  const current = images[index];

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: reduce ? 0 : dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: reduce ? 0 : dir > 0 ? -60 : 60 }),
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${t.a11y.gallery}: ${name}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      tabIndex={0}
    >
      {/* --- Imagen principal --- */}
      <div className="glass relative aspect-[16/9] overflow-hidden rounded-2xl">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={`${name} — ${current.caption[lang]}`}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reduce ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag={count > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragStart={() => {
              dragged.current = true;
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
              setTimeout(() => {
                dragged.current = false;
              }, 0);
            }}
            onClick={() => {
              if (!dragged.current) setLightbox(true);
            }}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full cursor-zoom-in object-cover"
          />
        </AnimatePresence>

        <button
          onClick={() => setLightbox(true)}
          aria-label={t.a11y.openImage}
          className="absolute right-3 top-3 rounded-lg border border-line bg-base/70 p-2 text-muted backdrop-blur transition-colors hover:text-ink"
        >
          <Expand size={15} />
        </button>

        {count > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={t.a11y.prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-base/70 p-2 text-muted backdrop-blur transition-colors hover:text-ink"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={t.a11y.nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-base/70 p-2 text-muted backdrop-blur transition-colors hover:text-ink"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      {/* --- Pie: contador y descripción --- */}
      <div className="mt-4 flex items-baseline gap-4">
        <span className="font-mono text-xs text-accent">
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <p aria-live="polite" className="text-sm text-muted">
          {current.caption[lang]}
        </p>
      </div>

      {/* --- Miniaturas --- */}
      {count > 1 && (
        <ul className="mt-5 flex snap-x gap-3 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <li key={img.src} className="shrink-0 snap-start">
              <button
                onClick={() => goTo(i)}
                aria-label={`${t.a11y.goToImage} ${i + 1}`}
                aria-current={i === index}
                className={`block h-14 w-24 overflow-hidden rounded-lg border transition-all sm:h-16 sm:w-28 ${
                  i === index
                    ? 'border-accent opacity-100'
                    : 'border-line opacity-50 hover:opacity-90'
                }`}
              >
                <img
                  src={img.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* --- Lightbox --- */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${t.a11y.gallery}: ${name}`}
            className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightbox(false)}
          >
            <div className="flex items-center justify-between text-white/70">
              <span className="font-mono text-xs">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} ·{' '}
                {current.caption[lang]}
              </span>
              <button
                onClick={() => setLightbox(false)}
                aria-label={t.a11y.closeImage}
                className="rounded-lg border border-white/20 p-2 transition-colors hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div
              className="flex min-h-0 flex-1 items-center justify-center gap-3 pt-4"
              onClick={(e) => e.stopPropagation()}
            >
              {count > 1 && (
                <button
                  onClick={() => go(-1)}
                  aria-label={t.a11y.prevImage}
                  className="shrink-0 rounded-full border border-white/20 p-2 text-white/70 transition-colors hover:text-white"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              <img
                src={current.src}
                alt={`${name} — ${current.caption[lang]}`}
                className="max-h-full min-h-0 w-auto max-w-full rounded-xl object-contain"
              />

              {count > 1 && (
                <button
                  onClick={() => go(1)}
                  aria-label={t.a11y.nextImage}
                  className="shrink-0 rounded-full border border-white/20 p-2 text-white/70 transition-colors hover:text-white"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
