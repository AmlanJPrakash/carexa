import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ICON_STROKE } from './icons';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';

gsap.registerPlugin(ScrollTrigger);

interface RemoteMonitoringProps {
  onBookDemo: () => void;
}

const checklist = [
  { num: '01', label: 'Implementation and workflow configuration' },
  { num: '02', label: 'Connected-device options and logistics' },
  { num: '03', label: 'Care-team worklists and escalation workflows' },
  { num: '04', label: 'Audit trails and CPT-supporting documentation' },
  { num: '05', label: 'Telehealth and structured documentation support' },
];

export function RemoteMonitoring({ onBookDemo: _onBookDemo }: RemoteMonitoringProps) {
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
        { scale: 1.09, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="amaterasu-gradient relative w-full overflow-hidden text-white"
    >
      {/* Desktop photo anchored flush to extreme right, top & bottom, smoothly blended into gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] overflow-hidden lg:block"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.32) 18%, black 46%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.32) 18%, black 46%, black 100%)',
        }}
      >
        <img
          ref={imgRef}
          src="/assets/rpm-empathetic-home.jpg"
          alt="Family caregiver sitting calmly with an older adult at home beside a connected blood pressure cuff"
          className="h-full w-full object-cover object-[56%_30%] saturate-[0.9] contrast-[1.03] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020c26]/65 via-[#06215c]/22 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#020c26]/32 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#020c26]/35 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        {/* Asymmetric Left Narrative + Checklist */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ScrollBlurText blur={12} y={26}>
              <h2 className="font-display text-[38px] font-light leading-[1.06] tracking-[-0.03em] text-white sm:text-[52px]">
                Start with RPM.{' '}
                <span className="block text-[#93c5fd]">Scale everywhere.</span>
              </h2>
              <p className="mt-5 max-w-[460px] text-[15.5px] font-light leading-[1.7] text-white/82">
                Launch remote monitoring quickly with structured device workflows, then expand into CCM and PCM on the same platform.
              </p>
            </ScrollBlurText>

            <AnimatedContent
              distance={22}
              duration={0.75}
              stagger={0.07}
              blur={4}
              ease="expo.out"
              className="mt-9 max-w-[520px] divide-y divide-white/15 border-y border-white/15"
            >
              {checklist.map((item) => (
                <div key={item.num} className="flex items-baseline gap-4 py-4">
                  <span className="font-mono text-[11.5px] font-semibold tracking-[0.06em] text-[#93c5fd]">
                    {item.num}
                  </span>
                  <span className="font-display text-[15.5px] font-medium leading-[1.45] text-white/95 sm:text-[16.5px]">
                    {item.label}
                  </span>
                </div>
              ))}
            </AnimatedContent>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/programs/rpm"
                className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-white px-6 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                <span>Explore RPM</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={ICON_STROKE}
                />
              </Link>
            </div>
          </div>

          {/* Mobile / Tablet clean framed photo */}
          <AnimatedContent
            distance={28}
            duration={0.85}
            blur={5}
            ease="expo.out"
            className="lg:hidden"
          >
            <div className="relative overflow-hidden rounded-[12px] border border-white/15 bg-[#020c26]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/assets/rpm-empathetic-home.jpg"
                  alt="Family caregiver sitting calmly with an older adult at home beside a connected blood pressure cuff"
                  className="h-full w-full object-cover object-center saturate-[0.88] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
