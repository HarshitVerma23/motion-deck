import { useEffect } from 'react';

export default function LoaderHandoff({ children }) {
  useEffect(() => {
    const loader = document.getElementById('site-loader');
    const root = document.getElementById('root');

    root?.removeAttribute('aria-busy');

    if (!loader) return undefined;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      loader.remove();
      return undefined;
    }

    let cancelled = false;
    let fallbackTimer;

    const beginExit = () => {
      if (cancelled || !loader.isConnected) return;

      loader.classList.add('is-leaving');

      const finishOpening = (event) => {
        if (
          event &&
          (event.target !== loader || event.propertyName !== 'opacity')
        ) {
          return;
        }

        loader.removeEventListener('transitionend', finishOpening);
        window.clearTimeout(fallbackTimer);
        loader.remove();
      };

      loader.addEventListener('transitionend', finishOpening);
      fallbackTimer = window.setTimeout(finishOpening, 1000);
    };

    const introAnimations =
      typeof loader.getAnimations === 'function'
        ? loader.getAnimations({ subtree: true })
        : [];

    if (introAnimations.length > 0) {
      Promise.all(
        introAnimations.map((animation) =>
          animation.finished.catch(() => undefined)
        )
      ).then(() => {
        if (!cancelled) beginExit();
      });
    } else {
      // A fallback for browsers without the Web Animations API.
      fallbackTimer = window.setTimeout(beginExit, 2200);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return children;
}
