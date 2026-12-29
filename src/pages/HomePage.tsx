import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OperatingChallenge } from '../components/OperatingChallenge';
import { HowCarexaWorks } from '../components/HowCarexaWorks';
import { ProductShowcase } from '../components/ProductShowcase';
import { IntelligenceEngine } from '../components/IntelligenceEngine';
import { DifferentiationSection } from '../components/DifferentiationSection';
import { ConfigurablePrograms } from '../components/ConfigurablePrograms';
import { ClearerNextStep } from '../components/ClearerNextStep';
import { RemoteMonitoring } from '../components/RemoteMonitoring';
import { OrganizationsWeSupport } from '../components/OrganizationsWeSupport';
import { ClientTestimonials } from '../components/ClientTestimonials';
import { SecurityAndCta } from '../components/SecurityAndCta';
import AnimatedContent from '../components/AnimatedContent';
import { ICON_STROKE } from '../components/icons';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onBookDemo: () => void;
}

export function HomePage({ onBookDemo }: HomePageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const text = heroTextRef.current;
    if (!hero || !text) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(text, {
        opacity: 0.15,
        y: -44,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom 25%',
          scrub: 0.6,
        },
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white text-[#0f172a]">
      {/* 01 · Clean White Theme Hero — Amaterasu Text & Portrait Spatial Layout */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-white text-[#051d54]"
      >
        {/* Portrait anchored flush bottom-right (zero right/bottom gap), seamless on white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 z-[1] hidden h-[93svh] w-auto lg:block"
        >
          <img
            src="/assets/clinician-hero-white.jpg"
            alt="Clinician in tailored navy scrubs"
            className="h-full w-auto object-contain object-right-bottom mix-blend-multiply"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-6 pb-8 pt-28 sm:px-10 sm:pb-10 sm:pt-32 lg:px-14">
          {/* Center-left stepped 3-line right-aligned headline + pill CTA (Amaterasu rhythm) */}
          <div
            ref={heroTextRef}
            className="flex flex-1 flex-col items-start justify-center py-6 lg:items-center"
          >
            <AnimatedContent
              trigger="mount"
              distance={36}
              direction="vertical"
              duration={1.05}
              ease="expo.out"
              blur={10}
              stagger={0.12}
              className="flex w-full max-w-[580px] flex-col items-start sm:items-end lg:mr-[26%] lg:max-w-[560px]"
            >
              <h1 className="font-display text-left text-[40px] font-light leading-[0.98] tracking-[-0.04em] text-[#051d54] sm:text-right sm:text-[58px] lg:text-[70px]">
                <span className="block">The intelligence</span>
                <span className="block">layer for</span>
                <span className="block text-[#005eb8]">continuous care</span>
              </h1>

              {/* Mobile description */}
              <p className="mt-5 max-w-[420px] text-[15px] font-normal leading-[1.6] text-[#475569] sm:text-right lg:hidden">
                Connect patient data, automate care workflows, and empower clinical teams to deliver proactive care beyond the point of encounter.
              </p>

              {/* Proposed value propositions */}
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748b] sm:text-right">
                Less administrative work · More proactive care · Scalable care operations
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 sm:mt-8 sm:mr-[6%]">
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex h-[44px] items-center justify-center gap-2.5 rounded-[8px] bg-[#005eb8] px-7 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#004b93]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b9dcff]" />
                  <span>Book a demo</span>
                </button>
              </div>
            </AnimatedContent>
          </div>

          {/* Bottom corners matching Amaterasu: Scroll cue bottom-left + minimal paragraph bottom-right */}
          <AnimatedContent
            trigger="mount"
            distance={18}
            duration={0.9}
            delay={0.45}
            className="flex items-end justify-between pt-5"
          >
            <a
              href="#clarity"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748b] transition hover:text-[#005eb8]"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
            </a>

            <p className="hidden max-w-[290px] text-[13.5px] font-light leading-[1.55] text-white/95 lg:block">
              Connect patient data, automate care workflows, and empower clinical teams to deliver proactive care beyond the point of encounter.
            </p>
          </AnimatedContent>
        </div>

        {/* Mobile/Tablet Portrait anchored flush to bottom-right */}
        <div className="pointer-events-none ml-auto mt-2 w-[82%] max-w-[420px] lg:hidden">
          <img
            src="/assets/clinician-hero-white.jpg"
            alt="Clinician in tailored navy scrubs"
            className="block h-auto w-full object-contain object-right-bottom mix-blend-multiply"
          />
        </div>
      </section>

      <main className="relative bg-white text-[#0f172a]">
        <OperatingChallenge />
        <HowCarexaWorks />
        <ProductShowcase />
        <IntelligenceEngine />
        <DifferentiationSection />
        <ConfigurablePrograms />
        <OrganizationsWeSupport />
        <RemoteMonitoring onBookDemo={onBookDemo} />
        <ClearerNextStep />
        <ClientTestimonials />
        <SecurityAndCta onBookDemo={onBookDemo} />
      </main>
    </div>
  );
}
