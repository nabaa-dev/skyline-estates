import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  Sparkles,
  X,
} from 'lucide-react';
import type { Property } from '../data/properties';
import { useLanguage } from '../i18n/languageContextValue';

interface PropertyDetailDrawerProps {
  property: Property | null;
  onClose: () => void;
  onRequestViewing: (property: Property) => void;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function PropertyDetailDrawer({
  property,
  onClose,
  onRequestViewing,
}: PropertyDetailDrawerProps) {
  const { dir, t } = useLanguage();
  const [imageSelection, setImageSelection] = useState<{
    propertyId: string;
    index: number;
  }>({ propertyId: '', index: 0 });

  useEffect(() => {
    if (!property) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [property, onClose]);

  const images = property ? [property.heroImage, ...property.gallery] : [];
  const activeImageIndex =
    property && imageSelection.propertyId === property.id
      ? imageSelection.index
      : 0;
  const slideOffset = dir === 'rtl' ? '-100%' : '100%';

  const localized = property ? t.properties[property.id] : undefined;
  const title = localized?.title ?? property?.title ?? '';
  const subtitle = localized?.subtitle ?? property?.subtitle ?? '';
  const city = localized?.city ?? property?.location.city ?? '';
  const district = localized?.district ?? property?.location.district ?? '';
  const country = localized?.country ?? property?.location.country ?? '';
  const description = localized?.description ?? property?.description ?? '';
  const highlights = localized?.highlights ?? property?.highlights ?? [];
  const architect = localized?.architect ?? property?.specs.architect ?? '';
  const facadeMaterial =
    localized?.facadeMaterial ?? property?.specs.facadeMaterial ?? '';
  const glazing = localized?.glazing ?? property?.specs.glazing ?? '';

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-property-title"
        >
          {/* Frosted Light Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/25 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Sleek Pure White Slide-Over Panel */}
          <motion.aside
            initial={{ x: slideOffset }}
            animate={{ x: 0 }}
            exit={{ x: slideOffset }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-s border-[#E2E8F0] bg-white text-[#0F172A] shadow-[-24px_0_60px_-15px_rgba(15,23,42,0.16)]"
          >
            {/* Sticky Drawer Top Bar */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-2.5 text-start">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1D4ED8]/25 bg-[#1D4ED8]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#1D4ED8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                  {t.categories[property.category]}
                </span>
                <span className="rounded-full border border-[#E2E8F0] bg-[#F4F5F7] px-3 py-1 text-[11px] font-medium text-[#475569]">
                  {t.statuses[property.status]}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F4F5F7] text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                aria-label={t.drawer.closeAria}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {/* Interactive Image Gallery Switcher */}
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F5F7]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={images[activeImageIndex]}
                      layoutId={
                        activeImageIndex === 0
                          ? `property-image-${property.id}`
                          : undefined
                      }
                      src={images[activeImageIndex]}
                      alt={`${title} — ${activeImageIndex + 1}`}
                      initial={{ opacity: 0.3, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <div className="absolute bottom-3 end-3 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#0F172A] backdrop-blur-md tabular-nums">
                    {activeImageIndex + 1} / {images.length}
                  </div>
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-3 gap-3">
                  {images.map((imgUrl, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() =>
                          setImageSelection({
                            propertyId: property.id,
                            index: idx,
                          })
                        }
                        className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition-all duration-200 ${
                          isActive
                            ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/25'
                            : 'border-[#E2E8F0] opacity-75 hover:opacity-100'
                        }`}
                        aria-label={`${title} — ${idx + 1}`}
                      >
                        <img
                          src={imgUrl}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title, Location & Price Badge */}
              <div className="mt-7 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-start">
                <div className="text-start">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {district}, {city}, {country}
                    </span>
                  </div>
                  <h2
                    id="drawer-property-title"
                    className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl"
                  >
                    {title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#475569]">{subtitle}</p>
                </div>

                <div className="shrink-0 self-start rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-white shadow-[0_10px_24px_-10px_rgba(29,78,216,0.45)]">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    {t.drawer.guideValuation}
                  </span>
                  <span className="text-lg font-semibold tracking-tight tabular-nums">
                    {property.priceFormatted}
                  </span>
                </div>
              </div>

              {/* Key Metrics Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F5F7] p-3.5 text-start">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                    <Maximize2 className="h-3 w-3 text-[#1D4ED8]" />
                    {t.drawer.area}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                    {property.metrics.areaSqM.toLocaleString()} {t.residences.sqm}
                  </p>
                  <p className="text-[11px] text-[#475569] tabular-nums">
                    {property.metrics.areaSqFt.toLocaleString()}{' '}
                    {t.residences.sqft}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F5F7] p-3.5 text-start">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                    <BedDouble className="h-3 w-3 text-[#1D4ED8]" />
                    {property.category === 'Commercial'
                      ? t.drawer.levels
                      : t.drawer.bedrooms}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                    {property.category === 'Commercial'
                      ? t.drawer.levelsValue
                      : `${property.metrics.bedrooms} ${t.drawer.suitesSuffix}`}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F5F7] p-3.5 text-start">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                    <Bath className="h-3 w-3 text-[#1D4ED8]" />
                    {t.drawer.bathrooms}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                    {property.metrics.bathrooms}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F5F7] p-3.5 text-start">
                  <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#475569]">
                    <Calendar className="h-3 w-3 text-[#1D4ED8]" />
                    {t.drawer.completion}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] tabular-nums">
                    {property.specs.year}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-sm leading-relaxed text-[#475569] text-start">
                {description}
              </p>

              {/* Architectural Highlights */}
              <div className="mt-7 text-start">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  {t.drawer.highlightsTitle}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#475569]"
                    >
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Specifications */}
              <div className="mt-7 rounded-2xl border border-[#E2E8F0] bg-[#F4F5F7] p-5 text-start">
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
                  <Layers className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  {t.drawer.specsTitle}
                </h3>
                <dl className="mt-4 divide-y divide-[#E2E8F0] text-sm">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="flex items-center gap-2 text-[#475569]">
                      <Building2 className="h-3.5 w-3.5 text-[#475569]" />
                      {t.drawer.architect}
                    </dt>
                    <dd className="font-medium text-[#0F172A] text-end">
                      {architect}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#475569]">{t.drawer.facade}</dt>
                    <dd className="font-medium text-[#0F172A] text-end">
                      {facadeMaterial}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#475569]">{t.drawer.ceilingHeight}</dt>
                    <dd className="font-medium text-[#0F172A] text-end">
                      {property.specs.ceilingHeight}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#475569]">{t.drawer.glazing}</dt>
                    <dd className="font-medium text-[#0F172A] text-end">
                      {glazing}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="flex items-center gap-2 text-[#475569]">
                      <Compass className="h-3.5 w-3.5 text-[#475569]" />
                      {t.drawer.coordinates}
                    </dt>
                    <dd className="font-medium text-[#0F172A] tabular-nums text-end">
                      {property.location.coordinates}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Sticky Drawer Footer CTA */}
            <div className="border-t border-[#E2E8F0] bg-white px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={() => onRequestViewing(property)}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1D4ED8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.4)] transition-all duration-300 hover:bg-[#1E40AF]"
              >
                <span>{t.drawer.requestViewing}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl-flip" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
