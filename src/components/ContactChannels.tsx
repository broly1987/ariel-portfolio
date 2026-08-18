import { Clock, Mail, MessageCircle, Twitter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { profile, whatsappUrl } from '../data/profile';

export default function ContactChannels() {
  const { t } = useApp();

  const channels = [
    {
      icon: Mail,
      label: profile.emailPrimary,
      note: 'Email',
      href: `mailto:${profile.emailPrimary}`,
    },
    {
      icon: MessageCircle,
      label: profile.whatsappDisplay,
      note: 'WhatsApp',
      href: whatsappUrl(t.contact.whatsappText),
    },
    {
      icon: Twitter,
      label: profile.twitterHandle,
      note: 'X / Twitter',
      href: profile.twitterUrl,
    },
  ];

  return (
    <div className="space-y-3">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">
        {t.contact.directTitle}
      </p>

      {channels.map(({ icon: Icon, label, note, href }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          className="glass flex items-center gap-3 rounded-xl p-4 transition-all hover:-translate-y-0.5 hover:border-accent/50"
        >
          <span className="rounded-lg border border-line p-2 text-accent">
            <Icon size={16} />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-muted">
              {note}
            </span>
            <span className="block truncate text-sm">{label}</span>
          </span>
        </a>
      ))}

      <p className="inline-flex items-center gap-2 pt-2 text-xs text-muted">
        <Clock size={13} className="text-jade" />
        {t.contact.responseTime}
      </p>
    </div>
  );
}
