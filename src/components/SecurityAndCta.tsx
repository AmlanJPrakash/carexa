import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, Lock, UserCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';
import { ICON_STROKE } from './icons';

gsap.registerPlugin(ScrollTrigger);

interface SecurityAndCtaProps {
  onBookDemo: () => void;
}

const safeguards = [
  {
    icon: Lock,
    title: 'Role-based access',
  },
  {
    icon: ClipboardCheck,
    title: 'Auditable activity trails',
  },
  {
    icon: UserCheck,
    title: 'Mandatory clinician sign-off',
  },
];

export function SecurityAndCta({ onBookDemo: _onBookDemo }: SecurityAndCtaProps) {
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
        { scale: 1.08, yPercent: -4 },
        {
          scale: 1.0,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="security"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      {/* Asymmetric 7 / 5 Editorial Split */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Cohesive Editorial Photograph with Scroll Parallax */}
        <AnimatedContent
          distance={30}
          duration={0.9}
          blur={6}
          ease="expo.out"
          className="lg:col-span-7"
        >
          <div className="relative overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f2f6fb]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                ref={imgRef}
                src="/assets/oversight-editorial.jpg"
                alt="Physician reviewing and signing off patient charts on a tablet in a quiet clinical office"
                className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03] will-change-transform"
              />
            </div>
          </div>
        </AnimatedContent>

        {/* Right Open Editorial Column */}
        <div className="lg:col-span-5">
          <ScrollBlurText blur={10} y={24}>
            <h2 className="font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
              Oversight belongs{' '}
              <span className="block text-[#005eb8]">in the workflow.</span>
            </h2>
          </ScrollBlurText>

          <AnimatedContent
            distance={20}
            duration={0.75}
            stagger={0.08}
            blur={4}
            ease="expo.out"
            className="mt-8 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]"
          >
            {safeguards.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group flex items-center gap-4 py-4">
                  <Icon
                    className="h-[19px] w-[19px] shrink-0 text-[#94a3b8] transition-colors duration-300 group-hover:text-[#005eb8]"
                    strokeWidth={ICON_STROKE}
                  />
                  <p className="font-display text-[16px] font-medium text-[#051d54]">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </AnimatedContent>

          <div className="mt-7">
            <Link
              to="/company/security"
              className="group inline-flex items-center gap-2 font-display text-[14px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
            >
              <span>Review security &amp; governance</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={ICON_STROKE}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
