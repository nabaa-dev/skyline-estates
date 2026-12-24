import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BedDouble,
  MapPin,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import type { Property } from '../data/properties';
import { ScrollPortalHeading } from './ScrollPortalHeading';
import { SectionBackdrop } from './SectionBackdrop';
import { useLanguage } from '../i18n/languageContextValue';

export type ResidenceTabKey = 'all' | 'penthouses' | 'villas' | 'commercial';

interface FeaturedResidencesProps {
  properties: Property[];
  totalCount: number;
  hasHeroFilters: boolean;
  onResetHeroFilters: () => void;
  onSelectProperty: (property: Property) => void;
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function FeaturedResidences({
  properties,
  totalCount,
  hasHeroFilters,
  onResetHeroFilters,
  onSelectProperty,
}: FeaturedResidencesProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ResidenceTabKey>('all');
  const sectionRef = useRef<HTMLElement | null>(null);

  const filterTabs: { key: ResidenceTabKey; label: string }[] = [
    { key: 'all', label: t.residences.tabs.all },
    { key: 'penthouses', label: t.residences.tabs.penthouses },
    { key: 'villas', label: t.residences.tabs.villas },
    { key: 'commercial', label: t.residences.tabs.commercial },
  ];

  const visibleProperties = useMemo(() => {
    return properties.filter((property) => {
      if (activeTab === 'all') return true;
      if (activeTab === 'penthouses') {
        return (
          property.category === 'Penthouse' ||
          property.category === 'Skyline Tower'
        );
      }
      if (activeTab === 'villas') {
        return (
          property.category === 'Glass Villa' ||
          property.category === 'Waterfront Residence'
        );
      }
      if (activeTab === 'commercial') {
        return property.category === 'Commercial';
      }
      return true;
    });
  }, [properties, activeTab]);

  return (
    <section
      id="residences"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-white py-28 sm:py-36"
    >
      <SectionBackdrop
        sectionRef={sectionRef}
        imageUrl="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=80"
        mistBg="rgba(255, 255, 255, 0.34)"
        edgeFadeClass="from-white/85 via-transparent to-white/85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Section Header with Scroll-Driven Portal + Shared layoutId Pills */}
        <div className="mb-14 flex flex-col justify-between gap-8 rounded-3xl border border-[#E2E8F0] bg-white/85 p-6 backdrop-blur-md shadow-[0_18px_50px_-22px_rgba(15,23,42,0.1)] sm:p-8 lg:flex-row lg:items-end">
          <ScrollPortalHeading
            eyebrow={t.residences.eyebrow}
            title={t.residences.title}
            subtitle={t.residences.subtitle(visibleProperties.length, totalCount)}
          />

          <div className="flex flex-wrap items-center gap-3">
            {/* Motion Shared layoutId Pills */}
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F4F5F7] p-1.5"
              role="tablist"
              aria-label={t.residences.title}
            >
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative rounded-full px-5 py-2 text-xs font-semibold tracking-[0.06em] transition-colors duration-200 focus:outline-none ${
                      isActive
                        ? 'text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="residence-category-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#1D4ED8] shadow-[0_6px_18px_-6px_rgba(29,78,216,0.45)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {hasHeroFilters && (
              <button
                type="button"
                onClick={onResetHeroFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.residences.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {visibleProperties.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md p-16 text-center">
            <p className="font-display text-3xl text-[#0F172A]">
              {t.residences.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[#475569]">
              {t.residences.emptySubtitle}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {activeTab !== 'all' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1E40AF]"
                >
                  {t.residences.showAllCategories}
                </button>
              )}
              {hasHeroFilters && (
                <button
                  type="button"
                  onClick={onResetHeroFilters}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A] transition-colors hover:border-[#1D4ED8]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t.residences.resetFilters}
                </button>
              )}
            </div>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-10 lg:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {visibleProperties.map((property) => {
                const localized = t.properties[property.id];
                const title = localized?.title ?? property.title;
                const subtitle = localized?.subtitle ?? property.subtitle;
                const city = localized?.city ?? property.location.city;
                const country = localized?.country ?? property.location.country;
                const architect =
                  localized?.architect ?? property.specs.architect;

                return (
                  <motion.article
                    key={property.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: EASE_LUXURY }}
                    onClick={() => onSelectProperty(property)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProperty(property);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`${title} — ${city}`}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md text-start transition-all duration-500 hover:-translate-y-1 hover:border-[#1D4ED8]/45 hover:bg-white hover:shadow-[0_28px_60px_-22px_rgba(15,23,42,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    {/* Generous Image Frame with Scroll-Triggered Curtain Reveal & Hover Zoom */}
                    <motion.div
                      initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.85, ease: EASE_LUXURY }}
                      className="relative aspect-[16/10] overflow-hidden bg-[#F4F5F7]"
                    >
                      <motion.img
                        layoutId={`property-image-${property.id}`}
                        src={property.heroImage}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Typology Pill */}
                      <div className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#0F172A] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8]" />
                        <span>{t.categories[property.category]}</span>
                      </div>

                      {/* Royal Sapphire Price Badge */}
                      <div className="absolute bottom-4 end-4 rounded-full bg-[#1D4ED8] px-4 py-1.5 text-xs font-semibold tracking-tight text-white shadow-[0_8px_20px_-6px_rgba(29,78,216,0.45)] tabular-nums">
                        {property.priceFormatted}
                      </div>
                    </motion.div>

                    {/* Spacious Zero-Clutter Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                            <span>
                              {city}, {country}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#475569] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8] rtl-flip" />
                        </div>

                        <h3 className="mt-3 font-display text-3xl font-medium leading-snug text-[#0F172A]">
                          {title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                          {subtitle}
                        </p>
                      </div>

                      {/* Clean Hairline Specs Footer */}
                      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5 text-xs font-medium text-[#475569] tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Maximize2 className="h-3.5 w-3.5 text-[#1D4ED8]" />
                          {property.metrics.areaSqM.toLocaleString()}{' '}
                          {t.residences.sqm}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="h-3.5 w-3.5 text-[#1D4ED8]" />
                          {property.category === 'Commercial'
                            ? t.residences.flagship
                            : `${property.metrics.bedrooms} ${t.residences.beds}`}
                        </span>
                        <span>{architect}</span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
