import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const challenges = [
  {
    num: '01',
    title: 'Fragmented signals',
    description:
      'Device readings, symptoms, encounters, & outreach history are separated across systems.',
  },
  {
    num: '02',
    title: 'Manual review',
    description:
      'Teams spend valuable time finding, interpreting, and routing information.',
  },
  {
    num: '03',
    title: 'Disconnected follow-up',
    description:
      'Tasks, calls, escalations, and care-plan activity can lose context during handoffs.',
  },
  {
    num: '04',
    title: 'Documentation burden',
    description:
      'Reconstructing the patient story takes time away from higher-value work.',
  },
];

export function OperatingChallenge() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;
    if (!section || !bg || !header || !cards) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      // 1. Full-screen royal-blue gradient fades in smoothly on scroll from white
      gsap.fromTo(
        bg,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );

      // 2. Section heading & subtitle blur-fade into place after gradient begins
      gsap.fromTo(
        header,
        { opacity: 0, y: 36, filter: 'blur(10px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 62%',
            end: 'top 18%',
            scrub: 0.6,
          },
        }
      );

      // 3. All 4 cards stagger smoothly into focus side by side
      gsap.fromTo(
        cards.children,
        { opacity: 0, y: 38, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 46%',
            end: 'center 42%',
            scrub: 0.65,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clarity"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-white text-white"
    >
      {/* Full-screen scroll-faded Carexa royal-blue gradient layer */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="carexa-royal-gradient pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#020a24] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32 lg:px-10 lg:py-36">
        {/* Clear, well-differentiated section header */}
        <div
          ref={headerRef}
          className="flex flex-col justify-between gap-6 border-b border-white/15 pb-12 lg:flex-row lg:items-end lg:pb-14"
        >
          <h2 className="max-w-[700px] font-display text-[36px] font-light leading-[1.08] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[54px]">
            More patient data should create{' '}
            <span className="text-[#8ac4ff]">clarity, not more work.</span>
          </h2>

          <p className="max-w-[340px] text-[15px] font-light leading-[1.65] text-white/75">
            Care teams often work across device portals, EHR records, outreach tools, spreadsheets, and manual documentation.
          </p>
        </div>

        {/* All 4 operating challenges side by side with scroll-staggered reveal */}
        <div
          ref={cardsRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-7"
        >
          {challenges.map((item) => (
            <article
              key={item.num}
              className="flex flex-col justify-start rounded-[8px] border border-white/14 bg-white/[0.04] p-7 transition-colors duration-200 hover:border-[#8ac4ff]/45 hover:bg-white/[0.07]"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[13px] font-semibold tracking-[0.06em] text-[#8ac4ff]">
                  {item.num}
                </span>
                <h3 className="font-display text-[19px] font-semibold leading-[1.25] tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
              </div>

              <p className="mt-4 text-[14.5px] font-light leading-[1.62] text-white/74">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
