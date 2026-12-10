import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ServicesSection } from './components/ServicesSection';
import { CatalogSection } from './components/CatalogSection';
import { FaqSection } from './components/FaqSection';
import { QuoteFooterSection } from './components/QuoteFooterSection';
import { CatalogItem, Language } from './data/brandData';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [prefilledSector, setPrefilledSector] = useState<string | undefined>(undefined);
  const [prefilledItem, setPrefilledItem] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'en'
        ? 'Kanz Al Khaleej Uniforms Est. | Leading Uniform Solutions in Saudi Arabia'
        : 'مؤسسة كنز الخليج للزي الموحد | الحلول الرائدة للزي الموحد في المملكة العربية السعودية';

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? 'Kanz Al Khaleej Uniforms Est. in Dammam is a leading uniform manufacturer and B2B supplier in Saudi Arabia for corporate suits, hospital scrubs, chef & restaurant wear, industrial coveralls, Hi-Vis safety vests, firefighter gear, security uniforms, and custom embroidered polo shirts.'
          : 'مؤسسة كنز الخليج للزي الموحد في الدمام، مصنع ومورّد رائد للأزياء الموحدة في المملكة العربية السعودية للشركات والمستشفيات والمطاعم والمصانع والسلامة المهنية والإطفاء والأمن مع خدمة التطريز المخصص.'
      );
    }
  }, [lang]);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInquireCatalogItem = (item: CatalogItem) => {
    setPrefilledSector(item.sector);
    setPrefilledItem(item.title[lang]);
    scrollToQuote();
  };

  const handleSelectService = (serviceName: string) => {
    setPrefilledItem(serviceName);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-zinc-100">
      <Header lang={lang} onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))} />
      <main>
        <Hero lang={lang} />
        <AboutSection lang={lang} />
        <VisionMissionSection lang={lang} />
        <ServicesSection lang={lang} onSelectService={handleSelectService} />
        <CatalogSection lang={lang} onInquireItem={handleInquireCatalogItem} />
        <FaqSection lang={lang} />
        <QuoteFooterSection
          lang={lang}
          prefilledSector={prefilledSector}
          prefilledItem={prefilledItem}
        />
      </main>
    </div>
  );
}

export default App;
