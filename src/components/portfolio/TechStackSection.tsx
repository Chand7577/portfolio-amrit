'use client';

import React, { useState } from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface LangSnippet {
  id: string;
  label: string;
  useCase: string;
  command: string;
  code: string;
}

const LANG_SNIPPETS: LangSnippet[] = [
  {
    id: 'python',
    label: 'Python',
    useCase: 'Strongest language • Backend APIs, Django & AI workflows',
    command: 'pip install django djangorestframework google-generativeai',
    code: `from django.http import JsonResponse

def analyze_rubrics(request):
    narrative = request.POST.get("case", "")
    # LLM extraction + confidence scoring
    return JsonResponse({"status": "ready", "rubrics": []})`,
  },
  {
    id: 'typescript',
    label: 'TypeScript',
    useCase: 'Type-safe React 19, Next.js & Node.js applications',
    command: 'npm install next react typescript tailwindcss',
    code: `export async function GET() {
  return Response.json({
    developer: "Amrit Chand",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    available: true,
  });
}`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    useCase: 'Full-stack web apps, real-time Socket.io & UI animations',
    command: 'npm install express mongoose socket.io jsonwebtoken',
    code: `app.get("/api/projects", async (req, res) => {
  const projects = await Project.find().sort({ year: -1 });
  res.status(200).json({ count: projects.length, projects });
});`,
  },
  {
    id: 'php',
    label: 'PHP',
    useCase: 'Production REST APIs, admin panels & phpMyAdmin/MySQL',
    command: 'composer require firebase/php-jwt',
    code: `<?php
header("Content-Type: application/json");
echo json_encode([
  "school" => "jmmt.org.in",
  "api" => "active",
  "auth" => "JWT"
]);`,
  },
  {
    id: 'java-cpp',
    label: 'Java / C / C++',
    useCase: 'Core CS fundamentals, OOP, data structures & algorithms',
    command: 'g++ -O2 -std=c++17 solution.cpp -o app',
    code: `// Strong foundation in systems & problem solving
#include <iostream>
int main() {
    std::cout << "Clean logic scales everywhere.\\n";
    return 0;
}`,
  },
];

const PHPMYADMIN_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12' fill='%2327272a'/><text x='32' y='29' text-anchor='middle' font-family='monospace' font-weight='700' font-size='15' fill='%236c78af'>php</text><text x='32' y='46' text-anchor='middle' font-family='monospace' font-weight='700' font-size='12' fill='%23f89d10'>Admin</text></svg>";

const JWT_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23eafe7c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='11' width='18' height='11' rx='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/></svg>";

const CHATGPT_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2336d387' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M12 7v10M7.7 9.5l8.6 5M16.3 9.5l-8.6 5'/></svg>";

const CLAUDE_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23f59e0b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1L19.1 4.9'/></svg>";

const ANTIGRAVITY_ICON =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23eafe7c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polygon points='12 3 20 19 12 15 4 19 12 3'/></svg>";

const DEVICON = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

const STACK_ICONS: Record<string, { src: string; invert?: boolean }> = {
  'Python (Strongest)': { src: DEVICON('python/python-original') },
  JavaScript: { src: DEVICON('javascript/javascript-original') },
  TypeScript: { src: DEVICON('typescript/typescript-original') },
  Java: { src: DEVICON('java/java-original') },
  C: { src: DEVICON('c/c-original') },
  'C++': { src: DEVICON('cplusplus/cplusplus-original') },
  PHP: { src: DEVICON('php/php-original') },
  'React.js': { src: DEVICON('react/react-original') },
  'Next.js': { src: DEVICON('nextjs/nextjs-plain'), invert: true },
  'Tailwind CSS': { src: DEVICON('tailwindcss/tailwindcss-original') },
  Redux: { src: DEVICON('redux/redux-original') },
  Bootstrap: { src: DEVICON('bootstrap/bootstrap-original') },
  HTML5: { src: DEVICON('html5/html5-original') },
  CSS3: { src: DEVICON('css3/css3-original') },
  'Node.js': { src: DEVICON('nodejs/nodejs-original') },
  'Express.js': { src: DEVICON('express/express-original'), invert: true },
  Django: { src: DEVICON('django/django-plain'), invert: true },
  'PHP REST API': { src: DEVICON('php/php-original') },
  'Socket.io': { src: DEVICON('socketio/socketio-original'), invert: true },
  'JWT / OAuth': { src: JWT_ICON },
  MongoDB: { src: DEVICON('mongodb/mongodb-original') },
  PostgreSQL: { src: DEVICON('postgresql/postgresql-original') },
  Supabase: { src: DEVICON('supabase/supabase-original') },
  MySQL: { src: DEVICON('mysql/mysql-original') },
  phpMyAdmin: { src: PHPMYADMIN_ICON },
  Docker: { src: DEVICON('docker/docker-original') },
  Netlify: { src: DEVICON('netlify/netlify-original') },
  Postman: { src: DEVICON('postman/postman-original') },
  'Git / GitHub': { src: DEVICON('github/github-original'), invert: true },
  'macOS (Current)': { src: DEVICON('apple/apple-original'), invert: true },
  Linux: { src: DEVICON('linux/linux-original') },
  Windows: { src: DEVICON('windows8/windows8-original') },
  ChatGPT: { src: CHATGPT_ICON },
  Claude: { src: CLAUDE_ICON },
  Antigravity: { src: ANTIGRAVITY_ICON },
};

const STACK_GROUPS = [
  {
    title: 'Languages',
    accent: '#eafe7c',
    items: ['Python (Strongest)', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'PHP'],
  },
  {
    title: 'Frontend',
    accent: '#36d387',
    items: ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend & APIs',
    accent: '#eafe7c',
    items: ['Node.js', 'Express.js', 'Django', 'PHP REST API', 'Socket.io', 'JWT / OAuth'],
  },
  {
    title: 'Database & Cloud',
    accent: '#36d387',
    items: ['MongoDB', 'PostgreSQL', 'Supabase', 'MySQL', 'phpMyAdmin', 'Docker', 'Netlify', 'Postman', 'Git / GitHub'],
  },
  {
    title: 'AI & LLM Workflow',
    accent: '#eafe7c',
    fullWidth: true,
    items: ['ChatGPT', 'Claude', 'Antigravity'],
  },
];

const OS_GROUP = {
  title: 'Operating Systems',
  accent: '#eafe7c',
  items: ['macOS (Current)', 'Linux', 'Windows'],
};

export default function TechStackSection() {
  const [selectedLang, setSelectedLang] = useState(LANG_SNIPPETS[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<'cmd' | 'code' | null>(null);

  const active = LANG_SNIPPETS.find((l) => l.id === selectedLang) ?? LANG_SNIPPETS[0];

  const handleCopy = async (text: string, kind: 'cmd' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(kind);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore if clipboard unavailable
    }
  };

  return (
    <section id="tech-stack" className="py-20 sm:py-28">
      <div className="space-y-12">
        {/* Header */}
        <ScrollReveal>
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#27272a] border-2 border-[#09090b] shadow-[3px_3px_0_#09090b] text-[11px] font-mono font-bold uppercase tracking-wider text-[#eafe7c]">
              02 &bull; Capabilities
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.02]">
              Tools I Work <span className="text-[#eafe7c]">With.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#d4d4d8] leading-relaxed">
              Pick a language below to preview how I use it across real full-stack builds, or scan the full stack matrix.
            </p>
          </div>
        </ScrollReveal>

        {/* Sentry-inspired 2-column split: Interactive Code Switcher + Structured Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Language Dropdown + 2 Stacked Dark Code Blocks */}
          <ScrollReveal className="lg:col-span-6 space-y-4">
            {/* Lime Dropdown Pill */}
            <div className="relative inline-block">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#eafe7c] text-[#09090b] border-2 border-[#09090b] shadow-[4px_4px_0_#09090b] text-xs font-mono font-bold uppercase tracking-wider hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform cursor-pointer"
              >
                <span>{active.label}</span>
                <span className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`}>▾</span>
              </button>

              {menuOpen && (
                <div className="absolute left-0 mt-2 w-56 rounded-2xl bg-[#18181b] border-2 border-[#09090b] shadow-[6px_6px_0_#09090b] p-1.5 z-30">
                  {LANG_SNIPPETS.map((lang) => {
                    const isSelected = lang.id === selectedLang;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => {
                          setSelectedLang(lang.id);
                          setMenuOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-mono font-bold uppercase transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#eafe7c] text-[#09090b]'
                            : 'text-[#d4d4d8] hover:bg-[#27272a] hover:text-white'
                        }`}
                      >
                        {lang.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <p className="text-xs font-mono text-[#a1a1aa]">{active.useCase}</p>

            {/* Code Block 1: Install / Command */}
            <div className="rounded-2xl bg-[#0F0F12] border-2 border-[#09090b] shadow-[6px_6px_0_#09090b] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181b] border-b border-[#27272a]">
                <span className="text-[11px] font-mono text-[#a1a1aa]">
                  01 &bull; Typical Setup ({active.label})
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(active.command, 'cmd')}
                  className="text-[10px] font-mono font-bold uppercase text-[#eafe7c] hover:underline cursor-pointer"
                >
                  {copiedId === 'cmd' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-[#36d387] overflow-x-auto leading-relaxed">
                <code>$ {active.command}</code>
              </pre>
            </div>

            {/* Code Block 2: Sample Code */}
            <div className="rounded-2xl bg-[#0F0F12] border-2 border-[#09090b] shadow-[6px_6px_0_#09090b] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#18181b] border-b border-[#27272a]">
                <span className="text-[11px] font-mono text-[#a1a1aa]">
                  02 &bull; How I Write It
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(active.code, 'code')}
                  className="text-[10px] font-mono font-bold uppercase text-[#eafe7c] hover:underline cursor-pointer"
                >
                  {copiedId === 'code' ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 text-xs font-mono text-[#e4e4e7] overflow-x-auto leading-relaxed">
                <code>{active.code}</code>
              </pre>
            </div>

            {/* Operating Systems Card on Left Column */}
            <div className="rounded-2xl bg-[#27272a] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-[#3f3f46] pb-3">
                <h3 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                  {OS_GROUP.title}
                </h3>
                <span
                  className="w-3 h-3 rounded-full border border-[#09090b]"
                  style={{ backgroundColor: OS_GROUP.accent }}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {OS_GROUP.items.map((item) => {
                  const icon = STACK_ICONS[item];
                  return (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#18181b] border border-[#3f3f46] text-xs font-mono text-[#e4e4e7] font-medium"
                    >
                      {icon && (
                        <img
                          src={icon.src}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className={`w-3.5 h-3.5 shrink-0 object-contain ${
                            icon.invert ? 'brightness-0 invert' : ''
                          }`}
                        />
                      )}
                      <span>{item}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Clean 2×2 Categorized Stack Cards + AI & LLMs */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {STACK_GROUPS.map((group, idx) => (
              <ScrollReveal
                key={group.title}
                delay={idx * 55}
                className={`h-full ${'fullWidth' in group && group.fullWidth ? 'sm:col-span-2' : ''}`}
              >
                <div className="h-full rounded-2xl bg-[#27272a] border-2 border-[#09090b] shadow-[5px_5px_0_#09090b] p-5 flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-[#3f3f46] pb-3">
                    <h3 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                      {group.title}
                    </h3>
                    <span
                      className="w-3 h-3 rounded-full border border-[#09090b]"
                      style={{ backgroundColor: group.accent }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const icon = STACK_ICONS[item];
                      return (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#18181b] border border-[#3f3f46] text-xs font-mono text-[#e4e4e7] font-medium"
                        >
                          {icon && (
                            <img
                              src={icon.src}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className={`w-3.5 h-3.5 shrink-0 object-contain ${
                                icon.invert ? 'brightness-0 invert' : ''
                              }`}
                            />
                          )}
                          <span>{item}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
