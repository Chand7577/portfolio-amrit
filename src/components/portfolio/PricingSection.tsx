'use client';

import React from 'react';
import { PRICING_PLANS } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
              07 &bull; Pricing
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
              Transparent Starting <span className="text-[#eafe7c]">Prices.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
              Indicative starting figures in INR for common freelance engagements. Clear scope, milestone billing, full code ownership.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Equal-Height Sentry-style Pricing Cards (Featured card inverted for high contrast) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isFeatured = idx === 1;
            return (
              <ScrollReveal key={plan.title} delay={idx * 60} className="h-full">
                <div
                  className={`relative h-full min-h-[430px] rounded-2xl border-2 border-[#09090b] p-6 flex flex-col justify-between transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px] ${
                    isFeatured
                      ? 'bg-[#27272a] text-white border-[#eafe7c] shadow-[7px_7px_0_#eafe7c]'
                      : 'bg-[#27272a] text-white shadow-[5px_5px_0_#09090b] hover:shadow-[7px_7px_0_#09090b]'
                  }`}
                >
                  {isFeatured && (
                    <span className="absolute -top-3.5 right-4 px-3 py-1 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[2px_2px_0_#09090b] text-[10px] font-mono font-black uppercase tracking-wider">
                      Popular
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-lg text-white">
                        {plan.title}
                      </h3>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading font-black text-3xl tracking-tight text-white">
                          {plan.price}
                        </span>
                        <span className="text-xs font-mono text-[#a1a1aa]">
                          starting
                        </span>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed border-b pb-4 text-[#d4d4d8] border-[#3f3f46]">
                      {plan.description}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {plan.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#d4d4d8]"
                        >
                          <span className="mt-0.5 shrink-0 font-bold text-[#36d387]">
                            ✓
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6">
                    <a
                      href="#contact"
                      className={`block w-full py-2.5 px-4 text-center rounded-full border-2 border-[#09090b] text-xs font-mono font-bold uppercase tracking-wider transition-transform active:scale-[0.98] ${
                        isFeatured
                          ? 'bg-[#eafe7c] text-[#09090b] shadow-[3px_3px_0_#09090b] hover:translate-x-[-1px] hover:translate-y-[-1px]'
                          : 'bg-[#18181b] text-white shadow-[3px_3px_0_#09090b] hover:bg-[#eafe7c] hover:text-[#09090b]'
                      }`}
                    >
                      Enquire Now →
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Scope disclaimer note */}
        <div className="inline-flex items-start gap-2 p-4 rounded-xl bg-[#111115] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono text-[#a1a1aa] max-w-2xl">
          <span className="text-[#eafe7c] font-bold shrink-0">* NOTE:</span>
          <span>
            Final pricing depends on your specific project requirements, page count, and technical complexity.
          </span>
        </div>
      </div>
    </section>
  );
}
