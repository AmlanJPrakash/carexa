import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

const outcomes = [
  {
    title: 'Prioritized patient worklists',
    description:
      'Organize patients by configurable signals, open tasks, escalation state, and follow-up status.',
  },
  {
    title: 'Outreach and escalation history',
    description:
      'Keep calls, messages, tasks, handoffs, and escalation activity in one auditable timeline.',
  },
  {
    title: 'Longitudinal trend summaries',
    description:
      'Review readings, symptoms, engagement, and prior interventions over configurable time periods.',
  },
  {
    title: 'Documentation support',
    description:
      'Generate structured drafts from available encounter and workflow information for appropriate review.',
  },
];

export function ClearerNextStep() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = bgImgRef.current;
    if (!section || !img) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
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
      className="amaterasu-gradient relative flex min-h-[100svh] w-full items-center overflow-hidden text-white"
    >
      {/* Subtle full-bleed background photograph blended softly into Carexa gradient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src="/assets/care-team-focused.png"
          alt="Clinical care team walking together"
          className="h-full w-full object-cover object-center opacity-[0.22] mix-blend-luminosity will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#020a24]/55 via-[#005eb8]/25 to-[#041848]/55"
        />
      </div>

      {/* Title first, then 4 cards neatly underneath */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
        <ScrollBlurText blur={12} y={24} className="max-w-[680px]">
          <h2 className="font-display text-[38px] font-light leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px] lg:text-[64px]">
            A calmer,{' '}
            <span className="text-[#93c5fd]">focused workday.</span>
          </h2>
          <p className="mt-5 text-[16px] font-light leading-[1.7] text-white/85 sm:text-[18px]">
            Know what changed. Act with context.
          </p>
        </ScrollBlurText>

        <AnimatedContent
          distance={28}
          duration={0.85}
          stagger={0.09}
          blur={6}
          ease="expo.out"
          className="mt-14 grid w-full grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-white/20 bg-white/15 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {outcomes.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-3 bg-[#041848]/55 p-7 backdrop-blur-sm transition-colors hover:bg-[#052a73]/65 sm:p-8"
            >
              <h3 className="font-display text-[19px] font-semibold leading-[1.28] tracking-[-0.015em] text-white">
                {item.title}
              </h3>
              <p className="text-[14.5px] font-light leading-[1.6] text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
