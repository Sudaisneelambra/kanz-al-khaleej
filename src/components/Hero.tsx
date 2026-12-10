import React from 'react';
import { ArrowRight, ArrowLeft, ShieldCheck, Layers } from 'lucide-react';
import { BRAND_ASSETS, BRAND_INFO, Language, UI_COPY } from '../data/brandData';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-red-950/50 bg-crimson-weave"
    >
      {/* Ambient tailoring backdrop image */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <img
          src={BRAND_ASSETS.tailoringBackcoverImg}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08080a] via-[#08080a]/90 to-[#2b0707]/80" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-800/60 bg-red-950/50 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-red-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span>{UI_COPY.hero.badge[lang]}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {BRAND_INFO.tagline[lang]}
          </h1>

          <p className="mt-4 text-lg font-semibold text-red-400">
            {BRAND_INFO.name[lang]}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {lang === 'en'
              ? 'Trusted manufacturer and B2B supplier of corporate, healthcare, hospitality, industrial, security, and flame-resistant uniforms across the Kingdom of Saudi Arabia.'
              : 'مُصنّع ومورّد رائد وموثوق للأزياء الموحدة لقطاعات الشركات والرعاية الصحية والضيافة والصناعة والأمن والسلامة المقاومة للحريق في جميع أنحاء المملكة العربية السعودية.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#991b1b] to-[#dc2626] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-red-950/70 transition hover:translate-y-[-1px] hover:from-[#b91c1c] hover:to-[#ef4444]"
            >
              <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
              <ArrowIcon className="h-4 w-4" />
            </a>

            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-red-700 hover:bg-red-950/30"
            >
              <Layers className="h-4 w-4 text-red-400" />
              <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
            </a>
          </div>

          {/* Metrics bar */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-red-950/60 pt-7 sm:max-w-lg">
            {UI_COPY.hero.stats.map((stat) => (
              <div key={stat.value}>
                <div className="text-2xl font-extrabold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-400">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Hero Visual Card */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#991b1b]/50 via-red-900/10 to-zinc-800/30 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-red-900/60 bg-[#0d0d11] shadow-2xl">
              <img
                src={BRAND_ASSETS.coverHeroImg}
                alt={BRAND_INFO.name[lang]}
                className="w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-red-950/70 bg-[#111116] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                  <ShieldCheck className="h-4 w-4 text-red-500" />
                  <span>
                    {lang === 'en'
                      ? 'Custom B2B Uniform Manufacturing • KSA'
                      : 'تصنيع وتوريد الأزياء الموحدة للشركات'}
                  </span>
                </div>
                <span className="rounded bg-red-950 px-2 py-0.5 text-[10px] font-bold text-red-300 uppercase">
                  KSA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
