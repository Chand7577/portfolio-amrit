import React from 'react';
import { PRICING_PLANS } from '@/data/portfolioData';
import PixelCard from '@/components/ui/PixelCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 border-b border-[#3f3f46]">
      <div className="space-y-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider block">
              07 &bull; Pricing
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-[#f4f4f5] tracking-tight">
              Transparent Starting <span className="italic">Prices.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#d4d4d8] font-normal leading-relaxed">
              Indicative starting figures in INR for common freelance engagements. Hover over cards to interact with the pixel glow.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Interactive Pixel Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isFeatured = idx === 1;
            return (
              <ScrollReveal key={plan.title} delay={idx * 70} distance={16} className="h-full">
                <div data-theme="dark" className="dark-island w-full h-full">
                <PixelCard
                  variant="default"
                  glowColor={isFeatured ? '#eafe7c' : '#36d387'}
                  colors={
                    isFeatured
                      ? ['#ffffff', '#eafe7c', '#e4fe71']
                      : ['#ffffff', '#36d387', '#27272a']
                  }
                  radius={16}
                  gap={6}
                  pixelSize={2.2}
                  speed={isFeatured ? 40 : 25}
                  spotlight={0.55}
                  glow={isFeatured ? 0.6 : 0.35}
                  opacity={0.4}
                  trigger="hover"
                  intro={true}
                  introDelay={idx * 120}
                  className={`w-full h-full min-h-[440px] transition-all duration-300 ${
                    isFeatured
                      ? 'shadow-[0_0_30px_rgba(234,254,124,0.18)] border border-[#eafe7c]/40'
                      : 'border border-[#3f3f46] hover:border-[#36d387]/50'
                  }`}
                >
                  <div className="p-6 flex flex-col justify-between w-full h-full select-none text-white">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-heading font-semibold text-base sm:text-lg text-[#f4f4f5]">
                            {plan.title}
                          </h3>
                          <div className="mt-2 text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
                            {plan.price}
                            <span className="text-xs font-mono font-normal text-[#a1a1aa] ml-1.5">
                              starting
                            </span>
                          </div>
                        </div>

                        {isFeatured && (
                          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase bg-[#eafe7c]/15 text-[#eafe7c] border border-[#eafe7c]/35 shadow-[0_0_10px_rgba(234,254,124,0.2)]">
                            Popular
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#d4d4d8] leading-relaxed font-normal border-b border-[#3f3f46] pb-3">
                        {plan.description}
                      </p>

                      {/* Inclusions */}
                      <ul className="space-y-2 pt-1">
                        {plan.features.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2 text-xs text-[#d4d4d8] leading-normal"
                          >
                            <span className="text-[#36d387] text-xs font-bold">
                              ✓
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Enquiry Button */}
                    <div className="pt-6">
                      <a
                        href="#contact"
                        className={`block w-full py-2.5 px-3 text-center rounded-lg text-xs font-semibold transition-all active:scale-[0.98] ${
                          isFeatured
                            ? 'bg-[#eafe7c] text-[#070708] hover:bg-[#e4fe71] font-bold shadow-[0_0_20px_rgba(234,254,124,0.3)]'
                            : 'bg-[#27272a] text-[#f4f4f5] hover:bg-[#3f3f46] hover:border-[#3f3f46] border border-[#3f3f46] font-semibold'
                        }`}
                      >
                        Enquire Now &rarr;
                      </a>
                    </div>
                  </div>
                </PixelCard>
              </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Scope disclaimer note */}
        <div className="p-4 rounded-lg bg-white border border-black/10 dark:bg-[#27272a] dark:border-[#3f3f46] text-xs font-mono text-[#52525b] dark:text-[#a1a1aa] max-w-2xl shadow-sm dark:shadow-none">
          <span className="text-[#0c0d0e] dark:text-[#f4f4f5] font-semibold">* Note: </span>
          <span>
            Final pricing depends on your specific project requirements, page count, and technical complexity.
          </span>
        </div>
      </div>
    </section>
  );
}
