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
      {/* Full-View 50/50 Architectural Split Hero */}
      <section className="relative grid min-h-[100svh] w-full grid-cols-1 overflow-hidden lg:grid-cols-12">
        {/* Left Royal-Blue Architectural Panel */}
        <div className="carexa-royal-gradient relative flex items-center text-white lg:col-span-6">
          <div className="ml-auto flex w-full max-w-[640px] flex-col justify-center px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-14">
            <AnimatedContent
              trigger="mount"
              distance={30}
              duration={0.95}
              ease="expo.out"
              blur={8}
              stagger={0.1}
            >
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#93c5fd]">
                Program · CCM
              </p>
              <h1 className="mt-4 font-display text-[42px] font-light leading-[1.03] tracking-[-0.038em] sm:text-[56px] lg:text-[64px]">
                Chronic Care{' '}
                <span className="block text-[#93c5fd]">Management</span>
              </h1>
              <p className="mt-6 max-w-[460px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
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
          </div>
        </div>

        {/* Right Full-Bleed Architectural Portrait Panel */}
        <div className="relative flex min-h-[380px] flex-col bg-[#f8fbff] lg:col-span-6 lg:min-h-[100svh]">
          <div className="relative flex-1 overflow-hidden">
            <img
              src="/assets/ccm-empathetic-call.jpg"
              alt="Nurse listening attentively during a monthly chronic care check-in call"
              className="absolute inset-0 h-full w-full object-cover object-[60%_24%] saturate-[0.92] contrast-[1.04]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] bg-white px-6 py-4 sm:px-8">
            <span className="font-display text-[13.5px] font-semibold text-[#051d54]">
              Monthly coordination · Between visits
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
              Care-team led
            </span>
          </div>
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

      {/* Open Editorial Benefits with Custom Graphics & Generous Breathing Room */}
      <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-36">
        <div className="max-w-[620px]">
          <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
            Built for everyone{' '}
            <span className="text-[#005eb8]">in the care loop.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {benefits.map((b, idx) => (
            <div
              key={b.heading}
              className="flex flex-col rounded-[12px] border border-[#e2e8f0] bg-white p-7 sm:p-8"
            >
              {/* Minimal Custom Graphic per Audience */}
              <div className="relative mb-7 flex h-[136px] items-center justify-center overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-[#f7faff] px-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                {idx === 0 && (
                  <svg viewBox="0 0 240 80" className="relative z-10 h-[80px] w-full max-w-[240px]" fill="none">
                    <path d="M 16 48 Q 68 18, 120 40 T 224 30" stroke="#005eb8" strokeWidth="2.25" strokeLinecap="round" />
                    <circle cx="32" cy="40" r="5" fill="#fff" stroke="#005eb8" strokeWidth="2" />
                    <circle cx="120" cy="40" r="5" fill="#fff" stroke="#005eb8" strokeWidth="2" />
                    <circle cx="208" cy="34" r="10" fill="#005eb8" fillOpacity="0.16" className="animate-pulse-ring" />
                    <circle cx="208" cy="34" r="5" fill="#005eb8" />
                    <text x="32" y="66" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">WK 1</text>
                    <text x="120" y="66" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">WK 2</text>
                    <text x="208" y="66" textAnchor="middle" fill="#005eb8" fontSize="8.5" fontFamily="monospace" fontWeight="600">WK 4</text>
                  </svg>
                )}

                {idx === 1 && (
                  <div className="relative z-10 flex w-full max-w-[230px] items-center justify-between gap-2">
                    {['MA', 'RN', 'MD'].map((role, rIdx) => (
                      <div key={role} className="flex flex-1 items-center gap-2">
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold ${
                            rIdx === 1
                              ? 'border-[#005eb8] bg-[#005eb8] text-white'
                              : 'border-[#dbeafe] bg-white text-[#051d54]'
                          }`}
                        >
                          {role}
                        </span>
                        {rIdx < 2 && (
                          <span className="h-[2px] flex-1 bg-[#005eb8]/40" />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {idx === 2 && (
                  <div className="relative z-10 flex w-full max-w-[210px] flex-col gap-2">
                    {[
                      { label: 'RPM', w: 'w-full', active: false },
                      { label: 'CCM', w: 'w-[86%]', active: true },
                      { label: 'PCM', w: 'w-[72%]', active: false },
                    ].map((bar) => (
                      <div key={bar.label} className="flex items-center gap-2.5">
                        <span className="w-8 font-mono text-[10px] font-semibold text-[#051d54]">
                          {bar.label}
                        </span>
                        <div className="h-3.5 flex-1 overflow-hidden rounded-[4px] bg-[#e2e8f0]/70">
                          <div
                            className={`h-full rounded-[4px] ${bar.w} ${
                              bar.active ? 'bg-[#005eb8]' : 'bg-[#68b2fc]/70'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-2 border-b border-[#f1f5f9] pb-4">
                <h3 className="font-display text-[21px] font-semibold text-[#051d54]">
                  {b.heading}
                </h3>
                <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                  {b.num}
                </span>
              </div>

              <ul className="mt-5 space-y-3.5">
                {b.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-14 text-[12.5px] leading-[1.6] text-[#64748b]">
          Billing codes, eligibility, and reimbursement vary by payer and clinical documentation. Confirm program details with qualified coding and clinical leads prior to deployment.
        </p>

        {/* Closing Royal-Blue CTA */}
        <div className="carexa-royal-gradient mt-20 flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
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
