'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

const SHARED_LINKS = [
  {
    id: 'homeoai',
    title: 'HomeoAI — Clinical Rubric Analyzer',
    subtitle: 'Dual-LLM symptom extraction, 67+ medicine scoring & jsPDF reports.',
    domain: 'drjpnauthomeopath.in',
    href: 'https://drjpnauthomeopath.in',
    image: '/ss/rubric-analyzer.png',
    message: 'look at this 👀',
    time: '9:14 pm',
  },
  {
    id: 'jmmt',
    title: 'John Martyn Memorial School',
    subtitle: 'Institutional portal, Razorpay sponsorships & PHP JWT admin.',
    domain: 'jmmt.org.in',
    href: 'https://jmmt.org.in',
    image: '/ss/jmmt-hero.png',
    message: 'live and taking donations 🙌',
    time: '9:16 pm',
  },
  {
    id: 'flatout',
    title: 'FlatOut Motors & Riding Gear',
    subtitle: 'Track-inspired e-commerce storefront, bike specs & gear catalog.',
    domain: 'flatout13.netlify.app',
    href: 'https://flatout13.netlify.app/',
    image: '/ss/bike-hero.png',
    message: 'clean on mobile too 🔥',
    time: '9:18 pm',
  },
];

const SERVICE_ACCENTS = ['#eafe7c', '#36d387', '#eafe7c', '#36d387'];

export default function ServicesSection() {
  const [activeLink, setActiveLink] = useState(0);
  const current = SHARED_LINKS[activeLink];

  return (
    <section id="freelancing" className="py-12 sm:py-16">
      <ScrollReveal>
        <div className="rounded-3xl bg-[#111115] border border-[#27272a] p-7 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: DoonDzn "And it's yours." 2x2 editorial grid + CTAs */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="inline-block text-xs font-mono text-[#eafe7c] uppercase tracking-wider">
                  05 &bull; Freelancing
                </span>
                <h2 className="font-serif font-normal text-4xl sm:text-5xl text-white tracking-tight leading-[1.05]">
                  Built to ship. <span className="italic text-[#36d387]">And it&apos;s yours.</span>
                </h2>
              </div>

              {/* 2x2 Clean Pillar Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {SERVICES.map((service, idx) => (
                  <div key={service.number} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: SERVICE_ACCENTS[idx % SERVICE_ACCENTS.length] }}
                      />
                      <h3 className="font-heading font-bold text-base sm:text-[17px] text-white tracking-tight">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed pl-4">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Summary line */}
              <p className="text-sm sm:text-[15px] font-semibold text-white/95 leading-relaxed max-w-xl">
                Full source code, domains, and deployments in your name — shipped fast with clean engineering and direct communication.
              </p>

              {/* CTAs matching DoonDzn */}
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#eafe7c] text-[#070708] text-sm font-bold hover:bg-[#e4fe71] transition-all hover:-translate-y-0.5 shadow-lg"
                >
                  <span>Ask about a website</span>
                  <span>→</span>
                </a>
                <a
                  href="#pricing"
                  className="text-sm font-medium text-[#d4d4d8] hover:text-white underline underline-offset-4 decoration-[#52525b] hover:decoration-[#eafe7c] transition-colors"
                >
                  How the price works
                </a>
              </div>
            </div>

            {/* Right: WhatsApp-style live link preview bubble */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end gap-3">
              <div className="w-full max-w-[380px] rounded-2xl bg-[#d9fdd3] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-[#bbf7d0]/60">
                <a
                  href={current.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-xl overflow-hidden bg-[#c7f2c0] border border-black/5"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#18181b]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0.3, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.3 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={current.image}
                          alt={current.title}
                          fill
                          unoptimized
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="px-3.5 py-3 space-y-1">
                    <div className="font-heading font-bold text-sm text-[#111b21] leading-snug group-hover:underline">
                      {current.title}
                    </div>
                    <p className="text-xs text-[#3b4a54] leading-snug line-clamp-2">
                      {current.subtitle}
                    </p>
                    <div className="text-[11px] text-[#54656f] pt-0.5 font-mono">
                      {current.domain}
                    </div>
                  </div>
                </a>

                {/* WhatsApp message footer */}
                <div className="flex items-center justify-between px-2 pt-2 pb-0.5 text-[13px] text-[#111b21]">
                  <span>{current.message}</span>
                  <span className="text-[11px] text-[#54656f] flex items-center gap-1">
                    <span>{current.time}</span>
                    <span className="text-[#027eb5] font-bold">✓✓</span>
                  </span>
                </div>
              </div>

              {/* Subtle switcher pills to preview different shipped client links */}
              <div className="w-full max-w-[380px] flex items-center justify-between px-1">
                <span className="text-[11px] font-mono text-[#71717a]">
                  Live shipped previews
                </span>
                <div className="flex items-center gap-1.5">
                  {SHARED_LINKS.map((item, idx) => {
                    const isSelected = idx === activeLink;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveLink(idx)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors ${
                          isSelected
                            ? 'bg-[#eafe7c] text-[#070708] font-bold'
                            : 'bg-[#18181b] text-[#a1a1aa] border border-[#27272a] hover:text-white'
                        }`}
                      >
                        {item.id === 'homeoai' ? 'HomeoAI' : item.id === 'jmmt' ? 'JMMT' : 'FlatOut'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
