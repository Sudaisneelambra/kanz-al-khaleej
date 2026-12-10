import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Language } from '../data/brandData';

interface FaqSectionProps {
  lang: Language;
}

const FAQ_ITEMS = [
  {
    q: {
      en: 'What uniform sectors does Kanz Al Khaleej Uniforms Est. supply in Saudi Arabia?',
      ar: 'ما هي القطاعات التي تورد لها مؤسسة كنز الخليج للزي الموحد في المملكة العربية السعودية؟',
    },
    a: {
      en: 'We manufacture and supply uniforms for corporate offices, aviation, hospitals and clinics (scrubs and lab coats), restaurants and hotels (chef coats, aprons, server vests), industrial workshops, high-visibility safety teams, firefighters, security guards, educational institutions, and custom embroidered polo shirts.',
      ar: 'نقوم بتصنيع وتوريد الأزياء الموحدة للشركات والطيران والمستشفيات والعيادات (السكراب ومعاطف الأطباء) والمطاعم والفنادق والورش الصناعية وفرق السلامة العاكسة ورجال الإطفاء والأمن والحراسات والمدارس وقمصان البولو المطرزة.',
    },
  },
  {
    q: {
      en: 'Do you offer custom logo embroidery, fabric selection, and alterations?',
      ar: 'هل توفرون تطريز الشعارات واختيار الأقمشة وتعديل المقاسات؟',
    },
    a: {
      en: 'Yes. Our Dammam production services include custom embroidery, fabric and textile sourcing, resizing and alterations, bespoke custom wear, caps and belts, winter jackets, and Saudi National Day promotional wear.',
      ar: 'نعم، تشمل خدماتنا في الدمام التطريز المخصص للشعارات، وتوفير الأقمشة والمنسوجات، وتعديل المقاسات والخياطة، والتفصيل الخاص، والقبعات والأحزمة، والجاكيتات الشتوية، وأزياء اليوم الوطني.',
    },
  },
  {
    q: {
      en: 'Where is Kanz Al Khaleej Uniforms Est. located and do you deliver across KSA?',
      ar: 'أين يقع مقر مؤسسة كنز الخليج للزي الموحد وهل يتوفر التوصيل لجميع مناطق المملكة؟',
    },
    a: {
      en: 'Our head office is located in Dammam, Kingdom of Saudi Arabia (Building No. 2548, Al Mustashfa Street, Al Qazaz Dist., Postal Code 32244), and we deliver bulk uniform orders across all regions of Saudi Arabia.',
      ar: 'يقع مقرنا الرئيسي في الدمام، المملكة العربية السعودية (رقم المبنى ٢٥٤٨، شارع المستشفى، حي القزاز، الرمز البريدي ٣٢٢٤٤)، ونوفر خدمة التوصيل لجميع مناطق المملكة العربية السعودية.',
    },
  },
  {
    q: {
      en: 'How can I request a bulk uniform quote?',
      ar: 'كيف يمكنني طلب عرض سعر لطلبات الجملة للزي الموحد؟',
    },
    a: {
      en: 'Use the Request a Quote form below to choose your sector, preset or manual quantity, and uniform items, then send your inquiry directly to our sales team on WhatsApp at 0530747038 or call 0135034400.',
      ar: 'يمكنك استخدام نموذج طلب عرض السعر أدناه لاختيار القطاع والكمية التقديرية أو إدخالها يدوياً وإرسال الطلب مباشرة عبر واتساب على الرقم 0530747038 أو الاتصال على 0135034400.',
    },
  },
];

export const FaqSection: React.FC<FaqSectionProps> = ({ lang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-b border-red-950/40 bg-[#08080a] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-bold tracking-widest text-red-400 uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة'}</span>
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {lang === 'en'
              ? 'B2B Uniform Supply in Saudi Arabia'
              : 'استفسارات توريد وتصنيع الزي الموحد'}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q.en}
                className="overflow-hidden rounded-2xl border border-red-950/60 bg-[#101014]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-start transition hover:bg-red-950/20"
                >
                  <span className="text-sm font-bold text-white sm:text-base">
                    {item.q[lang]}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-red-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-800/80 px-6 py-4 text-sm leading-relaxed text-zinc-300">
                    {item.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
