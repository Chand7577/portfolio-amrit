'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import type { CameraMode, JourneyMotionState } from '@/components/ui/MotorcycleJourney';
import { SCROLL_CARD_CONFIG } from '@/components/ui/journey/sceneConfig';

const MotorcycleJourney = dynamic(
  () => import('@/components/ui/MotorcycleJourney'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-[#18181b] text-xs font-mono text-[#a1a1aa]">
        Initializing 3D Landscape...
      </div>
    ),
  }
);

const CYCLE_MODES: CameraMode[] = ['fisheye', 'chase', 'low'];

interface StoryCard {
  num: string;
  tag: string;
  title: string;
  body: string;
  pill: string;
  side: -1 | 1; // alternates left (-1) and right (+1) of the road
  navId: string; // matches Navbar pill item
}

const STORY_CARDS: StoryCard[] = [
  {
    num: '01',
    tag: 'ABOUT ME',
    title: 'Amrit Chand',
    body: 'Full-Stack Developer with 1.5+ years shipping fast, scalable web platforms from India for global teams.',
    pill: 'Remote Worldwide',
    side: -1,
    navId: 'about',
  },
  {
    num: '02',
    tag: 'WHAT I DO',
    title: 'End-to-End Apps',
    body: 'Architecting React 19, Next.js & TypeScript interfaces backed by Node.js, Express, MongoDB & PostgreSQL.',
    pill: 'MERN & Next.js',
    side: 1,
    navId: 'about',
  },
  {
    num: '03',
    tag: 'WHY FULL-STACK',
    title: 'Craft + Systems',
    body: 'I enjoy owning the whole flow — from 60fps motion & crisp UI down to resilient APIs and database design.',
    pill: 'UI to Database',
    side: -1,
    navId: 'experience',
  },
  {
    num: '04',
    tag: 'IMPACT',
    title: 'Real Production',
    body: 'Shipped 8+ client websites, an AI Rubric Analyzer with Gemini & Groq LLMs, and live OCR libraries.',
    pill: '8+ Launches',
    side: 1,
    navId: 'projects',
  },
  {
    num: '05',
    tag: 'COLLABORATE',
    title: "Let's Build",
    body: 'Open for full-time engineering roles, technical contracting, and MVP freelance builds with fast turnarounds.',
    pill: 'Available Now',
    side: -1,
    navId: 'contact',
  },
];

// Each card occupies a staggered segment across [0.04, 0.90] so only ONE card
// is in focus at a time while the next card spawns as a distant silhouette.
const CARD_SPAN = SCROLL_CARD_CONFIG.cardSpan;
const CARD_STEP = SCROLL_CARD_CONFIG.cardStep;
const CARD_FIRST_START = SCROLL_CARD_CONFIG.firstCardStart;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t); // power2.out
const easeInQuad = (t: number) => t * t; // power2.in

export default function MotorcycleTestSection() {
  const [cameraMode, setCameraMode] = useState<CameraMode>('fisheye');
  const [boosted, setBoosted] = useState(true);
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);
  const [hudPhase, setHudPhase] = useState<'intro' | 'riding' | 'outro'>('intro');

  const outerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const introRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const speedBlurRef = useRef<HTMLDivElement>(null);

  const motionStateRef = useRef<JourneyMotionState>({
    progress: 0,
    velocity: 0,
    leanTarget: 0,
    beamFocusX: 0,
    beamBoost: 0,
  });

  const focusedIdxRef = useRef<number | null>(null);
  const hudPhaseRef = useRef<'intro' | 'riding' | 'outro'>('intro');
  const cameraModeRef = useRef<CameraMode>('fisheye');
  const lastNavDispatchedRef = useRef<string | null>(null);

  const scrollToTarget = useCallback((selectorOrProgress: string | number) => {
    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (
            target: number | HTMLElement | string,
            options?: { offset?: number; duration?: number }
          ) => void;
        };
      }
    ).__lenis;

    if (typeof selectorOrProgress === 'string') {
      const el = document.querySelector(selectorOrProgress) as HTMLElement | null;
      if (el) {
        if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.2 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const outer = outerRef.current;
    if (!outer) return;
    const rect = outer.getBoundingClientRect();
    const outerTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
    const targetY = outerTop + selectorOrProgress * scrollable;

    if (lenis) lenis.scrollTo(targetY, { duration: 1.0 });
    else window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let prevProgress = 0;
    let smoothVelocity = 0;
    let isNearViewport = true;

    const updateFrame = () => {
      if (!isNearViewport || !outer) {
        rafId = null;
        return;
      }
      if (outer) {
        const rect = outer.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const rawProgress = clamp01(-rect.top / scrollable);
        const isInsideSection = rect.top <= 120 && rect.bottom >= window.innerHeight - 120;

        // Smooth scroll velocity (decays smoothly when user stops scrolling)
        const instantVel = Math.abs(rawProgress - prevProgress) * 95;
        prevProgress = rawProgress;
        smoothVelocity += (instantVel - smoothVelocity) * 0.14;
        if (smoothVelocity < 0.002) smoothVelocity = 0;

        const isMobile = window.innerWidth < 768;

        // Determine active card & 4-phase billboard transforms
        let currentFocused: number | null = null;
        let nextLean = 0;
        let beamX = 0;
        let beamBoost = 0;

        for (let i = 0; i < STORY_CARDS.length; i++) {
          const cardEl = cardRefs.current[i];
          if (!cardEl) continue;

          const start = CARD_FIRST_START + i * CARD_STEP;
          const u = (rawProgress - start) / CARD_SPAN;

          if (u <= 0 || u >= 1) {
            cardEl.style.opacity = '0';
            cardEl.style.pointerEvents = 'none';
            cardEl.style.filter = 'none';
            cardEl.style.transform = prefersReduced
              ? 'translate3d(0, 24px, 0)'
              : 'perspective(1200px) translate3d(0, -90px, 0) scale(0.08)';
            continue;
          }

          const side = STORY_CARDS[i].side;

          if (prefersReduced) {
            // Reduced-motion fallback: simple fade & gentle slide
            const fade =
              u < 0.2 ? u / 0.2 : u > 0.8 ? (1 - u) / 0.2 : 1;
            const slideY = u < 0.2 ? (1 - u / 0.2) * 18 : u > 0.8 ? ((u - 0.8) / 0.2) * -18 : 0;
            cardEl.style.opacity = fade.toFixed(3);
            cardEl.style.filter = 'none';
            cardEl.style.transform = `translate3d(0, ${slideY.toFixed(1)}px, 0)`;
            cardEl.style.pointerEvents = u >= 0.35 && u <= 0.78 ? 'auto' : 'none';
            if (u >= 0.42 && u <= 0.76) {
              currentFocused = i;
            }
            continue;
          }

          let scale = 0.1;
          let opacity = 0;
          let blur = 10;
          let x = 0;
          let y = -90;
          let rotY = 0;

          const sideOffsetFar = isMobile ? 0 : side * 240;
          const sideOffsetFocus = isMobile ? 0 : side * 195;
          const sideOffsetPass = isMobile ? 0 : side * 420;
          const focusY = isMobile ? -115 : -105;
          const focusScaleMax = isMobile ? 0.9 : 1.0;
          const focusScaleBase = isMobile ? 0.88 : 0.96;

          if (u < 0.18) {
            // Phase 1: Distant spawn near horizon
            const t = u / 0.18;
            scale = lerp(0.1, 0.28, t);
            opacity = lerp(0, 0.35, t);
            blur = lerp(10, 5, t);
            x = sideOffsetFar;
            y = -110;
            rotY = isMobile ? 0 : side * -24;
            nextLean = side * 0.45;
          } else if (u < 0.44) {
            // Phase 2: Approach toward rider's upper-side sweet spot (power2.out)
            const t = easeOutQuad((u - 0.18) / 0.26);
            scale = lerp(0.28, focusScaleBase, t);
            opacity = lerp(0.35, 1.0, t);
            blur = lerp(5, 0, t);
            x = lerp(sideOffsetFar, sideOffsetFocus, t);
            y = lerp(-110, focusY, t);
            rotY = isMobile ? 0 : lerp(side * -24, side * -6, t);
            nextLean = side * lerp(0.45, 0.85, t);
            beamX = side * lerp(0.8, 0.2, t);
            beamBoost = t * 0.6;
          } else if (u < 0.74) {
            // Phase 3: Focus sweet spot — offset above & to lane side so rider stays visible
            const t = (u - 0.44) / 0.3;
            scale = lerp(focusScaleBase, focusScaleMax, t);
            opacity = 1;
            blur = 0;
            x = sideOffsetFocus;
            y = focusY;
            rotY = isMobile ? 0 : lerp(side * -6, side * -2, t);
            currentFocused = i;
            nextLean = side * lerp(0.85, 0.25, t);
            beamX = side * lerp(0.2, 0, t);
            beamBoost = 1;
          } else {
            // Phase 4: Pass-by whizzing past the helmet (power2.in)
            const t = easeInQuad((u - 0.74) / 0.26);
            scale = lerp(focusScaleMax, isMobile ? 1.65 : 2.15, t);
            opacity = lerp(1, 0, t);
            blur = lerp(0, 10, t);
            x = lerp(sideOffsetFocus, sideOffsetPass, t);
            y = lerp(focusY, 60, t);
            rotY = isMobile ? 0 : lerp(side * -2, side * 28, t);
            beamBoost = 1 - t;
          }

          cardEl.style.opacity = opacity.toFixed(3);
          cardEl.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
          cardEl.style.transform = `perspective(1200px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${rotY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
          cardEl.style.pointerEvents = u >= 0.4 && u <= 0.76 ? 'auto' : 'none';
        }

        // Update Three.js shared motion ref (zero React re-renders)
        motionStateRef.current.progress = rawProgress;
        motionStateRef.current.velocity = smoothVelocity;
        motionStateRef.current.leanTarget = nextLean;
        motionStateRef.current.beamFocusX = beamX;
        motionStateRef.current.beamBoost = beamBoost;

        // Intro ("Scroll to ride") opacity
        if (introRef.current) {
          const introOp = rawProgress < 0.08 ? 1 - rawProgress / 0.08 : 0;
          introRef.current.style.opacity = introOp.toFixed(3);
          introRef.current.style.transform = `translate3d(0, ${(rawProgress * -60).toFixed(1)}px, 0)`;
          introRef.current.style.pointerEvents = introOp > 0.2 ? 'auto' : 'none';
        }

        // Outro ("Let's Build" CTA) after Card 05
        if (outroRef.current) {
          const outroT = clamp01((rawProgress - 0.89) / 0.08);
          const outroEase = easeOutQuad(outroT);
          outroRef.current.style.opacity = outroEase.toFixed(3);
          outroRef.current.style.transform = `translate3d(0, ${lerp(28, 0, outroEase).toFixed(1)}px, 0) scale(${lerp(0.92, 1, outroEase).toFixed(3)})`;
          outroRef.current.style.pointerEvents = outroT > 0.35 ? 'auto' : 'none';
        }

        // Bottom progress bar fill
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${rawProgress.toFixed(4)})`;
        }

        // Speed-reactive radial edge blur overlay
        if (speedBlurRef.current) {
          const blurOp = clamp01(smoothVelocity * 0.55);
          speedBlurRef.current.style.opacity = blurOp.toFixed(3);
        }

        // Sync React state only on discrete transitions
        if (currentFocused !== focusedIdxRef.current) {
          focusedIdxRef.current = currentFocused;
          setFocusedIdx(currentFocused);
        }

        const nextPhase: 'intro' | 'riding' | 'outro' =
          rawProgress < 0.07 ? 'intro' : rawProgress > 0.9 ? 'outro' : 'riding';
        if (nextPhase !== hudPhaseRef.current) {
          hudPhaseRef.current = nextPhase;
          setHudPhase(nextPhase);
        }

        // Cycle camera mode smoothly as user scrolls: fisheye -> chase -> low
        const cycleIdx = Math.min(5, Math.floor(rawProgress * 6)) % CYCLE_MODES.length;
        const nextCamMode = CYCLE_MODES[cycleIdx];
        if (nextCamMode !== cameraModeRef.current) {
          cameraModeRef.current = nextCamMode;
          setCameraMode(nextCamMode);
        }

        // Highlight matching Navbar pill item while inside this section
        const navTarget = isInsideSection
          ? currentFocused !== null
            ? STORY_CARDS[currentFocused].navId
            : rawProgress > 0.9
              ? 'contact'
              : 'about'
          : null;
        if (navTarget !== lastNavDispatchedRef.current) {
          lastNavDispatchedRef.current = navTarget;
          window.dispatchEvent(
            new CustomEvent('motorcycle-nav-highlight', { detail: navTarget })
          );
        }
      }

      rafId = requestAnimationFrame(updateFrame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport && rafId === null) {
          rafId = requestAnimationFrame(updateFrame);
        } else if (!isNearViewport && rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { rootMargin: '150px 0px' }
    );
    io.observe(outer);

    rafId = requestAnimationFrame(updateFrame);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      window.dispatchEvent(new CustomEvent('motorcycle-nav-highlight', { detail: null }));
    };
  }, []);

  // Scroll positions corresponding to the sweet spot (u = 0.58) of each card
  const getCardFocusProgress = (idx: number) =>
    CARD_FIRST_START + idx * CARD_STEP + CARD_SPAN * 0.58;

  return (
    <section
      id="about"
      ref={outerRef}
      className={`relative w-full ${SCROLL_CARD_CONFIG.scrollHeightClass} bg-[#18181b]`}
    >
      {/* Pinned 100vw x 100vh Monitor Stage */}
      <div className="sticky top-0 w-full h-[100svh] min-h-[640px] overflow-hidden bg-[#18181b] border-y border-[#3f3f46] select-none">
        {/* Full-Bleed 3D Motorcycle Canvas */}
        <div className="absolute inset-0 w-full h-full">
          <MotorcycleJourney
            boosted={boosted}
            cameraMode={cameraMode}
            motionStateRef={motionStateRef}
          />
        </div>

        {/* Speed-Reactive Radial Edge Streak Overlay */}
        <div
          ref={speedBlurRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150"
          style={{
            background:
              'radial-gradient(ellipse 68% 64% at 50% 50%, transparent 45%, rgba(234, 254, 124, 0.08) 82%, rgba(54, 211, 135, 0.14) 100%)',
          }}
        />

        {/* Monitor Vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 84% 80% at 50% 52%, transparent 50%, rgba(12, 12, 14, 0.8) 100%)',
          }}
        />

        {/* Monitor Corner Reticle Brackets */}
        <div className="pointer-events-none absolute inset-3 sm:inset-5">
          <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#eafe7c]/60 rounded-tl-sm" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#eafe7c]/60 rounded-tr-sm" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#eafe7c]/60 rounded-bl-sm" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#eafe7c]/60 rounded-br-sm" />
        </div>

        {/* ── Top Monitor HUD Bar (kept below main fixed Navbar) ── */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-6 sm:px-10 pt-20 sm:pt-22 pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181b]/90 border border-[#3f3f46] text-[11px] font-mono text-[#d4d4d8]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#eafe7c] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#eafe7c] shadow-[0_0_8px_#eafe7c]" />
              </span>
              <span className="text-[#eafe7c] font-bold">MISTY HORIZON</span>
              <span className="text-[#71717a]">&bull;</span>
              <span className="hidden sm:inline text-[#a1a1aa]">
                {hudPhase === 'intro'
                  ? 'Scroll down to ride'
                  : hudPhase === 'outro'
                    ? 'Journey complete'
                    : focusedIdx !== null
                      ? `Checkpoint ${STORY_CARDS[focusedIdx].num} / 05`
                      : 'Approaching horizon...'}
              </span>
            </div>
          </div>

          {/* Boost Control */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => setBoosted((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold border transition-all active:scale-95 ${
                boosted
                  ? 'bg-[#eafe7c] text-[#070708] border-[#eafe7c] shadow-[0_0_20px_rgba(234,254,124,0.35)]'
                  : 'bg-[#27272a]/90 text-[#eafe7c] border-[#3f3f46] hover:border-[#eafe7c]/60'
              }`}
            >
              {boosted ? 'BOOST ⚡' : 'BOOST'}
            </button>
          </div>
        </div>

        {/* ── Intro Prompt ("Scroll to ride") ── */}
        <div
          ref={introRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center pb-24 px-6 text-center will-change-transform"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#27272a]/90 border border-[#3f3f46] text-[10px] font-mono uppercase tracking-[0.22em] text-[#eafe7c] mb-4">
            01 &bull; About Me
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl text-white tracking-tight">
            Scroll to Ride
          </h2>
          <p className="mt-2.5 max-w-md text-xs sm:text-sm text-[#a1a1aa]">
            Each roadside milestone approaches from the misty horizon as you travel down the highway.
          </p>
          <div className="mt-6 flex flex-col items-center gap-1.5 text-[#eafe7c]">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em]">
              Scroll Down
            </span>
            <span className="text-lg animate-bounce">↓</span>
          </div>
        </div>

        {/* ── 5 Z-Axis Roadside Billboard Cards (One in Focus at a Time) ── */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4">
          {STORY_CARDS.map((card, idx) => {
            const isFocused = focusedIdx === idx;
            return (
              <div
                key={card.num}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{ opacity: 0 }}
                className="absolute will-change-transform"
              >
                <div
                  className={`w-[270px] sm:w-[320px] md:w-[340px] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 border transition-[border-color,box-shadow,background-color] duration-300 ${
                    isFocused
                      ? 'bg-[#121216]/94 border-[#eafe7c] shadow-[0_0_50px_rgba(234,254,124,0.22),0_20px_50px_rgba(0,0,0,0.75)]'
                      : 'bg-[#18181b]/90 border-[#3f3f46]'
                  }`}
                >
                  {/* Stagger 1: Top Eyebrow + ACTIVE Tag */}
                  <div
                    className={`flex items-center justify-between gap-2 transition-all duration-300 ${
                      isFocused ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-1'
                    }`}
                    style={{ transitionDelay: isFocused ? '0ms' : '0ms' }}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold tracking-[0.16em] uppercase ${
                        isFocused ? 'text-[#eafe7c]' : 'text-[#36d387]'
                      }`}
                    >
                      {card.num} &bull; {card.tag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${
                        isFocused
                          ? 'bg-[#eafe7c]/15 text-[#eafe7c] border-[#eafe7c]/50'
                          : 'bg-[#27272a] text-[#71717a] border-[#3f3f46]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isFocused ? 'bg-[#eafe7c] animate-pulse' : 'bg-[#52525b]'
                        }`}
                      />
                      {isFocused ? 'ACTIVE' : 'EN ROUTE'}
                    </span>
                  </div>

                  {/* Stagger 2: Title */}
                  <h3
                    className={`font-heading text-2xl sm:text-3xl text-white leading-tight transition-all duration-300 ${
                      isFocused ? 'opacity-100 translate-y-0' : 'opacity-75 translate-y-1.5'
                    }`}
                    style={{ transitionDelay: isFocused ? '70ms' : '0ms' }}
                  >
                    {card.title}
                  </h3>

                  {/* Stagger 3: Body */}
                  <p
                    className={`text-xs sm:text-sm text-[#d4d4d8] leading-relaxed transition-all duration-300 ${
                      isFocused ? 'opacity-100 translate-y-0' : 'opacity-65 translate-y-2'
                    }`}
                    style={{ transitionDelay: isFocused ? '140ms' : '0ms' }}
                  >
                    {card.body}
                  </p>

                  {/* Stagger 4: Footer */}
                  <div
                    className={`flex items-center justify-between pt-3 border-t border-[#3f3f46]/80 transition-all duration-300 ${
                      isFocused ? 'opacity-100 translate-y-0' : 'opacity-60 translate-y-2'
                    }`}
                    style={{ transitionDelay: isFocused ? '210ms' : '0ms' }}
                  >
                    <span className="text-[11px] font-mono text-[#36d387] font-medium">
                      {card.pill}
                    </span>
                    <span className="text-[10px] font-mono text-[#a1a1aa]">
                      {card.side === -1 ? 'LEFT LANE' : 'RIGHT LANE'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Outro Centered CTA ("Let's Build") ── */}
        <div
          ref={outroRef}
          style={{ opacity: 0, pointerEvents: 'none' }}
          className="absolute inset-0 z-10 flex items-center justify-center px-6 will-change-transform"
        >
          <div className="max-w-md w-full rounded-2xl bg-[#27272a]/95 border border-[#eafe7c] p-6 sm:p-8 text-center shadow-[0_0_60px_rgba(234,254,124,0.2)]">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eafe7c]/15 border border-[#eafe7c]/40 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#eafe7c]">
              End of Route &bull; 05 / 05
            </span>
            <h3 className="mt-4 font-heading text-3xl sm:text-4xl text-white">
              Let&apos;s Build
            </h3>
            <p className="mt-2.5 text-xs sm:text-sm text-[#d4d4d8] leading-relaxed">
              Ready to ship your next web application, AI integration, or high-craft product? Let&apos;s talk.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToTarget('#contact')}
                className="px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#070708] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#f2ff9e] transition-colors cursor-pointer"
              >
                Let&apos;s Build Together →
              </button>
              <button
                type="button"
                onClick={() => scrollToTarget(0)}
                className="px-4 py-2.5 rounded-full bg-[#18181b] border border-[#3f3f46] text-[#d4d4d8] text-xs font-mono hover:border-[#eafe7c]/60 transition-colors cursor-pointer"
              >
                Replay Ride ↺
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom Scroll Progress Bar + Clickable Checkpoint Dots (01–05) ── */}
        <div className="absolute bottom-5 sm:bottom-7 inset-x-0 z-20 flex flex-col items-center gap-2.5 px-6 pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-3 sm:gap-4 px-4 py-2 rounded-full bg-[#18181b]/90 border border-[#3f3f46]">
            {STORY_CARDS.map((card, idx) => {
              const isActive = focusedIdx === idx;
              return (
                <button
                  key={card.num}
                  type="button"
                  onClick={() => scrollToTarget(getCardFocusProgress(idx))}
                  aria-label={`Jump to ${card.num} ${card.tag}`}
                  className="group flex items-center gap-1.5 cursor-pointer"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-[#eafe7c] scale-125 shadow-[0_0_10px_#eafe7c]'
                        : 'bg-[#3f3f46] group-hover:bg-[#a1a1aa]'
                    }`}
                  />
                  <span
                    className={`text-[10px] font-mono transition-colors ${
                      isActive
                        ? 'text-[#eafe7c] font-bold'
                        : 'text-[#71717a] group-hover:text-[#d4d4d8]'
                    }`}
                  >
                    {card.num}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Continuous Progress Bar */}
          <div className="relative w-52 sm:w-72 h-1 rounded-full bg-[#27272a] border border-[#3f3f46] overflow-hidden">
            <div
              ref={progressFillRef}
              className="w-full h-full bg-gradient-to-r from-[#36d387] to-[#eafe7c] origin-left will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
