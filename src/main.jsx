
import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import './index.css';

import App from './App.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';
import TermsOfUse from './pages/TermsOfUse.jsx';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

const CurrentPage =
  pathname === '/privacy'
    ? PrivacyPolicy
    : pathname === '/terms'
      ? TermsOfUse
      : App;

function AppBootstrap() {
  useEffect(() => {
    const loader = document.getElementById('site-loader');
    const root = document.getElementById('root');

    root?.removeAttribute('aria-busy');

    if (!loader) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      loader.remove();
      return undefined;
    }

    let fallbackTimer;

    const frame = window.requestAnimationFrame(() => {
      loader.classList.add('is-leaving');

      const finishOpening = (event) => {
        if (event && (event.target !== loader || event.propertyName !== 'opacity')) {
          return;
        }

        loader.removeEventListener('transitionend', finishOpening);
        window.clearTimeout(fallbackTimer);
        loader.remove();
      };

      loader.addEventListener('transitionend', finishOpening);
      fallbackTimer = window.setTimeout(finishOpening, 900);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return <CurrentPage />;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppBootstrap />
  </StrictMode>
);
