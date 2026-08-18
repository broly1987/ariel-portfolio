import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';

export default function NotFoundPage() {
  const { t } = useApp();
  useSeo(t.seo.notFound);

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-24">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />

      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {t.notFound.title}
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">{t.notFound.body}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            {t.notFound.cta}
          </Link>
          <Link
            to="/proyectos"
            className="inline-flex items-center rounded-lg border border-line px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent"
          >
            {t.common.viewProjects}
          </Link>
        </div>
      </div>
    </section>
  );
}
