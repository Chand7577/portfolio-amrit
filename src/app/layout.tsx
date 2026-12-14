import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const siteUrl = "https://amritchand.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amrit Chand – Full-Stack Developer & Software Engineer",
    template: "%s | Amrit Chand",
  },
  description:
    "Full-stack developer specialising in Next.js, TypeScript, React, and Node.js. Building high-performance, production-grade web applications and digital experiences.",
  applicationName: "Amrit Chand Portfolio",
  authors: [{ name: "Amrit Chand", url: siteUrl }],
  creator: "Amrit Chand",
  publisher: "Amrit Chand",
  keywords: [
    "Amrit Chand",
    "Amrit",
    "Full-Stack Developer",
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "MERN Stack Developer",
    "Python Developer",
    "PHP Developer",
    "Freelance Web Developer",
    "Web Developer Dehradun",
    "Freelance Developer Uttarakhand",
    "Web Developer India",
    "Portfolio",
    "amritchand.in",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Amrit Chand",
    title: "Amrit Chand – Full-Stack Developer & Software Engineer",
    description:
      "Full-stack developer specialising in Next.js, TypeScript, React, and Node.js. Building high-performance, production-grade web applications.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Amrit Chand – Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amrit Chand – Full-Stack Developer & Software Engineer",
    description:
      "Full-stack developer specialising in Next.js, TypeScript, React, and Node.js.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Amrit Chand",
      alternateName: ["Amrit Deependra Chand", "Amrit"],
      url: siteUrl,
      image: `${siteUrl}/cinematic/hero-portrait.png`,
      jobTitle: "Full-Stack Developer & Software Engineer",
      description:
        "Full-stack developer specialising in Next.js, TypeScript, React, and Node.js. Building high-performance, production-grade web applications.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dehradun",
        addressRegion: "Uttarakhand",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/Chand7577",
        "https://www.linkedin.com/in/amr%C3%AEt-chand-93005922b/",
      ],
      knowsAbout: [
        "Full-Stack Web Development",
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "Python",
        "Django",
        "PHP",
        "Java",
        "C",
        "C++",
        "MongoDB",
        "PostgreSQL",
        "Supabase",
        "phpMyAdmin",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Amrit Chand – Portfolio",
      description: "Portfolio of Amrit Chand, Full-Stack Developer & Software Engineer.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Amrit Chand – Full-Stack Developer",
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark" data-theme="dark">
      <head suppressHydrationWarning>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
                  document.documentElement.classList.remove('light', 'dark');
                  document.documentElement.classList.add(theme);
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.style.colorScheme = theme;
                } catch(e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#18181b] text-[#d4d4d8] antialiased font-body transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
