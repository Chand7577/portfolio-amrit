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

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tickerCb);
      delete (window as any).__lenis;
    };
  }, []);

  return lenisRef;
}
