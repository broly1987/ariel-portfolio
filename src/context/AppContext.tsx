import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Dict, type Lang } from '../i18n/translations';

type Theme = 'dark' | 'light';

interface AppState {
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  toggleLang: () => void;
  t: Dict;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  // Dark por defecto; si el visitante ya eligió antes, respetamos su elección.
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    return saved === 'en' ? 'en' : 'es';
  });

  // Sincroniza la clase del <html> y persiste la preferencia
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);

  const value = useMemo<AppState>(
    () => ({
      theme,
      toggleTheme: () => setTheme((p) => (p === 'dark' ? 'light' : 'dark')),
      lang,
      toggleLang: () => setLang((p) => (p === 'es' ? 'en' : 'es')),
      t: translations[lang],
    }),
    [theme, lang],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}