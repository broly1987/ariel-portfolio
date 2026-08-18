import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Terminal que "escribe" el estado de los sistemas.
 * Es la pieza central del hero: cuenta lo mismo que el texto, pero demostrándolo.
 */
const LINES = [
  { text: '$ ssh deploy@vps — checking services', tone: 'prompt' },
  { text: '✔ agendaapps.com   online    43 migraciones', tone: 'ok' },
  { text: '✔ whatsapp-webhook online    recordatorios activos', tone: 'ok' },
  { text: '✔ hardwall-api     online    GPS en vivo', tone: 'ok' },
  { text: '✔ donorledger      staging   USD · EUR · SRD', tone: 'jade' },
  { text: '$ _', tone: 'prompt' },
] as const;

const toneClass: Record<string, string> = {
  prompt: 'text-muted',
  ok: 'text-ink',
  jade: 'text-jade',
};

export default function DeployTerminal() {
  const reduce = useReducedMotion();
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    // Sin animación de tipeo: mostramos la salida completa de una vez.
    if (reduce) {
      setLine(LINES.length);
      setChars(0);
      return;
    }
    if (line >= LINES.length) return;

    const current = LINES[line].text;
    if (chars < current.length) {
      const id = setTimeout(() => setChars((c) => c + 1), 18);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLine((l) => l + 1);
      setChars(0);
    }, 320);
    return () => clearTimeout(id);
  }, [line, chars, reduce]);

  return (
    <div className="glass overflow-hidden rounded-xl">
      {/* Barra de título */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-muted">production — status</span>
      </div>

      {/* Salida */}
      <div className="space-y-1.5 p-4 font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[13px]">
        {LINES.map((l, i) => {
          if (i > line) return null;
          const visible = i < line ? l.text : l.text.slice(0, chars);
          return (
            <p key={i} className={`${toneClass[l.tone]} whitespace-pre-wrap break-words`}>
              {visible}
              {i === line && !reduce && (
                <span className="ml-0.5 inline-block h-3.5 w-[7px] animate-blink bg-accent align-middle" />
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}