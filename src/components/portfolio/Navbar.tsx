'use client';

import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '@/data/portfolioData';
import GooeyNav from '@/components/ui/GooeyNav';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Precision Scroll-Spy (zero layout reads during scroll) ─────────────────
  useEffect(() => {
    const SECTION_TO_NAV: Record<string, string> = {
      home: 'home',
      about: 'about',
      'tech-stack': 'about',
      experience: 'experience',
      projects: 'projects',
      'case-study': 'case-study',
      freelancing: 'freelancing',
      process: 'freelancing',
      pricing: 'pricing',
      faq: 'pricing',
      contact: 'contact',
    };

    const sectionElements = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    type CachedBounds = { id: string; top: number; bottom: number };
    let bounds: CachedBounds[] = [];
    let docHeight = 0;
    let windowHeight = window.innerHeight;
    let lastActive = 'home';

    const measureSections = () => {
      const sy = window.scrollY;
      windowHeight = window.innerHeight;
      docHeight = document.documentElement.scrollHeight;
      bounds = sectionElements.map((el) => {
        const rect = el.getBoundingClientRect();
        return { id: el.id, top: rect.top + sy, bottom: rect.bottom + sy };
      });
    };

    let rafId: number | null = null;
    let motorcycleNavOverride: string | null = null;

    const computeActiveSection = () => {
      rafId = null;
      if (motorcycleNavOverride) {
        if (motorcycleNavOverride !== lastActive) {
          lastActive = motorcycleNavOverride;
          setActiveSection(motorcycleNavOverride);
        }
        return;
      }
      const scrollY = window.scrollY;

      let mappedNavId = 'home';

      if (scrollY < windowHeight * 0.45) {
        mappedNavId = 'home';
      } else if (windowHeight + scrollY >= docHeight - 220) {
        mappedNavId = 'contact';
      } else {
        const targetY = scrollY + windowHeight * 0.35;
        let currentSectionId = 'home';
        let minDistance = Infinity;

        for (let i = 0; i < bounds.length; i++) {
          const b = bounds[i];
          if (b.bottom > scrollY && b.top < scrollY + windowHeight) {
            if (b.top <= targetY && b.bottom >= targetY) {
              currentSectionId = b.id;
              break;
            }
            const distance = Math.abs(b.top - targetY);
            if (distance < minDistance) {
              minDistance = distance;
              currentSectionId = b.id;
            }
          }
        }
        mappedNavId = SECTION_TO_NAV[currentSectionId] || 'home';
      }

      if (mappedNavId !== lastActive) {
        lastActive = mappedNavId;
        setActiveSection(mappedNavId);
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(computeActiveSection);
    };

    const handleResize = () => {
      measureSections();
      computeActiveSection();
    };

    measureSections();
    computeActiveSection();

    // Re-measure once after dynamic sections (WebGL/images) finish settling
    const settleTimer = setTimeout(handleResize, 800);

    // Re-measure whenever section heights change (e.g. Case Studies viewport/tab switches, FAQs, image loads)
    let resizeRafId: number | null = null;
    const scheduleMeasure = () => {
      if (resizeRafId !== null) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        handleResize();
      });
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleMeasure)
        : null;
    const observedTarget = document.getElementById('main-content') ?? document.body;
    if (resizeObserver && observedTarget) {
      resizeObserver.observe(observedTarget);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleResize, { passive: true });

    const handleMotorcycleNav = (e: Event) => {
      const detail = (e as CustomEvent<string | null>).detail;
      motorcycleNavOverride = detail;
      if (detail) {
        lastActive = detail;
        setActiveSection(detail);
      } else {
        computeActiveSection();
      }
    };
    window.addEventListener('motorcycle-nav-highlight', handleMotorcycleNav);

    return () => {
      clearTimeout(settleTimer);
      if (resizeObserver) resizeObserver.disconnect();
      if (resizeRafId !== null) cancelAnimationFrame(resizeRafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleResize);
      window.removeEventListener('motorcycle-nav-highlight', handleMotorcycleNav);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number | HTMLElement | string, options?: { offset?: number; duration?: number }) => void } }).__lenis;

    if (id === 'home') {
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      if (lenis) {
        lenis.scrollTo(element, { offset: -navOffset, duration: 1.2 });
      } else {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
      }
    }
  };

  const activeIndex = NAV_LINKS.findIndex((link) => link.href.replace('#', '') === activeSection);
  const currentIndex = activeIndex >= 0 ? activeIndex : 0;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent border-none pointer-events-none">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex-1 flex items-center justify-start pointer-events-auto">
          <button
            onClick={() => scrollTo('#home')}
            className={`font-heading font-black text-xl sm:text-2xl tracking-wider transition-all rounded-full ${
              isDark
                ? scrolled
                  ? 'px-3.5 py-1 bg-[#0f0f13]/80 backdrop-blur-md border border-white/15 text-[#ffffff] hover:text-[#eafe7c] shadow-[0_8px_24px_rgba(0,0,0,0.45)]'
                  : 'text-[#ffffff] hover:text-[#fdfdfd] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'
                : scrolled
                ? 'px-3.5 py-1 bg-white/88 backdrop-blur-md border border-black/10 text-[#0c0d0e] hover:text-black shadow-sm'
                : 'text-[#0c0d0e] hover:text-black'
            }`}
          >
            AMRIT<span>.</span>
          </button>
        </div>

        {/* Center: GooeyNav */}
        <div className="hidden lg:flex items-center justify-center flex-none pointer-events-auto">
          <GooeyNav
            items={NAV_LINKS}
            activeIndex={currentIndex}
            onChange={(index: number, item: { href?: string }) => {
              if (item?.href) scrollTo(item.href);
            }}
            theme={isDark ? 'dark' : 'light'}
            size="sm"
            color={isDark ? '#eafe7c' : '#0c0d0e'}
            activeTextColor={isDark ? '#070708' : '#ffffff'}
            frame={true}
            particleCount={12}
            spread={42}
            animationTime={450}
            timeVariance={180}
            gooeyness={0.5}
            wobble={0.35}
            hoverEffect={true}
          />
        </div>

        {/* Right: CTA & Mobile Menu */}
        <div className="flex-1 flex items-center justify-end gap-2.5 sm:gap-3 pointer-events-auto">

          <button
            onClick={() => scrollTo('#contact')}
            className={`nav-talk-btn hidden lg:inline-flex items-center justify-center px-4 py-1.5 text-xs font-bold rounded-full transition-all active:scale-[0.98] ${
              isDark
                ? 'bg-[#eafe7c] text-[#070708] border border-[#070708]/15 hover:bg-[#e4fe71] shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(234,254,124,0.35)]'
                : 'bg-[#0c0d0e] text-[#ffffff] hover:bg-neutral-800 shadow-sm border border-black/10'
            }`}
          >
            Let&apos;s Talk
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            className={`lg:hidden p-2 rounded-lg transition-colors border ${
              isDark
                ? 'text-[#d4d4d8] hover:text-[#eafe7c] bg-[#18181b]/80 backdrop-blur-md border-[#3f3f46]'
                : 'text-[#374151] hover:text-[#0c0d0e] bg-white/85 backdrop-blur-md border-[#e5e7eb] shadow-sm'
            }`}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden backdrop-blur-xl border-b px-6 py-4 space-y-2 pointer-events-auto shadow-2xl transition-colors ${
            isDark
              ? 'bg-[#18181b]/95 border-[#3f3f46]'
              : 'bg-white/95 border-[#e5e7eb]'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                  isDark
                    ? isActive
                      ? 'text-[#070708] bg-[#eafe7c] font-bold'
                      : 'text-[#d4d4d8] hover:text-[#eafe7c] hover:bg-[#27272a]'
                    : isActive
                    ? 'text-[#0c0d0e] bg-neutral-100 font-semibold'
                    : 'text-[#4b5563] hover:text-[#0c0d0e] hover:bg-neutral-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
