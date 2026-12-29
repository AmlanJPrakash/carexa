import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { EmpatheticBreak } from '../components/EmpatheticBreak';
import { ICON_STROKE } from '../components/icons';

const quickFacts = [
  { label: 'Setup', value: 'Connected devices required' },
  { label: 'Best for', value: 'Hypertension, HF, COPD, Diabetes' },
  { label: 'Workflow', value: 'Daily readings & triage queue' },
  { label: 'Expansion', value: 'Layer CCM or PCM on same record' },
];

const cycleSteps = [
  {
    num: '01',
    title: 'Configure protocols & roles',
    body: 'Set cohort parameters, alert thresholds, assigned staff roles, and outreach cadence.',
  },
  {
    num: '02',
    title: 'Enroll patients & ship devices',
    body: 'Capture consent, track device provisioning, and verify patient onboarding status.',
  },
  {
    num: '03',
    title: 'Collect transmitted readings',
    body: 'Supported device readings flow automatically into the patient timeline with zero manual entry.',
  },
  {
    num: '04',
    title: 'Surface exceptions & trends',
    body: 'Highlight threshold exceptions and multi-day drift across configurable lookback windows.',
  },
  {
    num: '05',
    title: 'Coordinate outreach & escalation',
    body: 'Run calls, reminders, telehealth visits, and shift handoffs from one shared queue.',
  },
  {
    num: '06',
    title: 'Document & audit activity',
    body: 'Log readings, notes, interactive time, and timestamps in a consistent auditable history.',
  },
  {
    num: '07',
    title: 'Connect to downstream workflows',
    body: 'Export or sync clinician-reviewed summaries cleanly into your EHR or billing pipeline.',
  },
];

const devices = [
  {
    num: '01',
    name: 'Blood Pressure Monitor',
    detail: 'Cellular connected · Hypertension, HF, CKD',
    img: '/assets/prog-hypertension.jpg',
  },
  {
    num: '02',
    name: 'Smart Weight Scale',
    detail: 'Daily cellular tracking · Heart failure & fluid shifts',
    img: '/assets/prog-heart-failure.jpg',
  },
  {
    num: '03',
    name: 'Glucose Sensor',
    detail: 'Real-time glycemic sync · Diabetes care',
    img: '/assets/prog-diabetes.jpg',
  },
  {
    num: '04',
    name: 'Pulse Oximeter',
    detail: 'SpO2 & heart rate · COPD & post-discharge',
    img: '/assets/prog-copd.jpg',
  },
  {
    num: '05',
    name: 'Transition Kit',
    detail: '30-day home onboarding & check-in tablet',
    img: '/assets/prog-post-discharge.jpg',
  },
];

const highlights = [
  'EHR-connected architecture with bi-directional integration patterns',
  'Automated tracking of transmission days and care-team time logs',
  'Pre-configured device logistics and structured staff onboarding',
  'Dedicated implementation support aligned to clinic protocols',
];

interface RpmPageProps {
  onBookDemo: () => void;
}

export function RpmPage({ onBookDemo }: RpmPageProps) {
  const [featuredDevice, ...otherDevices] = devices;

  return (
    <div className="bg-white text-[#0f172a]">
      {/* Asymmetric Full-Bleed Royal-Blue Hero (~80% viewport) with seamless right-edge portrait blend */}
      <section className="carexa-royal-gradient relative flex min-h-[80svh] w-full items-center overflow-hidden text-white">
        {/* Desktop photo anchored flush to extreme right, top & bottom, dissolved seamlessly into the gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden lg:block"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 16%, black 44%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 16%, black 44%, black 100%)',
          }}
        >
          <img
            src="/assets/rpm-empathetic-home.jpg"
            alt="Older adult at home with a family caregiver beside a wireless blood pressure monitor"
            className="h-full w-full object-cover object-[58%_30%] saturate-[0.92] contrast-[1.04]"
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
            <h1 className="font-display text-[40px] font-light leading-[1.04] tracking-[-0.035em] sm:text-[56px] lg:text-[64px]">
              Remote Patient Monitoring{' '}
              <span className="block text-[#8ac4ff]">made human.</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Connect supported home devices, enrollment, prioritized clinical review, outreach, telehealth, and documentation in one calm workspace.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                <span>Plan your RPM launch</span>
                <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
              </button>
            </div>
          </AnimatedContent>

          {/* Mobile / Tablet clean framed photo */}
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
                  src="/assets/rpm-empathetic-home.jpg"
                  alt="Older adult at home with a family caregiver beside a wireless blood pressure monitor"
                  className="h-full w-full object-cover object-[50%_30%] saturate-[0.9] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Open At-a-Glance Strip */}
      <section className="mx-auto max-w-[1280px] px-5 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-[#e2e8f0] pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {quickFacts.map((fact) => (
            <div key={fact.label}>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                {fact.label}
              </p>
              <p className="mt-2 font-display text-[17px] font-medium text-[#051d54]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric 5 / 7 Operating Cycle (Sticky Rail + Open Hairline Sequence) */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
                How RPM runs —{' '}
                <span className="block text-[#005eb8]">end to end.</span>
              </h2>
              <p className="mt-5 max-w-[380px] text-[15.5px] leading-[1.7] text-[#475569]">
                Seven clear steps connecting enrollment, home telemetry, team triage, and clinician-reviewed documentation.
              </p>
            </ScrollBlurText>
          </div>

          <AnimatedContent
            distance={22}
            duration={0.75}
            stagger={0.06}
            blur={4}
            ease="expo.out"
            className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] lg:col-span-7"
          >
            {cycleSteps.map((step) => (
              <div
                key={step.num}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="font-mono text-[12px] font-semibold text-[#005eb8]">
                    {step.num}
                  </span>
                  <h3 className="font-display text-[17.5px] font-semibold leading-[1.3] text-[#051d54]">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[1.62] text-[#475569] sm:col-span-7">
                  {step.body}
                </p>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Empathetic Visual Break #1 */}
      <EmpatheticBreak
        image="/assets/walkthrough-studio.jpg"
        imageAlt="Clinician reviewing continuous patient trend curves in a quiet care studio"
        quote="Health doesn’t pause at the clinic door — and neither should reassurance for patients and families."
        caption="Simple home readings keep families connected with clinicians who already know their story."
        objectPosition="object-right-top"
      />

      {/* Asymmetric Supported Devices Studio Showcase */}
      <section className="w-full bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <ScrollBlurText blur={10} y={22} className="lg:col-span-7">
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
                Supported <span className="text-[#005eb8]">connected devices.</span>
              </h2>
            </ScrollBlurText>
            <p className="max-w-[380px] text-[15px] leading-[1.65] text-[#475569] lg:col-span-5 lg:justify-self-end lg:text-right">
              Consistent white-and-blue cellular hardware options that transmit directly into the patient timeline.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Primary Device */}
            <AnimatedContent
              distance={26}
              duration={0.85}
              blur={4}
              ease="expo.out"
              className="lg:col-span-5"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white">
                <div className="aspect-[4/3] w-full flex-1 overflow-hidden bg-[#f2f6fb]">
                  <img
                    src={featuredDevice.img}
                    alt={featuredDevice.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[22px] font-semibold text-[#051d54]">
                      {featuredDevice.name}
                    </h3>
                    <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                      {featuredDevice.num}
                    </span>
                  </div>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#475569]">
                    {featuredDevice.detail}
                  </p>
                </div>
              </article>
            </AnimatedContent>

            {/* 2x2 Secondary Studio Grid */}
            <AnimatedContent
              distance={26}
              duration={0.85}
              stagger={0.07}
              blur={4}
              ease="expo.out"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7"
            >
              {otherDevices.map((device) => (
                <article
                  key={device.name}
                  className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2f6fb]">
                    <img
                      src={device.img}
                      alt={device.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-[17px] font-semibold text-[#051d54]">
                        {device.name}
                      </h3>
                      <span className="font-mono text-[11px] font-medium text-[#94a3b8]">
                        {device.num}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#64748b]">
                      {device.detail}
                    </p>
                  </div>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Empathetic Visual Break #2 */}
      <EmpatheticBreak
        image="/assets/org-pharmacy.png"
        imageAlt="Patient taking a calm blood pressure reading at home while a clinician reviews"
        quote="Every number on a screen belongs to a person — technology should give clinicians more time to care."
        caption="Built to remove portal juggling so nurses and physicians can reach out with calm, complete context."
        objectPosition="object-[50%_22%]"
      />

      {/* Asymmetric Expand Beyond RPM */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[32px] font-light leading-[1.1] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                RPM is the starting point,{' '}
                <span className="block text-[#005eb8]">not the ceiling.</span>
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
                Once your monitoring cohort is live, layer CCM or PCM workflows onto the same patient record without deploying separate vendor portals.
              </p>
            </ScrollBlurText>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/programs/ccm"
                className="inline-flex h-[42px] items-center gap-1.5 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] px-5 font-display text-[13.5px] font-semibold text-[#051d54] transition hover:border-[#005eb8] hover:text-[#005eb8]"
              >
                <span>Compare with CCM</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
              </Link>
              <Link
                to="/programs/pcm"
                className="inline-flex h-[42px] items-center gap-1.5 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] px-5 font-display text-[13.5px] font-semibold text-[#051d54] transition hover:border-[#005eb8] hover:text-[#005eb8]"
              >
                <span>Compare with PCM</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-7 sm:p-9">
              <h3 className="font-display text-[18px] font-semibold text-[#051d54]">
                Operational support built in
              </h3>
              <ul className="mt-5 divide-y divide-[#e2e8f0]">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 py-3.5 text-[15px] font-medium text-[#1e293b]"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Royal-Blue CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
        <div className="carexa-royal-gradient flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              Ready to plan your <span className="text-[#8ac4ff]">RPM rollout?</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              Walk through device logistics, onboarding steps, and documentation workflows with our team.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
          >
            <span>Book a demo</span>
            <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
          </button>
        </div>
      </section>
    </div>
  );
}
