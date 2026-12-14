'use client';

import React from 'react';
import DriftWall from '@/components/ui/DriftWall';
import ScrollReveal from '@/components/ui/ScrollReveal';

const PHPMYADMIN_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%2327272a'/><text x='32' y='29' text-anchor='middle' font-family='monospace' font-weight='700' font-size='14' fill='%236c78af'>php</text><text x='32' y='45' text-anchor='middle' font-family='monospace' font-weight='700' font-size='12' fill='%23f89d10'>Admin</text></svg>";

const TECH_ITEMS = [
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', title: 'Python' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', title: 'JavaScript' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg', title: 'TypeScript' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg', title: 'Java' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg', title: 'C' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', title: 'C++' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg', title: 'PHP' },
  { image: PHPMYADMIN_ICON, title: 'phpMyAdmin' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', title: 'React.js' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg', title: 'Next.js' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', title: 'Node.js' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', title: 'Express.js' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', title: 'MongoDB' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', title: 'PostgreSQL' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg', title: 'Supabase' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', title: 'Tailwind CSS' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg', title: 'Django' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', title: 'Docker' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', title: 'Git' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', title: 'GitHub' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg', title: 'Redux' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg', title: 'Bootstrap' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', title: 'HTML5' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg', title: 'CSS3' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg', title: 'Socket.io' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', title: 'MySQL' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg', title: 'Netlify' },
  { image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg', title: 'Postman' },
];

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="py-20 sm:py-28 border-b border-[#3f3f46] overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-0">

        {/* Left — Content */}
        <div className="lg:w-2/5 lg:pr-16 flex-shrink-0 space-y-8">
          <ScrollReveal>
            <div className="space-y-4">
              <span className="text-xs font-mono text-[#a1a1aa] uppercase tracking-wider block">
                02 &bull; Capabilities
              </span>
              <h2 className="font-serif font-normal text-3xl sm:text-4xl md:text-5xl text-[#f4f4f5] tracking-tight leading-tight">
                Tools I Work <span className="italic">With.</span>
              </h2>
              <p className="text-sm text-[#d4d4d8] font-normal leading-relaxed max-w-sm">
                Core technologies and tools I utilize across full-stack production environments.
              </p>
            </div>
          </ScrollReveal>

          {/* Tech category tags */}
          <div className="space-y-3">
            {[
              { label: 'Languages', items: 'Python (Strongest) · JavaScript · Java · C · C++ · PHP' },
              { label: 'Frontend', items: 'React · Next.js · TypeScript · Tailwind' },
              { label: 'Backend', items: 'Node.js · Express · Django · PHP' },
              { label: 'Database', items: 'MongoDB · PostgreSQL · Supabase · phpMyAdmin' },
              { label: 'DevOps', items: 'Docker · Git · GitHub' },
            ].map(({ label, items }, idx) => (
              <ScrollReveal key={label} delay={60 + idx * 45} distance={12}>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[10px] font-mono uppercase tracking-widest text-[#71717a] w-20 flex-shrink-0 pt-0.5">
                    {label}
                  </span>
                  <span className="text-xs text-[#d4d4d8] leading-relaxed">{items}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Right — DriftWall */}
        <ScrollReveal delay={100} direction="none" className="lg:w-3/5 flex-shrink-0 overflow-hidden">
          <div style={{ height: 540 }}>
          <DriftWall
            items={TECH_ITEMS}
            columns={4}
            tileWidth={130}
            tileHeight={130}
            gap={12}
            radius={16}
            tilt={8}
            turn={-8}
            perspective={1200}
            depth={80}
            speed={32}
            direction="up"
            variance={0.4}
            parallax={0.5}
            lift={56}
            fade={0.4}
            dim={0.88}
            grayscale={false}
          />
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
