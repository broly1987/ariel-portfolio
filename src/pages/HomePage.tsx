import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { projects } from '../data/projects';
import Hero from '../components/Hero';
import DeployTerminal from '../components/DeployTerminal';
import ProjectCard from '../components/ProjectCard';
import SkillsGrid from '../components/SkillsGrid';
import CtaBand from '../components/CtaBand';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';

export default function HomePage() {
  const { t } = useApp();
  useSeo(t.seo.home);

  const stats = [
    { value: '18+', label: t.about.stats.casino },
    { value: '3', label: t.about.stats.production },
    { value: '4', label: t.about.stats.langs },
  ];

  return (
    <>
      <Hero />

      {/* Estado de los sistemas + cifras */}
      <Section bordered={false} className="!pt-0">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr,1fr]">
          <Reveal>
            <DeployTerminal />
          </Reveal>

          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="glass rounded-xl p-4 sm:p-5">
                <p className="font-mono text-2xl font-bold text-accent sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Proyectos destacados */}
      <Section
        eyebrow={t.home.featuredEyebrow}
        title={t.home.featuredTitle}
        lead={t.home.featuredLead}
      >
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}

          <Reveal
            delay={projects.length * 0.08}
            className="glass flex min-h-[220px] flex-col items-center justify-center rounded-2xl p-8 text-center"
          >
            <p className="text-sm font-semibold">{t.projects.title}</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">{t.projects.lead}</p>
            <Link
              to="/proyectos"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent"
            >
              {t.common.allProjects}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Sobre mí, versión corta */}
      <Section eyebrow={t.home.aboutEyebrow} title={t.home.aboutTitle}>
        <div className="grid gap-8 lg:grid-cols-[1.4fr,1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted">
            <p>{t.home.aboutLead}</p>
            <p>{t.about.p2}</p>
            <Link
              to="/sobre-mi"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-accent"
            >
              {t.home.aboutCta}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* Stack */}
      <Section eyebrow={t.home.skillsEyebrow} title={t.home.skillsTitle}>
        <SkillsGrid />
      </Section>

      <CtaBand />
    </>
  );
}
