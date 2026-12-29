import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { EmpatheticBreak } from '../components/EmpatheticBreak';
import { ICON_STROKE } from '../components/icons';

const quickFacts = [
  { label: 'Devices', value: 'No device required' },
  { label: 'Eligibility', value: '1 high-risk chronic condition' },
  { label: 'Focus', value: 'Specialist-led care plans' },
  { label: 'Tracks', value: 'Staff- or physician-directed' },
];

const highlights = [
  'Only one qualifying complex condition required',
  'Designed for specialist-led intensive management',
  'Condition-specific care plans and medication reviews',
  'Supports staff-directed and physician-directed billing tracks',
];

const steps = [
  {
    num: '01',
    title: 'Identify high-risk patient',
    body: 'One complex condition expected to last 3+ months with elevated risk of exacerbation or hospitalization.',
  },
  {
    num: '02',
    title: 'Establish focused care plan',
    body: 'Build a condition-specific plan with goals, medication titration steps, and specialist protocols.',
  },
  {
    num: '03',
    title: 'Deliver monthly management',
    body: 'Track 30+ minutes per month dedicated exclusively to the principal condition and patient check-ins.',
  },
  {
    num: '04',
    title: 'Document & review',
    body: 'Compile timestamped activity logs and clinician-reviewed summaries for appropriate billing workflows.',
  },
];

const physicianCodes = [
  {
    code: '99424',
    title: 'First 30 minutes',
    body: 'Initial 30 minutes of physician or QHP personally directed PCM services per calendar month.',
  },
  {
    code: '99425',
    title: 'Each additional 30 minutes',
    body: 'Each additional 30 minutes of physician or QHP time beyond the initial 30 minutes.',
  },
];

const staffCodes = [
  {
    code: '99426',
    title: 'First 30 minutes',
    body: 'Initial 30 minutes of clinical staff time directed by a physician or QHP per calendar month.',
  },
  {
    code: '99427',
    title: 'Each additional 30 minutes',
    body: 'Each additional 30 minutes of clinical staff PCM services under physician direction.',
  },
];

interface PcmPageProps {
  onBookDemo: () => void;
}

export function PcmPage({ onBookDemo }: PcmPageProps) {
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
            src="/assets/pcm-empathetic-care.jpg"
            alt="Clinician seated eye-to-eye explaining a specialist care plan warmly to a patient and spouse"
            className="h-full w-full object-cover object-[50%_28%] saturate-[0.92] contrast-[1.04]"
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
              Principal Care{' '}
              <span className="block text-[#8ac4ff]">Management</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Focused monthly care management for patients navigating a single complex, high-risk condition — no device required.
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
                  src="/assets/pcm-empathetic-care.jpg"
                  alt="Clinician seated eye-to-eye explaining a specialist care plan warmly to a patient and spouse"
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

      {/* Asymmetric 5 / 7 Overview & Highlights */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
                What is Principal Care{' '}
                <span className="block text-[#005eb8]">Management?</span>
              </h2>
            </ScrollBlurText>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
              Unlike CCM — which requires two or more chronic conditions — PCM focuses on intensive monthly management of one complex, high-risk condition that requires frequent medication adjustments and specialist oversight.
            </p>
            <div className="mt-7">
              <Link
                to="/programs/ccm"
                className="group inline-flex items-center gap-1.5 font-display text-[14px] font-semibold text-[#005eb8] hover:text-[#051d54]"
              >
                <span>Compare PCM vs. CCM</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={ICON_STROKE}
                />
              </Link>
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
              Why teams choose PCM
            </h3>
            <ul className="mt-5 divide-y divide-[#e2e8f0]">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-3 py-3.5 text-[15px] font-medium text-[#1e293b]"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>
      </section>

      {/* Empathetic Visual Break #1 — Nordic Outpatient Conversation */}
      <EmpatheticBreak
        image="/assets/org-outpatient-v2.jpg"
        imageAlt="Physician listening attentively to a patient across a calm desk in natural daylight"
        quote="When one complex condition shapes daily life, focused human partnership makes all the difference."
        caption="Principal Care Management keeps patients, families, and specialists aligned around one calm, clear plan."
        objectPosition="object-[50%_28%]"
      />

      {/* Asymmetric 4 / 8 Four-Step Workflow */}
      <section
        id="how-pcm-works"
        className="w-full scroll-mt-24 bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white"
      >
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <ScrollBlurText blur={10} y={22}>
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                  How PCM works in{' '}
                  <span className="block text-[#005eb8]">four steps.</span>
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#475569]">
                  Structured monthly specialist workflows focused on a single high-risk condition.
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

      {/* Empathetic Visual Break #2 — Calm Clinician Review */}
      <EmpatheticBreak
        image="/assets/oversight-editorial.jpg"
        imageAlt="Physician reviewing patient chart summaries on a tablet in a quiet sunlit corridor"
        quote="Clear records give specialists more time to listen — and less time piecing together portals."
        caption="Every check-in, medication update, and clinician-reviewed note stays connected on one timeline."
        objectPosition="object-[50%_20%]"
      />

      {/* Asymmetric CPT Code Tracks */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-20 sm:px-8 sm:pt-28 lg:px-10 lg:pb-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <ScrollBlurText blur={10} y={22}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                CPT code <span className="text-[#005eb8]">overview.</span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.68] text-[#64748b]">
                Organized cleanly across physician-directed and clinical-staff tracks.
              </p>
            </ScrollBlurText>
          </div>

          <div className="space-y-8 lg:col-span-8">
            {/* Physician / QHP Track */}
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                Physician / QHP Directed Track
              </p>
              <AnimatedContent
                distance={20}
                duration={0.75}
                stagger={0.08}
                blur={4}
                ease="expo.out"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {physicianCodes.map((item) => (
                  <article
                    key={item.code}
                    className="rounded-[12px] border border-[#dbeafe] bg-[#f7faff] p-6"
                  >
                    <span className="inline-block rounded-[4px] bg-[#005eb8] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-white">
                      {item.code}
                    </span>
                    <h3 className="mt-4 font-display text-[18px] font-semibold text-[#051d54]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                      {item.body}
                    </p>
                  </article>
                ))}
              </AnimatedContent>
            </div>

            {/* Clinical Staff Track */}
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
                Clinical Staff Directed Track
              </p>
              <AnimatedContent
                distance={20}
                duration={0.75}
                stagger={0.08}
                blur={4}
                ease="expo.out"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2"
              >
                {staffCodes.map((item) => (
                  <article
                    key={item.code}
                    className="rounded-[12px] border border-[#e2e8f0] bg-white p-6"
                  >
                    <span className="inline-block rounded-[4px] bg-[#eff6ff] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#005eb8]">
                      {item.code}
                    </span>
                    <h3 className="mt-4 font-display text-[18px] font-semibold text-[#051d54]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
                      {item.body}
                    </p>
                  </article>
                ))}
              </AnimatedContent>
            </div>

            <p className="text-[12.5px] leading-[1.6] text-[#64748b]">
              Code descriptions and reimbursement rules should be confirmed with qualified medical coding and clinical compliance leads before publishing or billing.
            </p>
          </div>
        </div>

        {/* Closing Royal-Blue CTA */}
        <div className="carexa-royal-gradient mt-16 flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              Build specialist <span className="text-[#8ac4ff]">PCM workflows.</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              Walk through condition templates, time tracking, and CCM/PCM eligibility routing with our team.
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
