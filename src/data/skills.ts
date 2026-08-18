import { Code2, Server, Wrench, Bot, type LucideIcon } from 'lucide-react';

export interface SkillGroup {
  id: string;
  icon: LucideIcon;
  title: { es: string; en: string };
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    icon: Code2,
    title: { es: 'Frontend', en: 'Frontend' },
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Native', 'Next.js'],
  },
  {
    id: 'backend',
    icon: Server,
    title: { es: 'Backend', en: 'Backend' },
    items: ['Python', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Socket.io', 'REST APIs'],
  },
  {
    id: 'devops',
    icon: Wrench,
    title: { es: 'DevOps y herramientas', en: 'DevOps and tooling' },
    items: ['Docker', 'Nginx', 'PM2', 'TrueNAS', 'Electron', 'Streamlit', 'OBS', 'Git'],
  },
  {
    id: 'ai',
    icon: Bot,
    title: { es: 'IA y automatización', en: 'AI and automation' },
    items: ['WhatsApp Business API', 'MQTT', 'Bots con LLM', 'Visión por computadora', 'Cron jobs', 'Webhooks'],
  },
];