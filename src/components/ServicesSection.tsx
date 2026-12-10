import React from 'react';
import { Briefcase, Stethoscope, Factory, Scissors, Check } from 'lucide-react';
import { Language, SERVICE_GROUPS, UI_COPY } from '../data/brandData';

interface ServicesSectionProps {
  lang: Language;
  onSelectService?: (serviceName: string) => void;
}

const GROUP_ICONS: Record<string, React.ReactNode> = {
  corporate: <Briefcase className="h-5 w-5 text-red-400" />,
  'health-spa': <Stethoscope className="h-5 w-5 text-red-400" />,
  trade: <Factory className="h-5 w-5 text-red-400" />,
  custom: <Scissors className="h-5 w-5 text-red-400" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang }) => {
  return (
    <section id="services" className="border-b border-red-950/40 bg-[#0b0b0e] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-md border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-bold tracking-widest text-red-400 uppercase">
            {UI_COPY.servicesSection.eyebrow[lang]}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {UI_COPY.servicesSection.title[lang]}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {UI_COPY.servicesSection.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICE_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-red-950/70 bg-gradient-to-b from-[#131014] to-[#0d0d11] p-6 shadow-xl"
            >
              <div className="flex items-center gap-3 border-b border-red-950/60 pb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-800/50 bg-red-950/50">
                  {GROUP_ICONS[group.id]}
                </div>
                <h3 className="text-lg font-extrabold text-white">{group.title[lang]}</h3>
              </div>

              <ul className="mt-4 flex-1 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.en}>
                    <button
                      type="button"
                      // onClick={() => onSelectService?.(item[lang])}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1 text-start text-sm text-zinc-300 transition hover:bg-red-950/40 hover:text-white"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-red-500" />
                      <span>{item[lang]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
