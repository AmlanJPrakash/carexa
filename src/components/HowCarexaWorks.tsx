import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Connect data',
    description:
      'Bring together supported devices, patient-reported information, clinical context, and integrated data sources — capturing every signal only as needed, never adding manual entry.',
  },
  {
    num: '02',
    title: 'Build context',
    description:
      'Organize readings, symptoms, engagement, notes, and prior actions into a single unified continuous patient view across visits, shifts, and care settings.',
  },
  {
    num: '03',
    title: 'Surface change',
    description:
      'Use configurable rules and longitudinal trend analysis to quietly highlight subtle physiological drift or missing readings that warrant clinical review.',
  },
  {
    num: '04',
    title: 'Prioritize work',
    description:
      'Route patients, tasks, and escalations automatically into focused role-based worklists so nurses, coordinators, and clinicians always know what comes first.',
  },
  {
    num: '05',
    title: 'Coordinate action',
    description:
      'Execute outreach, telehealth visits, care-plan adjustments, follow-ups, and team handoffs without ever losing context between departments.',
  },
  {
    num: '06',
    title: 'Document the encounter',
    description:
      'Generate structured records and clinician-reviewed SOAP drafts tied directly to underlying readings and timestamps, maintaining an auditable activity history.',
  },
];

export function HowCarexaWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom 70%',
          scrub: 0.7,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="amaterasu-gradient relative w-full overflow-hidden text-white"
    >
      {/* Seamless top fade dissolving the edge from OperatingChallenge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-56 bg-gradient-to-b from-[#020a24] via-[#020a24]/55 to-transparent sm:h-72"
      />
      {/* Subtle curved Amaterasu-style hairline flowing down the left margin */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 1200"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[170px] opacity-65 lg:block"
      >
        <path
          d="M-20 40 C 120 140, 145 210, 145 360 L 145 1220"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        <path
          ref={pathRef}
          d="M-20 40 C 120 140, 145 210, 145 360 L 145 1220"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.25"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        {/* Top Monumental Intro (Amaterasu Principles layout) */}
        <div className="max-w-[780px] lg:pl-14">
          <ScrollBlurText blur={14} y={32} startOpacity={0.14}>
            <h2 className="font-display text-[48px] font-light leading-[0.98] tracking-[-0.04em] text-white sm:text-[74px] lg:text-[92px]">
              Workflow
            </h2>
          </ScrollBlurText>
          <ScrollBlurText blur={10} y={24} startOpacity={0.2} start="top 86%" end="top 46%">
            <p className="mt-7 max-w-[540px] font-display text-[20px] font-light leading-[1.45] tracking-[-0.01em] text-white/90 sm:text-[26px]">
              Through six connected stages, Carexa turns fragmented patient signals into calm, clinician-directed care.
            </p>
          </ScrollBlurText>
        </div>

        {/* Open Box-Free Right Column List (exact Amaterasu rhythm) */}
        <div className="mt-20 grid grid-cols-1 lg:mt-24 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block" />
          <div className="space-y-16 sm:space-y-20 lg:col-span-7 lg:space-y-24">
            {steps.map((step) => (
              <ScrollBlurText
                key={step.num}
                blur={10}
                y={26}
                startOpacity={0.18}
                start="top 88%"
                end="top 48%"
              >
                <div className="max-w-[540px]">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#93c5fd]" />
                    <h3 className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white">
                      {step.num} · {step.title}
                    </h3>
                  </div>
                  <p className="mt-4 pl-[18px] text-[17px] font-light leading-[1.68] text-white/88 sm:text-[18.5px]">
                    {step.description}
                  </p>
                </div>
              </ScrollBlurText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
