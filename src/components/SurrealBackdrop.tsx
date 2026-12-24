import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

interface SurrealBackdropProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

interface LightRibbon {
  yRatio: number;
  amp: number;
  freq: number;
  speed: number;
  phase: number;
  alpha: number;
  width: number;
}

export function SurrealBackdrop({ sectionRef }: SurrealBackdropProps) {
  const farPlaneRef = useRef<HTMLDivElement | null>(null);
  const midPlaneRef = useRef<HTMLDivElement | null>(null);
  const nearPlaneRef = useRef<HTMLDivElement | null>(null);
  const tiltLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Subtle pointer-driven tilt across surreal architectural planes
  useEffect(() => {
    const tiltLayer = tiltLayerRef.current;
    if (!tiltLayer) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(tiltLayer, {
        x: nx * -16,
        y: ny * -10,
        rotateY: nx * 1.8,
        rotateX: -ny * 1.4,
        duration: 1.1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Multi-plane GSAP ScrollTrigger parallax
  useEffect(() => {
    const trigger = sectionRef.current;
    const far = farPlaneRef.current;
    const mid = midPlaneRef.current;
    const near = nearPlaneRef.current;
    if (!trigger || !far || !mid || !near) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(far, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(mid, {
        yPercent: 20,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(near, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, trigger);

    return () => ctx.revert();
  }, [sectionRef]);

  // Lightweight 2D Canvas drifting luminous light ribbons
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;

    const ribbons: LightRibbon[] = [
      { yRatio: 0.32, amp: 26, freq: 0.0022, speed: 0.008, phase: 0, alpha: 0.2, width: 1.4 },
      { yRatio: 0.44, amp: 34, freq: 0.0017, speed: 0.006, phase: 1.7, alpha: 0.14, width: 1.1 },
      { yRatio: 0.58, amp: 22, freq: 0.0026, speed: 0.0095, phase: 3.1, alpha: 0.18, width: 1.25 },
      { yRatio: 0.72, amp: 18, freq: 0.0019, speed: 0.005, phase: 4.4, alpha: 0.12, width: 1.0 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let time = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const r of ribbons) {
        ctx.beginPath();
        const baseY = height * r.yRatio;
        const step = 18;
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * r.freq + time * r.speed * 60 + r.phase) * r.amp +
            Math.cos(x * r.freq * 0.5 - time * r.speed * 35) * (r.amp * 0.35);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const grad = ctx.createLinearGradient(0, baseY - 30, width, baseY + 30);
        grad.addColorStop(0, 'rgba(203, 213, 225, 0)');
        grad.addColorStop(0.35, `rgba(29, 78, 216, ${r.alpha})`);
        grad.addColorStop(0.65, `rgba(147, 197, 253, ${r.alpha * 1.15})`);
        grad.addColorStop(1, 'rgba(203, 213, 225, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = r.width;
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        time += 0.016;
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-white [perspective:1200px]"
      aria-hidden="true"
    >
      <div
        ref={tiltLayerRef}
        className="relative h-full w-full will-change-transform"
      >
        {/* Plane 1 (Far Horizon): Sunlit Modern Glass Sky-Tower + Luminous Cloud Gradients */}
        <div
          ref={farPlaneRef}
          className="absolute -inset-[10%] will-change-transform"
        >
          <motion.img
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2400&q=85"
            alt=""
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1.0, 1.08, 1.0],
                    x: ['-0.8%', '0.8%', '-0.8%'],
                    y: ['-0.6%', '0.6%', '-0.6%'],
                  }
            }
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="h-full w-full object-cover object-center opacity-85 contrast-[1.06] saturate-[1.05] will-change-transform"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 75% 55% at 72% 28%, rgba(219, 234, 254, 0.22) 0%, rgba(244, 245, 247, 0.28) 52%, rgba(255, 255, 255, 0.4) 100%)',
            }}
          />
          <div
            className="absolute -top-24 start-[12%] h-[520px] w-[620px] rounded-full blur-3xl opacity-75"
            style={{
              background:
                'radial-gradient(circle, rgba(226, 232, 240, 0.7) 0%, rgba(255, 255, 255, 0) 70%)',
            }}
          />
          <div
            className="absolute bottom-[10%] end-[8%] h-[460px] w-[580px] rounded-full blur-3xl opacity-70"
            style={{
              background:
                'radial-gradient(circle, rgba(191, 219, 254, 0.55) 0%, rgba(244, 245, 247, 0) 72%)',
            }}
          />
        </div>

        {/* Plane 2 (Midground): Floating Sky-Monoliths, Suspended Light Arcs & Horizon Planes */}
        <div
          ref={midPlaneRef}
          className="absolute -inset-[6%] will-change-transform"
        >
          <svg
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
          >
            <defs>
              <linearGradient id="monolith-white" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="65%" stopColor="#F4F5F7" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.2" />
              </linearGradient>
              <linearGradient id="monolith-mist" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EFF6FF" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="sapphire-arc" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
                <stop offset="45%" stopColor="#1D4ED8" stopOpacity="0.45" />
                <stop offset="75%" stopColor="#60A5FA" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Layered Geometric Horizon Planes */}
            <line x1="0" y1="540" x2="1440" y2="540" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="0" y1="595" x2="1440" y2="595" stroke="#CBD5E1" strokeWidth="0.75" strokeDasharray="6 8" />
            <polygon
              points="180,610 1280,610 1400,720 60,720"
              fill="url(#monolith-mist)"
              stroke="#E2E8F0"
              strokeWidth="1"
            />

            {/* Suspended Light Arcs */}
            <path
              d="M120 460 Q 720 120 1360 410"
              stroke="url(#sapphire-arc)"
              strokeWidth="1.5"
            />
            <path
              d="M240 520 Q 760 210 1320 470"
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeOpacity="0.85"
            />
            <circle cx="960" cy="275" r="145" stroke="#CBD5E1" strokeWidth="0.9" strokeOpacity="0.6" />
            <circle cx="960" cy="275" r="95" stroke="#1D4ED8" strokeWidth="0.9" strokeOpacity="0.22" />

            {/* Floating Sky-Monolith 1 (Tall Central-Right Spire) */}
            <g>
              <polygon
                points="940,115 1030,85 1030,520 940,550"
                fill="url(#monolith-white)"
                stroke="#CBD5E1"
                strokeWidth="1.1"
              />
              <polygon
                points="1030,85 1085,112 1085,540 1030,520"
                fill="#F4F5F7"
                fillOpacity="0.9"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <line x1="940" y1="220" x2="1030" y2="195" stroke="#1D4ED8" strokeWidth="1.1" strokeOpacity="0.45" />
              <line x1="940" y1="330" x2="1030" y2="305" stroke="#CBD5E1" strokeWidth="0.9" />
              <line x1="985" y1="40" x2="985" y2="100" stroke="#1D4ED8" strokeWidth="1.2" strokeOpacity="0.55" />
            </g>

            {/* Floating Sky-Monolith 2 (Suspended Cantilever Slab) */}
            <g>
              <polygon
                points="780,270 1160,245 1190,278 810,305"
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke="#CBD5E1"
                strokeWidth="1.1"
              />
              <line x1="780" y1="270" x2="1160" y2="245" stroke="#1D4ED8" strokeWidth="1.25" strokeOpacity="0.4" />
            </g>

            {/* Floating Sky-Monolith 3 (Distant Left-Center Tower) */}
            <g opacity="0.82">
              <rect
                x="1145"
                y="175"
                width="68"
                height="280"
                fill="url(#monolith-white)"
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <line x1="1145" y1="245" x2="1213" y2="245" stroke="#CBD5E1" strokeWidth="0.9" />
              <line x1="1145" y1="315" x2="1213" y2="315" stroke="#CBD5E1" strokeWidth="0.9" />
            </g>

            {/* Floating Sky-Monolith 4 (Lower Left Counterweight) */}
            <g opacity="0.7">
              <polygon
                points="795,380 865,365 865,575 795,590"
                fill="url(#monolith-white)"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
            </g>
          </svg>
        </div>

        {/* Plane 3 (Foreground): Drifting Light Ribbons Canvas */}
        <div
          ref={nearPlaneRef}
          className="absolute inset-0 will-change-transform"
        >
          <canvas ref={canvasRef} className="h-full w-full" />
        </div>
      </div>

      {/* Soft Edge Vignettes — Keeping Architectural Vista Crisp */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/50 via-white/15 to-transparent rtl:bg-gradient-to-l"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white/85 via-white/35 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
