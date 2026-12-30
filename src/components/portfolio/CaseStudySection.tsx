'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface ModuleScreen {
  id: string;
  step: string;
  tabLabel: string;
  tabSub: string;
  headline: string;
  description: string;
  image: string;
  routeLabel: string;
  highlights: string[];
  tags: string[];
  metric: string;
}

const HOMEO_MODULES: ModuleScreen[] = [
  {
    id: 'rubric-analyzer',
    step: '01',
    tabLabel: 'AI Rubric Analyzer',
    tabSub: 'Gemini + Groq LLM symptom extraction & ranking.',
    headline: 'From patient narrative to ranked remedies in seconds.',
    description:
      'Extracts clinical rubrics from free-text patient cases using Google Gemini & Groq LLMs, scores 67+ medicines across High/Med/Low weights, and flows straight into prescription generation.',
    image: '/ss/rubric-analyzer.png',
    routeLabel: 'drjpnauthomeopath.in/app • Rubric Analyzer',
    highlights: [
      'Dual-LLM extraction (Google Gemini + Groq) with High / Med / Low grade weighting',
      'Live Medicine Distribution & Ranking panel with one-click prescription selection',
      'Add manual rubrics, re-analyze cases, or export jsPDF clinical reports',
    ],
    tags: ['React 19', 'Google Gemini', 'Groq LLMs', 'Node.js', 'MongoDB'],
    metric: '5 Rubrics • 67 Remedies',
  },
  {
    id: 'manual-repertorization',
    step: '02',
    tabLabel: 'Manual Repertory',
    tabSub: 'Bilingual English & Hindi search across 58k+ rubrics.',
    headline: 'Precision bilingual repertorization built for daily practice.',
    description:
      'Doctors can browse Kent, Classical, and Therapeutic chapters, search rubrics in both English and Hindi, queue selected rubrics, and calculate remedy totals on demand.',
    image: '/ss/manual-repertorization.png',
    routeLabel: 'drjpnauthomeopath.in/app • Manual Repertorization',
    highlights: [
      'Bilingual English + Hindi rubric search with voice input support',
      'Instant add/remove rubric queue with live remedy count badges',
      'Chapter-by-chapter navigation across KENT (58,343+ rubrics)',
    ],
    tags: ['Bilingual UI', 'Instant Search', 'React 19', 'REST API'],
    metric: '58,343+ Rubrics',
  },
  {
    id: 'analysis-history',
    step: '03',
    tabLabel: 'Analysis History',
    tabSub: 'Searchable patient case archive with top remedy scores.',
    headline: 'Every patient analysis indexed and ready to revisit.',
    description:
      'Tracks 100+ stored clinical analyses with timestamps, repertory source, symptom previews, and top-scoring remedy points so doctors can review or re-open any case.',
    image: '/ss/analysis-history.png',
    routeLabel: 'drjpnauthomeopath.in/app • Analysis History',
    highlights: [
      'Paginated archive of AI & manual repertorization sessions',
      'Symptom summary cards showing top-matched remedy and point score',
      'One-click case reload for follow-up consultations',
    ],
    tags: ['MongoDB', 'JWT Auth', 'Pagination', 'Clinical Records'],
    metric: '100+ Saved Analyses',
  },
  {
    id: 'patient-chat',
    step: '04',
    tabLabel: 'Patient Chat & Rx',
    tabSub: 'Real-time Socket.io messaging with inline prescriptions.',
    headline: 'Encrypted consultations with live prescription sharing.',
    description:
      'Real-time doctor-patient consultation chat powered by Socket.io where clinicians share structured Medical Prescription (Rx) cards with dosage and duration directly in the thread.',
    image: '/ss/patient-chat.png',
    routeLabel: 'drjpnauthomeopath.in/app • Chat & Prescriptions',
    highlights: [
      'Real-time messaging and online/offline presence via Socket.io',
      'Inline Medical Prescription (Rx) cards with medicine potencies & schedules',
      'Searchable patient thread list with unread & Rx status badges',
    ],
    tags: ['Socket.io', 'Supabase', 'Cloudinary', 'jsPDF'],
    metric: 'Real-time WebSockets',
  },
  {
    id: 'repertories',
    step: '05',
    tabLabel: 'Repertory Manager',
    tabSub: 'Bulk .xlsx/.xls clinical dataset importer & status control.',
    headline: 'Upload, replace, and manage 63k+ clinical records via Excel.',
    description:
      'Admin data pipeline allowing practitioners to import or replace full Excel repertory books (KENT, Classical, Therapeutic) with live row counts and active/draft toggles.',
    image: '/ss/repertories.png',
    routeLabel: 'drjpnauthomeopath.in/app • Repertory Management',
    highlights: [
      'Excel (.xlsx / .xls) parser supporting chapter inheritance & remedy weights',
      'Safe "Replace all" or "Add to existing" dataset workflows',
      'Multi-book management: KENT (58,343) + Classical (5,070) + Therapeutic',
    ],
    tags: ['Excel Parser', 'Node.js', 'MongoDB', 'Role-Based Admin'],
    metric: '63,413+ Total Rubrics',
  },
];

const JMMT_MODULES: ModuleScreen[] = [
  {
    id: 'jmmt-hero',
    step: '01',
    tabLabel: 'Home',
    tabSub: 'Editorial landing page with GSAP reveal choreography.',
    headline: 'Giving rural children the future they deserve.',
    description:
      'Accessible, fast-loading institutional homepage with lazy-loaded routes, staggered menu navigation, and clear calls to action for admissions and sponsorships.',
    image: '/ss/jmmt-hero.png',
    routeLabel: 'jmmt.org.in • Home',
    highlights: [
      'React 19 + TypeScript multi-page architecture with lazy-loaded routes',
      'GSAP stair-reveal preloader and staggered navigation menu',
      'Direct admissions, newsletters, and sponsorship entry points',
    ],
    tags: ['React 19', 'TypeScript', 'GSAP', 'Tailwind CSS'],
    metric: 'Est. 1985 • Dehradun',
  },
  {
    id: 'jmmt-impact',
    step: '02',
    tabLabel: 'Impact',
    tabSub: 'Animated count-up metrics for students, mentors & library.',
    headline: '40 years of community impact presented clearly.',
    description:
      'Scroll-triggered count-up stat cards highlighting 194 active students, 14 dedicated mentors, 2,500+ library volumes, and 50+ alumni transitions.',
    image: '/ss/jmmt-impact.png',
    routeLabel: 'jmmt.org.in • Impact Metrics',
    highlights: [
      'GSAP count-up counters synced to scroll position',
      'Clean dark-card hierarchy tailored for donors & parents',
      'Mobile-responsive metric grid across all screen sizes',
    ],
    tags: ['GSAP ScrollTrigger', 'Responsive UI', 'TypeScript'],
    metric: '194+ Active Students',
  },
  {
    id: 'jmmt-donate',
    step: '03',
    tabLabel: 'Donate',
    tabSub: 'Live Razorpay child sponsorship & midday meal flow.',
    headline: 'Seamless Razorpay donations with instant receipts.',
    description:
      'Integrated Razorpay payment gateway supporting child sponsorships, midday meals, library, and infrastructure funds with real-time payment tracking.',
    image: '/ss/jmmt-donate.png',
    routeLabel: 'jmmt.org.in/donate • Sponsorships',
    highlights: [
      'Razorpay checkout supporting multiple sponsorship categories',
      'PHP REST API verification & donation record logging',
      'Automated payment status tracking and donor receipt generation',
    ],
    tags: ['Razorpay', 'PHP REST API', 'JWT Auth', 'MySQL'],
    metric: 'Live Razorpay Gateway',
  },
  {
    id: 'jmmt-gallery',
    step: '04',
    tabLabel: 'Gallery',
    tabSub: 'Filterable 30+ photo archive managed via Admin CMS.',
    headline: 'Dynamic campus, classroom, and event photo archive.',
    description:
      'Filterable gallery (All, Students, Classrooms, Events, Campus) connected to the PHP-backed Admin Dashboard for effortless image uploads and event publishing.',
    image: '/ss/jmmt-gallery.png',
    routeLabel: 'jmmt.org.in/gallery • Campus Archive',
    highlights: [
      'Category filter tabs with live item counts (30+ photos)',
      'CRUD image uploads & event management via JWT Admin Portal',
      'Fast responsive masonry/grid layout',
    ],
    tags: ['PHP Admin CMS', 'Image Uploads', 'React Router'],
    metric: '30+ Curated Photos',
  },
];

const BIKE_MODULES: ModuleScreen[] = [
  {
    id: 'bike-hero',
    step: '01',
    tabLabel: 'Split Hero',
    tabSub: 'Full-bleed 3-column motorsport hero.',
    headline: 'Motorsport-inspired split hero built to convert riders.',
    description:
      'Bold 3-panel hero highlighting Helm Excellence, Fast Feet, and Tactical Gear with crisp typography and instant category navigation.',
    image: '/ss/bike-hero.png',
    routeLabel: 'flatout13.netlify.app • Home Hero',
    highlights: [
      '3-column full-viewport editorial product spotlight',
      'Framer Motion entrance choreography & hover micro-interactions',
      'Direct links to Helmets, Jackets, Boots, and Gloves',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    metric: '3-Column Split Hero',
  },
  {
    id: 'bike-gear',
    step: '02',
    tabLabel: 'Gear Exhibit',
    tabSub: '4-category protective riding gear grid.',
    headline: 'Browse helmets, boots, jackets & gloves effortlessly.',
    description:
      'Dedicated Gear Exhibit grid organizing protective riding categories with high-contrast imagery and quick category entry.',
    image: '/ss/bike-gear.png',
    routeLabel: 'flatout13.netlify.app • Gear Exhibit',
    highlights: [
      'Clean 4-category exhibit (Helmet, Boots, Jackets, Gloves)',
      'Consistent dark-mode motorsport visual language',
      'Fast route transitions into filtered catalog views',
    ],
    tags: ['React', 'Tailwind CSS', 'Category Routing'],
    metric: '4 Core Gear Lines',
  },
  {
    id: 'bike-shop',
    step: '03',
    tabLabel: 'Catalog',
    tabSub: 'Multi-pill & price-range sidebar filtering.',
    headline: 'Refine riding gear by category and budget in real time.',
    description:
      'Complete `/shop-all` catalog with interactive category pills, a "Refine Gear" price sidebar, and responsive multi-column product cards.',
    image: '/ss/bike-shop.png',
    routeLabel: 'flatout13.netlify.app/shop-all • Catalog',
    highlights: [
      'Live category pill toggles + price-range filtering',
      'Responsive multi-column product grid with stock badges',
      'Zero-reload client-side filter updates',
    ],
    tags: ['State Filtering', 'React', 'Responsive Grid'],
    metric: 'Live Price & Tag Filter',
  },
  {
    id: 'bike-bestsellers',
    step: '04',
    tabLabel: 'Best Sellers',
    tabSub: 'Apex Carbon Series + instant Add to Cart.',
    headline: 'Curated best sellers paired with instant cart actions.',
    description:
      'Editorial Best Sellers spotlight featuring The Apex Carbon Series alongside a live Best Seller Feed and quick Add to Cart controls.',
    image: '/ss/bike-bestsellers.png',
    routeLabel: 'flatout13.netlify.app • Best Sellers',
    highlights: [
      'Featured hero product card paired with scrollable feed',
      'Instant Add to Cart state updates & badge counters',
      'Deployed on Netlify with optimized asset loading',
    ],
    tags: ['Cart State', 'Netlify', 'Framer Motion'],
    metric: 'Instant Cart Actions',
  },
];

const SHOE_MODULES: ModuleScreen[] = [
  {
    id: 'shoe-hero',
    step: '01',
    tabLabel: 'Sneaker Hero',
    tabSub: 'High-impact crimson Flyknit campaign banner.',
    headline: 'Crafted for the discerning — conversion-first storefront.',
    description:
      'Promotional announcement bar with promo code (STRYDE10), clean navigation, search/wishlist/cart controls, and a bold full-bleed sneaker hero.',
    image: '/ss/shoe-hero.png',
    routeLabel: 'ecomm1326.netlify.app/home • Storefront',
    highlights: [
      'Promo bar, quick search, wishlist & cart header controls',
      'Full-bleed campaign hero with direct Shop New Arrivals CTA',
      'Responsive storefront layout across mobile & desktop',
    ],
    tags: ['React.js', 'Tailwind CSS', 'Netlify', 'Responsive UI'],
    metric: 'STRYDE10 Promo',
  },
  {
    id: 'shoe-catalog',
    step: '02',
    tabLabel: 'All Shoes Grid',
    tabSub: '12-item catalog with Brand, Price & Size filters.',
    headline: 'Filter 12+ sneaker drops by brand, size, and budget.',
    description:
      'Interactive Shop view with left-hand Brand, Price Range, and UK Size filters synced cleanly to a 3-column sneaker product grid.',
    image: '/ss/shoe-catalog.png',
    routeLabel: 'ecomm1326.netlify.app/shop • All Shoes',
    highlights: [
      'Multi-facet sidebar filters (Brand, Price Range, Size)',
      'Clean 12-item sneaker grid with hover & wishlist states',
      'Instant client-side filtering with zero page flicker',
    ],
    tags: ['Multi-Facet Filter', 'React.js', 'Product Grid'],
    metric: '12+ Sneaker Models',
  },
  {
    id: 'shoe-product',
    step: '03',
    tabLabel: 'Product Detail',
    tabSub: 'Colorway, UK size & quantity selector.',
    headline: 'Rich product detail page built for quick sizing.',
    description:
      'Detailed product view featuring colorway swatches, UK size matrix, quantity stepper, pricing breakdown, and one-click Add to Cart.',
    image: '/ss/shoe-product.png',
    routeLabel: 'ecomm1326.netlify.app/product • Air Phantom Pro',
    highlights: [
      'Interactive colorway, UK size, and quantity controls',
      'Clear pricing, stock status, and instant cart feedback',
      'Mobile-friendly tap targets for effortless sizing',
    ],
    tags: ['Product Variants', 'React State', 'Tailwind CSS'],
    metric: 'Colorway • Size • Qty',
  },
  {
    id: 'shoe-cart',
    step: '04',
    tabLabel: 'Cart & Summary',
    tabSub: 'Order summary, coupon input & Razorpay checkout.',
    headline: 'Frictionless cart review with live coupon calculation.',
    description:
      'Dedicated cart view displaying added sneakers (size & colorway), quantity adjustments, coupon code input, and live Order Summary totals.',
    image: '/ss/shoe-cart.png',
    routeLabel: 'ecomm1326.netlify.app/cart • Your Cart',
    highlights: [
      'Live item subtotal, shipping & coupon discount calculation',
      'Persistent cart state with quick quantity/remove actions',
      'Integrated Razorpay checkout flow',
    ],
    tags: ['Cart Management', 'Razorpay', 'Node.js', 'MongoDB'],
    metric: 'Coupon + Checkout',
  },
];

/* ──────────────────────────────────────────────────────────────────────────────
   LAYOUT 1 (DoonDzn CRM Style): Full-Width App Frame with Docked 5-Step Top Bar
   ────────────────────────────────────────────────────────────────────────────── */
function HomeoShowcase() {
  const [idx, setIdx] = useState(0);
  const active = HOMEO_MODULES[idx];
  const frameRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'start 0.2'],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <ScrollReveal>
      <article className="w-screen relative left-1/2 -translate-x-1/2 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                <span className="w-2 h-2 rounded-full bg-[#36d387]" />
                01 &bull; Homeo Health A.I
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.04]">
                Inside the <span className="text-[#eafe7c]">Dr. J.P. Nautiyal</span> Admin Suite.
              </h3>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
                Every clinical workflow — AI rubric extraction, bilingual repertorization, patient chat, and Excel dataset management — unified in one live production platform.
              </p>
              <a
                href="https://drjpnauthomeopath.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
              >
                <span>Visit Live App</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Full-width frame with CodeHurdle-style 3D scroll tilt-up */}
          <div ref={frameRef} className="[perspective:1800px]">
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { rotateX, scale, transformOrigin: '50% 0%' }
              }
              className="will-change-transform rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[0_24px_70px_rgba(0,0,0,0.55)] overflow-hidden"
            >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#27272a] bg-[#18181b] border-b-2 border-[#09090b]">
              {HOMEO_MODULES.map((mod, i) => {
                const isActive = i === idx;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setIdx(i)}
                    className={`relative text-left px-4 py-3.5 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#222228]' : 'bg-[#18181b] hover:bg-[#1e1e24]'
                    }`}
                  >
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-0 h-[3px] bg-[#eafe7c]" />
                    )}
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider block ${
                        isActive ? 'text-[#eafe7c]' : 'text-[#a1a1aa]'
                      }`}
                    >
                      {mod.step} &bull; {mod.tabLabel}
                    </span>
                    <span className="text-[11px] text-[#71717a] line-clamp-1 mt-0.5 block">
                      {mod.tabSub}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-[#09090b] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.tabLabel}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                {active.routeLabel} &bull; {active.metric}
              </span>
              <h4 className="font-heading font-bold text-xl sm:text-2xl text-white">
                {active.headline}
              </h4>
              <p className="text-xs sm:text-sm text-[#d4d4d8] leading-relaxed">
                {active.description}
              </p>
            </div>
            <div className="lg:col-span-6 lg:border-l lg:border-[#3f3f46] lg:pl-6 space-y-1.5">
              {active.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e4e4e7]">
                  <span className="mt-1.5 w-2 h-2 rounded-sm bg-[#eafe7c] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   LAYOUT 2 (DoonDzn Dual-Screen + Pill Toggle Style): JMMT School (8 / 4 Split)
   ────────────────────────────────────────────────────────────────────────────── */
function JmmtShowcase() {
  const [idx, setIdx] = useState(0);
  const active = JMMT_MODULES[idx];
  const nextMod = JMMT_MODULES[(idx + 1) % JMMT_MODULES.length];

  return (
    <ScrollReveal>
      <article className="w-screen relative left-1/2 -translate-x-1/2 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#36d387]">
                <span className="w-2 h-2 rounded-full bg-[#36d387]" />
                02 &bull; John Martyn Memorial School
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.04]">
                Built for <span className="text-[#36d387]">JMMT School</span> (Est. 1985).
              </h3>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
                Multi-page institutional website in Salangaon, Dehradun with GSAP scroll choreography, Razorpay sponsorships, and a PHP JWT admin dashboard.
              </p>
            </div>
          </div>

          {/* 8 / 4 Asymmetric Dual-Preview Grid (matches DoonDzn "In Hebrew" layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 8 cols: Primary large screen */}
            <div className="lg:col-span-8 rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] overflow-hidden flex flex-col">
              <div className="relative w-full aspect-[16/10] bg-[#09090b] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.tabLabel}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-2 border-[#09090b] bg-[#18181b]">
                <div className="space-y-1">
                  <span className="text-[11px] font-mono font-bold uppercase text-[#36d387]">
                    {active.routeLabel}
                  </span>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-white">
                    {active.headline}
                  </h4>
                </div>
                <a
                  href="https://jmmt.org.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#36d387] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider"
                >
                  <span>Visit jmmt.org.in</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Right 4 cols: Floating Pill Toggle + Secondary Inset Card */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              {/* Segmented Pill Switcher */}
              <div className="p-2 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] grid grid-cols-4 gap-1">
                {JMMT_MODULES.map((mod, i) => {
                  const isActive = i === idx;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setIdx(i)}
                      className={`py-2 px-2 rounded-full text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#36d387] text-[#09090b]'
                          : 'text-[#d4d4d8] hover:text-white'
                      }`}
                    >
                      {mod.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Details Card */}
              <div className="rounded-2xl bg-[#27272a] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] p-5 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#36d387]">
                  {active.metric}
                </span>
                <p className="text-xs sm:text-sm text-[#e4e4e7] leading-relaxed">
                  {active.description}
                </p>
                <ul className="space-y-1.5 pt-2 border-t border-[#3f3f46]">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#d4d4d8]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#36d387] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Secondary "Up Next" Inset Preview (click to jump) */}
              <button
                type="button"
                onClick={() => setIdx((idx + 1) % JMMT_MODULES.length)}
                className="group text-left rounded-2xl bg-[#111115] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] overflow-hidden cursor-pointer hover:border-[#36d387] transition-colors"
              >
                <div className="relative w-full aspect-[16/9] bg-[#09090b] overflow-hidden">
                  <Image
                    src={nextMod.image}
                    alt={nextMod.tabLabel}
                    fill
                    unoptimized
                    className="object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-300"
                  />
                </div>
                <div className="px-4 py-2.5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#a1a1aa]">
                    Next: <strong className="text-white">{nextMod.tabLabel}</strong>
                  </span>
                  <span className="text-[#36d387] font-bold">Preview →</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   LAYOUT 3 (DoonDzn "It fits whatever they're holding" Viewport Width Frame): FlatOut Bike Store
   ────────────────────────────────────────────────────────────────────────────── */
type ViewportSize = 'desktop' | 'tablet' | 'mobile';

function BikeShowcase() {
  const [idx, setIdx] = useState(0);
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const active = BIKE_MODULES[idx];

  const widthClass =
    viewport === 'desktop'
      ? 'w-full'
      : viewport === 'tablet'
        ? 'w-full max-w-[820px]'
        : 'w-full max-w-[420px]';

  const cycleViewport = () => {
    setViewport((v) => (v === 'desktop' ? 'tablet' : v === 'tablet' ? 'mobile' : 'desktop'));
  };

  return (
    <ScrollReveal>
      <article className="w-screen relative left-1/2 -translate-x-1/2 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto space-y-7">
          {/* Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                <span className="w-2 h-2 rounded-full bg-[#eafe7c]" />
                03 &bull; FlatOut Motors &amp; Riding Gear
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.04]">
                Built for <span className="text-[#eafe7c]">FlatOut</span> Riding Gear.
              </h3>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <p className="text-sm text-[#d4d4d8] leading-relaxed">
                Responsive motorsport storefront — toggle screens or resize the viewport frame below with the <strong className="text-[#eafe7c]">↔</strong> handle.
              </p>
              <a
                href="https://flatout13.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider"
              >
                <span>Visit Store</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* Interactive Resizable Browser Frame (DoonDzn "It fits whatever they're holding") */}
          <div className="flex flex-col items-center space-y-5">
            <div
              className={`relative transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${widthClass}`}
            >
              {/* Lime ↔ Handle on right edge */}
              <button
                type="button"
                onClick={cycleViewport}
                title="Click to resize preview (Desktop / Tablet / Mobile)"
                aria-label="Resize preview viewport"
                className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] items-center justify-center font-black text-sm hover:scale-110 transition-transform cursor-pointer"
              >
                ↔
              </button>

              <div className="rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[0_24px_70px_rgba(0,0,0,0.55)] overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181b] border-b-2 border-[#09090b]">
                  <span className="text-[11px] font-mono text-[#a1a1aa] truncate">
                    {active.routeLabel}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(['desktop', 'tablet', 'mobile'] as ViewportSize[]).map((vp) => (
                      <button
                        key={vp}
                        type="button"
                        onClick={() => setViewport(vp)}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase cursor-pointer ${
                          viewport === vp
                            ? 'bg-[#eafe7c] text-[#09090b] font-bold'
                            : 'text-[#71717a] hover:text-white'
                        }`}
                      >
                        {vp}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className={`relative w-full ${
                    viewport === 'mobile' ? 'aspect-[4/5]' : 'aspect-[16/9]'
                  } bg-[#09090b] overflow-hidden`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={active.image}
                        alt={active.tabLabel}
                        fill
                        unoptimized
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Bottom Screen Pills + Compact Caption */}
            <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                {BIKE_MODULES.map((mod, i) => {
                  const isActive = i === idx;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setIdx(i)}
                      className={`px-4 py-2 rounded-full border-2 border-[#09090b] text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#eafe7c] text-[#09090b] shadow-[3px_3px_0_#09090b]'
                          : 'bg-[#27272a] text-[#d4d4d8] hover:text-white'
                      }`}
                    >
                      {mod.step} &bull; {mod.tabLabel}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs sm:text-sm text-[#d4d4d8] max-w-xl">
                {active.description}
              </p>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

/* ──────────────────────────────────────────────────────────────────────────────
   LAYOUT 4 (DoonDzn "You change it yourself" Left Controls + Right Preview): STRYDE Shoes
   ────────────────────────────────────────────────────────────────────────────── */
function ShoeShowcase() {
  const [idx, setIdx] = useState(0);
  const active = SHOE_MODULES[idx];

  return (
    <ScrollReveal>
      <article className="w-screen relative left-1/2 -translate-x-1/2 px-4 sm:px-8 lg:px-12">
        <div className="max-w-[1400px] mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#36d387]">
                <span className="w-2 h-2 rounded-full bg-[#36d387]" />
                04 &bull; STRYDE Shoe Store
              </span>
              <h3 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-[1.04]">
                Built for <span className="text-[#36d387]">STRYDE</span> E-Commerce.
              </h3>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
                Direct-to-consumer sneaker storefront with multi-facet Brand/Price/Size filters, variant selection, and coupon-ready Razorpay checkout.
              </p>
            </div>
          </div>

          {/* 4 / 8 Split: Left Inspector Card + Right Large Live Frame (matches DoonDzn "You change it yourself") */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left 4 cols: Storefront Inspector & Thumbnail Picker */}
            <div className="lg:col-span-4 rounded-3xl bg-[#27272a] border-2 border-[#09090b] shadow-[6px_6px_0_#09090b] p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#3f3f46] pb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#36d387]">
                    Storefront Inspector
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#18181b] border border-[#3f3f46] text-[10px] font-mono text-[#d4d4d8]">
                    {active.metric}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-heading font-bold text-xl text-white leading-snug">
                    {active.headline}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#d4d4d8] leading-relaxed">
                    {active.description}
                  </p>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-2 border-t border-[#3f3f46]">
                  {active.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[#e4e4e7]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#36d387] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Thumbnail Strip (mirrors DoonDzn's "Photograph" selector) */}
              <div className="space-y-3 pt-2 border-t border-[#3f3f46]">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#a1a1aa] block">
                  Select View ({active.step} / 04)
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {SHOE_MODULES.map((mod, i) => {
                    const isActive = i === idx;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setIdx(i)}
                        title={mod.tabLabel}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#36d387] scale-[1.03] shadow-[0_0_0_2px_rgba(54,211,135,0.25)]'
                            : 'border-[#09090b] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <Image
                          src={mod.image}
                          alt={mod.tabLabel}
                          fill
                          unoptimized
                          className="object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>

                <a
                  href="https://ecomm1326.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 px-4 text-center rounded-full bg-[#36d387] text-[#09090b] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
                >
                  Visit STRYDE Store ↗
                </a>
              </div>
            </div>

            {/* Right 8 cols: Full Large Preview */}
            <div className="lg:col-span-8 rounded-3xl bg-[#111115] border-2 border-[#09090b] shadow-[8px_8px_0_#09090b] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181b] border-b-2 border-[#09090b]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3f3f46]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#eafe7c]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#36d387]" />
                </div>
                <span className="text-[11px] font-mono text-[#a1a1aa] truncate">
                  {active.routeLabel}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#36d387]">
                  {active.tabLabel}
                </span>
              </div>

              <div className="relative flex-1 min-h-[340px] sm:min-h-[460px] bg-[#09090b] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.tabLabel}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export default function CaseStudySection() {
  return (
    <section id="case-study" className="py-12 sm:py-16">
      <div className="space-y-16 sm:space-y-24">
        {/* Section Intro */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
                <span className="w-2 h-2 rounded-full bg-[#36d387]" />
                Client &amp; Freelance Showcases
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
                Live Builds <span className="text-[#eafe7c]">In Action.</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#a1a1aa] font-mono max-w-sm">
              4 production builds — each presented with its own interactive walkthrough.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-24 sm:space-y-32">
          <HomeoShowcase />
          <JmmtShowcase />
          <BikeShowcase />
          <ShoeShowcase />
        </div>
      </div>
    </section>
  );
}
