import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Compass, Layers, ShieldCheck } from 'lucide-react';
import { ScrollPortalHeading } from './ScrollPortalHeading';
import { SectionBackdrop } from './SectionBackdrop';
import { useLanguage } from '../i18n/languageContextValue';

gsap.registerPlugin(ScrollTrigger);

const METRIC_TARGETS: Record<string, { target: number; decimals?: number }> = {
  units: { target: 142 },
  area: { target: 184500 },
  satisfaction: { target: 99.4, decimals: 1 },
};

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

function AnimatedCounter({
  target,
  decimals = 0,
  suffix,
  active,
}: {
  target: number;
  decimals?: number;
  suffix: string;
  active: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? target : 0,
  );

  useEffect(() => {
    if (!active || shouldReduceMotion) return;

    const controls = animate(0, target, {
      duration: 1.8,
      ease: EASE_LUXURY,
      onUpdate: (latest) => {
        setDisplayValue(latest);
      },
    });

    return () => controls.stop();
  }, [active, target, shouldReduceMotion]);

  const effectiveValue = shouldReduceMotion && active ? target : displayValue;
  const formatted =
    decimals > 0
      ? effectiveValue.toFixed(decimals)
      : Math.round(effectiveValue).toLocaleString();

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function ArchitecturalStory() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const splitRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const metricsInView = useInView(metricsRef, { once: true, amount: 0.3 });

  useEffect(() => {
    const split = splitRef.current;
    if (!split || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: split,
        start: 'top 45%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(
            t.story.milestones.length - 1,
            Math.floor(self.progress * t.story.milestones.length),
          );
          setActiveBeat(idx);
        },
      });
    });

    return () => ctx.revert();
  }, [shouldReduceMotion, t.story.milestones.length]);

  const { scrollYProgress } = useScroll({
    target: splitRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [1, 1.08],
  );

  const pillarIcons = [Layers, Compass, ShieldCheck];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#E2E8F0] bg-[#F4F5F7] py-28 sm:py-36"
    >
      <SectionBackdrop
        sectionRef={sectionRef}
        imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=80"
        mistBg="rgba(244, 245, 247, 0.32)"
        edgeFadeClass="from-[#F4F5F7]/85 via-transparent to-[#F4F5F7]/85"
        blueprintGrid
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        {/* Editorial Split Layout */}
        <div
          ref={splitRef}
          className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16"
        >
          {/* Narrative Side */}
          <div className="lg:col-span-6 rounded-3xl border border-[#E2E8F0] bg-white/86 p-7 backdrop-blur-md shadow-[0_18px_50px_-22px_rgba(15,23,42,0.1)] sm:p-10 text-start">
            <ScrollPortalHeading
              eyebrow={t.story.eyebrow}
              title={
                <>
                  {t.story.headlinePrefix}
                  <span className="text-[#1D4ED8]">
                    {t.story.headlineAccent}
                  </span>
                  {t.story.headlineSuffix}
                </>
              }
              subtitle={t.story.narrative}
            />

            {/* Engineering Pillars */}
            <div className="mt-10 grid grid-cols-1 gap-5 border-y border-[#E2E8F0] py-8 sm:grid-cols-3">
              {t.story.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? Layers;
                return (
                  <div key={pillar.title} className="flex flex-col gap-2">
                    <Icon className="h-5 w-5 text-[#1D4ED8]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F172A]">
                      {pillar.title}
                    </span>
                    <span className="text-xs leading-relaxed text-[#475569]">
                      {pillar.description}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Minimal Vertical Timeline */}
            <div className="mt-12">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#475569]">
                {t.story.milestonesTitle}
              </h3>

              <div className="relative mt-7 space-y-8 border-s border-[#CBD5E1] ps-7">
                {t.story.milestones.map((item, idx) => (
                  <motion.div
                    key={item.phase}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: EASE_LUXURY,
                    }}
                    className="relative"
                  >
                    {/* Timeline Node */}
                    <span
                      className={`absolute -start-[32.5px] top-1.5 flex h-2.5 w-2.5 rounded-full ring-4 ring-white ${
                        idx === activeBeat ? 'bg-[#1D4ED8]' : 'bg-[#94A3B8]'
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold tracking-[0.12em] text-[#1D4ED8] tabular-nums">
                        {item.year}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#475569]">
                        {item.phase}
                      </span>
                    </div>

                    <h4 className="mt-1.5 font-display text-2xl font-medium text-[#0F172A]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Full-Height Architectural Visual Side */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <div className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)]">
                <div className="relative aspect-[4/5] lg:h-[78vh] lg:aspect-auto overflow-hidden rounded-2xl bg-[#F4F5F7]">
                  <motion.img
                    style={{ scale: imageScale }}
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
                    alt={t.story.milestones[activeBeat]?.title ?? ''}
                    className="h-full w-full object-cover will-change-transform"
                  />

                  {/* Crisp White Frosted Architectural Caption Overlay */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#E2E8F0] bg-white/90 p-4 backdrop-blur-xl text-start shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1D4ED8]">
                          {t.story.milestones[activeBeat]?.phase}
                        </span>
                        <p className="mt-0.5 text-sm font-medium text-[#0F172A]">
                          {t.story.milestones[activeBeat]?.title}
                        </p>
                      </div>
                      <span className="rounded-full border border-[#E2E8F0] bg-[#F4F5F7] px-3 py-1 text-[11px] font-semibold text-[#0F172A] tabular-nums">
                        {t.story.milestones[activeBeat]?.year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Scale Animated Impact Metric Counters */}
        <div
          id="locations"
          ref={metricsRef}
          className="mt-24 grid grid-cols-1 divide-y divide-[#E2E8F0] rounded-3xl border border-[#E2E8F0] bg-white/88 backdrop-blur-md shadow-[0_18px_50px_-22px_rgba(15,23,42,0.1)] md:grid-cols-3 md:divide-y-0 md:divide-x rtl:md:divide-x-reverse"
        >
          {t.story.metrics.map((metric) => {
            const config = METRIC_TARGETS[metric.id] ?? { target: 0 };
            return (
              <div key={metric.id} className="p-9 sm:p-12 text-start">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1D4ED8]">
                  {metric.label}
                </span>
                <div className="mt-4 font-display text-5xl font-semibold tracking-tight text-[#0F172A] sm:text-6xl lg:text-7xl">
                  <AnimatedCounter
                    target={config.target}
                    decimals={config.decimals}
                    suffix={metric.suffix}
                    active={metricsInView}
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#475569]">
                  {metric.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
