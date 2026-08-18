import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import { profile } from '../data/profile';
import SkillsGrid from '../components/SkillsGrid';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';

export default function AboutPage() {
  const { t } = useApp();
  useSeo(t.seo.about);

  const stats = [
    { value: '18+', label: t.about.stats.casino },
    { value: '3', label: t.about.stats.production },
    { value: '4', label: t.about.stats.langs },
  ];

  return (
    <>
      <PageHeader eyebrow={t.about.eyebrow} title={t.about.title} lead={t.about.lead} />

      <Section bordered={false} className="!pt-0">
        <div className="grid gap-12 lg:grid-cols-[1fr,1.3fr]">
          <Reveal>
            <div className="glass overflow-hidden rounded-3xl">
              <img
                src={profile.photo}
                alt={t.about.photoAlt}
                width={900}
                height={900}
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-xl p-4">
                  <p className="font-mono text-xl font-bold text-accent sm:text-2xl">{s.value}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-muted">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p className="text-ink">{t.about.p3}</p>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow={t.about.howEyebrow} title={t.about.howTitle}>
        <div className="grid gap-5 md:grid-cols-3">
          {t.about.how.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="glass rounded-2xl p-6">
              <span className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section eyebrow={t.about.skillsEyebrow} title={t.about.skillsTitle}>
        <SkillsGrid />
      </Section>

      <CtaBand />
    </>
  );
}
