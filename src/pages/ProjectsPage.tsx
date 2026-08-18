import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { projects, upcomingSlots } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';

export default function ProjectsPage() {
  const { t } = useApp();
  useSeo(t.seo.projects);

  return (
    <>
      <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />

      <Section bordered={false} className="!pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}

          {/* Slots reservados para los próximos proyectos */}
          {Array.from({ length: upcomingSlots }).map((_, i) => (
            <Reveal
              key={`slot-${i}`}
              delay={(projects.length + i) * 0.06}
              className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-line p-8 text-center"
            >
              <Plus size={20} className="mb-3 text-muted" />
              <p className="text-sm font-semibold">{t.projects.soonTitle}</p>
              <p className="mt-1 text-xs text-muted">{t.projects.soonBody}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
