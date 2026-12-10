import React, { useState } from 'react';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';
import { BRAND_INFO, Language, UI_COPY } from '../data/brandData';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
}

export const KnMonogram: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="2.2" />
    <path
      d="M21 19V45M21 32L32 20M23.5 29.5L41 46.5C44.5 49 51 46 53 39"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 20L43 42V19"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#vision', label: UI_COPY.nav.vision[lang] },
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#catalog', label: UI_COPY.nav.catalog[lang] },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-red-950/60 bg-[#08080a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-red-700/60 bg-gradient-to-br from-[#7f1d1d] to-[#1a0505] text-white shadow-lg shadow-red-950/50 transition-transform duration-300 group-hover:scale-105">
            <KnMonogram className="h-8 w-8" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-wide text-white sm:text-base">
              {BRAND_INFO.shortName[lang]}
            </div>
            <div className="text-[11px] font-medium tracking-wider text-red-400 uppercase">
              {lang === 'en' ? 'Uniforms Est.' : 'مؤسسة للزي الموحد'}
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-red-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-red-800 hover:text-white"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5 text-red-500" />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#991b1b] to-[#b91c1c] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-red-950/60 transition hover:from-[#b91c1c] hover:to-[#dc2626]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>{UI_COPY.nav.quote[lang]}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-200"
          >
            <Globe className="h-3.5 w-3.5 text-red-500" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-md border border-zinc-800 bg-zinc-900 p-2 text-zinc-200 hover:border-red-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-red-950/50 bg-[#0d0d11] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-red-950/40 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#991b1b] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <PhoneCall className="h-4 w-4" />
              <span>{UI_COPY.nav.quote[lang]}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
