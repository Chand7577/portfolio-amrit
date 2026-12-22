'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      // Frame-rate independent lerp prevents tween-restart jerks on trackpad/wheel
      lerp: 0.1,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    // Sync lenis scroll events → ScrollTrigger so pinned sections track correctly
    lenis.on('scroll', ScrollTrigger.update);

    // Drive lenis via GSAP ticker — both share one rAF loop, no double frames
    // GSAP ticker time is in SECONDS; lenis.raf() expects MILLISECONDS
    const tickerCb = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerCb);

    // Disable GSAP lagSmoothing so GSAP never warps the timestamp fed to Lenis
    gsap.ticker.lagSmoothing(0);

    // Intercept all in-page #hash anchor clicks so they smooth-scroll via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const id = hash.slice(1);
      if (id === 'home') {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.15 });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.15 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      gsap.ticker.remove(tickerCb);
      delete (window as any).__lenis;
    };
  }, []);

  return lenisRef;
}
