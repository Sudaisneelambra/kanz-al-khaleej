import React, { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Smartphone,
  Mail,
  Globe,
  MessageCircle,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { BRAND_ASSETS, BRAND_INFO, Language, SECTOR_FILTERS, UI_COPY } from '../data/brandData';
import { KnMonogram } from './Header';

interface QuoteFooterSectionProps {
  lang: Language;
  prefilledSector?: string;
  prefilledItem?: string;
}

const QUANTITY_OPTIONS = [
  { value: '20-50', label: { en: '20 – 50 Uniforms', ar: '٢٠ – ٥٠ طقم' } },
  { value: '50-200', label: { en: '50 – 200 Uniforms', ar: '٥٠ – ٢٠٠ طقم' } },
  { value: '200-500', label: { en: '200 – 500 Uniforms', ar: '٢٠٠ – ٥٠٠ طقم' } },
  { value: '500+', label: { en: '500+ Enterprise Supply', ar: 'أكثر من ٥٠٠ طقم (توريد مؤسسي)' } },
  { value: 'custom', label: { en: 'Enter Manual Quantity...', ar: 'إدخال الكمية يدوياً...' } },
];

const WHATSAPP_NUMBER = '966530747038';

export const QuoteFooterSection: React.FC<QuoteFooterSectionProps> = ({
  lang,
  prefilledSector,
  prefilledItem,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [sector, setSector] = useState('corporate');
  const [quantity, setQuantity] = useState('50-200');
  const [manualQuantity, setManualQuantity] = useState('');
  const [itemsNeeded, setItemsNeeded] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSector) {
      setSector(prefilledSector);
    }
  }, [prefilledSector]);

  useEffect(() => {
    if (prefilledItem) {
      setItemsNeeded((prev) => {
        if (!prev.trim()) return prefilledItem;
        if (prev.includes(prefilledItem)) return prev;
        return `${prev}, ${prefilledItem}`;
      });
    }
  }, [prefilledItem]);

  const sectorLabel =
    SECTOR_FILTERS.find((s) => s.id === sector)?.label[lang] ?? sector;

  const resolvedQuantity =
    quantity === 'custom'
      ? manualQuantity.trim() || 'Custom'
      : QUANTITY_OPTIONS.find((q) => q.value === quantity)?.label[lang] ?? quantity;

  const formattedBrief = [
    `*Kanz Al Khaleej Uniforms - Quote Request*`,
    `Company: ${companyName || 'N/A'}`,
    `Contact: ${contactInfo || 'N/A'}`,
    `Sector: ${sectorLabel}`,
    `Estimated Quantity: ${resolvedQuantity}`,
    `Items Needed: ${itemsNeeded || 'General Uniform Inquiry'}`,
    `Notes: ${notes || 'None'}`,
  ].join('\n');

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedBrief
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <>
      {/* Quote Inquiry Section */}
      <section id="quote" className="border-b border-red-950/50 bg-[#0b0b0e] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Card with Back-Cover Tailoring Image */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-md border border-red-900/60 bg-red-950/40 px-3 py-1 text-xs font-bold tracking-widest text-red-400 uppercase">
                {UI_COPY.quoteSection.eyebrow[lang]}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {UI_COPY.quoteSection.title[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {UI_COPY.quoteSection.subtitle[lang]}
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-red-900/60 bg-[#121217] shadow-2xl">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={BRAND_ASSETS.tailoringBackcoverImg}
                    alt="Kanz Al Khaleej Tailoring Craftsmanship"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-black/30 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-red-300 uppercase">
                      {BRAND_INFO.contact.city[lang]}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 p-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <div>
                      <div className="font-bold text-white">
                        {lang === 'en' ? 'Head Office — Dammam' : 'المقر الرئيسي — الدمام'}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                        {BRAND_INFO.contact.address[lang]}
                      </p>
                      <p
                        dir={lang === 'en' ? 'rtl' : 'ltr'}
                        className="mt-1.5 text-[11px] leading-relaxed text-zinc-400"
                      >
                        {BRAND_INFO.contact.address[lang === 'en' ? 'ar' : 'en']}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-4">
                    <a
                      href={`tel:${BRAND_INFO.contact.tel}`}
                      className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-red-700"
                    >
                      <Phone className="h-3.5 w-3.5 text-red-500" />
                      <span dir="ltr">{BRAND_INFO.contact.tel}</span>
                    </a>
                    <a
                      href={`tel:${BRAND_INFO.contact.mob}`}
                      className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-red-700"
                    >
                      <Smartphone className="h-3.5 w-3.5 text-red-500" />
                      <span dir="ltr">{BRAND_INFO.contact.mob}</span>
                    </a>
                  </div>

                  <div className="space-y-2 border-t border-zinc-800/80 pt-4 text-xs">
                    <a
                      href={`mailto:${BRAND_INFO.contact.email}`}
                      className="flex items-center gap-2 text-zinc-300 hover:text-red-400"
                    >
                      <Mail className="h-3.5 w-3.5 text-red-500" />
                      <span dir="ltr">{BRAND_INFO.contact.email}</span>
                    </a>
                    <a
                      href={`https://${BRAND_INFO.contact.web}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-zinc-300 hover:text-red-400"
                    >
                      <Globe className="h-3.5 w-3.5 text-red-500" />
                      <span dir="ltr">{BRAND_INFO.contact.web}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Quote Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-red-900/60 bg-gradient-to-b from-[#131014] to-[#0d0d11] p-6 shadow-2xl sm:p-8">
                {submitted ? (
                  <div className="space-y-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-950 text-red-400">
                        <CheckCircle2 className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-extrabold text-white">
                          {lang === 'en'
                            ? 'WhatsApp Quote Message Ready!'
                            : 'رسالة طلب عرض السعر عبر واتساب جاهزة!'}
                        </h3>
                        <p className="text-sm text-zinc-400">
                          {lang === 'en'
                            ? 'Send your quote request directly to our Dammam sales team on WhatsApp.'
                            : 'أرسل طلب عرض السعر مباشرة إلى فريق المبيعات في الدمام عبر واتساب.'}
                        </p>
                      </div>
                    </div>

                    <pre
                      dir="ltr"
                      className="overflow-x-auto rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs leading-relaxed text-zinc-200"
                    >
                      {formattedBrief}
                    </pre>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#991b1b] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b91c1c]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>
                          {lang === 'en'
                            ? 'Send via WhatsApp'
                            : 'إرسال عبر واتساب'}
                        </span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-100 hover:border-red-700"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-green-400" />
                        ) : (
                          <Copy className="h-4 w-4 text-red-400" />
                        )}
                        <span>
                          {copied
                            ? lang === 'en'
                              ? 'Copied!'
                              : 'تم النسخ!'
                            : lang === 'en'
                              ? 'Copy Quote Brief'
                              : 'نسخ تفاصيل الطلب'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-400 hover:text-white"
                      >
                        {lang === 'en' ? 'Edit Request' : 'تعديل الطلب'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                          {lang === 'en' ? 'Company / Organization Name *' : 'اسم الشركة أو الجهة *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder={
                            lang === 'en' ? 'e.g. Al Khaleej Logistics Co.' : 'مثال: شركة الخليج اللوجستية'
                          }
                          className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                          {lang === 'en' ? 'Phone or Email *' : 'رقم الجوال أو البريد الإلكتروني *'}
                        </label>
                        <input
                          type="text"
                          required
                          value={contactInfo}
                          onChange={(e) => setContactInfo(e.target.value)}
                          placeholder={
                            lang === 'en' ? '05xxxxxxxx / name@company.com' : '05xxxxxxxx / email@company.com'
                          }
                          className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                          {lang === 'en' ? 'Industry Sector' : 'القطاع'}
                        </label>
                        <select
                          value={sector}
                          onChange={(e) => setSector(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white focus:border-red-600 focus:outline-none"
                        >
                          {SECTOR_FILTERS.filter((f) => f.id !== 'all').map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.label[lang]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                          {lang === 'en' ? 'Estimated Quantity' : 'الكمية التقديرية'}
                        </label>
                        <select
                          value={quantity}
                          onChange={(e) => setQuantity(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white focus:border-red-600 focus:outline-none"
                        >
                          {QUANTITY_OPTIONS.map((q) => (
                            <option key={q.value} value={q.value}>
                              {q.label[lang]}
                            </option>
                          ))}
                        </select>
                        {quantity === 'custom' && (
                          <input
                            type="text"
                            required
                            value={manualQuantity}
                            onChange={(e) => setManualQuantity(e.target.value)}
                            placeholder={
                              lang === 'en'
                                ? 'Enter exact quantity (e.g. 350 uniforms)'
                                : 'أدخل الكمية المطلوبة (مثال: ٣٥٠ طقم)'
                            }
                            className="mt-2.5 w-full rounded-xl border border-red-800/70 bg-[#09090c] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-red-500 focus:outline-none"
                          />
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                        {lang === 'en' ? 'Uniform Items Needed *' : 'الأصناف المطلوبة *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={itemsNeeded}
                        onChange={(e) => setItemsNeeded(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'e.g. Lab coats, medical scrubs, Hi-Vis vests, custom embroidered polos'
                            : 'مثال: معاطف أطباء، سكراب، سترات سلامة، قمصان بولو مطرزة'
                        }
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold tracking-wider text-zinc-300 uppercase">
                        {lang === 'en'
                          ? 'Customization, Sizing & Delivery Notes'
                          : 'ملاحظات التطريز والمقاسات والتوصيل'}
                      </label>
                      <textarea
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'Logo embroidery placement, preferred fabric weight, delivery city in KSA...'
                            : 'موقع تطريز الشعار، نوع القماش المفضل، مدينة التوصيل داخل المملكة...'
                        }
                        className="mt-2 w-full rounded-xl border border-zinc-800 bg-[#09090c] px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#991b1b] to-[#dc2626] px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-red-950/60 transition hover:from-[#b91c1c] hover:to-[#ef4444]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {lang === 'en' ? 'Send Quote via WhatsApp' : 'إرسال الطلب عبر واتساب'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060608] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-800/60 bg-red-950/60 text-white">
              <KnMonogram className="h-7 w-7" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">{BRAND_INFO.name[lang]}</div>
              <div className="text-xs text-zinc-400">{BRAND_INFO.tagline[lang]}</div>
            </div>
          </div>

          <div className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {BRAND_INFO.name[lang]} — {BRAND_INFO.contact.city[lang]}
          </div>
        </div>
      </footer>
    </>
  );
};
