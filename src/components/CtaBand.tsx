import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Reveal from './ui/Reveal';

/** Cierre de página: una sola acción, siempre la misma. */
export default function CtaBand({ title, body }: { title?: string; body?: string }) {
  const { t } = useApp();

  return (
    <section className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <Reveal className="glass relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-56 w-[560px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]"
            aria-hidden
          />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {title ?? t.home.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
              {body ?? t.home.ctaBody}
            </p>
            <Link
              to="/contacto"
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {t.home.ctaButton}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
