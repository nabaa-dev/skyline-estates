import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

interface SectionBackdropProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  imageUrl: string;
  mistBg?: string;
  edgeFadeClass?: string;
  horizontalDrift?: boolean;
  blueprintGrid?: boolean;
}

export function SectionBackdrop({
  sectionRef,
  imageUrl,
  mistBg = 'rgba(255, 255, 255, 0.3)',
  edgeFadeClass = 'from-white/80 via-transparent to-white/80',
  horizontalDrift = false,
  blueprintGrid = false,
}: SectionBackdropProps) {
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const trigger = sectionRef.current;
    const parallax = parallaxRef.current;
    if (!trigger || !parallax || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallax,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }, trigger);

    return () => ctx.revert();
  }, [sectionRef, shouldReduceMotion]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* GSAP ScrollTrigger Parallax Container */}
      <div
        ref={parallaxRef}
        className="absolute -inset-y-[14%] -inset-x-[4%] will-change-transform"
      >
        <motion.img
          src={imageUrl}
          alt=""
          loading="lazy"
          animate={
            shouldReduceMotion
              ? undefined
              : horizontalDrift
                ? {
                    scale: [1.02, 1.07, 1.02],
                    x: ['-2%', '2%', '-2%'],
                  }
                : {
                    scale: [1.0, 1.08, 1.0],
                    x: ['-1%', '1.2%', '-1%'],
                    y: ['-1%', '1%', '-1%'],
                  }
          }
          transition={{
            duration: horizontalDrift ? 26 : 22,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="h-full w-full object-cover object-center contrast-[1.06] saturate-[1.05] will-change-transform"
        />
      </div>

      {/* Light Translucent Mist Veil */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: mistBg }}
      />

      {/* Optional Architectural Blueprint Line Overlay */}
      {blueprintGrid && (
        <div className="absolute inset-0 blueprint-grid opacity-55" />
      )}

      {/* Soft Top & Bottom Edge Vignette */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${edgeFadeClass}`}
      />
    </div>
  );
}
