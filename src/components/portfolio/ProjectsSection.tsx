'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { PROJECTS, ProjectItem } from '@/data/portfolioData';
import ScrollReveal from '@/components/ui/ScrollReveal';

const SHORT_LABELS: Record<string, { name: string; category: string }> = {
  homeoai: { name: 'HomeoAI', category: 'Clinical AI' },
  ochnology: { name: 'Ochnology', category: 'Automation' },
  'ctst-consultants': { name: 'CTST', category: 'Cloud SaaS' },
  'rekem-healthcare': { name: 'Rekem', category: 'MedTech' },
  'flatout-motors': { name: 'FlatOut', category: 'Motorsports' },
  'school-portal': { name: 'JMMT', category: 'Education' },
  'ecommerce-app': { name: 'STRYDE', category: 'Footwear' },
  'porto-artisan': { name: 'Porto', category: 'Culinary' },
  'builmypc-inventory': { name: 'BuildMyPC', category: 'Inventory' },
};

function getShortMeta(project: ProjectItem) {
  return (
    SHORT_LABELS[project.id] ?? {
      name: project.title.split(' ')[0],
      category: project.category.split('&')[0].trim(),
    }
  );
}

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section id="projects" className="py-12 sm:py-16">
      {/* ── Section header ── */}
      <ScrollReveal>
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider">
              04 • Portfolio
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              Selected <span className="italic">Work.</span>
            </h2>
          </div>

          <p className="text-sm text-[#a1a1aa] max-w-md leading-relaxed">
            {PROJECTS.length} production builds across clinical AI, enterprise cloud, e-commerce, and institutional portals. Hover any strip to step inside.
          </p>
        </div>
      </ScrollReveal>

      {/* ── Desktop: DoonDzn-inspired full-width expanding vertical slice gallery ── */}
      <ScrollReveal delay={0.1}>
        <div className="hidden md:block relative left-1/2 -translate-x-1/2 w-screen px-3 sm:px-4 lg:px-5">
          <div className="flex items-stretch gap-2 sm:gap-2.5 h-[500px] lg:h-[580px] w-full">
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            const shortMeta = getShortMeta(project);
            const href = project.liveUrl ?? project.githubUrl ?? '#';

            return (
              <motion.div
                key={project.id}
                layout
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => {
                  if (!isActive) {
                    setActiveIndex(index);
                  } else if (href !== '#') {
                    window.open(href, '_blank', 'noopener,noreferrer');
                  }
                }}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${project.title} — ${project.category}`}
                animate={{
                  flexGrow: isActive ? 4.4 : 1,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative min-w-0 flex-1 basis-0 rounded-2xl overflow-hidden cursor-pointer border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eafe7c] ${
                  isActive
                    ? 'border-[#eafe7c]/60 shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                    : 'border-[#3f3f46]/70 hover:border-[#71717a]'
                }`}
              >
                {/* Background project screenshot */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 45vw, 60vw"
                  className={`object-cover object-top transition-all duration-700 ease-out ${
                    isActive
                      ? 'scale-100 brightness-95 saturate-105'
                      : 'scale-110 brightness-[0.65] saturate-75 group-hover:brightness-[0.8]'
                  }`}
                />

                {/* Gradient scrim for readability */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#09090b] via-[#09090b]/45 to-[#09090b]/15 opacity-100'
                      : 'bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/35 to-transparent opacity-95'
                  }`}
                />

                {/* Top bar (visible when expanded) */}
                <div
                  className={`absolute top-4 inset-x-4 flex items-center justify-between gap-2 transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 -translate-y-2 pointer-events-none'
                  }`}
                >
                  <span className="px-2.5 py-1 rounded-full bg-[#111115]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#eafe7c] uppercase tracking-wider">
                    {project.year} &bull; {project.category}
                  </span>

                  {href !== '#' && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eafe7c] text-[#070708] text-[11px] font-bold hover:bg-[#e4fe71] transition-transform hover:scale-105 shadow-lg"
                    >
                      <span>Visit Site</span>
                      <span>↗</span>
                    </a>
                  )}
                </div>

                {/* Collapsed bottom label */}
                <div
                  className={`absolute inset-x-2 bottom-4 text-center transition-all duration-300 ${
                    isActive
                      ? 'opacity-0 translate-y-2 pointer-events-none'
                      : 'opacity-100 translate-y-0'
                  }`}
                >
                  <p className="font-serif text-base lg:text-lg text-white tracking-tight truncate">
                    {shortMeta.name}
                  </p>
                  <p className="text-[10px] font-mono text-[#a1a1aa] truncate mt-0.5">
                    {shortMeta.category}
                  </p>
                </div>

                {/* Expanded bottom details */}
                <div
                  className={`absolute inset-x-5 bottom-5 space-y-3 transition-all duration-400 ${
                    isActive
                      ? 'opacity-100 translate-y-0 delay-100'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl lg:text-3xl text-white tracking-tight leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs lg:text-sm text-[#d4d4d8] leading-relaxed line-clamp-2 max-w-lg">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#18181b]/85 backdrop-blur-sm border border-[#3f3f46] text-[#eafe7c]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
      </ScrollReveal>

      {/* ── Mobile / Small Tablet: Horizontal snap cards ── */}
      <div className="md:hidden -mx-6 px-6 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PROJECTS.map((project) => {
          const href = project.liveUrl ?? project.githubUrl ?? '#';
          return (
            <a
              key={project.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-center shrink-0 w-[82vw] max-w-[340px] h-[400px] relative rounded-2xl overflow-hidden border border-[#3f3f46] bg-[#111115] block"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                unoptimized
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/50 to-[#09090b]/15" />

              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#111115]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-[#eafe7c]">
                  {project.year} &bull; {project.category}
                </span>
                <span className="w-7 h-7 rounded-full bg-[#eafe7c] text-[#070708] flex items-center justify-center text-xs font-bold">
                  ↗
                </span>
              </div>

              <div className="absolute inset-x-4 bottom-4 space-y-2">
                <h3 className="font-serif text-xl text-white leading-tight">
                  {project.title}
                </h3>
                <p className="text-xs text-[#d4d4d8] leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#18181b]/90 border border-[#3f3f46] text-[#eafe7c]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
