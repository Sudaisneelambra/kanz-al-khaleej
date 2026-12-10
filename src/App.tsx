import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { VisionMissionSection } from './components/VisionMissionSection';
import { ServicesSection } from './components/ServicesSection';
import { CatalogSection } from './components/CatalogSection';
import { QuoteFooterSection } from './components/QuoteFooterSection';
import { CatalogItem, Language } from './data/brandData';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [prefilledSector, setPrefilledSector] = useState<string | undefined>(undefined);
  const [prefilledItem, setPrefilledItem] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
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
