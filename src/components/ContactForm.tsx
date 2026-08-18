import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { profile } from '../data/profile';

/**
 * El formulario abre el cliente de correo con el mensaje ya armado (mailto).
 * Sin backend y sin dependencias. Si más adelante querés envío real,
 * cambiá handleSubmit por un fetch a Formspree / Resend / tu propio endpoint.
 */
export default function ContactForm() {
  const { t } = useApp();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setSent(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError(t.contact.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t.contact.errorEmail);
      return;
    }

    setError('');
    const subject = `Proyecto — ${form.name}`;
    const body = `${form.message}\n\n---\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.emailWork}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field =
    'w-full rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent';

  return (
    <form onSubmit={handleSubmit} className="glass space-y-4 rounded-2xl p-6 sm:p-8" noValidate>
      <p className="text-sm text-muted">{t.contact.intro}</p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
            {t.contact.name}
          </span>
          <input
            type="text"
            value={form.name}
            onChange={set('name')}
            placeholder={t.contact.namePh}
            autoComplete="name"
            className={field}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
            {t.contact.email}
          </span>
          <input
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder={t.contact.emailPh}
            autoComplete="email"
            className={field}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
          {t.contact.message}
        </span>
        <textarea
          rows={6}
          value={form.message}
          onChange={set('message')}
          placeholder={t.contact.messagePh}
          className={`${field} resize-none`}
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-[#f97066]">
          {error}
        </p>
      )}
      {sent && !error && <p className="text-sm text-jade">{t.contact.sent}</p>}

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
      >
        <Send size={16} />
        {t.contact.send}
      </button>
    </form>
  );
}
