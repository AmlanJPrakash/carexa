import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Lock,
  ShieldCheck,
  FileSearch,
  KeyRound,
  Scale,
  Server,
} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { MinimalFeatureCard } from '../components/MinimalFeatureCard';
import { ICON_STROKE } from '../components/icons';

const safeguards = [
  {
    icon: KeyRound,
    title: 'Role-based permissions',
    body: 'Scoped access aligned to each clinician and coordinator role.',
  },
  {
    icon: FileSearch,
    title: 'Activity audit trails',
    body: 'Chronological logs across access, outreach, and documentation.',
  },
  {
    icon: Scale,
    title: 'Configurable workflows',
    body: 'Escalation timelines and rules governed by your protocols.',
  },
  {
    icon: Lock,
    title: 'Data protection',
    body: 'Encryption in transit and at rest with secure hosting.',
  },
  {
    icon: ShieldCheck,
    title: 'BAA support',
    body: 'Business Associate Agreements where appropriate for covered entities.',
  },
  {
    icon: Server,
    title: 'Integration governance',
    body: 'Explicit interface scopes for EHRs and connected device APIs.',
  },
];

const safetyPoints = [
  {
    num: '01',
    text: 'No autonomous diagnosis: Signals highlight physiologic shifts; clinicians determine medical necessity and diagnosis.',
  },
  {
    num: '02',
    text: 'Mandatory clinician review: Draft summaries and SOAP notes require clinical validation and sign-off before EHR export.',
  },
  {
    num: '03',
    text: 'Organization-controlled rules: Your medical directors define escalation logic and response SLAs.',
  },
];

const integrationScopes = [
  {
    num: '01',
    label: 'Documented data flows',
    detail: 'Explicit inbound and outbound mappings for every deployment.',
  },
  {
    num: '02',
    label: 'Scoped API permissions',
    detail: 'Least-privilege access aligned to facility and partner roles.',
  },
  {
    num: '03',
    label: 'Clear data ownership',
    detail: 'Organizations retain full governance over patient records.',
  },
];

interface SecurityPageProps {
  onBookDemo: () => void;
}

export function SecurityPage({ onBookDemo }: SecurityPageProps) {
  return (
    <div className="bg-white text-[#0f172a]">
      {/* Asymmetric Full-Bleed Royal-Blue Hero (~80% viewport) with seamless right-edge blend */}
      <section className="carexa-royal-gradient relative flex min-h-[80svh] w-full items-center overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden lg:block"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 16%, black 44%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 16%, black 44%, black 100%)',
          }}
        >
          <img
            src="/assets/oversight-editorial.jpg"
            alt="Physician reviewing and validating patient charts on a tablet in a quiet clinical office"
            className="h-full w-full object-cover object-[58%_22%] saturate-[0.92] contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020a24]/65 via-[#041848]/20 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#020a24]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020a24]/35 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:grid-cols-12 lg:px-10">
          <AnimatedContent
            trigger="mount"
            distance={30}
            duration={0.95}
            ease="expo.out"
            blur={8}
            stagger={0.1}
            className="lg:col-span-6"
          >
            <h1 className="font-display text-[38px] font-light leading-[1.05] tracking-[-0.035em] sm:text-[54px] lg:text-[62px]">
              Responsible continuous care requires{' '}
              <span className="text-[#8ac4ff]">control, visibility &amp; human oversight</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Role-based access, auditable activity, configurable escalation, and organization-controlled clinical parameters built in.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                <span>Request security review</span>
                <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
              </button>
            </div>
          </AnimatedContent>

          <AnimatedContent
            trigger="mount"
            distance={30}
            duration={0.95}
            delay={0.1}
            blur={6}
            ease="expo.out"
            className="lg:hidden"
          >
            <div className="overflow-hidden rounded-[12px] border border-white/15 bg-[#020c26]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="/assets/oversight-editorial.jpg"
                  alt="Physician reviewing and validating patient charts on a tablet in a quiet clinical office"
                  className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Asymmetric 4 / 8 Safeguards Section */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
                Safeguards built into the{' '}
                <span className="block text-[#005eb8]">operating model.</span>
              </h2>
              <p className="mt-5 max-w-[340px] text-[15px] leading-[1.68] text-[#475569]">
                Security and privacy controls embedded directly inside day-to-day continuous care operations.
              </p>
            </ScrollBlurText>
          </div>

          <AnimatedContent
            distance={24}
            duration={0.75}
            stagger={0.07}
            blur={4}
            ease="expo.out"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
          >
            {safeguards.map((item) => (
              <MinimalFeatureCard
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.body}
              />
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Clinical Safety Boundary Banner */}
      <section className="mx-auto max-w-[1280px] px-5 pb-8 sm:px-8 lg:px-10 lg:pb-12">
        <div className="carexa-royal-gradient overflow-hidden rounded-[12px] p-8 text-white sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[46px]">
                Intelligence supports{' '}
                <span className="block text-[#8ac4ff]">the care team.</span>
              </h2>
              <p className="mt-5 text-[15.5px] font-light leading-[1.68] text-white/82">
                Carexa helps surface trends, organize information, prioritize workflows, and draft documentation. Qualified professionals remain responsible for assessment, decisions, interventions, and escalation.
              </p>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
              {safetyPoints.map((pt) => (
                <div key={pt.num} className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 font-mono text-[11.5px] font-semibold text-[#93c5fd]">
                    {pt.num}
                  </span>
                  <span className="text-[15px] font-light leading-[1.62] text-white/95">
                    {pt.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric 5 / 7 Interoperability Accountability */}
      <section className="w-full bg-gradient-to-b from-white via-[#f8fbff] to-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <ScrollBlurText blur={10} y={22}>
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                  Connect systems without{' '}
                  <span className="block text-[#005eb8]">losing accountability.</span>
                </h2>
                <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
                  Integration scope, data flows, permissions, responsibilities, and support expectations are documented for each deployment using secure API and FHIR-ready patterns.
                </p>
              </ScrollBlurText>
            </div>

            <AnimatedContent
              distance={22}
              duration={0.75}
              stagger={0.07}
              blur={4}
              ease="expo.out"
              className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] lg:col-span-7"
            >
              {integrationScopes.map((item) => (
                <div
                  key={item.num}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-[12px] font-semibold text-[#005eb8]">
                      {item.num}
                    </span>
                    <h3 className="font-display text-[17.5px] font-semibold text-[#051d54]">
                      {item.label}
                    </h3>
                  </div>
                  <p className="text-[14.5px] leading-[1.6] text-[#475569] sm:col-span-7">
                    {item.detail}
                  </p>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Asymmetric 7 / 5 Verified Transparency */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimatedContent
            distance={28}
            duration={0.85}
            blur={5}
            ease="expo.out"
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f2f6fb]">
              <img
                src="/assets/walkthrough-studio.jpg"
                alt="Clinician reviewing structured trend data inside a calm care coordination office"
                className="aspect-[16/10] w-full object-cover object-right-top saturate-[0.9] contrast-[1.03]"
              />
            </div>
          </AnimatedContent>

          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={22}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                Verified{' '}
                <span className="block text-[#005eb8]">transparency.</span>
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
                Carexa publishes only reviewed and verified security or regulatory representations. Detailed architecture documentation, hosting safeguards, and BAA terms are shared directly during technical review. Note that HIPAA is a federal compliance standard, not a certification.
              </p>
            </ScrollBlurText>

            <ul className="mt-6 space-y-2.5 text-[14px] font-medium text-[#051d54]">
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                <span>Architecture walkthroughs on request</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                <span>Scoped BAA execution when applicable</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#e2e8f0] pt-5 text-[13.5px] font-medium text-[#005eb8]">
              <Link
                to="/privacy"
                className="inline-flex items-center gap-1 transition hover:text-[#051d54]"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
              </Link>
              <Link
                to="/terms-of-service"
                className="inline-flex items-center gap-1 transition hover:text-[#051d54]"
              >
                <span>Terms of Service</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Royal-Blue CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
        <div className="carexa-royal-gradient flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              Request a security &amp;{' '}
              <span className="text-[#8ac4ff]">architecture review.</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              Meet with our engineering and clinical governance leads to walk through your environment.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
          >
            <span>Book a review</span>
            <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
          </button>
        </div>
      </section>
    </div>
  );
}
