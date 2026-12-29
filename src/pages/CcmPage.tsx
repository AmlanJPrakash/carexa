import { ArrowRight, Check } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { EmpatheticBreak } from '../components/EmpatheticBreak';
import { ICON_STROKE } from '../components/icons';

const quickFacts = [
  { label: 'Devices', value: 'No device required' },
  { label: 'Eligibility', value: '2+ chronic conditions' },
  { label: 'Cadence', value: 'Monthly care coordination' },
  { label: 'Workflow', value: 'Care plans, meds & referrals' },
];

const activities = [
  'Developing and revising comprehensive care plans',
  'Educating patients on self-management habits',
  'Communicating test results and follow-up instructions',
  'Coordinating referrals between specialists',
  'Arranging home health or community services',
  'Medication reconciliation across providers',
  'Managing transitions between care settings',
  'Monitoring treatment adherence between visits',
];

const qualifications = [
  {
    num: '01',
    title: 'Two or more chronic conditions',
    body: 'Expected to last at least 12 months and placing the patient at significant risk of exacerbation or functional decline.',
  },
  {
    num: '02',
    title: 'Medicare Part B enrollment',
    body: 'Enrolled in Medicare Part B or a Medicare Advantage plan that covers CCM services.',
  },
  {
    num: '03',
    title: 'Documented patient consent',
    body: 'Verbal or written consent captured and recorded in the chart before services begin.',
  },
  {
    num: '04',
    title: 'Initiating visit within 12 months',
    body: 'New patients or those not seen within 12 months complete an initiating visit (AWV, IPPE, or E/M) first.',
  },
  {
    num: '05',
    title: 'Comprehensive electronic care plan',
    body: 'Patient-centered plan addressing conditions, medications, and goals — updated continuously.',
  },
  {
    num: '06',
    title: 'One billing provider per month',
    body: 'Only one practitioner may furnish and bill CCM for a patient in any calendar month.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Identify eligible patients',
    body: 'Screen panels for patients with two or more chronic conditions expected to last 12+ months.',
  },
  {
    num: '02',
    title: 'Obtain documented consent',
    body: 'Record verbal or written consent in the patient chart prior to starting outreach.',
  },
  {
    num: '03',
    title: 'Build the care plan',
    body: 'Document conditions, medications, treatment goals, and cross-provider coordination needs.',
  },
  {
    num: '04',
    title: 'Deliver monthly coordination',
    body: 'Track 20+ minutes of non-face-to-face care coordination, check-ins, and medication reviews.',
  },
];

const benefits = [
  {
    num: '01',
    heading: 'For Patients',
    items: [
      'Regular touchpoints between scheduled office visits',
      'Stronger medication adherence and clearer follow-up',
      'Earlier detection of issues before urgent escalation',
    ],
  },
  {
    num: '02',
    heading: 'For Clinicians',
    items: [
      'Shared visibility into patient health between encounters',
      'Structured handoffs across nurses, MAs, and specialists',
      'Less time reconstructing fragmented outreach notes',
    ],
  },
  {
    num: '03',
    heading: 'For Practices',
    items: [
      'No device procurement, shipping, or hardware support',
      'Consistent documentation trails supporting monthly review',
      'Easy expansion onto the same record as RPM or PCM',
    ],
  },
];

interface CcmPageProps {
  onBookDemo: () => void;
}

export function CcmPage({ onBookDemo }: CcmPageProps) {
  return (
    <div className="bg-white text-[#0f172a]">
      {/* Asymmetric Full-Bleed Royal-Blue Hero (~80% viewport) with seamless right-edge portrait blend */}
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
            src="/assets/ccm-empathetic-call.jpg"
            alt="Nurse listening attentively during a monthly chronic care check-in call"
            className="h-full w-full object-cover object-[65%_25%] saturate-[0.92] contrast-[1.04]"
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
              Chronic Care{' '}
              <span className="block text-[#8ac4ff]">Management</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Coordinate ongoing care between visits for patients with two or more chronic conditions — no hardware or device logistics required.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                <span>Talk to our team</span>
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
                  src="/assets/ccm-empathetic-call.jpg"
                  alt="Nurse listening attentively during a monthly chronic care check-in call"
                  className="h-full w-full object-cover object-[65%_25%] saturate-[0.9] contrast-[1.03]"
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

      {/* Asymmetric 5 / 7 Overview & Common Activities */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
                What is Chronic Care{' '}
                <span className="block text-[#005eb8]">Management?</span>
              </h2>
            </ScrollBlurText>
            <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#475569]">
              <p>
                CCM is a structured Medicare care-coordination program for patients living with two or more chronic conditions. It covers the phone calls, care-plan updates, medication reconciliations, and referrals happening between office visits.
              </p>
              <p>
                Unlike Remote Patient Monitoring (RPM), CCM requires no connected devices — focusing entirely on proactive monthly coordination across your care team.
              </p>
            </div>
          </div>

          <AnimatedContent
            distance={22}
            duration={0.8}
            blur={4}
            ease="expo.out"
            className="rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-7 sm:p-9 lg:col-span-7"
          >
            <h3 className="font-display text-[18px] font-semibold text-[#051d54]">
              Common CCM activities
            </h3>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {activities.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-[14.5px] leading-[1.52] text-[#334155]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>
      </section>

      {/* Empathetic Visual Break #1 — Nordic Post-Acute Conversation */}
      <EmpatheticBreak
        image="/assets/org-post-acute-v2.jpg"
        imageAlt="Compassionate nurse seated in quiet conversation with an older adult by tall windows"
        quote="The moments between clinic visits are where patients feel most supported — or most alone."
        caption="Chronic Care Management gives care teams dedicated time to listen, reconcile medications, and stay ahead of change."
        objectPosition="object-[50%_25%]"
      />

      {/* Asymmetric 4 / 8 Four-Step Workflow */}
      <section
        id="how-ccm-works"
        className="w-full scroll-mt-24 bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <ScrollBlurText blur={10} y={22}>
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                  How CCM works in{' '}
                  <span className="block text-[#005eb8]">four steps.</span>
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#475569]">
                  A calm monthly cadence that keeps every eligible patient documented and supported.
                </p>
              </ScrollBlurText>
            </div>

            <AnimatedContent
              distance={22}
              duration={0.75}
              stagger={0.08}
              blur={4}
              ease="expo.out"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
            >
              {steps.map((s) => (
                <article
                  key={s.num}
                  className="rounded-[12px] border border-[#e2e8f0] bg-white p-7"
                >
                  <span className="font-mono text-[12px] font-semibold text-[#005eb8]">
                    {s.num}
                  </span>
                  <h3 className="mt-3 font-display text-[19px] font-semibold leading-[1.28] text-[#051d54]">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#475569]">
                    {s.body}
                  </p>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Asymmetric 5 / 7 Eligibility Sequence */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollBlurText blur={10} y={22}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                Who qualifies <span className="text-[#005eb8]">for CCM?</span>
              </h2>
              <p className="mt-4 max-w-[380px] text-[15px] leading-[1.68] text-[#64748b]">
                General program eligibility criteria — verify specifics with your compliance and coding leads.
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
            {qualifications.map((q) => (
              <div
                key={q.num}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="font-mono text-[12px] font-semibold text-[#005eb8]">
                    {q.num}
                  </span>
                  <h3 className="font-display text-[17px] font-semibold leading-[1.3] text-[#051d54]">
                    {q.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[#475569] sm:col-span-7">
                  {q.body}
                </p>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Empathetic Visual Break #2 — Coordinated Leadership */}
      <EmpatheticBreak
        image="/assets/org-aco-v2.jpg"
        imageAlt="Care operations leaders reviewing patient coordination plans together in a bright glass room"
        quote="Consistency builds trust — every call, note, and follow-up stays with the patient."
        caption="Designed for people caring for people across outpatient clinics, homes, and post-acute teams."
        objectPosition="object-[50%_28%]"
      />

      {/* Open Editorial Benefits */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-20 sm:px-8 sm:pt-24 lg:px-10 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {benefits.map((b) => (
            <div key={b.heading} className="border-t-2 border-[#005eb8] pt-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-[20px] font-semibold text-[#051d54]">
                  {b.heading}
                </h3>
                <span className="font-mono text-[11px] font-semibold text-[#94a3b8]">
                  {b.num}
                </span>
              </div>
              <ul className="mt-5 space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.58] text-[#475569]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-[12.5px] text-[#64748b]">
          Billing codes, eligibility, and reimbursement vary by payer and clinical documentation. Confirm program details with qualified coding and clinical leads prior to deployment.
        </p>

        {/* Closing Royal-Blue CTA */}
        <div className="carexa-royal-gradient mt-12 flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              Add CCM alongside <span className="text-[#8ac4ff]">your workflows.</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              See how Carexa organizes care plans, monthly outreach, and audit-ready time tracking on one timeline.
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
