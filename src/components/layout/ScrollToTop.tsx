import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Al cambiar de página la vista vuelve arriba, salvo que la URL traiga un ancla. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
