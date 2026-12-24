import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollPortalHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export function ScrollPortalHeading({
  eyebrow,
  title,
  subtitle,
  className = '',
}: ScrollPortalHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const topLineRef = useRef<HTMLSpanElement | null>(null);
  const sideLineRef = useRef<HTMLSpanElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const topLine = topLineRef.current;
    const sideLine = sideLineRef.current;
    const heading = headingRef.current;
    if (!wrapper || !topLine || !sideLine || !heading) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 86%',
          once: true,
        },
      });

      tl.fromTo(
        topLine,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.75, ease: 'power3.out' },
        0,
      )
        .fromTo(
          sideLine,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.75, ease: 'power3.out' },
          0.08,
        )
        .fromTo(
          heading,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            y: 18,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
          },
          0.12,
        );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className={`relative ps-5 text-start ${className}`}>
      {/* Expanding Architectural Portal Frame Lines */}
      <span
        ref={topLineRef}
        className="absolute top-0 start-0 h-px w-20 origin-left rtl:origin-right bg-[#1D4ED8]"
        aria-hidden="true"
      />
      <span
        ref={sideLineRef}
        className="absolute top-0 bottom-1 start-0 w-px origin-top bg-[#CBD5E1]"
        aria-hidden="true"
      />

      <span className="block pt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1D4ED8]">
        {eyebrow}
      </span>

      <h2
        ref={headingRef}
        className="mt-2 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
