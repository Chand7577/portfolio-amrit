'use client';

import React from 'react';
import { PROCESS_STEPS } from '@/data/portfolioData';
import AnimatedProcessBeam from '@/components/ui/AnimatedProcessBeam';

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-28 border-b border-[#27272a]">
      <div className="space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider block">
            06 &bull; Process
          </span>
          <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-[#f4f4f5] tracking-tight">
            How We&apos;ll Work <span className="italic">Together.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#d4d4d8] font-normal leading-relaxed">
            A straightforward, connected workflow from initial requirements to high-performance production launch.
          </p>
        </div>

        {/* ── Interactive Connecting Laser Beam Graph (GreatFrontEnd / MagicUI) ── */}
        <AnimatedProcessBeam />

        {/* 4 Numbered Typographic Milestone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="p-6 rounded-2xl bg-[#18181b] border border-[#27272a] hover:border-[#3f3f46] transition-colors space-y-3 shadow-sm"
            >
              <span className="font-mono text-xs font-bold text-[#eafe7c] tracking-wider block">
                {step.number}
              </span>

              <h3 className="font-heading font-semibold text-lg text-[#f4f4f5]">
                {step.title}
              </h3>

              <p className="text-xs text-[#d4d4d8] leading-relaxed font-normal">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
