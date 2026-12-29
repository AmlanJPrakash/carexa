import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    num: '01',
    title: 'Hypertension',
    detail: 'Cellular BP trending',
    image: '/assets/prog-hypertension.jpg',
    imageAlt: 'Minimal blue and white wireless blood pressure monitor',
  },
  {
    num: '02',
    title: 'Heart failure',
    detail: 'Daily weight tracking',
    image: '/assets/prog-heart-failure.jpg',
    imageAlt: 'Minimal blue and white smart digital weight scale',
  },
  {
    num: '03',
    title: 'Diabetes',
    detail: 'Glycemic logs',
    image: '/assets/prog-diabetes.jpg',
    imageAlt: 'Minimal blue and white wearable continuous glucose sensor',
  },
  {
    num: '04',
    title: 'COPD',
    detail: 'SpO2 monitoring',
    image: '/assets/prog-copd.jpg',
    imageAlt: 'Minimal blue and white fingertip pulse oximeter',
  },
  {
    num: '05',
    title: 'Post-discharge',
    detail: '30-day transitions',
    image: '/assets/prog-post-discharge.jpg',
    imageAlt: 'Minimal blue and white home care transition and tablet',
  },
  {
    num: '06',
    title: 'Pregnancy & postpartum',
    detail: 'Maternal BP',
    image: '/assets/prog-maternal.jpg',
    imageAlt: 'Minimal blue and white maternal home monitoring kit',
  },
];

function ProgramConstellation() {
  const nodes = [
    { x: 110, y: 24 },
    { x: 184, y: 68 },
    { x: 184, y: 152 },
    { x: 110, y: 196 },
    { x: 36, y: 152 },
    { x: 36, y: 68 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      fill="none"
      className="mt-10 h-[220px] w-[220px]"
    >
      <circle cx="110" cy="110" r="86" stroke="#dbeafe" strokeDasharray="4 4" strokeWidth="1.25" />
      <circle cx="110" cy="110" r="54" stroke="#e2e8f0" strokeWidth="1" />
      {nodes.map((n, i) => (
        <g key={i}>
          <line
            x1="110"
            y1="110"
            x2={n.x}
            y2={n.y}
            stroke="#005eb8"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            className="animate-dash-flow"
          />
          <circle cx={n.x} cy={n.y} r="6" fill="#eff6ff" stroke="#005eb8" strokeWidth="1.75" />
        </g>
      ))}
      <circle cx="110" cy="110" r="24" fill="#005eb8" />
      <text
        x="110"
        y="115"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="12"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
      >
        CX
      </text>
    </svg>
  );
}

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
      {/* Asymmetric 4 / 8 Split: Minimal Graphic Anchor Left + Staggered Studio Gallery Right */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="font-display text-[38px] font-light leading-[1.04] tracking-[-0.03em] text-[#051d54] sm:text-[50px] lg:text-[56px]">
            One platform.{' '}
            <span className="block text-[#005eb8]">Every program.</span>
          </h2>
          <p className="mt-4 max-w-[280px] text-[15px] leading-[1.6] text-[#64748b]">
            Six longitudinal pathways on one shared core.
          </p>
          <ProgramConstellation />
        </div>

        {/* Desktop Staggered 2-Column Studio Product Gallery */}
        <div className="hidden grid-cols-2 items-start gap-6 lg:col-span-8 lg:grid">
          <div className="flex flex-col gap-6">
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
                <div className="flex items-baseline justify-between gap-2 p-5">
                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold leading-[1.25] text-[#051d54]">
                      {program.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#64748b]">
                      {program.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                    {program.num}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div ref={colRightRef} className="mt-14 flex flex-col gap-6 will-change-transform">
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
                <div className="flex items-baseline justify-between gap-2 p-5">
                  <div>
                    <h3 className="font-display text-[17.5px] font-semibold leading-[1.25] text-[#051d54]">
                      {program.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-[#64748b]">
                      {program.detail}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                    {program.num}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Responsive Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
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
              <div className="flex items-baseline justify-between gap-2 p-5">
                <div>
                  <h3 className="font-display text-[17.5px] font-semibold leading-[1.25] text-[#051d54]">
                    {program.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#64748b]">
                    {program.detail}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                  {program.num}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
