import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Languages } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { profile } from '../../data/profile';

const LINKS = [
  { to: '/', key: 'home', end: true },
  { to: '/proyectos', key: 'projects', end: false },
  { to: '/sobre-mi', key: 'about', end: false },
  { to: '/contacto', key: 'contact', end: false },
] as const;

export default function Navbar() {
  const { t, theme, toggleTheme, lang, toggleLang } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // La navbar se vuelve sólida al bajar; arriba queda transparente sobre el hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cambiar de página cierra el menú móvil
  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors ${isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'glass shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
        <Link to="/" className="font-semibold tracking-tight">
          {profile.shortName}
          <span className="text-accent">.</span>
        </Link>

        {/* --- Links de escritorio --- */}
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map(({ to, key, end }) => (
            <li key={key}>
              <NavLink to={to} end={end} className={linkClass}>
                {t.nav[key]}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label={t.a11y.toggleLang}
            className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs uppercase text-muted transition-colors hover:text-ink"
          >
            <Languages size={14} />
            {lang}
          </button>

          <button
            onClick={toggleTheme}
            aria-label={t.a11y.toggleTheme}
            className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <Link
            to="/contacto"
            className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            {t.home.ctaButton}
          </Link>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="rounded-lg border border-line p-2 text-muted transition-colors hover:text-ink md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* --- Menú móvil --- */}
      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-movil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden md:hidden"
          >
            {LINKS.map(({ to, key, end }) => (
              <li key={key} className="border-t border-line">
                <NavLink
                  to={to}
                  end={end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-4 text-sm transition-colors ${
                      isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
                    }`
                  }
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
