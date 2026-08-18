import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { skillGroups } from '../data/skills';

export default function SkillsGrid() {
  const { lang } = useApp();

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {skillGroups.map((group, i) => {
        const Icon = group.icon;
        return (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            className="glass rounded-2xl p-6 transition-colors duration-300 hover:border-accent/40"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-lg border border-line p-2 text-accent">
                <Icon size={18} />
              </span>
              <h3 className="font-semibold">{group.title[lang]}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-accent/5 px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
