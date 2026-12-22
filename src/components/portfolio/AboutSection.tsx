'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface FileDetail {
  id: string;
  tag: string;
  shortLabel: string;
  captionTitle: string;
  title: string;
  role: string;
  badge: string;
  accent: string;
  shortSummary: string;
  bulletPoints: string[];
  techPills: string[];
  metricLabel: string;
  metricValue: string;
  barHeights: number[];
}

const DOSSIER_FILES: FileDetail[] = [
  {
    id: '01',
    tag: 'IDENTITY',
    shortLabel: 'WHO I AM.',
    captionTitle: 'FULL-STACK ENGINEER\nBUILT FOR PRODUCTION',
    title: 'Amrit Chand — Full-Stack Developer',
    role: 'Full-Stack Developer',
    badge: 'India • Remote Worldwide',
    accent: '#eafe7c',
    shortSummary:
      "I'm Amrit Chand, a Full-Stack Developer with ~2 years of hands-on experience turning product requirements into fast, scalable React, Next.js, and Node.js applications.",
    bulletPoints: [
      'Nearly 2 years shipping production web platforms across startups, clinics & businesses',
      'Strong foundation in Python, TypeScript, JavaScript, React 19 & Next.js 16',
      'Proven async remote collaboration and direct end-to-end client delivery',
    ],
    techPills: ['Next.js 16', 'React 19', 'TypeScript', 'Node.js', 'Python'],
    metricLabel: 'Production Commits & Launches',
    metricValue: '9+ Live Apps',
    barHeights: [28, 40, 35, 58, 52, 74, 86, 100],
  },
  {
    id: '02',
    tag: 'EXPERTISE',
    shortLabel: 'MY STACK.',
    captionTitle: 'FROM PIXEL-CRISP UI\nTO RESILIENT APIS',
    title: 'End-to-End Architecture & Stack',
    role: 'Frontend UI & Backend Systems',
    badge: 'MERN • Next.js • Python • PHP',
    accent: '#36d387',
    shortSummary:
      'I own the entire stack — from responsive Tailwind & GSAP/Motion interfaces to RESTful APIs, real-time Socket.io services, and MongoDB/PostgreSQL/MySQL schemas.',
    bulletPoints: [
      'Frontend: React 19, Next.js, TypeScript, Tailwind CSS, GSAP, Framer Motion',
      'Backend: Node.js, Express, Django, PHP REST APIs, Socket.io, JWT & OAuth 2.0',
      'Databases: MongoDB, PostgreSQL, Supabase, MySQL & phpMyAdmin',
    ],
    techPills: ['TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'PHP', 'Supabase'],
    metricLabel: 'Stack Coverage',
    metricValue: 'UI → DB',
    barHeights: [45, 60, 72, 68, 84, 90, 95, 100],
  },
  {
    id: '03',
    tag: 'TRACK RECORD',
    shortLabel: 'SHIPPED IT.',
    captionTitle: 'REAL CLIENT IMPACT\nACROSS INDUSTRIES',
    title: 'AI Systems, Clinics & E-Commerce',
    role: 'Proven Delivery',
    badge: '8+ Client Sites Live',
    accent: '#eafe7c',
    shortSummary:
      'Architected an AI Rubric Analyzer with Gemini & Groq LLMs (drjpnauthomeopath.in), an in-browser OCR Materia Medica library, Razorpay checkouts, and 8+ business sites.',
    bulletPoints: [
      'AI Rubric Analyzer with Google Gemini & Groq LLMs + jsPDF clinical reports',
      'In-browser Materia Medica library using react-pdf & Tesseract.js OCR search',
      'Razorpay payment gateways, admin dashboards & real-time Supabase inventory sync',
    ],
    techPills: ['Gemini & Groq', 'Tesseract OCR', 'Razorpay', 'Cloudinary', 'Socket.io'],
    metricLabel: 'Client Platforms Shipped',
    metricValue: '8+ Websites',
    barHeights: [32, 48, 55, 70, 78, 88, 94, 100],
  },
  {
    id: '04',
    tag: 'PHILOSOPHY',
    shortLabel: 'CLEAN CODE.',
    captionTitle: 'MAINTAINABLE CODE\nTHAT STAYS FAST',
    title: 'Engineering Rigor & UX Craft',
    role: 'Clean, Modular, Accessible',
    badge: 'Performance First',
    accent: '#36d387',
    shortSummary:
      'Code should be as maintainable as it is fast. I prioritize strict TypeScript, modular component design, semantic HTML, and smooth 60fps interactions.',
    bulletPoints: [
      'Readable, modular TypeScript architectures built for teams to extend',
      'Bundle-conscious, responsive layouts from mobile to 4K monitors',
      'Thoughtful micro-interactions with prefers-reduced-motion accessibility',
    ],
    techPills: ['Clean Code', 'TypeScript', 'Accessibility', '60fps Motion', 'Modular'],
    metricLabel: 'Code Quality Standard',
    metricValue: 'Zero Shortcuts',
    barHeights: [50, 62, 70, 76, 82, 90, 96, 100],
  },
  {
    id: '05',
    tag: 'COLLABORATION',
    shortLabel: "LET'S WORK.",
    captionTitle: 'READY TO BUILD\nFROM DAY ONE',
    title: 'Available for Roles & Projects',
    role: 'Full-Time & Freelance',
    badge: 'Available Now',
    accent: '#eafe7c',
    shortSummary:
      'Open for full-time software engineering roles, technical contracting, and MVP freelance builds with fast turnarounds and transparent milestone updates.',
    bulletPoints: [
      'Open to Full-Time Frontend / Full-Stack Engineering roles',
      'Available for end-to-end MVP builds, SaaS dashboards & business sites',
      'Clear async communication, weekly staging demos & 100% repo handover',
    ],
    techPills: ['Full-Time', 'Freelance', 'Contracting', 'Remote Worldwide'],
    metricLabel: 'Response Time',
    metricValue: '< 24 Hours',
    barHeights: [40, 55, 65, 78, 85, 92, 98, 100],
  },
];

function MonitorScrew({ className = '' }: { className?: string }) {
  return (
    <span
      className={`w-3.5 h-3.5 rounded-full bg-[#18181b] border border-[#09090b] flex items-center justify-center ${className}`}
    >
      <span className="w-2 h-[1.5px] bg-[#52525b] rotate-45 block" />
    </span>
  );
}

function MonitorScreen({
  item,
  isCenter,
}: {
  item: FileDetail;
  isCenter: boolean;
}) {
  return (
    <div className="rounded-xl bg-[#111115] border-2 border-[#09090b] p-3.5 sm:p-4 space-y-2.5 sm:space-y-3">
      {/* Console Header */}
      <div className="flex items-center justify-between gap-2 border-b border-[#27272a] pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-5 h-5 rounded border border-[#09090b] flex items-center justify-center text-[10px] font-mono font-black text-[#09090b] shrink-0"
            style={{ backgroundColor: item.accent }}
          >
            {item.id}
          </span>
          <span className="text-[11px] font-mono text-[#a1a1aa] truncate">
            # amrit-chand / {item.tag.toLowerCase()}
          </span>
        </div>
        <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#18181b] border border-[#3f3f46] text-[10px] font-mono text-[#d4d4d8]">
          {item.badge}
        </span>
      </div>

      {/* Title + Metric Bar Side-by-Side (landscape monitor proportion) */}
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2">
            <span
              className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase text-[#09090b]"
              style={{ backgroundColor: item.accent }}
            >
              {item.tag}
            </span>
            <span className="text-[10px] font-mono text-[#71717a] truncate">{item.role}</span>
          </div>
          <h3 className="font-heading font-bold text-base sm:text-xl text-white tracking-tight truncate">
            {item.title}
          </h3>
        </div>

        <div className="shrink-0 flex items-end gap-1 h-7">
          {item.barHeights.map((h, i) => (
            <span
              key={i}
              className="w-2 rounded-t-sm"
              style={{
                height: `${h}%`,
                backgroundColor: i >= 5 ? item.accent : '#27272a',
              }}
            />
          ))}
        </div>
      </div>

      {/* Compact Highlights Box */}
      <div className="rounded-lg bg-[#18181b] border border-[#27272a] p-2.5 sm:p-3 space-y-1.5">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="uppercase tracking-wider text-[#71717a]">{item.metricLabel}</span>
          <span className="font-bold" style={{ color: item.accent }}>
            {item.metricValue}
          </span>
        </div>

        <ul className="space-y-1 pt-1.5 border-t border-[#27272a]">
          {item.bulletPoints.map((pt, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-[11px] sm:text-xs text-[#d4d4d8] leading-snug line-clamp-1"
            >
              <span
                className="mt-1 w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: item.accent }}
              />
              <span className="truncate">{pt}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Compact Footer Row */}
      {isCenter && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap gap-1 overflow-hidden max-h-6">
            {item.techPills.slice(0, 4).map((pill) => (
              <span
                key={pill}
                className="px-2 py-0.5 rounded bg-[#18181b] border border-[#3f3f46] text-[10px] font-mono text-[#d4d4d8]"
              >
                {pill}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="shrink-0 px-2.5 py-0.5 rounded-md bg-[#27272a] hover:bg-[#eafe7c] hover:text-[#09090b] border border-[#3f3f46] text-[10px] font-mono font-bold text-white transition-colors"
          >
            Connect →
          </a>
        </div>
      )}
    </div>
  );
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 110 : -110,
    opacity: 0,
    scale: 0.95,
    rotate: dir > 0 ? 2.5 : -2.5,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -110 : 110,
    opacity: 0,
    scale: 0.95,
    rotate: dir > 0 ? -2.5 : 2.5,
  }),
};

const TITLE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function AboutSection() {
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const current = DOSSIER_FILES[activeIdx];
  const prevIdx = (activeIdx - 1 + DOSSIER_FILES.length) % DOSSIER_FILES.length;
  const nextIdx = (activeIdx + 1) % DOSSIER_FILES.length;

  const goTo = useCallback((next: number, dir?: number) => {
    setSlide(([cur]) => {
      const target = (next + DOSSIER_FILES.length) % DOSSIER_FILES.length;
      const computedDir = dir ?? (target > cur ? 1 : -1);
      return [target, computedDir];
    });
  }, []);

  const goPrev = useCallback(() => {
    setSlide(([cur]) => [(cur - 1 + DOSSIER_FILES.length) % DOSSIER_FILES.length, -1]);
  }, []);

  const goNext = useCallback(() => {
    setSlide(([cur]) => [(cur + 1) % DOSSIER_FILES.length, 1]);
  }, []);

  const stageRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef<number>(0);
  const wheelAccumRef = useRef<number>(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext]);

  // Laptop trackpad / horizontal mouse wheel swipe support (with momentum debounce)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
        e.preventDefault();
        const now = performance.now();
        if (now - wheelLockRef.current < 850) {
          wheelAccumRef.current = 0;
          return;
        }
        wheelAccumRef.current += e.deltaX;
        if (Math.abs(wheelAccumRef.current) >= 65) {
          const dir = wheelAccumRef.current > 0 ? 1 : -1;
          wheelAccumRef.current = 0;
          wheelLockRef.current = now;
          if (dir > 0) goNext();
          else goPrev();
        }
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [goPrev, goNext]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -55 || info.velocity.x < -320) goNext();
      else if (info.offset.x > 55 || info.velocity.x > 320) goPrev();
    },
    [goNext, goPrev]
  );

  return (
    <section id="about" className="min-h-[100svh] py-10 sm:py-12 flex flex-col justify-center">
      <div className="space-y-4 sm:space-y-5">
        {/* Eyebrow */}
        <ScrollReveal>
          <div className="flex justify-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[10px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
              <span className="w-2 h-2 rounded-full bg-[#36d387]" />
              01 &bull; About Me
            </span>
          </div>
        </ScrollReveal>

        {/* Full-bleed Title Strip + 3-Monitor Stage (fits in 100vh) */}
        <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-x-clip space-y-3 sm:space-y-4">
          {/* Oversized circular sliding title strip (glides smoothly in sync with monitors) */}
          <div className="relative h-[68px] sm:h-[88px] md:h-[104px] flex items-center justify-center overflow-hidden select-none">
            {DOSSIER_FILES.map((item, idx) => {
              const total = DOSSIER_FILES.length;
              let rel = (idx - activeIdx + total) % total;
              if (rel > total / 2) rel -= total; // -2, -1, 0, +1, +2

              const isCenter = rel === 0;
              const isAdjacent = Math.abs(rel) === 1;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (rel === -1) goPrev();
                    else if (rel === 1) goNext();
                  }}
                  initial={false}
                  animate={{
                    x: `${rel * 112}%`,
                    scale: isCenter ? 1 : 0.88,
                    opacity: isCenter ? 1 : isAdjacent ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: isCenter ? 10 : 5,
                    pointerEvents: isAdjacent ? 'auto' : 'none',
                    fontSize: 'clamp(2.5rem, 6.8vw, 5.8rem)',
                    lineHeight: 0.95,
                  }}
                  className={`absolute whitespace-nowrap font-heading font-black uppercase tracking-tight transition-colors duration-500 ${
                    isCenter
                      ? 'text-white'
                      : 'text-[#303036] hover:text-[#52525b] cursor-pointer'
                  }`}
                >
                  {item.shortLabel}
                </motion.button>
              );
            })}
          </div>

          {/* 3-Card Curved Semicircular Sliding Monitor Carousel */}
          <div
            ref={stageRef}
            className="relative h-[380px] sm:h-[400px] flex items-center justify-center px-4 sm:px-6 overflow-visible touch-pan-y"
          >
            {/* Floating Left Arrow (centered in the 85px gap) */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="absolute left-2 sm:left-6 lg:left-[calc(50%-334px)] z-30 w-10 h-10 rounded-full bg-[#f4f4f5] text-[#09090b] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] hover:bg-[#eafe7c] flex items-center justify-center text-base font-black transition-colors active:scale-95 cursor-pointer"
            >
              ←
            </button>

            {/* All 5 Monitors Mounted on a Curved Semicircular Arc */}
            {DOSSIER_FILES.map((item, idx) => {
              const total = DOSSIER_FILES.length;
              let rel = (idx - activeIdx + total) % total;
              if (rel > total / 2) rel -= total; // -2, -1, 0, +1, +2

              const isCenter = rel === 0;
              const isAdjacent = Math.abs(rel) === 1;
              const xOffset = rel * 580;
              const yArcOffset = rel * rel * 42; // semicircular arc drop

              return (
                <motion.div
                  key={item.id}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={isCenter ? handleDragEnd : undefined}
                  onClick={() => {
                    if (rel === -1) goPrev();
                    else if (rel === 1) goNext();
                  }}
                  initial={false}
                  animate={{
                    x: xOffset,
                    y: yArcOffset,
                    scale: isCenter ? 1 : isAdjacent ? 0.84 : 0.65,
                    rotate: rel * 7.5,
                    opacity: isCenter ? 1 : isAdjacent ? 0.78 : 0,
                  }}
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    zIndex: isCenter ? 20 : isAdjacent ? 10 : 0,
                    pointerEvents: isCenter || isAdjacent ? 'auto' : 'none',
                  }}
                  className={`absolute w-[calc(100%-2.5rem)] max-w-[540px] will-change-transform select-none cursor-pointer ${
                    isAdjacent ? 'hidden md:block hover:opacity-95' : ''
                  }`}
                >
                  {/* Top Hardware Cable Loop + Switch SVG (visible on active monitor) */}
                  <div
                    className={`transition-opacity duration-300 ${
                      isCenter ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <svg
                      viewBox="0 0 220 34"
                      className="w-44 sm:w-52 h-8 mx-auto -mb-1 pointer-events-none"
                      fill="none"
                    >
                      <path
                        d="M22 33 C22 6, 56 6, 70 22 C84 36, 114 4, 134 22 C148 34, 162 12, 168 33"
                        stroke="#3f3f46"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M22 33 C22 6, 56 6, 70 22 C84 36, 114 4, 134 22 C148 34, 162 12, 168 33"
                        stroke="#eafe7c"
                        strokeWidth="2.5"
                        strokeDasharray="6 6"
                        strokeLinecap="round"
                      />
                      <line x1="194" y1="33" x2="202" y2="14" stroke="#71717a" strokeWidth="2.5" />
                      <circle cx="203" cy="12" r="3.5" fill="#36d387" stroke="#09090b" strokeWidth="1.5" />
                    </svg>
                  </div>

                  <div className="rounded-3xl bg-[#27272a] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] p-3.5 sm:p-5">
                    {/* Top Screws */}
                    <div className="flex items-center justify-between px-1 pb-2.5">
                      <MonitorScrew />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717a]">
                        dossier-console // {item.id} of 05
                      </span>
                      <MonitorScrew />
                    </div>

                    {/* Inner Screen */}
                    <MonitorScreen item={item} isCenter={isCenter} />

                    {/* Bottom Vent Slots + Screw */}
                    <div className="flex items-center justify-between px-1 pt-3">
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: 8 }).map((_, k) => (
                          <span
                            key={k}
                            className="w-1.5 h-3.5 bg-[#18181b] border border-[#09090b] rounded-full -skew-x-12"
                          />
                        ))}
                      </div>
                      <MonitorScrew />
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Floating Right Arrow (centered in the 85px gap) */}
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="absolute right-2 sm:right-6 lg:right-[calc(50%-334px)] z-30 w-10 h-10 rounded-full bg-[#f4f4f5] text-[#09090b] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] hover:bg-[#eafe7c] flex items-center justify-center text-base font-black transition-colors active:scale-95 cursor-pointer"
            >
              →
            </button>
          </div>
        </div>

        {/* 2-Column Caption Footer with 1px Vertical Hairline (exact Sentry pattern) */}
        <div className="max-w-3xl mx-auto pt-4 sm:pt-5 overflow-hidden">
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center"
            >
              <div className="md:col-span-5 md:text-right">
                <h2 className="font-heading font-black uppercase text-xl sm:text-2xl text-white tracking-tight leading-[1.08] whitespace-pre-line">
                  {current.captionTitle}
                </h2>
              </div>

              <div className="hidden md:flex md:col-span-1 justify-center">
                <span className="w-[1px] h-16 bg-[#3f3f46]" />
              </div>

              <div className="md:col-span-6">
                <p className="text-sm text-[#d4d4d8] leading-relaxed line-clamp-3">
                  {current.shortSummary}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-2.5 pt-2">
          {DOSSIER_FILES.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`View ${item.title}`}
                className={`h-3 rounded-full border-2 border-[#09090b] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'w-7 bg-[#eafe7c] shadow-[2px_2px_0_#09090b]'
                    : 'w-3 bg-[#27272a] hover:bg-[#52525b]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
