'use client';

import React, { useState } from 'react';
import { EXPERIENCES, CONTACT_INFO } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

const TYPE_ACCENTS: Record<string, string> = {
  Freelance: '#eafe7c',
  'Full-time': '#36d387',
  Internship: '#d4d4d8',
};

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = EXPERIENCES[activeIndex] ?? EXPERIENCES[0];
  const badgeColor = TYPE_ACCENTS[activeExp.type] ?? '#eafe7c';

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="space-y-12">
        {/* Header Row */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                03 &bull; Career
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
                Where I&apos;ve <span className="text-[#eafe7c]">Worked.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
                Professional history building web platforms, clinical AI systems, and collaborating with cross-functional teams.
              </p>
            </div>

            <a
              href={CONTACT_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
            >
              <span>Download Resume</span>
              <span>↓</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Sentry-inspired 2-column Timeline Selector + Trace Console Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Stacked Role Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {EXPERIENCES.map((exp, idx) => {
              const isActive = idx === activeIndex;
              const dotColor = TYPE_ACCENTS[exp.type] ?? '#eafe7c';
              return (
                <button
                  key={`${exp.company}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-[#09090b] transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                    isActive
                      ? 'bg-[#27272a] shadow-[5px_5px_0_#09090b] translate-x-[-1px] translate-y-[-1px]'
                      : 'bg-[#18181b] hover:bg-[#222226] opacity-80 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`mt-1 shrink-0 w-7 h-7 rounded-lg border border-[#09090b] flex items-center justify-center text-[11px] font-mono font-bold ${
                      isActive ? 'text-[#09090b]' : 'bg-[#27272a] text-[#a1a1aa]'
                    }`}
                    style={isActive ? { backgroundColor: dotColor } : undefined}
                  >
                    0{idx + 1}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-heading font-bold text-sm sm:text-base text-white leading-snug">
                        {exp.company}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-[#111115] border border-[#3f3f46] text-[#d4d4d8]">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#eafe7c]">{exp.role}</p>
                    <p className="text-[11px] font-mono text-[#a1a1aa]">
                      {exp.duration} &bull; {exp.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Embedded Dark Issue/Trace Panel */}
          <ScrollReveal delay={60} className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] overflow-hidden">
              {/* Top Console Chrome Bar */}
              <div className="flex items-center justify-between px-5 py-3 bg-[#27272a] border-b-2 border-[#09090b]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3f3f46] border border-[#09090b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#eafe7c] border border-[#09090b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#36d387] border border-[#09090b]" />
                </div>
                <span className="text-[11px] font-mono text-[#d4d4d8]">
                  role_0{activeIndex + 1}.trace
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-full border border-[#09090b] text-[10px] font-mono font-bold uppercase text-[#09090b]"
                  style={{ backgroundColor: badgeColor }}
                >
                  {activeExp.type}
                </span>
              </div>

              {/* Detail Content */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2 border-b border-[#27272a] pb-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#a1a1aa]">
                    <span>{activeExp.duration}</span>
                    <span>&bull;</span>
                    <span>{activeExp.location}</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    {activeExp.role}
                  </h3>
                  <p className="text-sm font-mono font-semibold" style={{ color: badgeColor }}>
                    @ {activeExp.company}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="space-y-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#a1a1aa] block">
                    Key Deliverables &amp; Impact
                  </span>
                  <ul className="space-y-3">
                    {activeExp.points.map((pt, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[#e4e4e7] leading-relaxed"
                      >
                        <span
                          className="mt-1.5 w-2 h-2 rounded-sm shrink-0"
                          style={{ backgroundColor: badgeColor }}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack Pills */}
                {activeExp.technologies && activeExp.technologies.length > 0 && (
                  <div className="pt-4 border-t border-[#27272a] space-y-2.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#a1a1aa] block">
                      Technologies Applied
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeExp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-[#18181b] border border-[#3f3f46] text-[11px] font-mono text-[#d4d4d8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
