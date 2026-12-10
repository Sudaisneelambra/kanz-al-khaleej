import React, { useState } from 'react';
import { CheckCircle2, Languages } from 'lucide-react';
import { ABOUT_CONTENT, BRAND_ASSETS, Language } from '../data/brandData';

interface AboutSectionProps {
  lang: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const [showBilingualDual, setShowBilingualDual] = useState(false);

  return (
    <section id="about" className="border-b border-red-950/40 bg-[#0b0b0e] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Visual Column */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-red-900/50 bg-[#121217] shadow-2xl">
              <div className="relative bg-gradient-to-b from-[#7f1d1d]/30 to-[#0d0d11] p-4">
                <img
                  src={BRAND_ASSETS.aboutTeamImg}
                  alt="Kanz Al Khaleej cross-sector uniform lineup"
                  className="w-full rounded-xl border border-zinc-800/80 object-cover"
                />
              </div>
              <div className="flex items-center gap-4 border-t border-red-950/60 bg-[#101015] p-5">
                <img
                  src={BRAND_ASSETS.knEmblemImg}
                  alt="KN Emblem"
                  className="h-16 w-16 rounded-xl border border-red-800/60 object-cover"
                />
                <div>
                  <div className="text-xs font-bold tracking-wider text-red-400 uppercase">
                    {lang === 'en' ? 'Established in Dammam' : 'مقرنا في الدمام'}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-white">
                    {lang === 'en'
                      ? 'Quality, Durability & Brand Identity'
                      : 'الجودة والمتانة وهوية العلامة التجارية'}
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">
                    {lang === 'en'
                      ? 'Corporate • Healthcare • Hospitality • Education • Industrial'
                      : 'الشركات • الرعاية الصحية • الضيافة • التعليم • الصناعات'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-md border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-bold tracking-widest text-red-400 uppercase">
                {lang === 'en' ? 'About Us' : 'من نحن'}
              </span>
              <button
                type="button"
                onClick={() => setShowBilingualDual((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-red-800 hover:text-white"
              >
                <Languages className="h-3.5 w-3.5 text-red-400" />
                <span>
                  {showBilingualDual
                    ? lang === 'en'
                      ? 'Single Language View'
                      : 'عرض لغة واحدة'
                    : lang === 'en'
                      ? 'Compare EN / AR Text'
                      : 'عرض النص الإنجليزي والعربي معاً'}
                </span>
              </button>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {ABOUT_CONTENT.heading[lang]}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p[lang]}</p>
              ))}
            </div>

            {showBilingualDual && (
              <div
                dir={lang === 'en' ? 'rtl' : 'ltr'}
                className="mt-6 space-y-3 rounded-xl border border-red-900/50 bg-[#14141a] p-5 text-sm leading-relaxed text-zinc-300"
              >
                <div className="text-xs font-bold text-red-400 uppercase">
                  {lang === 'en' ? 'النسخة العربية (من الملف التعريفي)' : 'English Version (From Profile)'}
                </div>
                {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                  <p key={idx}>{p[lang === 'en' ? 'ar' : 'en']}</p>
                ))}
              </div>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div
                  key={item.en}
                  className="flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-[#131318] px-4 py-3"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-red-500" />
                  <span className="text-sm font-semibold text-zinc-100">{item[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
