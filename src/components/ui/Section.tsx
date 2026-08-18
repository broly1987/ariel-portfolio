import type { ReactNode } from 'react';
import Reveal from './Reveal';

/** Bloque de contenido con encabezado opcional. */
export default function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  bordered = true,
  className = '',
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  children: ReactNode;
  bordered?: boolean;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`${bordered ? 'border-t border-line' : ''} py-20 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-content px-5 sm:px-8">
        {(eyebrow || title) && (
          <Reveal className="mb-12 max-w-2xl">
            {eyebrow && (
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>}
            {lead && <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p>}
          </Reveal>
        )}

        {children}
      </div>
    </section>
  );
}
