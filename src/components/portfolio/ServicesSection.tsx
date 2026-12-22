'use client';

import React from 'react';
import { SERVICES } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

const SERVICE_ACCENTS = ['#eafe7c', '#36d387', '#eafe7c', '#36d387'];
const SERVICE_LABELS = ['Web Presence', 'Storefronts', 'Full-Stack', 'AI & LLMs'];

export default function ServicesSection() {
  return (
    <section id="freelancing" className="py-20 sm:py-28">
      <div className="space-y-10 sm:space-y-12">
        {/* Sentry-inspired Isometric Grid Hub Callout Banner */}
        <ScrollReveal>
          <div className="relative rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] overflow-hidden p-8 sm:p-12 lg:p-14">
            {/* Subtle CSS Isometric Grid Pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  'linear-gradient(30deg, #36d387 1px, transparent 1px), linear-gradient(150deg, #eafe7c 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 75% 50%, rgba(234, 254, 124, 0.12), transparent 58%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                  05 &bull; Freelancing
                </span>
                <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
                  Have a Project <br />
                  in <span className="text-[#eafe7c]">Mind?</span>
                </h2>
                <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed max-w-xl">
                  I help businesses and individuals turn ideas into functional, production-ready digital products with clean engineering and modern UI.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
                  >
                    <span>Discuss Your Project</span>
                    <span>→</span>
                  </a>
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#27272a] text-white border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#3f3f46] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                  >
                    <span>View Pricing</span>
                  </a>
                </div>
              </div>

              {/* Right: Sentry-style Hub Node Badges */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {SERVICES.map((service, idx) => (
                  <div
                    key={service.number}
                    className="rounded-2xl bg-[#27272a]/95 border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] p-4 flex flex-col gap-2"
                  >
                    <span
                      className="self-start px-2.5 py-0.5 rounded-full border border-[#09090b] text-[10px] font-mono font-bold uppercase text-[#09090b]"
                      style={{ backgroundColor: SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length] }}
                    >
                      {SERVICE_LABELS[idx] ?? service.number}
                    </span>
                    <span className="font-heading font-bold text-sm text-white leading-snug">
                      {service.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 2×2 Equal-Height Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
          {SERVICES.map((service, idx) => {
            const accent = SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length];
            return (
              <ScrollReveal key={service.number} delay={idx * 55} className="h-full">
                <div className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#27272a] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0_#09090b] transition-all duration-200 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[#3f3f46] pb-3">
                      <span
                        className="px-2.5 py-0.5 rounded-md border border-[#09090b] text-xs font-mono font-bold text-[#09090b]"
                        style={{ backgroundColor: accent }}
                      >
                        {service.number}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa]">
                        {SERVICE_LABELS[idx] ?? 'Service'}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#d4d4d8] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#3f3f46]/70 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#36d387] font-semibold">Available for booking</span>
                    <a
                      href="#contact"
                      className="text-white hover:text-[#eafe7c] transition-colors font-bold"
                    >
                      Inquire →
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
