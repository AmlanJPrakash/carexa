import { useEffect, useState } from 'react';
import {
  Cpu,
  Activity,
  Database,
  MessageSquareText,
  ShieldCheck,
  ListChecks,
  FileCheck2,
  GitBranch,
} from 'lucide-react';
import { MinimalFeatureCard } from './MinimalFeatureCard';
import { ICON_STROKE, platformIcons, type PlatformModuleId } from './icons';

type StageKey = 'signals' | 'engine' | 'action';

const stages: { key: StageKey; num: string; label: string }[] = [
  { key: 'signals', num: '01', label: 'Signals' },
  { key: 'engine', num: '02', label: 'Engine' },
  { key: 'action', num: '03', label: 'Action' },
];

const engineChips = ['Link', 'Trend', 'Rank', 'Route'];

const moduleCards: { id: PlatformModuleId; name: string; summary: string }[] = [
  {
    id: 'monitor',
    name: 'Monitor',
    summary: 'Readings and symptoms in one longitudinal view.',
  },
  {
    id: 'flow',
    name: 'Flow',
    summary: 'Tasks, handoffs, and escalation workflows.',
  },
  {
    id: 'engage',
    name: 'Engage',
    summary: 'Outreach, reminders, education, and telehealth.',
  },
  {
    id: 'copilot',
    name: 'Copilot',
    summary: 'Summaries and drafts for clinician review.',
  },
  {
    id: 'predict',
    name: 'Predict',
    summary: 'Trends and configurable risk signals.',
  },
  {
    id: 'connect',
    name: 'Connect',
    summary: 'Supported devices and EHR systems connected.',
  },
];

const inputNodes = [
  { icon: Activity, label: 'Devices' },
  { icon: Database, label: 'EHR' },
  { icon: MessageSquareText, label: 'Symptoms' },
];

const outputNodes = [
  { icon: ListChecks, label: 'Worklists' },
  { icon: FileCheck2, label: 'Draft Notes' },
  { icon: GitBranch, label: 'Care Actions' },
];

// Converging Bezier paths (01 Inputs -> 02 Engine)
const inPaths = [
  'M 120 0 C 120 44, 340 24, 340 72',
  'M 360 0 L 360 72',
  'M 600 0 C 600 44, 380 24, 380 72',
];

// Diverging Bezier paths (Clinician Gate -> 03 Outputs)
const outPaths = [
  'M 340 0 C 340 44, 120 26, 120 72',
  'M 360 0 L 360 72',
  'M 380 0 C 380 44, 600 26, 600 72',
];

function WaveformGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[48px] w-full overflow-hidden rounded-[8px] border border-white/10 bg-[#020c26]/45"
    >
      {/* Subtle horizontal grid hairlines */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
      <div className="absolute inset-x-0 top-1/4 h-px bg-white/[0.04]" />
      <div className="absolute inset-x-0 top-3/4 h-px bg-white/[0.04]" />

      {/* Fast primary signal wave */}
      <svg
        viewBox="0 0 800 48"
        preserveAspectRatio="none"
        className="animate-wave-slide absolute inset-y-0 left-0 h-full w-[200%]"
      >
        <path
          d="M 0 24 Q 50 4, 100 24 T 200 24 T 300 24 T 400 24 T 500 24 T 600 24 T 700 24 T 800 24"
          fill="none"
          stroke="#68b2fc"
          strokeWidth="2"
          strokeOpacity="0.9"
        />
      </svg>

      {/* Slow secondary ambient wave */}
      <svg
        viewBox="0 0 800 48"
        preserveAspectRatio="none"
        className="animate-wave-slide-slow absolute inset-y-0 left-0 h-full w-[200%]"
      >
        <path
          d="M 0 24 Q 50 38, 100 24 T 200 24 T 300 24 T 400 24 T 500 24 T 600 24 T 700 24 T 800 24"
          fill="none"
          stroke="#bfdbfe"
          strokeWidth="1.25"
          strokeOpacity="0.45"
        />
      </svg>
    </div>
  );
}

export function IntelligenceEngine() {
  const [activeStage, setActiveStage] = useState<StageKey>('engine');
  const [hoveredStage, setHoveredStage] = useState<StageKey | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Gentle auto-cycle through 01 -> 02 -> 03 when idle
  useEffect(() => {
    if (hoveredStage || reduceMotion) return;
    const order: StageKey[] = ['signals', 'engine', 'action'];
    const timer = window.setInterval(() => {
      setActiveStage((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [hoveredStage, reduceMotion]);

  const focused = hoveredStage ?? activeStage;

  const cardBorder = (key: StageKey, defaultBorder: string) =>
    focused === key
      ? 'border-[#005eb8] transition-colors duration-300'
      : `${defaultBorder} transition-colors duration-300`;

  return (
    <section className="w-full bg-gradient-to-b from-white via-[#f8fbff]/80 to-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        {/* Asymmetric 4 / 8 Split: Minimal Left Rail + Large Animated Graphic Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Minimal Navigation Rail */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-[36px] font-light leading-[1.05] tracking-[-0.03em] text-[#051d54] sm:text-[48px]">
              Carexa{' '}
              <span className="block text-[#005eb8]">Intelligence Engine</span>
            </h2>

            {/* Minimal 3-Step Animated Switcher */}
            <div className="mt-9 flex flex-col divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
              {stages.map((stage) => {
                const isActive = focused === stage.key;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onMouseEnter={() => setHoveredStage(stage.key)}
                    onMouseLeave={() => setHoveredStage(null)}
                    onClick={() => setActiveStage(stage.key)}
                    className="group flex w-full items-center justify-between py-4 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-[11.5px] font-semibold transition-colors duration-300 ${
                          isActive ? 'text-[#005eb8]' : 'text-[#94a3b8]'
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span
                        className={`font-display text-[19px] font-light tracking-[-0.02em] transition-colors duration-300 ${
                          isActive
                            ? 'text-[#051d54]'
                            : 'text-[#64748b] group-hover:text-[#051d54]'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>

                    {/* Live indicator dot */}
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isActive ? 'scale-100 bg-[#005eb8]' : 'scale-75 bg-[#cbd5e1]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-[12.5px] leading-[1.55] text-[#64748b]">
              Human review required before clinical sign-off.
            </p>
          </div>

          {/* Right Animated Signal-Flow Graphic Canvas */}
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-5 sm:p-8 lg:p-10">
              {/* Subtle atmospheric grid dots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'radial-gradient(#cbd5e1 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              <div className="relative z-10">
                {/* TIER 01 · Input Nodes */}
                <div
                  onMouseEnter={() => setHoveredStage('signals')}
                  onMouseLeave={() => setHoveredStage(null)}
                >
                  <div className="grid grid-cols-3 gap-3 sm:gap-5">
                    {inputNodes.map((node, idx) => {
                      const Icon = node.icon;
                      return (
                        <div
                          key={node.label}
                          className={`flex flex-col items-center justify-center rounded-[12px] border bg-white px-3 py-5 text-center sm:px-5 sm:py-6 ${cardBorder('signals', 'border-[#e2e8f0]')}`}
                        >
                          <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#eff6ff] text-[#005eb8]">
                            {!reduceMotion && (
                              <span
                                aria-hidden="true"
                                className="animate-pulse-ring absolute inset-0 rounded-full border border-[#005eb8]/35"
                                style={{ animationDelay: `${idx * 0.7}s` }}
                              />
                            )}
                            <Icon className="h-[19px] w-[19px]" strokeWidth={ICON_STROKE} />
                          </div>
                          <span className="mt-3 font-display text-[13.5px] font-semibold text-[#051d54] sm:text-[15px]">
                            {node.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Converging Animated Signal Paths */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 720 72"
                  fill="none"
                  preserveAspectRatio="none"
                  className="block h-[56px] w-full sm:h-[72px]"
                >
                  {inPaths.map((d, i) => (
                    <g key={i}>
                      <path
                        d={d}
                        stroke="#cbd5e1"
                        strokeWidth="1.5"
                      />
                      <path
                        d={d}
                        stroke="#005eb8"
                        strokeWidth="1.75"
                        strokeOpacity="0.65"
                        className="animate-dash-flow"
                      />
                      {!reduceMotion && (
                        <circle r="4" fill="#005eb8">
                          <animateMotion
                            dur={`${2.2 + i * 0.35}s`}
                            repeatCount="indefinite"
                            begin={`${i * 0.45}s`}
                            path={d}
                          />
                        </circle>
                      )}
                    </g>
                  ))}
                </svg>

                {/* TIER 02 · Central Animated Core Hub */}
                <div
                  onMouseEnter={() => setHoveredStage('engine')}
                  onMouseLeave={() => setHoveredStage(null)}
                >
                  <div className="relative">
                    {!reduceMotion && (
                      <span
                        aria-hidden="true"
                        className="animate-pulse-ring pointer-events-none absolute -inset-2 rounded-[12px] border border-[#005eb8]/30"
                      />
                    )}
                    <div
                      className={`carexa-royal-gradient relative overflow-hidden rounded-[12px] border p-5 text-white sm:p-7 ${cardBorder('engine', 'border-[#0a3586]')}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="relative flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-[#93c5fd]">
                            <Cpu className="h-5 w-5" strokeWidth={ICON_STROKE} />
                          </div>
                          <span className="font-display text-[19px] font-light tracking-[-0.02em] sm:text-[22px]">
                            Intelligence Engine
                          </span>
                        </div>

                        {/* 4 Minimal Pulsing Stage Chips */}
                        <div className="flex flex-wrap items-center gap-2">
                          {engineChips.map((chip, idx) => (
                            <span
                              key={chip}
                              className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/15 bg-white/[0.07] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#dbeafe]"
                            >
                              <span
                                className="animate-dot-wave h-1.5 w-1.5 rounded-full bg-[#68b2fc]"
                                style={{ animationDelay: `${idx * 0.35}s` }}
                              />
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Live Animated Multi-Layer Signal Waveform */}
                      <div className="mt-5">
                        <WaveformGraphic />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Short Vertical Flow Pulse into Review Gate */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 720 34"
                  fill="none"
                  className="block h-[28px] w-full sm:h-[34px]"
                >
                  <path d="M 360 0 L 360 34" stroke="#cbd5e1" strokeWidth="1.5" />
                  <path d="M 360 0 L 360 34" stroke="#005eb8" strokeWidth="2" className="animate-dash-flow" />
                  {!reduceMotion && (
                    <circle r="3.5" fill="#005eb8">
                      <animateMotion dur="1.4s" repeatCount="indefinite" path="M 360 0 L 360 34" />
                    </circle>
                  )}
                </svg>

                {/* Clinician Review Checkpoint Pill */}
                <div className="flex justify-center">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-[#005eb8] bg-white px-5 py-2">
                    <ShieldCheck className="h-4 w-4 text-[#005eb8]" strokeWidth={ICON_STROKE} />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#051d54]">
                      Clinician Review
                    </span>
                  </div>
                </div>

                {/* Diverging Animated Action Paths */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 720 72"
                  fill="none"
                  preserveAspectRatio="none"
                  className="block h-[56px] w-full sm:h-[72px]"
                >
                  {outPaths.map((d, i) => (
                    <g key={i}>
                      <path
                        d={d}
                        stroke="#cbd5e1"
                        strokeWidth="1.5"
                      />
                      <path
                        d={d}
                        stroke="#005eb8"
                        strokeWidth="1.75"
                        strokeOpacity="0.65"
                        className="animate-dash-flow"
                      />
                      {!reduceMotion && (
                        <circle r="4" fill="#1e7ee0">
                          <animateMotion
                            dur={`${2.1 + i * 0.3}s`}
                            repeatCount="indefinite"
                            begin={`${0.3 + i * 0.4}s`}
                            path={d}
                          />
                        </circle>
                      )}
                    </g>
                  ))}
                </svg>

                {/* TIER 03 · Output Nodes */}
                <div
                  onMouseEnter={() => setHoveredStage('action')}
                  onMouseLeave={() => setHoveredStage(null)}
                >
                  <div className="grid grid-cols-3 gap-3 sm:gap-5">
                    {outputNodes.map((node, idx) => {
                      const Icon = node.icon;
                      return (
                        <div
                          key={node.label}
                          className={`flex flex-col items-center justify-center rounded-[12px] border bg-white px-3 py-5 text-center sm:px-5 sm:py-6 ${cardBorder('action', 'border-[#dbeafe]')}`}
                        >
                          <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f8ff] text-[#005eb8]">
                            {!reduceMotion && (
                              <span
                                aria-hidden="true"
                                className="animate-pulse-ring absolute inset-0 rounded-full border border-[#68b2fc]/50"
                                style={{ animationDelay: `${0.5 + idx * 0.7}s` }}
                              />
                            )}
                            <Icon className="h-[19px] w-[19px]" strokeWidth={ICON_STROKE} />
                          </div>
                          <span className="mt-3 font-display text-[13.5px] font-semibold text-[#051d54] sm:text-[15px]">
                            {node.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Concise Six-Module Benefit Cards */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {moduleCards.map((mod) => (
            <MinimalFeatureCard
              key={mod.id}
              icon={platformIcons[mod.id]}
              title={mod.name}
              description={mod.summary}
              to={`/platform/${mod.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
