'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface Faq3Props {
  items: FaqItem[];
  categories?: string[];
  defaultCategory?: string;
  badge?: string;
  title?: React.ReactNode;
  subtitle?: string;
  className?: string;
  showContactCard?: boolean;
}

export default function Faq3({
  items,
  categories,
  defaultCategory = 'All',
  badge = '08 • FAQ',
  title = (
    <>
      Common <span className="text-[#eafe7c]">Questions.</span>
    </>
  ),
  subtitle = 'Quick answers regarding availability, pricing, technology stack, and engagements.',
  className = '',
  showContactCard = true,
}: Faq3Props) {
  const availableCategories = React.useMemo(() => {
    if (categories && categories.length > 0) return categories;
    const catSet = new Set<string>();
    items.forEach((item) => {
      if (item.category) catSet.add(item.category);
    });
    return ['All', ...Array.from(catSet)];
  }, [categories, items]);

  const [activeCategory, setActiveCategory] = useState<string>(defaultCategory);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredItems = React.useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setOpenIndex(0);
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      {/* Header */}
      <div className="space-y-4 mb-10">
        {badge && (
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
            {badge}
          </span>
        )}
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5 mb-8">
        {availableCategories.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === 'All'
              ? items.length
              : items.filter((item) => item.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-full border-2 border-[#09090b] text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-[#eafe7c] text-[#09090b] shadow-[3px_3px_0_#09090b]'
                  : 'bg-[#27272a] text-[#d4d4d8] hover:text-white hover:bg-[#323238]'
              }`}
            >
              <span>{category}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive
                    ? 'bg-[#09090b] text-[#eafe7c]'
                    : 'bg-[#18181b] text-[#a1a1aa]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Accordion List Container */}
      <div className="rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] overflow-hidden divide-y-2 divide-[#27272a]">
        {filteredItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={`${activeCategory}-${idx}`}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#18181b] transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  {item.category && activeCategory === 'All' && (
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#36d387] block">
                      {item.category}
                    </span>
                  )}
                  <span className="font-heading font-bold text-base sm:text-lg text-white">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`shrink-0 w-8 h-8 rounded-full border-2 border-[#09090b] flex items-center justify-center text-sm font-mono font-bold transition-all ${
                    isOpen
                      ? 'bg-[#eafe7c] text-[#09090b] rotate-45 shadow-[2px_2px_0_#09090b]'
                      : 'bg-[#27272a] text-white'
                  }`}
                >
                  +
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm text-[#d4d4d8] leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bottom Contact Card */}
      {showContactCard && (
        <div className="mt-8 rounded-2xl bg-[#27272a] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base text-white">
              Have a question that isn&apos;t covered here?
            </h3>
            <p className="text-xs sm:text-sm text-[#d4d4d8]">
              Feel free to reach out directly. I respond to inquiries within 24 hours.
            </p>
          </div>
          <a
            href="#contact"
            className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
          >
            <span>Get in Touch</span>
            <span>→</span>
          </a>
        </div>
      )}
    </div>
  );
}
