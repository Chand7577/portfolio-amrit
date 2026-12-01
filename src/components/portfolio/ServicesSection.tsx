'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { SERVICES } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

// Dynamically import MagicRings (WebGL2 canvas) with SSR disabled
const MagicRings = dynamic(() => import('@/components/ui/MagicRings'), {
  ssr: false,
});

export default function ServicesSection() {
  return (
    <section id="freelancing" className="py-20 sm:py-28 border-b border-[#3f3f46]">
      <div className="space-y-10 sm:space-y-12">
        {/* ── Interactive "Have a Project in Mind?" Banner with MagicRings (Dark Island) ── */}
        <ScrollReveal>
          <div
            data-theme="dark"
            className="dark-island relative w-full rounded-2xl sm:rounded-3xl border border-[#3f3f46] bg-[#27272a] overflow-hidden p-8 sm:p-12 lg:p-16 shadow-2xl min-h-[360px] sm:min-h-[400px] flex flex-col justify-between"
          >
          {/* Background WebGL MagicRings */}
          <div className="absolute inset-0 z-0">
            <MagicRings
              color="#eafe7c"
              colorTwo="#36d387"
              motion="pulse"
              ringCount={6}
              speed={0.9}
              lineThickness={1.8}
              glow={1.2}
              hoverScale={1.15}
              followMouse={true}
              mouseInfluence={0.15}
              clickBurst={true}
              opacity={0.7}
              theme="dark"
            />
          </div>

          {/* Vignette gradients to preserve text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#27272a]/95 via-[#18181b]/70 to-transparent pointer-events-none z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#27272a]/85 via-transparent to-transparent pointer-events-none z-[1]" />

          {/* Banner Content (Header + Subtitle) */}
          <div className="relative z-10 max-w-2xl space-y-3 pointer-events-none">
            <span className="text-xs font-mono text-[#eafe7c] uppercase tracking-wider block font-semibold">
              05 &bull; Freelancing
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Have a Project in <span className="italic">Mind?</span>
            </h2>
            <p className="text-sm sm:text-base text-[#d4d4d8] font-normal leading-relaxed pt-1">
              I help businesses and individuals turn their ideas into functional, production-ready digital products with clean engineering and modern aesthetics.
            </p>
          </div>

          {/* Action Row */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 mt-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-[#eafe7c] text-[#070708] font-bold text-xs sm:text-sm hover:bg-[#e4fe71] transition-all shadow-lg shadow-[#eafe7c]/25 active:scale-[0.98] inline-flex items-center gap-2 self-start pointer-events-auto"
            >
              <span>Discuss Your Project</span>
              <span>&rarr;</span>
            </a>

            <div className="flex items-center gap-2 text-[11px] font-mono text-[#a1a1aa] pointer-events-none">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#eafe7c] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#eafe7c]" />
              </span>
              <span>Click anywhere to burst rings &bull; Hover to expand</span>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* ── Exactly 4 Services Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {SERVICES.map((service, idx) => (
            <ScrollReveal key={service.number} delay={idx * 65} distance={14}>
              <div
                className="h-full p-6 sm:p-7 rounded-xl bg-[#27272a] border border-[#3f3f46] hover:border-[#eafe7c]/45 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[#3f3f46] pb-2.5">
                  <h3 className="font-heading font-semibold text-lg text-[#f4f4f5]">
                    {service.title}
                  </h3>
                  <span className="text-xs font-mono text-[#eafe7c] font-semibold">
                    {service.number}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#d4d4d8] leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
