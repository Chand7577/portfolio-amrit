'use client';

import React from 'react';

interface AnimatedProcessBeamProps {
  className?: string;
}

const LEFT_NODES = [
  'Product Vision & Goals',
  'UI/UX & Design Systems',
  'Feature Scope & Specs',
  'Database & API Architecture',
  'Deadlines & Milestones',
];

const RIGHT_NODES = [
  'High-Performance Next.js App',
  'Type-Safe Scalable Codebase',
  'Responsive Mobile-First UX',
  'Core Web Vitals 95+ & SEO',
  'Complete Handover & Support',
];

const CENTER_STEPS = [
  { step: '1', title: 'Discuss & Scope', desc: 'Requirements, target users, & deliverables' },
  { step: '2', title: 'Architect & Plan', desc: 'System design, UI wireframes, & technical stack' },
  { step: '3', title: 'Build & Iterate', desc: 'Weekly sprint demos & continuous feedback' },
  { step: '4', title: 'Audit & Launch', desc: 'Performance tuning, security, & production deploy' },
];

export default function AnimatedProcessBeam({ className = '' }: AnimatedProcessBeamProps) {
  return (
    <div className={`w-full flex flex-col items-center justify-center py-4 sm:py-8 ${className}`}>
      
      {/* ═══════════════════════════════════════════════════════════════════
          1. MOBILE VIEW (< md / 768px): Mobile-First Vertical Connected Flow
      ════════════════════════════════════════════════════════════════════ */}
      <div className="flex md:hidden flex-col items-center w-full max-w-sm space-y-4 px-2">
        
        {/* Top: Project Inputs */}
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa] font-semibold">
              Inputs &amp; Discovery
            </span>
            <span className="text-[10px] font-mono text-[#36d387] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#36d387] animate-pulse" />
              Phase 1
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LEFT_NODES.map((node, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2.5 py-1 text-[11px] font-mono text-[#d4d4d8] bg-[#27272a] border border-[#3f3f46] rounded-lg shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#36d387] mr-1.5 shrink-0" />
                {node}
              </span>
            ))}
          </div>
        </div>

        {/* Mobile Connecting Laser Beam Flow Downward */}
        <div className="flex flex-col items-center justify-center h-10 w-full relative">
          <svg className="w-6 h-10 overflow-visible" viewBox="0 0 24 40" fill="none">
            <defs>
              <linearGradient id="mobile-beam-down" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#36d387" stopOpacity="0" />
                <stop offset="50%" stopColor="#ffaa40" stopOpacity="1" />
                <stop offset="100%" stopColor="#eafe7c" stopOpacity="1" />
              </linearGradient>
            </defs>
            <line x1="12" y1="0" x2="12" y2="40" stroke="#27272a" strokeWidth="2" strokeDasharray="3 3" />
            <line
              x1="12" y1="0" x2="12" y2="40"
              stroke="url(#mobile-beam-down)"
              strokeWidth="2.5"
              pathLength="100"
              strokeDasharray="30 100"
            >
              <animate attributeName="stroke-dashoffset" values="130; 0" dur="2.4s" repeatCount="indefinite" />
            </line>
          </svg>
        </div>

        {/* Center: Workflow Engine Card with Animated Border Beam */}
        <div className="relative w-full rounded-2xl p-4 bg-[#27272a] border border-[#3f3f46] shadow-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#3f3f46]">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#eafe7c] font-bold">
              Workflow Engine
            </span>
            <span className="text-[10px] font-mono text-[#36d387] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#36d387] animate-pulse" />
              Active Sprints
            </span>
          </div>

          {/* 4 Steps */}
          <div className="space-y-2 mt-3">
            {CENTER_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-center gap-3 p-2.5 rounded-xl border border-[#3f3f46] bg-[#18181b]"
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-[#3f3f46] bg-[#3f3f46]/60 text-[11px] text-[#eafe7c] font-mono font-bold shrink-0">
                  {item.step}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-[#f4f4f5]">{item.title}</div>
                  <div className="text-[10px] font-mono text-[#a1a1aa] truncate">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Animated SVG Border Beam for Mobile */}
          <svg className="pointer-events-none absolute inset-0 w-full h-full -z-0 rounded-2xl overflow-visible">
            <defs>
              <linearGradient id="mobile-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#36d387" />
                <stop offset="100%" stopColor="#eafe7c" />
              </linearGradient>
            </defs>
            <rect
              x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
              rx="16" fill="none"
              stroke="url(#mobile-border-grad)"
              strokeWidth="2"
              pathLength="100"
              strokeDasharray="25 100"
            >
              <animate attributeName="stroke-dashoffset" values="100; 0" dur="6s" repeatCount="indefinite" />
            </rect>
          </svg>
        </div>

        {/* Mobile Connecting Laser Beam Flow Downward */}
        <div className="flex flex-col items-center justify-center h-10 w-full relative">
          <svg className="w-6 h-10 overflow-visible" viewBox="0 0 24 40" fill="none">
            <line x1="12" y1="0" x2="12" y2="40" stroke="#27272a" strokeWidth="2" strokeDasharray="3 3" />
            <line
              x1="12" y1="0" x2="12" y2="40"
              stroke="url(#mobile-beam-down)"
              strokeWidth="2.5"
              pathLength="100"
              strokeDasharray="30 100"
            >
              <animate attributeName="stroke-dashoffset" values="130; 0" dur="2.4s" repeatCount="indefinite" />
            </line>
          </svg>
        </div>

        {/* Bottom: Deliverables & Guarantees */}
        <div className="w-full space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa] font-semibold">
              Production Deliverables
            </span>
            <span className="text-[10px] font-mono text-[#eafe7c] font-semibold">
              Launch Ready
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {RIGHT_NODES.map((node, i) => (
              <span
                key={i}
                className="inline-flex items-center px-2.5 py-1 text-[11px] font-mono text-[#d4d4d8] bg-[#27272a] border border-[#3f3f46] rounded-lg shadow-sm"
              >
                <span className="text-[#eafe7c] mr-1.5 font-bold">✓</span>
                {node}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          2. TABLET & DESKTOP VIEW (>= md / 768px): Full GreatFrontEnd Graph
      ════════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:flex isolate relative h-[400px] w-full max-w-[740px] lg:h-[460px] lg:max-w-[1020px] items-center justify-center select-none">
        
        {/* ── 3-Column Content Layout ── */}
        <div className="flex size-full items-center justify-between">
          
          {/* Left Column: Inputs */}
          <div className="flex flex-col justify-between h-full w-[210px] lg:w-[250px] py-1">
            {LEFT_NODES.map((node, i) => (
              <div
                key={i}
                className="relative isolate z-[1] flex items-center px-3 py-2 lg:px-3.5 lg:py-2.5 text-[11px] lg:text-xs font-mono font-medium text-[#d4d4d8] bg-[#27272a]/95 hover:text-white transition-all border border-[#3f3f46] hover:border-[#3f3f46] hover:bg-[#3f3f46]/60 rounded-xl shadow-md backdrop-blur-md"
              >
                <div className="absolute inset-0 -z-[1] rounded-[inherit] bg-gradient-to-r from-[#3f3f46]/30 to-transparent" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#36d387] mr-2 shrink-0 shadow-[0_0_6px_#36d387]" />
                <span className="truncate">{node}</span>
              </div>
            ))}
          </div>

          {/* Center Hub: Workflow Engine */}
          <div className="relative z-[1] rounded-2xl p-4 lg:p-5 bg-[#27272a] border border-[#3f3f46] shadow-2xl backdrop-blur-xl w-[280px] lg:w-[330px]">
            {/* Header label */}
            <div className="flex items-center justify-between pb-2.5 border-b border-[#3f3f46]">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#eafe7c] font-bold">
                Workflow Engine
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#36d387]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#36d387] animate-pulse shadow-[0_0_6px_#36d387]" />
                Active Process
              </span>
            </div>

            {/* 4 Core Steps */}
            <div className="space-y-2 mt-3">
              {CENTER_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative flex items-center gap-3 px-3 py-2 lg:px-3.5 lg:py-2.5 rounded-xl transition-all border border-[#3f3f46] bg-[#18181b] hover:border-[#eafe7c]/50 hover:bg-[#27272a] group cursor-default"
                >
                  <div className="flex items-center justify-center w-6 h-6 rounded-full border border-[#3f3f46] bg-[#3f3f46]/60 text-[11px] text-[#eafe7c] font-mono font-bold group-hover:bg-[#eafe7c] group-hover:text-[#070708] transition-colors shrink-0">
                    {item.step}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#f4f4f5] group-hover:text-white transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[10px] font-mono text-[#a1a1aa] truncate mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Traveling SVG Border Beam around the Center Card */}
            <svg className="pointer-events-none absolute inset-0 w-full h-full -z-0 rounded-2xl overflow-visible">
              <defs>
                <linearGradient id="desktop-border-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#36d387" />
                  <stop offset="50%" stopColor="#ffaa40" />
                  <stop offset="100%" stopColor="#eafe7c" />
                </linearGradient>
              </defs>
              <rect
                x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)"
                rx="16" fill="none"
                stroke="url(#desktop-border-grad)"
                strokeWidth="2"
                pathLength="100"
                strokeDasharray="25 100"
              >
                <animate attributeName="stroke-dashoffset" values="100; 0" dur="7s" repeatCount="indefinite" />
              </rect>
            </svg>
          </div>

          {/* Right Column: Outputs */}
          <div className="flex flex-col justify-between h-full w-[210px] lg:w-[250px] py-1 items-end">
            {RIGHT_NODES.map((node, i) => (
              <div
                key={i}
                className="relative isolate z-[1] flex items-center px-3 py-2 lg:px-3.5 lg:py-2.5 text-[11px] lg:text-xs font-mono font-medium text-[#d4d4d8] bg-[#27272a]/95 hover:text-white transition-all border border-[#3f3f46] hover:border-[#3f3f46] hover:bg-[#3f3f46]/60 rounded-xl shadow-md backdrop-blur-md"
              >
                <div className="absolute inset-0 -z-[1] rounded-[inherit] bg-gradient-to-l from-[#3f3f46]/30 to-transparent" />
                <span className="text-[#eafe7c] mr-2 shrink-0 font-bold">✓</span>
                <span className="truncate">{node}</span>
              </div>
            ))}
          </div>

        </div>

        {/* ── Full SVG Connecting Laser Beams (Visibly flowing along the curves) ── */}
        <div className="pointer-events-none absolute inset-0 -z-[1] overflow-visible">
          <svg
            className="w-full h-full transform-gpu"
            fill="none"
            viewBox="0 0 720 380"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Left to Center Gradient — userSpaceOnUse so horizontal paths get colour */}
              <linearGradient id="flow-left-beam" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="360" y2="0">
                <stop offset="0%" stopColor="#36d387" stopOpacity="0" />
                <stop offset="40%" stopColor="#ffaa40" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#eafe7c" stopOpacity="1" />
              </linearGradient>

              {/* Center to Right Gradient — userSpaceOnUse so horizontal paths get colour */}
              <linearGradient id="flow-right-beam" gradientUnits="userSpaceOnUse" x1="360" y1="0" x2="720" y2="0">
                <stop offset="0%" stopColor="#eafe7c" stopOpacity="1" />
                <stop offset="60%" stopColor="#ffaa40" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#36d387" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* ════ Left 5 Tracks & Flowing Beams ════ */}
            {/* Track 1 */}
            <path d="M 92.97,365 Q 226.48,365 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 92.97,365 Q 226.48,365 360,190" stroke="url(#flow-left-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="125; 0" dur="6.5s" repeatCount="indefinite" begin="0s" />
            </path>

            {/* Track 2 */}
            <path d="M 70.92,102.5 Q 215.46,102.5 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 70.92,102.5 Q 215.46,102.5 360,190" stroke="url(#flow-left-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="125; 0" dur="6.5s" repeatCount="indefinite" begin="-1.3s" />
            </path>

            {/* Track 3 */}
            <path d="M 47.28,15 Q 203.64,15 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 47.28,15 Q 203.64,15 360,190" stroke="url(#flow-left-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="125; 0" dur="6.5s" repeatCount="indefinite" begin="-2.6s" />
            </path>

            {/* Track 4 */}
            <path d="M 44.12,277.5 Q 202.06,277.5 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 44.12,277.5 Q 202.06,277.5 360,190" stroke="url(#flow-left-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="125; 0" dur="6.5s" repeatCount="indefinite" begin="-3.9s" />
            </path>

            {/* Track 5 */}
            <path d="M 27.41,190 Q 193.70,183 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 27.41,190 Q 193.70,183 360,190" stroke="url(#flow-left-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="125; 0" dur="6.5s" repeatCount="indefinite" begin="-5.2s" />
            </path>

            {/* ════ Right 5 Tracks & Flowing Beams ════ */}
            {/* Track 6 */}
            <path d="M 638.14,15 Q 499.07,15 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 638.14,15 Q 499.07,15 360,190" stroke="url(#flow-right-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="0; -125" dur="6.5s" repeatCount="indefinite" begin="-0.6s" />
            </path>

            {/* Track 7 */}
            <path d="M 656.18,102.5 Q 508.09,102.5 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 656.18,102.5 Q 508.09,102.5 360,190" stroke="url(#flow-right-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="0; -125" dur="6.5s" repeatCount="indefinite" begin="-1.9s" />
            </path>

            {/* Track 8 */}
            <path d="M 653.79,190 Q 506.89,183 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 653.79,190 Q 506.89,183 360,190" stroke="url(#flow-right-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="0; -125" dur="6.5s" repeatCount="indefinite" begin="-3.2s" />
            </path>

            {/* Track 9 */}
            <path d="M 664.96,277.5 Q 512.48,277.5 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 664.96,277.5 Q 512.48,277.5 360,190" stroke="url(#flow-right-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="0; -125" dur="6.5s" repeatCount="indefinite" begin="-4.5s" />
            </path>

            {/* Track 10 */}
            <path d="M 671.94,365 Q 515.97,365 360,190" stroke="#27272a" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 671.94,365 Q 515.97,365 360,190" stroke="url(#flow-right-beam)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="25 100">
              <animate attributeName="stroke-dashoffset" values="0; -125" dur="6.5s" repeatCount="indefinite" begin="-5.8s" />
            </path>
          </svg>
        </div>

      </div>
    </div>
  );
}
