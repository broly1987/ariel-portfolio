import { useApp } from '../context/AppContext';
import { useSeo } from '../hooks/useSeo';
import ContactForm from '../components/ContactForm';
import ContactChannels from '../components/ContactChannels';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import Reveal from '../components/ui/Reveal';

export default function ContactPage() {
  const { t } = useApp();
  useSeo(t.seo.contact);

  return (
    <>
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} lead={t.contact.lead} />

      <Section bordered={false} className="!pt-0">
        <div className="grid gap-10 lg:grid-cols-[1.3fr,1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <ContactChannels />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
