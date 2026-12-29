import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    num: '01',
    title: 'Hypertension',
    detail: 'Cellular BP trending & morning threshold routing',
    image: '/assets/prog-hypertension.jpg',
    imageAlt: 'Minimal blue and white wireless blood pressure monitor',
  },
  {
    num: '02',
    title: 'Heart failure',
    detail: 'Daily weight tracking & early fluid-shift flags',
    image: '/assets/prog-heart-failure.jpg',
    imageAlt: 'Minimal blue and white smart digital weight scale',
  },
  {
    num: '03',
    title: 'Diabetes',
    detail: 'Real-time glycemic logs & adherence outreach',
    image: '/assets/prog-diabetes.jpg',
    imageAlt: 'Minimal blue and white wearable continuous glucose sensor',
  },
  {
    num: '04',
    title: 'COPD',
    detail: 'SpO2 monitoring & rapid exacerbation triage',
    image: '/assets/prog-copd.jpg',
    imageAlt: 'Minimal blue and white fingertip pulse oximeter',
  },
  {
    num: '05',
    title: 'Post-discharge',
    detail: '30-day transition checklists & follow-up calls',
    image: '/assets/prog-post-discharge.jpg',
    imageAlt: 'Minimal blue and white home care transition and tablet',
  },
  {
    num: '06',
    title: 'Pregnancy & postpartum',
    detail: 'Maternal BP monitoring & symptom escalation',
    image: '/assets/prog-maternal.jpg',
    imageAlt: 'Minimal blue and white maternal home monitoring kit',
  },
];

export function ConfigurablePrograms() {
  const sectionRef = useRef<HTMLElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rightCol = colRightRef.current;
    if (!section || !rightCol) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        rightCol,
        { y: 42 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const leftPrograms = programs.filter((_, i) => i % 2 === 0);
  const rightPrograms = programs.filter((_, i) => i % 2 === 1);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Asymmetric 5 / 7 Editorial Split: Sticky Narrative Left + Staggered Studio Gallery Right */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky CareXa Anchor */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <ScrollBlurText blur={10} y={24}>
            <h2 className="font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[48px] lg:text-[54px]">
              One platform.{' '}
              <span className="block text-[#005eb8]">Every program.</span>
            </h2>
            <p className="mt-5 max-w-[400px] text-[15.5px] leading-[1.7] text-[#475569]">
              Configure condition pathways, alert thresholds, and outreach cadences on one shared patient layer — without stitching together single-disease vendors.
            </p>
          </ScrollBlurText>

          {/* Clean Subtle Hub Mark + Indexed Program Overview */}
          <AnimatedContent
            distance={20}
            duration={0.8}
            blur={4}
            ease="expo.out"
            className="mt-10 rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-6"
          >
            <div className="flex items-center gap-4 border-b border-[#e2e8f0] pb-5">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#005eb8]/25 bg-white">
                <span
                  aria-hidden="true"
                  className="animate-pulse-ring absolute inset-0 rounded-full border border-[#005eb8]/30"
                />
                <span className="font-display text-[13px] font-bold tracking-[-0.03em] text-[#051d54]">
                  C<span className="text-[#005eb8]">X</span>
                </span>
              </div>
              <div>
                <p className="font-display text-[16px] font-semibold text-[#051d54]">
                  Unified CareXa Core
                </p>
                <p className="text-[13px] text-[#64748b]">
                  6 pre-structured longitudinal pathways
                </p>
              </div>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {programs.map((program) => (
                <li key={program.num} className="flex items-baseline gap-2.5 text-[13.5px]">
                  <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                    {program.num}
                  </span>
                  <span className="font-medium text-[#0f172a]">{program.title}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>

        {/* Right Asymmetric Staggered 2-Column Studio Product Gallery (non-clickable articles) */}
        <div className="hidden grid-cols-2 items-start gap-6 lg:col-span-7 lg:grid">
          {/* Left gallery column */}
          <AnimatedContent
            distance={28}
            duration={0.8}
            stagger={0.1}
            blur={4}
            ease="expo.out"
            className="flex flex-col gap-6"
          >
            {leftPrograms.map((program) => (
              <article
                key={program.title}
                className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2f6fb]">
                  <img
                    src={program.image}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#051d54]">
                      {program.title}
                    </h3>
                    <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                      {program.num}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    {program.detail}
                  </p>
                </div>
              </article>
            ))}
          </AnimatedContent>

          {/* Right gallery column with asymmetric vertical offset + gentle scroll parallax */}
          <div ref={colRightRef} className="mt-14 will-change-transform">
            <AnimatedContent
              distance={28}
              duration={0.8}
              stagger={0.1}
              delay={0.12}
              blur={4}
              ease="expo.out"
              className="flex flex-col gap-6"
            >
              {rightPrograms.map((program) => (
                <article
                  key={program.title}
                  className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2f6fb]">
                    <img
                      src={program.image}
                      alt={program.imageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[18px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#051d54]">
                        {program.title}
                      </h3>
                      <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                        {program.num}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                      {program.detail}
                    </p>
                  </div>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </div>

        {/* Mobile / Tablet Clean Responsive Grid */}
        <AnimatedContent
          distance={24}
          duration={0.75}
          stagger={0.06}
          ease="expo.out"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden"
        >
          {programs.map((program) => (
            <article
              key={program.title}
              className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2f6fb]">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[18px] font-semibold leading-[1.25] text-[#051d54]">
                    {program.title}
                  </h3>
                  <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                    {program.num}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] leading-[1.55] text-[#475569]">
                  {program.detail}
                </p>
              </div>
            </article>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
