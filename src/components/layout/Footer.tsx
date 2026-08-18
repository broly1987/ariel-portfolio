import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Twitter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { profile, whatsappUrl } from '../../data/profile';

const LINKS = [
  { to: '/', key: 'home' },
  { to: '/proyectos', key: 'projects' },
  { to: '/sobre-mi', key: 'about' },
  { to: '/contacto', key: 'contact' },
] as const;

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr,1fr,1fr]">
        <div>
          <p className="font-semibold tracking-tight">
            {profile.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin size={13} className="text-jade" />
            {profile.location}
          </p>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
            {t.footer.navTitle}
          </p>
          <ul className="space-y-2">
            {LINKS.map(({ to, key }) => (
              <li key={key}>
                <Link to={to} className="text-sm text-muted transition-colors hover:text-ink">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
            {t.footer.contactTitle}
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${profile.emailPrimary}`}
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
              >
                <Mail size={15} className="text-accent" />
                <span className="truncate">{profile.emailPrimary}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl(t.contact.whatsappText)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
              >
                <MessageCircle size={15} className="text-accent" />
                {profile.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={profile.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
              >
                <Twitter size={15} className="text-accent" />
                {profile.twitterHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
          </p>
          <p className="font-mono">{t.footer.built}</p>
        </div>
      </div>
    </footer>
  );
}
