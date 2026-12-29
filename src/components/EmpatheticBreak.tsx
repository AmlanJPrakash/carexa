import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';

gsap.registerPlugin(ScrollTrigger);

interface EmpatheticBreakProps {
  image: string;
  imageAlt: string;
  quote: string;
  caption?: string;
  objectPosition?: string;
}

export function EmpatheticBreak({
  image,
  imageAlt,
  quote,
  caption,
  objectPosition = 'object-center',
}: EmpatheticBreakProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.09 },
        {
          yPercent: 5,
          scale: 1.09,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[420px] w-full items-end overflow-hidden bg-[#031538] sm:min-h-[520px] lg:min-h-[600px]"
    >
      <img
        ref={imgRef}
        src={image}
        alt={imageAlt}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover saturate-[0.9] contrast-[1.03] will-change-transform ${objectPosition}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020c26]/82 via-[#020c26]/28 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20">
        <ScrollBlurText blur={10} y={24} className="max-w-[740px]">
          <p className="font-display text-[26px] font-light leading-[1.24] tracking-[-0.025em] text-white sm:text-[36px] lg:text-[42px]">
            {quote}
          </p>
          {caption && (
            <p className="mt-4 text-[14.5px] font-light leading-[1.55] text-white/80 sm:text-[15.5px]">
              {caption}
            </p>
          )}
        </ScrollBlurText>
      </div>
    </section>
  );
}
