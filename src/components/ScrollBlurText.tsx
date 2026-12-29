import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollBlurTextProps {
  children: ReactNode;
  className?: string;
  blur?: number;
  y?: number;
  startOpacity?: number;
  mode?: 'scrub' | 'reveal';
  start?: string;
  end?: string;
}

/**
 * Amaterasu-inspired scroll-linked blur-to-sharp focus text transition.
 * As the reader scrolls, headlines drift gently and sharpen from soft
 * optical blur into crisp legibility.
 */
export function ScrollBlurText({
  children,
  className = '',
  blur = 12,
  y = 28,
  startOpacity = 0.14,
  mode = 'scrub',
  start = 'top 88%',
  end = 'top 42%',
}: ScrollBlurTextProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (mode === 'scrub') {
        gsap.fromTo(
          el,
          {
            opacity: startOpacity,
            y,
            filter: `blur(${blur}px)`,
            willChange: 'filter, opacity, transform',
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub: 0.65,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y,
            filter: `blur(${blur}px)`,
          },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1.0,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [blur, y, startOpacity, mode, start, end]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
