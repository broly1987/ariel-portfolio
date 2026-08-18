import { useApp } from '../../context/AppContext';
import type { ProjectStatus } from '../../data/projects';

const dotTone: Record<ProjectStatus, string> = {
  production: 'bg-jade',
  development: 'bg-accent',
  soon: 'bg-muted',
};

export default function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useApp();

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-muted">
      <span className={`h-1.5 w-1.5 animate-pulseDot rounded-full ${dotTone[status]}`} />
      {t.projects.status[status]}
    </span>
  );
}
