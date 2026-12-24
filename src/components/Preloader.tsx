import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from '../i18n/languageContextValue';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const svg = svgRef.current;
    const meta = metaRef.current;
    if (!container || !svg || !meta) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const primaryLines = Array.from(
        svg.querySelectorAll<SVGGeometryElement>('.bp-primary'),
      );
      const secondaryLines = Array.from(
        svg.querySelectorAll<SVGGeometryElement>('.bp-secondary'),
      );
      const accentLines = Array.from(
        svg.querySelectorAll<SVGGeometryElement>('.bp-accent'),
      );

      [...primaryLines, ...secondaryLines, ...accentLines].forEach((el) => {
        const length = el.getTotalLength();
        gsap.set(el, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.to(
        counter,
        {
          val: 100,
          duration: 1.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            setProgress(Math.round(counter.val));
          },
        },
        0,
      )
        .to(
          primaryLines,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            stagger: 0.07,
            ease: 'power3.inOut',
          },
          0.08,
        )
        .to(
          secondaryLines,
          {
            strokeDashoffset: 0,
            duration: 0.85,
            stagger: 0.04,
            ease: 'power2.out',
          },
          0.38,
        )
        .to(
          accentLines,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: 'power2.out',
          },
          0.58,
        )
        .to(
          meta,
          {
            opacity: 0,
            y: -12,
            duration: 0.3,
            ease: 'power2.in',
          },
          1.55,
        )
        .to(
          svg,
          {
            opacity: 0,
            scale: 0.97,
            duration: 0.35,
            ease: 'power2.in',
          },
          1.58,
        )
        .to(
          container,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.75,
            ease: 'expo.inOut',
          },
          1.72,
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white blueprint-grid select-none"
      aria-label={t.preloader.ariaLabel}
    >
      {/* Subtle architectural corner registration marks */}
      <div className="pointer-events-none fixed inset-6 sm:inset-10 border border-[#E2E8F0]">
        <span className="absolute -top-px -start-px h-3 w-3 border-t-2 border-s-2 border-[#1D4ED8]" />
        <span className="absolute -top-px -end-px h-3 w-3 border-t-2 border-e-2 border-[#1D4ED8]" />
        <span className="absolute -bottom-px -start-px h-3 w-3 border-b-2 border-s-2 border-[#0F172A]" />
        <span className="absolute -bottom-px -end-px h-3 w-3 border-b-2 border-e-2 border-[#0F172A]" />
      </div>

      {/* Minimalist Modern Glass Tower Blueprint SVG */}
      <svg
        ref={svgRef}
        viewBox="0 0 260 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-52 h-64 sm:w-64 sm:h-80 overflow-visible"
      >
        <line
          x1="20"
          y1="286"
          x2="240"
          y2="286"
          stroke="#CBD5E1"
          strokeWidth="1"
          className="bp-secondary"
        />
        <line
          x1="44"
          y1="36"
          x2="44"
          y2="286"
          stroke="#1D4ED8"
          strokeWidth="0.9"
          strokeOpacity="0.55"
          className="bp-accent"
        />
        <line
          x1="39"
          y1="36"
          x2="49"
          y2="36"
          stroke="#1D4ED8"
          strokeWidth="1"
          className="bp-accent"
        />
        <line
          x1="39"
          y1="286"
          x2="49"
          y2="286"
          stroke="#1D4ED8"
          strokeWidth="1"
          className="bp-accent"
        />

        {/* Main glass tower outer silhouette */}
        <path
          d="M84 286 V62 L130 34 L176 62 V286"
          stroke="#0F172A"
          strokeWidth="1.6"
          strokeLinecap="square"
          className="bp-primary"
        />

        {/* Cantilevered asymmetrical glass wing */}
        <path
          d="M176 118 H206 V286"
          stroke="#0F172A"
          strokeWidth="1.4"
          strokeLinecap="square"
          className="bp-primary"
        />
        <path
          d="M64 164 H84"
          stroke="#0F172A"
          strokeWidth="1.4"
          className="bp-primary"
        />
        <path
          d="M64 164 V286"
          stroke="#0F172A"
          strokeWidth="1.4"
          className="bp-primary"
        />

        {/* Central structural spine & spire */}
        <line
          x1="130"
          y1="14"
          x2="130"
          y2="286"
          stroke="#1D4ED8"
          strokeWidth="1.2"
          className="bp-accent"
        />

        {/* Architectural floor plates */}
        <line x1="84" y1="88" x2="176" y2="88" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />
        <line x1="84" y1="122" x2="176" y2="122" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />
        <line x1="84" y1="156" x2="206" y2="156" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />
        <line x1="64" y1="190" x2="206" y2="190" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />
        <line x1="64" y1="224" x2="206" y2="224" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />
        <line x1="64" y1="256" x2="206" y2="256" stroke="#94A3B8" strokeWidth="0.9" className="bp-secondary" />

        {/* Diagrid bracing */}
        <line x1="84" y1="122" x2="130" y2="88" stroke="#1D4ED8" strokeWidth="0.85" strokeOpacity="0.5" className="bp-accent" />
        <line x1="176" y1="122" x2="130" y2="88" stroke="#1D4ED8" strokeWidth="0.85" strokeOpacity="0.5" className="bp-accent" />
        <line x1="84" y1="190" x2="130" y2="156" stroke="#1D4ED8" strokeWidth="0.85" strokeOpacity="0.5" className="bp-accent" />
        <line x1="176" y1="190" x2="130" y2="156" stroke="#1D4ED8" strokeWidth="0.85" strokeOpacity="0.5" className="bp-accent" />
      </svg>

      {/* Architectural telemetry & brand lockup */}
      <div
        ref={metaRef}
        className="mt-6 flex flex-col items-center gap-2 text-center"
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-6 bg-[#1D4ED8]/60" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0F172A]">
            {t.brand.full}
          </span>
          <span className="h-px w-6 bg-[#0F172A]/40" />
        </div>
        <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.18em] text-[#475569] tabular-nums">
          <span>{t.preloader.blueprintLabel}</span>
          <span className="text-[#1D4ED8]">{String(progress).padStart(3, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
