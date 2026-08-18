import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Project } from '../data/projects';
import StatusBadge from './ui/StatusBadge';

export default function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const { t, lang } = useApp();

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={`/proyectos/${project.slug}`}
        className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
      >
        {/* Portada: captura real o marco con el monograma del proyecto */}
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-surface">
          {project.cover ? (
            <img
              src={project.cover}
              alt={`${project.name} — ${project.tagline[lang]}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid-bg flex h-full w-full items-center justify-center">
              <span className="font-mono text-4xl font-bold text-line">
                {project.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
          )}

          <div className="absolute left-4 top-4">
            <StatusBadge status={project.status} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{project.name}</h3>
            <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>

          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">
            {project.tagline[lang]}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary[lang]}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors group-hover:border-accent/30"
              >
                {tech}
              </span>
            ))}
          </div>

          <span className="mt-6 inline-flex items-center gap-2 pt-1 text-sm font-semibold text-accent">
            {t.common.viewCase}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
