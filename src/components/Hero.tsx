import { useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  CircleDollarSign,
  MapPin,
  SlidersHorizontal,
} from 'lucide-react';
import { PROPERTIES, type PropertyCategory } from '../data/properties';
import { useSmoothScroll } from './smoothScrollContext';
import { MagneticButton } from './MagneticButton';
import { SurrealBackdrop } from './SurrealBackdrop';
import { useLanguage } from '../i18n/languageContextValue';

export type BudgetRangeKey = 'all' | '10-20' | '20-30' | '30+';

export interface HeroFilterState {
  city: string;
  category: 'all' | PropertyCategory;
  budget: BudgetRangeKey;
}

interface HeroProps {
  ready: boolean;
  filters: HeroFilterState;
  onFilterChange: (next: HeroFilterState) => void;
  matchCount: number;
}

const CATEGORY_OPTIONS: ('all' | PropertyCategory)[] = [
  'all',
  'Penthouse',
  'Glass Villa',
  'Waterfront Residence',
  'Skyline Tower',
  'Commercial',
];

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

export function Hero({ ready, filters, onFilterChange, matchCount }: HeroProps) {
  const { scrollTo } = useSmoothScroll();
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);

  const cities = useMemo(
    () => Array.from(new Set(PROPERTIES.map((p) => p.location.city))),
    [],
  );

  const budgetOptions: { value: BudgetRangeKey; label: string }[] = [
    { value: 'all', label: t.hero.budgetAny },
    { value: '10-20', label: t.hero.budget10to20 },
    { value: '20-30', label: t.hero.budget20to30 },
    { value: '30+', label: t.hero.budget30Plus },
  ];

  const handleExploreClick = () => {
    scrollTo('#residences', -88);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-white pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Surreal Futuristic Architecture Backdrop */}
      <SurrealBackdrop sectionRef={sectionRef} />

      {/* Main Monumental Editorial Content */}
      <div className="relative z-20 mx-auto my-auto w-full max-w-7xl px-6 py-8 sm:px-10 lg:py-12">
        <div className="max-w-3xl rounded-3xl border border-[#E2E8F0] bg-white/82 p-7 backdrop-blur-md shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)] sm:p-10 text-start">
          {/* Eyebrow */}
          <motion.div
            initial={{ y: 10 }}
            animate={ready ? { y: 0 } : { y: 10 }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1] bg-white/90 px-4 py-1.5 backdrop-blur-md shadow-[0_4px_20px_-8px_rgba(15,23,42,0.06)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F172A]">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          {/* Oversized Ultra-Bold Editorial Headline */}
          <motion.h1
            initial={{ y: 14 }}
            animate={ready ? { y: 0 } : { y: 14 }}
            transition={{ duration: 0.75, delay: 0.05, ease: EASE_LUXURY }}
            className="relative z-20 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-[#0F172A] sm:text-7xl lg:text-[5.75rem]"
          >
            {t.hero.headlinePrefix}
            <span className="text-[#1D4ED8]">{t.hero.headlineAccent}</span>
            {t.hero.headlineSuffix}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ y: 12 }}
            animate={ready ? { y: 0 } : { y: 12 }}
            transition={{ duration: 0.75, delay: 0.12, ease: EASE_LUXURY }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg"
          >
            {t.hero.subheadline}
          </motion.p>

          {/* Primary CTA Row with Magnetic Hover Physics */}
          <motion.div
            initial={{ y: 10 }}
            animate={ready ? { y: 0 } : { y: 10 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_LUXURY }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <MagneticButton
              onClick={handleExploreClick}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1D4ED8] px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.42)] transition-all duration-300 hover:bg-[#1E40AF] hover:shadow-[0_18px_36px_-10px_rgba(29,78,216,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <span>{t.hero.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl-flip" />
            </MagneticButton>

            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.1em] text-[#475569] uppercase">
              <span className="h-px w-8 bg-[#CBD5E1]" />
              <span className="tabular-nums">
                {matchCount}{' '}
                {matchCount === 1
                  ? t.hero.residenceSingular
                  : t.hero.residencePlural}{' '}
                {t.hero.availableSuffix}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Frosted-White Filter Bar + Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ y: 16 }}
          animate={ready ? { y: 0 } : { y: 16 }}
          transition={{ duration: 0.75, delay: 0.22, ease: EASE_LUXURY }}
          className="rounded-2xl border border-[#E2E8F0] bg-white/85 p-3 backdrop-blur-xl shadow-[0_24px_60px_-18px_rgba(15,23,42,0.1)] sm:p-4"
        >
          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
            {/* City Select */}
            <label className="flex flex-col gap-1 rounded-xl border border-[#E2E8F0] bg-[#F4F5F7]/85 px-4 py-2.5 text-start transition-colors focus-within:border-[#1D4ED8] hover:border-[#CBD5E1]">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                <MapPin className="h-3 w-3 text-[#1D4ED8]" />
                {t.hero.cityLabel}
              </span>
              <select
                value={filters.city}
                onChange={(e) =>
                  onFilterChange({ ...filters, city: e.target.value })
                }
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#0F172A] focus:outline-none"
                aria-label={t.hero.cityLabel}
              >
                <option value="all">{t.hero.allLocations}</option>
                {cities.map((city) => {
                  const matchedProp = PROPERTIES.find(
                    (p) => p.location.city === city,
                  );
                  const translatedCity = matchedProp
                    ? (t.properties[matchedProp.id]?.city ?? city)
                    : city;
                  return (
                    <option key={city} value={city}>
                      {translatedCity}
                    </option>
                  );
                })}
              </select>
            </label>

            {/* Property Type Select */}
            <label className="flex flex-col gap-1 rounded-xl border border-[#E2E8F0] bg-[#F4F5F7]/85 px-4 py-2.5 text-start transition-colors focus-within:border-[#1D4ED8] hover:border-[#CBD5E1]">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                <Building2 className="h-3 w-3 text-[#1D4ED8]" />
                {t.hero.typeLabel}
              </span>
              <select
                value={filters.category}
                onChange={(e) =>
                  onFilterChange({
                    ...filters,
                    category: e.target.value as 'all' | PropertyCategory,
                  })
                }
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#0F172A] focus:outline-none"
                aria-label={t.hero.typeLabel}
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? t.hero.allTypologies : t.categories[cat]}
                  </option>
                ))}
              </select>
            </label>

            {/* Budget Range Select */}
            <label className="flex flex-col gap-1 rounded-xl border border-[#E2E8F0] bg-[#F4F5F7]/85 px-4 py-2.5 text-start transition-colors focus-within:border-[#1D4ED8] hover:border-[#CBD5E1]">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                <CircleDollarSign className="h-3 w-3 text-[#1D4ED8]" />
                {t.hero.budgetLabel}
              </span>
              <select
                value={filters.budget}
                onChange={(e) =>
                  onFilterChange({
                    ...filters,
                    budget: e.target.value as BudgetRangeKey,
                  })
                }
                className="w-full cursor-pointer bg-transparent text-sm font-medium text-[#0F172A] focus:outline-none"
                aria-label={t.hero.budgetLabel}
              >
                {budgetOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Apply / View Filtered Preview Button */}
            <button
              type="button"
              onClick={handleExploreClick}
              className="flex h-full min-h-[54px] items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{t.hero.viewMatches(matchCount)}</span>
            </button>
          </div>
        </motion.div>

        {/* Minimalist Animated Scroll Indicator */}
        <div className="mt-6 flex items-center justify-center">
          <button
            type="button"
            onClick={handleExploreClick}
            className="group flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#475569] transition-colors hover:text-[#0F172A]"
            aria-label={t.hero.cta}
          >
            <span>{t.hero.scroll}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#CBD5E1] bg-white/90 text-[#1D4ED8] shadow-xs"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
