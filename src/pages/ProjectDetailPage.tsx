import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ImageOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { getProject, projects } from '../data/projects';
import Gallery from '../components/ui/Gallery';
import CtaBand from '../components/CtaBand';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';
import StatusBadge from '../components/ui/StatusBadge';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { t, lang } = useApp();
  const project = getProject(slug);

  useSeo({
    title: project ? `${project.name} — ${project.tagline[lang]}` : t.seo.notFound.title,
    description: project ? project.summary[lang] : t.seo.notFound.description,
  });

  if (!project) return <Navigate to="/404" replace />;

  const index = projects.findIndex((p) => p.id === project.id);
  const next = projects[(index + 1) % projects.length];

  const facts = [
    { label: t.project.status, value: null },
    { label: t.project.year, value: project.year },
    { label: t.project.role, value: project.role[lang] },
  ];

  return (
    <>
      <header className="relative overflow-hidden pb-12 pt-32 sm:pt-40">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
          aria-hidden
        />

        <div className="relative mx-auto max-w-content px-5 sm:px-8">
          <Link
            to="/proyectos"
            className="group mb-8 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
            {t.common.backToProjects}
          </Link>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-3 font-mono text-sm uppercase tracking-wider text-accent">
            {project.tagline[lang]}
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            {project.summary[lang]}
          </p>

          {/* Ficha técnica */}
          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm">
                  {fact.value ?? <StatusBadge status={project.status} />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Galería */}
      <Section id="capturas" eyebrow={t.project.gallery} bordered={false}>
        {project.images.length > 0 ? (
          <Gallery images={project.images} name={project.name} />
        ) : (
          <Reveal className="glass flex flex-col items-center justify-center rounded-2xl px-6 py-20 text-center">
            <ImageOff size={22} className="mb-4 text-muted" />
            <p className="text-sm font-semibold">{t.project.galleryEmpty}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {t.project.galleryEmptyBody}
            </p>
          </Reveal>
        )}
      </Section>

      {/* Problema, relato y funcionalidades */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.5fr,1fr]">
          <div className="space-y-10">
            <Reveal>
              <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {t.project.problem}
              </h2>
              <p className="border-l-2 border-accent/40 pl-5 text-lg leading-relaxed">
                {project.problem[lang]}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {t.project.overview}
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-muted">
                {project.body[lang].map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal className="glass rounded-2xl p-6">
              <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {t.project.highlights}
              </h2>
              <ul className="space-y-3">
                {project.highlights[lang].map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                    <Check size={15} className="mt-0.5 shrink-0 text-jade" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.06} className="glass rounded-2xl p-6">
              <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {t.project.stack}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.meta && (
                <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] text-jade">
                  {project.meta[lang]}
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Siguiente proyecto */}
      <Section bordered>
        <Reveal>
          <Link
            to={`/proyectos/${next.slug}`}
            className="glass group flex flex-col gap-4 rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-accent/50 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <span>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
                {t.project.nextProject}
              </span>
              <span className="mt-1 block text-2xl font-bold tracking-tight">{next.name}</span>
              <span className="mt-1 block text-sm text-muted">{next.tagline[lang]}</span>
            </span>
            <ArrowRight
              size={22}
              className="shrink-0 text-accent transition-transform group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </Section>

      <CtaBand title={t.project.ctaTitle} body={t.project.ctaBody} />
    </>
  );
}
