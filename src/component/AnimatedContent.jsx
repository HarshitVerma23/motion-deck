'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const WIPES = {
  up: 'linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  down: 'linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  left: 'linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  right: 'linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  center:
    'radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const AnimatedContent = ({
  children,
  container,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'power3.out',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  blur = 0,
  rotate = 0,
  tilt = 0,
  wipe = 'none',
  threshold = 0.1,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  once = true,
  scrub = false,
  disappearAfter = 0,
  disappearDuration = 0.5,
  disappearEase = 'power3.in',
  onStart,
  onComplete,
  onDisappearanceComplete,
  className = '',
  style,
  ...props
}) => {
const ref = useRef(null);
const callbacksRef = useRef({ onStart, onComplete, onDisappearanceComplete });

useIsomorphicLayoutEffect(() => {
  callbacksRef.current = { onStart, onComplete, onDisappearanceComplete };
}, [onStart, onComplete, onDisappearanceComplete]);

useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let scroller = container || document.getElementById('snap-main-container') || null;
    if (typeof scroller === 'string') scroller = document.querySelector(scroller);

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let active = true;
    let refreshFrame = 0;
    let resizeObserver;
    let intersectionObserver;

    const scheduleRefresh = () => {
      if (!active || trigger === 'mount') return;
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);

      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        if (active) ScrollTrigger.refresh();
      });
    };

    const ctx = gsap.context(() => {
      const targets = stagger > 0 && el.children.length
        ? Array.from(el.children)
        : [el];

      const horizontal = direction === 'horizontal';
      const axis = horizontal ? 'x' : 'y';
      const sign = reverse ? -1 : 1;
      const mask = WIPES[wipe];

      // The wrapper must never remain hidden if motion is reduced or a trigger
      // cannot be created. The animation controls the visual state from here.
      gsap.set(el, { visibility: 'visible' });

      if (reduceMotion) {
        gsap.set(targets, {
          clearProps: 'opacity,transform,filter,maskImage,webkitMaskImage',
        });
        callbacksRef.current.onComplete?.();
        return;
      }

      const from = {
        [axis]: distance * sign,
        scale,
        opacity: animateOpacity ? initialOpacity : 1,
      };

      const to = {
        [axis]: 0,
        scale: 1,
        opacity: 1,
        duration,
        ease,
      };

      if (blur > 0) {
        from.filter = `blur(${blur}px)`;
        to.filter = 'blur(0px)';
      }

      if (rotate) {
        from.rotation = rotate * sign;
        to.rotation = 0;
      }

      if (tilt) {
        const tiltAxis = horizontal ? 'rotationY' : 'rotationX';
        from[tiltAxis] = horizontal ? -tilt * sign : tilt * sign;
        to[tiltAxis] = 0;
        from.transformPerspective = 900;
        to.transformPerspective = 900;
      }

      if (mask) {
        gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
        from['--ac-wipe'] = 0;
        to['--ac-wipe'] = 1;
      }

      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      const settle = () => {
        if (scrub) return;
        gsap.set(targets, {
          clearProps: mask
            ? 'filter,transform,maskImage,webkitMaskImage'
            : 'filter,transform',
        });
      };

      const disappear = () => {
        if (disappearAfter <= 0) return;

        const out = {
          [axis]: -distance * sign,
          scale: 0.8,
          opacity: animateOpacity ? initialOpacity : 0,
          delay: disappearAfter,
          duration: disappearDuration,
          ease: disappearEase,
          onComplete: () => callbacksRef.current.onDisappearanceComplete?.(),
        };

        if (blur > 0) out.filter = `blur(${blur}px)`;
        if (stagger > 0) out.stagger = { each: stagger, from: staggerFrom };
        gsap.to(targets, out);
      };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => callbacksRef.current.onStart?.(),
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          settle();
          if (once && !scrub) disappear();
        },
      });

      tl.fromTo(targets, from, to, scrub ? 0 : Math.max(delay, 0));

      if (trigger === 'mount') {
        tl.play();
        return;
      }

      const safeThreshold = clamp(Number(threshold) || 0, 0, 1);
      const start = `top ${Math.round((1 - safeThreshold) * 100)}%`;

      // Standard one-shot reveals use IntersectionObserver. It responds to the
      // actual viewport/container intersection and is not dependent on
      // ScrollTrigger measuring positions before the pinned hero and fonts settle.
      // ScrollTrigger remains in use for scrubbed and reversible animations.
      if (!scrub && once && trigger === 'scroll' && 'IntersectionObserver' in window) {
        const observerRoot =
          scroller && scroller !== window && scroller !== document ? scroller : null;
        const rootHeight = observerRoot?.clientHeight || window.innerHeight;
        const bottomInset = Math.round(rootHeight * safeThreshold);
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              intersectionObserver?.disconnect();
              tl.play();
            }
          },
          {
            root: observerRoot,
            rootMargin: `0px 0px -${bottomInset}px 0px`,
            threshold: 0,
          }
        );

        intersectionObserver.observe(el);
        return;
      }

      if (scrub) {
        ScrollTrigger.create({
          trigger: el,
          scroller,
          start,
          end: `top ${Math.max((1 - safeThreshold) * 100 - 45, 5)}%`,
          scrub: scrub === true ? true : Math.max(Number(scrub) || 0, 0.01),
          animation: tl,
          invalidateOnRefresh: true,
        });
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        scroller,
        start,
        once,
        invalidateOnRefresh: true,
        onEnter: () => tl.play(),
        onLeaveBack: once
          ? undefined
          : () => {
              if (mask) gsap.set(targets, { maskImage: mask, webkitMaskImage: mask });
              tl.reverse();
            },
      });
    }, el);

    // Keep the desktop pinned hero's ScrollTrigger measurements in sync with
    // the final page layout, even though standard reveals use IntersectionObserver.
    scheduleRefresh();

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRefresh).catch(() => {});
    }

    window.addEventListener('load', scheduleRefresh, { once: true });

    if (typeof ResizeObserver !== 'undefined' && el.parentElement) {
      resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(el.parentElement);
    }

    return () => {
      active = false;
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      window.removeEventListener('load', scheduleRefresh);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      ctx.revert();
    };
  }, [
    container,
    distance,
    direction,
    reverse,
    duration,
    ease,
    initialOpacity,
    animateOpacity,
    scale,
    blur,
    rotate,
    tilt,
    wipe,
    threshold,
    delay,
    stagger,
    staggerFrom,
    trigger,
    once,
    scrub,
    disappearAfter,
    disappearDuration,
    disappearEase,
  ]);

  return (
    <div
      ref={ref}
      className={['invisible', className].filter(Boolean).join(' ')}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};

export default AnimatedContent;
