import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { profile } from '../data/profile';

export default function Hero() {
  const { t } = useApp();

  // Secuencia de entrada: cada bloque aparece con un pequeño retraso
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      {/* Fondo: malla sutil + halo azul */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr,0.85fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
          >
            <MapPin size={12} className="text-jade" />
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...fade(0.06)}
            className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p {...fade(0.12)} className="mt-4 text-lg font-semibold sm:text-xl">
            {t.hero.role}
            <span className="mx-2 text-line">|</span>
            <span className="font-mono text-sm font-medium text-accent sm:text-base">
              {t.hero.stack}
            </span>
          </motion.p>

          <motion.p {...fade(0.18)} className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            {t.hero.subtitle}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/proyectos"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {t.common.viewProjects}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contacto"
              className="inline-flex items-center rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent"
            >
              {t.common.contactMe}
            </Link>
          </motion.div>

          <motion.p
            {...fade(0.3)}
            className="mt-7 inline-flex items-center gap-2 font-mono text-xs text-muted"
          >
            <span className="h-2 w-2 animate-pulseDot rounded-full bg-jade" />
            {t.common.available}
          </motion.p>
        </div>

        {/* Retrato */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div
            className="absolute -inset-3 rounded-[28px] bg-accent/10 blur-2xl"
            aria-hidden
          />
          <div className="glass relative overflow-hidden rounded-3xl">
            <img
              src={profile.photo}
              alt={t.about.photoAlt}
              width={900}
              height={900}
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-line bg-base/80 px-4 py-3 backdrop-blur">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                <MapPin size={12} className="text-jade" />
                {profile.location}
              </span>
              <span className="font-mono text-xs text-muted">{profile.whatsappDisplay}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
