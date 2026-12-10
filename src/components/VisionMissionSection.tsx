import React from 'react';
import { Compass, HeartHandshake, Award, Leaf, Lightbulb, Star } from 'lucide-react';
import { Language, VISION_MISSION } from '../data/brandData';

interface VisionMissionSectionProps {
  lang: Language;
}

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  customer: <HeartHandshake className="h-5 w-5 text-red-400" />,
  quality: <Award className="h-5 w-5 text-red-400" />,
  sustainability: <Leaf className="h-5 w-5 text-red-400" />,
  innovation: <Lightbulb className="h-5 w-5 text-red-400" />,
  service: <Star className="h-5 w-5 text-red-400" />,
};

export const VisionMissionSection: React.FC<VisionMissionSectionProps> = ({ lang }) => {
  return (
    <section
      id="vision"
      className="border-b border-red-950/40 bg-gradient-to-b from-[#08080a] via-[#120709] to-[#08080a] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Vision Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-red-900/60 bg-gradient-to-br from-[#2a090b] via-[#120a0b] to-[#0b0b0e] p-8 shadow-2xl sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-700/50 bg-red-950/60 px-3 py-1 text-xs font-bold tracking-wider text-red-300 uppercase">
                <Compass className="h-3.5 w-3.5 text-red-400" />
                <span>{VISION_MISSION.vision.title[lang]}</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
                {VISION_MISSION.vision.text[lang]}
              </h2>
            </div>
            <div
              dir={lang === 'en' ? 'rtl' : 'ltr'}
              className="rounded-xl border border-red-900/40 bg-black/40 p-4 text-xs leading-relaxed text-zinc-300 lg:max-w-sm"
            >
              <div className="mb-1 font-bold text-red-400">
                {VISION_MISSION.vision.title[lang === 'en' ? 'ar' : 'en']}
              </div>
              {VISION_MISSION.vision.text[lang === 'en' ? 'ar' : 'en']}
            </div>
          </div>
        </div>

        {/* Mission Pillars */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-red-400 uppercase">
                {lang === 'en' ? 'Our Commitment' : 'التزامنا وقيمنا'}
              </span>
              <h3 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                {VISION_MISSION.missionTitle[lang]}
              </h3>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VISION_MISSION.pillars.map((pillar, index) => (
              <div
                key={pillar.id}
                className="group rounded-2xl border border-zinc-800/90 bg-[#101014] p-6 transition hover:border-red-800/80 hover:bg-[#161013]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-900/50 bg-red-950/50">
                    {PILLAR_ICONS[pillar.id]}
                  </div>
                  <span className="text-xs font-bold text-zinc-600">0{index + 1}</span>
                </div>
                <h4 className="mt-4 text-lg font-bold text-white">{pillar.title[lang]}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
