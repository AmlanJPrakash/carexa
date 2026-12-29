import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Paperclip, Play } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';
import { ICON_STROKE, type PlatformModuleId } from './icons';

gsap.registerPlugin(ScrollTrigger);

interface SignalFile {
  id: PlatformModuleId;
  num: string;
  label: string;
  headline: string;
  badge: string;
  connects: string;
  action: string;
  outcome: string;
}

const signalFiles: SignalFile[] = [
  {
    id: 'monitor',
    num: '01',
    label: 'Carexa Monitor',
    headline: 'Review prioritized readings instead of chasing portals',
    badge: 'Telemetry view',
    connects:
      'Connected blood pressure, glucose, SpO2, weight readings, and reported symptoms flow automatically into one longitudinal patient timeline.',
    action:
      'Care teams open an exception-first queue with configurable thresholds and clear 7-, 30-, and 90-day trend context.',
    outcome:
      'Clinicians focus attention on patients who genuinely changed rather than checking disconnected device portals.',
  },
  {
    id: 'flow',
    num: '02',
    label: 'Carexa Flow',
    headline: 'Route every alert to the right person with SLA visibility',
    badge: 'Workflow view',
    connects:
      'Incoming threshold exceptions, open follow-up tasks, escalations, and care-plan milestones across MAs, RNs, and providers.',
    action:
      'Automated escalation trees and role-based queues route work cleanly while tracking response status and shift handoffs.',
    outcome:
      'Every patient task stays owned, visible, and auditable across shifts and care teams.',
  },
  {
    id: 'engage',
    num: '03',
    label: 'Carexa Engage',
    headline: 'Keep patients responding between scheduled visits',
    badge: 'Outreach view',
    connects:
      'Structured SMS reminders, symptom check-ins, caregiver touchpoints, and two-way secure messaging tied to the patient record.',
    action:
      'Automated reminders nudge missed readings while teams step in directly for replies, education, and telehealth check-ins.',
    outcome:
      'Patients stay connected between appointments with fewer repetitive manual dialing loops.',
  },
  {
    id: 'copilot',
    num: '04',
    label: 'Carexa Copilot',
    headline: 'Cut chart review time with clinician-verified drafts',
    badge: 'Review required',
    connects:
      'Recent device measurements, symptoms, outreach history, and prior notes assembled ahead of clinical review.',
    action:
      'Drafts concise longitudinal briefs and structured SOAP notes where every finding traces back to underlying timestamps.',
    outcome:
      'A ready-to-edit draft awaits mandatory clinician review and sign-off before entering the chart.',
  },
  {
    id: 'predict',
    num: '05',
    label: 'Carexa Predict',
    headline: 'Spot gradual clinical drift before acute escalation',
    badge: 'Rule-based signals',
    connects:
      'Multi-day physiological baselines, adherence gaps, and reported symptom changes across configured patient cohorts.',
    action:
      'Applies transparent, medical-director-controlled rules to highlight emerging patterns — never black-box diagnosis.',
    outcome:
      'Care teams review a clear prioritization rationale and decide when earlier outreach is warranted.',
  },
  {
    id: 'connect',
    num: '06',
    label: 'Carexa Connect',
    headline: 'Keep continuous care synchronized with your EHR',
    badge: 'Interoperability',
    connects:
      'Supported cellular medical devices, FHIR-ready EHR endpoints, and downstream reporting or billing systems.',
    action:
      'Monitors sync health, role-scoped API permissions, and explicit interface logs for every connected facility.',
    outcome:
      'Structured summaries and timestamps flow cleanly into your existing system of record.',
  },
];

export function ProductShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = signalFiles[activeIndex];
  const walkthroughRef = useRef<HTMLDivElement>(null);
  const walkthroughImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = walkthroughRef.current;
    const img = walkthroughImgRef.current;
    if (!wrap || !img) return;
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
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="in-action"
      className="mx-auto max-w-[1280px] px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:px-10 lg:pb-32 lg:pt-40"
    >
      {/* Top Section Header */}
      <div className="mb-14 flex flex-col justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
        <ScrollBlurText blur={10} y={24} className="max-w-[680px]">
          <h2 className="font-display text-[36px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[48px] lg:text-[52px]">
            One workspace,{' '}
            <span className="text-[#005eb8]">six signals.</span>
          </h2>
        </ScrollBlurText>
        <p className="max-w-[300px] text-[15px] leading-[1.6] text-[#64748b]">
          Select any open file below to see how each module supports continuous care.
        </p>
      </div>

      {/* Tactile Interactive Filing-Drawer Layout (inspired by reference recording) */}
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Stacked Signal Folder Drawer (height matched cleanly to right open folder) */}
        <div className="mx-auto flex w-full max-w-[420px] flex-col lg:col-span-5 lg:max-w-none lg:pt-9">
          <div className="mb-5 flex flex-col items-center text-center">
            <div className="rounded-[8px] border border-[#e2e8f0] bg-white px-5 py-2.5 font-display text-[15px] font-semibold text-[#051d54]">
              One patient&apos;s continuous record
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748b]">
              Choose from 6 open files
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Carexa signal files"
            className="relative flex flex-1 flex-col"
          >
            {signalFiles.map((file, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={file.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  style={{ zIndex: isActive ? 20 : idx + 1 }}
                  className={`group relative flex w-full flex-1 items-center justify-between gap-3 rounded-t-[12px] border px-6 py-6 text-left transition-all duration-300 ease-out last:rounded-b-[8px] ${
                    idx > 0 ? '-mt-3' : ''
                  } ${
                    isActive
                      ? 'translate-x-2 -translate-y-1 border-[#005eb8] bg-[#005eb8] text-white sm:translate-x-3'
                      : 'border-[#e2e8f0] bg-white text-[#051d54] hover:-translate-y-1 hover:border-[#94a3b8]'
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span
                      className={`font-mono text-[12px] font-semibold tracking-[0.06em] ${
                        isActive ? 'text-[#b9dcff]' : 'text-[#005eb8]'
                      }`}
                    >
                      {file.num}
                    </span>
                    <span className="truncate font-display text-[15px] font-semibold tracking-[-0.01em]">
                      {file.label}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'translate-x-0.5 text-white'
                        : 'text-[#94a3b8] group-hover:translate-x-0.5 group-hover:text-[#005eb8]'
                    }`}
                    strokeWidth={ICON_STROKE}
                  />
                </button>
              );
            })}

            {/* Subtle Drawer Base Lip */}
            <div
              aria-hidden="true"
              className="mx-auto mt-0.5 flex h-7 w-full shrink-0 items-center justify-center rounded-b-[8px] border border-t-0 border-[#e2e8f0] bg-[#f8fafc]"
            >
              <span className="h-1 w-14 rounded-full bg-[#cbd5e1]" />
            </div>
          </div>
        </div>

        {/* Right: Active Open Folder Sheet */}
        <div className="relative flex flex-col pt-8 lg:col-span-7 lg:pt-9">
          {/* Index tab sticking out top-left */}
          <div className="absolute left-5 top-0 z-10 inline-flex items-center rounded-t-[8px] bg-[#005eb8] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-white sm:left-7">
            Open file {current.num} / 06
          </div>

          {/* Stacked subtle flat background sheet edge (no heavy shadow) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-2 bottom-[-6px] top-11 rounded-[12px] border border-[#e2e8f0] bg-[#f8fafc]"
          />

          {/* Main Open White Folder Card */}
          <div
            key={current.id}
            className="animate-panel-enter relative z-[2] flex flex-1 flex-col justify-between overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white p-7 sm:p-10 lg:p-11"
          >
            {/* Subtle flat paperclip detail */}
            <Paperclip
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-5 hidden h-5 w-5 rotate-12 text-[#cbd5e1] sm:block"
              strokeWidth={1.5}
            />

            {/* Header Row */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f1f5f9] pb-7 pr-8">
              <h3 className="max-w-[500px] font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#051d54] sm:text-[34px]">
                {current.headline}
              </h3>
              <span className="shrink-0 rounded-[4px] border border-[#dbeafe] bg-[#f4f8ff] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#005eb8]">
                {current.badge}
              </span>
            </div>

            {/* 3-Row Narrative Breakdown matching recording rhythm */}
            <div className="mt-7 divide-y divide-[#f1f5f9]">
              <div className="grid grid-cols-1 gap-2 pb-6 sm:grid-cols-12 sm:gap-6">
                <p className="font-mono text-[11.5px] font-semibold text-[#005eb8] sm:col-span-4">
                  What it connects
                </p>
                <p className="text-[15px] leading-[1.65] text-[#334155] sm:col-span-8">
                  {current.connects}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <p className="font-mono text-[11.5px] font-semibold text-[#005eb8] sm:col-span-4">
                  What care teams do
                </p>
                <p className="text-[15px] leading-[1.65] text-[#334155] sm:col-span-8">
                  {current.action}
                </p>
              </div>
            </div>

            {/* Soft Tinted Highlight Outcome Band */}
            <div className="mt-2 grid grid-cols-1 gap-2 rounded-[8px] border border-[#dbeafe] bg-[#f4f8ff] p-5 sm:grid-cols-12 sm:gap-6 sm:p-6">
              <p className="font-mono text-[11.5px] font-semibold text-[#005eb8] sm:col-span-4">
                What happens next
              </p>
              <p className="text-[15px] font-medium leading-[1.6] text-[#051d54] sm:col-span-8">
                {current.outcome}
              </p>
            </div>

            {/* Clean Deep Link */}
            <div className="mt-7 flex items-center justify-end">
              <Link
                to={`/platform/${current.id}`}
                className="group inline-flex items-center gap-2 font-display text-[14px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
              >
                <span>Explore {current.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={ICON_STROKE}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Asymmetric Editorial Walkthrough Showcase */}
      <AnimatedContent
        distance={34}
        duration={0.9}
        blur={6}
        ease="expo.out"
        className="mt-24 lg:mt-28"
      >
        <div
          ref={walkthroughRef}
          className="group relative overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-[#031538]"
        >
          <div className="relative grid min-h-[420px] w-full grid-cols-1 items-end lg:min-h-[480px] lg:grid-cols-12">
            {/* Full-bleed cohesive studio photograph with scroll parallax */}
            <img
              ref={walkthroughImgRef}
              src="/assets/walkthrough-studio.jpg"
              alt="Clinician reviewing continuous patient trend curves in a serene modern care studio"
              className="absolute inset-0 h-full w-full object-cover object-right-top transition-transform duration-700 will-change-transform"
            />

            {/* Asymmetric directional royal-navy scrim preserving right-side photography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#020c26]/95 via-[#031538]/76 to-[#031538]/12"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#020c26]/80 via-transparent to-transparent lg:hidden"
            />

            {/* Left Editorial Content Block */}
            <div className="relative z-10 flex flex-col justify-between p-8 text-white sm:p-12 lg:col-span-6 lg:py-14 lg:pl-14 lg:pr-8">
              <div className="max-w-[440px]">
                <h3 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]">
                  See Carexa{' '}
                  <span className="text-[#8ac4ff]">in motion.</span>
                </h3>
                <p className="mt-4 text-[15.5px] font-light leading-[1.68] text-white/82">
                  Walk through how connected device signals, automated queues, and clinician-reviewed drafts come together inside one calm workspace.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/book-demo"
                    className="inline-flex h-[46px] items-center gap-2.5 rounded-[8px] bg-[#005eb8] px-6 font-display text-[14.5px] font-semibold text-white transition hover:bg-[#1e7ee0]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" strokeWidth={ICON_STROKE} />
                    <span>Request live walkthrough</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}
