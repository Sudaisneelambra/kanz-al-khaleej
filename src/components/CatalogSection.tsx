import React, { useMemo, useState } from 'react';
import { Expand, ArrowUpRight, X, Tag } from 'lucide-react';
import {
  CATALOG_ITEMS,
  CatalogItem,
  Language,
  SECTOR_FILTERS,
  SectorFilterId,
  UI_COPY,
} from '../data/brandData';

interface CatalogSectionProps {
  lang: Language;
  onInquireItem: (item: CatalogItem) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({ lang, onInquireItem }) => {
  const [activeFilter, setActiveFilter] = useState<SectorFilterId>('all');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.sector === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="catalog"
      className="border-b border-red-950/40 bg-gradient-to-b from-[#08080a] via-[#10090b] to-[#08080a] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-md border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-bold tracking-widest text-red-400 uppercase">
              {UI_COPY.catalogSection.eyebrow[lang]}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {UI_COPY.catalogSection.title[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {UI_COPY.catalogSection.subtitle[lang]}
            </p>
          </div>
          <div className="text-xs font-semibold text-zinc-400">
            {lang === 'en'
              ? `Showing ${filteredItems.length} of ${CATALOG_ITEMS.length} catalog showcases`
              : `عرض ${filteredItems.length} من أصل ${CATALOG_ITEMS.length} نماذج`}
          </div>
        </div>

        {/* Sector Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SECTOR_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-[#991b1b] to-[#dc2626] text-white shadow-lg shadow-red-950/60'
                    : 'border border-zinc-800 bg-[#121216] text-zinc-300 hover:border-red-800 hover:text-white'
                }`}
              >
                {filter.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-red-950/60 bg-[#111115] shadow-xl transition hover:-translate-y-1 hover:border-red-700/70"
            >
              {/* Image stage */}
              <div
                onClick={() => setSelectedItem(item)}
                className={`relative aspect-[4/3] cursor-pointer overflow-hidden ${
                  item.isDarkPhoto ? 'bg-[#0d0d11]' : 'bg-white'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    item.isDarkPhoto ? 'object-cover' : 'object-contain p-3'
                  }`}
                />

                <div className="absolute inset-x-0 top-0 flex justify-end p-3">
                  <span className="rounded-full bg-black/75 p-1.5 text-zinc-200 opacity-85 transition group-hover:bg-[#991b1b] group-hover:text-white">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag.en}
                      className="inline-flex items-center gap-1 rounded border border-red-900/50 bg-red-950/40 px-2 py-0.5 text-[11px] font-semibold text-red-300"
                    >
                      <Tag className="h-2.5 w-2.5" />
                      {tag[lang]}
                    </span>
                  ))}
                </div>

                <h3 className="mt-3 text-lg font-extrabold text-white">{item.title[lang]}</h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {item.subtitle[lang]}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-xs font-semibold text-zinc-300 transition hover:text-white"
                  >
                    {lang === 'en' ? 'Preview Image' : 'معاينة الصورة'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireItem(item)}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-950/70 px-3 py-1.5 text-xs font-bold text-red-300 transition hover:bg-[#991b1b] hover:text-white"
                  >
                    <span>{UI_COPY.catalogSection.inquireItem[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-red-800/60 bg-[#111115] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-red-950/70 px-5 py-4">
              <div>
                <h3 className="text-lg font-extrabold text-white">{selectedItem.title[lang]}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 hover:border-red-700 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className={selectedItem.isDarkPhoto ? 'bg-[#0b0b0e]' : 'bg-white'}>
              <img
                src={selectedItem.image}
                alt={selectedItem.title[lang]}
                className="mx-auto max-h-[60vh] w-full object-contain p-4"
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-red-950/70 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-300">{selectedItem.subtitle[lang]}</p>
              <button
                type="button"
                onClick={() => {
                  const target = selectedItem;
                  setSelectedItem(null);
                  onInquireItem(target);
                }}
                className="shrink-0 rounded-xl bg-[#991b1b] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#b91c1c]"
              >
                {UI_COPY.catalogSection.inquireItem[lang]}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
