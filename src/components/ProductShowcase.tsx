import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Check, Activity, MessageSquare, Phone, Video, ShieldCheck, Cpu } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ICON_STROKE, type PlatformModuleId } from './icons';

gsap.registerPlugin(ScrollTrigger);

interface SignalFile {
  id: PlatformModuleId;
  num: string;
  label: string;
  headline: string;
  input: string;
  output: string;
}

const signalFiles: SignalFile[] = [
  {
    id: 'monitor',
    num: '01',
    label: 'Carexa Monitor',
    headline: 'Prioritized readings, not portals',
    input: 'BP · Glucose · SpO2 · Weight',
    output: 'Exception-first queue & trends',
  },
  {
    id: 'flow',
    num: '02',
    label: 'Carexa Flow',
    headline: 'Route alerts with SLA clarity',
    input: 'Exceptions · Tasks · Handoffs',
    output: 'Owned, role-based worklists',
  },
  {
    id: 'engage',
    num: '03',
    label: 'Carexa Engage',
    headline: 'Keep patients responding',
    input: 'SMS · Check-ins · Caregivers',
    output: 'Continuous two-way outreach',
  },
  {
    id: 'copilot',
    num: '04',
    label: 'Carexa Copilot',
    headline: 'Clinician-verified drafts',
    input: 'Vitals · Logs · Prior notes',
    output: 'Source-linked SOAP note drafts',
  },
  {
    id: 'predict',
    num: '05',
    label: 'Carexa Predict',
    headline: 'Spot gradual drift early',
    input: 'Rolling baselines & adherence',
    output: 'Transparent priority signals',
  },
  {
    id: 'connect',
    num: '06',
    label: 'Carexa Connect',
    headline: 'Synced with your EHR',
    input: 'Devices · FHIR · APIs',
    output: 'Bi-directional system sync',
  },
];

function ModuleGraphic({ id }: { id: PlatformModuleId }) {
  return (
    <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-[#f7faff] px-6 sm:h-[240px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {id === 'monitor' && (
        <div className="relative z-10 flex w-full max-w-[440px] flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#005eb8] text-white">
                <Activity className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#051d54]">
                Longitudinal trend
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {['7D', '30D', '90D'].map((t, i) => (
                <span
                  key={t}
                  className={`rounded-[4px] px-2 py-0.5 font-mono text-[9.5px] font-semibold ${
                    i === 1 ? 'bg-[#005eb8] text-white' : 'bg-white text-[#64748b] border border-[#e2e8f0]'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 420 120" className="h-[116px] w-full" fill="none">
            <defs>
              <linearGradient id="mon-fill" x1="0" y1="0" x2="0" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#005eb8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#005eb8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="0" y="20" width="420" height="32" rx="4" fill="#005eb8" fillOpacity="0.05" />
            <line x1="0" y1="52" x2="420" y2="52" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="0" y1="104" x2="420" y2="104" stroke="#cbd5e1" strokeWidth="1" />
            <path
              d="M 8 88 C 56 84, 84 62, 134 68 C 184 74, 212 38, 266 44 C 316 50, 356 26, 404 20 L 404 104 L 8 104 Z"
              fill="url(#mon-fill)"
            />
            <path
              d="M 8 88 C 56 84, 84 62, 134 68 C 184 74, 212 38, 266 44 C 316 50, 356 26, 404 20"
              stroke="#005eb8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="134" cy="68" r="4.5" fill="#fff" stroke="#005eb8" strokeWidth="2.25" />
            <circle cx="266" cy="44" r="4.5" fill="#fff" stroke="#005eb8" strokeWidth="2.25" />
            <circle cx="404" cy="20" r="10" fill="#005eb8" fillOpacity="0.18" className="animate-pulse-ring" />
            <circle cx="404" cy="20" r="5" fill="#005eb8" />
          </svg>

          <div className="flex items-center justify-center gap-2.5">
            {['BP', 'SpO2', 'Glucose', 'Weight'].map((m) => (
              <span
                key={m}
                className="rounded-full border border-[#dbeafe] bg-white px-3 py-0.5 font-mono text-[10px] font-medium text-[#051d54]"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      )}

      {id === 'flow' && (
        <div className="relative z-10 w-full max-w-[440px]">
          <div className="grid grid-cols-3 items-center gap-3">
            {[
              { num: '01', label: 'Exception', sub: 'Threshold flag' },
              { num: '02', label: 'Triage Queue', sub: 'Role-routed', active: true },
              { num: '03', label: 'Action', sub: 'SLA tracked' },
            ].map((step) => (
              <div
                key={step.num}
                className={`relative rounded-[8px] border p-4 text-center ${
                  step.active
                    ? 'carexa-royal-gradient border-[#0a3586] text-white'
                    : 'border-[#dbeafe] bg-white text-[#051d54]'
                }`}
              >
                <span className={`font-mono text-[10px] ${step.active ? 'text-[#93c5fd]' : 'text-[#005eb8]'}`}>
                  {step.num}
                </span>
                <p className="mt-1 font-display text-[13.5px] font-semibold">{step.label}</p>
                <p className={`mt-0.5 text-[11px] ${step.active ? 'text-white/75' : 'text-[#64748b]'}`}>
                  {step.sub}
                </p>
              </div>
            ))}
          </div>

          <svg viewBox="0 0 420 26" className="mt-4 h-[26px] w-full" fill="none">
            <line x1="68" y1="13" x2="352" y2="13" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="68" y1="13" x2="352" y2="13" stroke="#005eb8" strokeWidth="2" className="animate-dash-flow" />
            <circle cx="68" cy="13" r="4" fill="#005eb8" />
            <circle cx="210" cy="13" r="5" fill="#005eb8" />
            <circle cx="352" cy="13" r="4" fill="#005eb8" />
            <circle r="3.5" fill="#68b2fc">
              <animateMotion dur="2.4s" repeatCount="indefinite" path="M 68 13 L 352 13" />
            </circle>
          </svg>
        </div>
      )}

      {id === 'engage' && (
        <div className="relative z-10 flex w-full max-w-[390px] flex-col gap-3">
          <div className="flex w-[76%] items-start gap-2.5 self-start rounded-[8px] border border-[#dbeafe] bg-white px-4 py-3">
            <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#68b2fc]" />
            <div className="flex-1 space-y-2">
              <div className="h-2 w-[82%] rounded-full bg-[#cbd5e1]" />
              <div className="h-2 w-[54%] rounded-full bg-[#e2e8f0]" />
            </div>
          </div>
          <div className="flex w-[72%] items-center justify-between gap-3 self-end rounded-[8px] bg-[#005eb8] px-4 py-3">
            <div className="flex-1 space-y-2">
              <div className="h-2 w-[78%] rounded-full bg-white/85" />
              <div className="h-2 w-[45%] rounded-full bg-white/45" />
            </div>
            <Check className="h-4 w-4 shrink-0 text-[#b9dcff]" strokeWidth={2.5} />
          </div>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5 rounded-full border border-[#dbeafe] bg-white px-3 py-1">
              <span className="animate-dot-wave h-1.5 w-1.5 rounded-full bg-[#005eb8]" />
              <span className="animate-dot-wave h-1.5 w-1.5 rounded-full bg-[#68b2fc]" style={{ animationDelay: '0.25s' }} />
              <span className="animate-dot-wave h-1.5 w-1.5 rounded-full bg-[#bfdbfe]" style={{ animationDelay: '0.5s' }} />
            </div>
            <div className="flex items-center gap-2 text-[#005eb8]">
              {[MessageSquare, Phone, Video].map((I, i) => (
                <span key={i} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#dbeafe] bg-white">
                  <I className="h-3.5 w-3.5" strokeWidth={ICON_STROKE} />
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {id === 'copilot' && (
        <div className="relative z-10 flex w-full max-w-[440px] items-center justify-between gap-3">
          <div className="w-[42%] rounded-[8px] border border-[#e2e8f0] bg-white p-4">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#94a3b8]">
              Sources
            </span>
            <div className="mt-3 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005eb8]" />
                <div className="h-2 flex-1 rounded-full bg-[#e2e8f0]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#68b2fc]" />
                <div className="h-2 w-[78%] rounded-full bg-[#e2e8f0]" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005eb8]" />
                <div className="h-2 w-[62%] rounded-full bg-[#e2e8f0]" />
              </div>
            </div>
          </div>

          <svg viewBox="0 0 46 20" className="h-5 w-10 shrink-0" fill="none">
            <path d="M 0 10 L 42 10" stroke="#005eb8" strokeWidth="1.75" className="animate-dash-flow" />
            <circle r="3" fill="#005eb8">
              <animateMotion dur="1.6s" repeatCount="indefinite" path="M 0 10 L 42 10" />
            </circle>
          </svg>

          <div className="w-[48%] rounded-[8px] border border-dashed border-[#005eb8] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-[#005eb8]">
                SOAP Draft
              </span>
              <ShieldCheck className="h-4 w-4 text-[#005eb8]" strokeWidth={ICON_STROKE} />
            </div>
            <div className="mt-3 space-y-2.5">
              <div className="h-2 w-full rounded-full bg-[#dbeafe]" />
              <div className="h-2 w-[88%] rounded-full bg-[#005eb8]/25" />
              <div className="h-2 w-[70%] rounded-full bg-[#e2e8f0]" />
            </div>
          </div>
        </div>
      )}

      {id === 'predict' && (
        <svg viewBox="0 0 420 150" className="relative z-10 h-[150px] w-full max-w-[440px]" fill="none">
          <defs>
            <linearGradient id="pred-area" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#005eb8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#005eb8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="278" y="18" width="124" height="106" rx="8" fill="#005eb8" fillOpacity="0.06" stroke="#68b2fc" strokeDasharray="4 4" strokeWidth="1" />
          <text x="340" y="34" textAnchor="middle" fill="#005eb8" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            REVIEW WINDOW
          </text>
          <line x1="16" y1="100" x2="402" y2="100" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.25" />
          <line x1="16" y1="124" x2="402" y2="124" stroke="#cbd5e1" strokeWidth="1" />
          <path
            d="M 16 102 C 92 100, 152 96, 214 82 C 268 70, 316 54, 386 44 L 386 124 L 16 124 Z"
            fill="url(#pred-area)"
          />
          <path
            d="M 16 102 C 92 100, 152 96, 214 82 C 268 70, 316 54, 386 44"
            stroke="#005eb8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line x1="338" y1="49" x2="338" y2="124" stroke="#005eb8" strokeDasharray="3 3" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="338" cy="51" r="11" fill="#005eb8" fillOpacity="0.18" className="animate-pulse-ring" />
          <circle cx="338" cy="51" r="5.5" fill="#005eb8" />
        </svg>
      )}

      {id === 'connect' && (
        <div className="relative z-10 w-full max-w-[440px]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col gap-2.5">
              {['Devices', 'Labs'].map((src) => (
                <div
                  key={src}
                  className="flex h-11 w-24 items-center justify-center rounded-[8px] border border-[#dbeafe] bg-white font-mono text-[11px] font-semibold text-[#051d54]"
                >
                  {src}
                </div>
              ))}
            </div>

            <svg viewBox="0 0 90 80" className="h-20 w-20 shrink-0" fill="none">
              <path d="M 0 18 C 44 18, 46 40, 90 40" stroke="#005eb8" strokeWidth="1.75" className="animate-dash-flow" />
              <path d="M 0 62 C 44 62, 46 40, 90 40" stroke="#005eb8" strokeWidth="1.75" className="animate-dash-flow" />
              <circle r="3.5" fill="#005eb8">
                <animateMotion dur="2s" repeatCount="indefinite" path="M 0 18 C 44 18, 46 40, 90 40" />
              </circle>
              <circle r="3.5" fill="#68b2fc">
                <animateMotion dur="2.2s" repeatCount="indefinite" begin="0.5s" path="M 0 62 C 44 62, 46 40, 90 40" />
              </circle>
            </svg>

            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#005eb8] text-white">
              <span aria-hidden="true" className="animate-pulse-ring absolute -inset-1.5 rounded-full border border-[#005eb8]/35" />
              <Cpu className="h-6 w-6" strokeWidth={ICON_STROKE} />
            </div>

            <svg viewBox="0 0 90 24" className="h-6 w-20 shrink-0" fill="none">
              <path d="M 0 12 L 90 12" stroke="#005eb8" strokeWidth="1.75" className="animate-dash-flow-reverse" />
              <circle r="3.5" fill="#005eb8">
                <animateMotion dur="1.8s" repeatCount="indefinite" path="M 0 12 L 90 12" />
              </circle>
            </svg>

            <div className="flex h-12 w-24 items-center justify-center rounded-[8px] border border-[#005eb8] bg-white font-mono text-[11px] font-semibold text-[#005eb8]">
              EHR
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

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
      {/* Minimal Section Title */}
      <div className="mb-12 sm:mb-14">
        <h2 className="font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[48px] lg:text-[52px]">
          One workspace,{' '}
          <span className="text-[#005eb8]">six signals.</span>
        </h2>
      </div>

      {/* Asymmetric 4 / 8 Graphic-First Filing Drawer */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Compact Stacked Signal Tabs */}
        <div
          role="tablist"
          aria-label="Carexa signal files"
          className="flex flex-col lg:col-span-4"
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
                className={`group relative flex flex-1 items-center justify-between gap-3 rounded-t-[12px] border px-5 py-4 text-left transition-colors duration-200 last:rounded-b-[8px] ${
                  idx > 0 ? '-mt-2' : ''
                } ${
                  isActive
                    ? 'translate-x-1.5 border-[#005eb8] bg-[#005eb8] text-white sm:translate-x-2.5'
                    : 'border-[#e2e8f0] bg-white text-[#051d54] hover:border-[#94a3b8]'
                }`}
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span
                    className={`font-mono text-[11.5px] font-semibold ${
                      isActive ? 'text-[#b9dcff]' : 'text-[#005eb8]'
                    }`}
                  >
                    {file.num}
                  </span>
                  <span className="truncate font-display text-[15px] font-semibold">
                    {file.label}
                  </span>
                </div>
                <ArrowRight
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#94a3b8] group-hover:text-[#005eb8]'
                  }`}
                  strokeWidth={ICON_STROKE}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Clean Graphic Card (no protruding top-left tab, borderless Input/Output) */}
        <div className="flex flex-col lg:col-span-8">
          <div
            key={current.id}
            className="animate-panel-enter flex flex-1 flex-col justify-between rounded-[12px] border border-[#e2e8f0] bg-white p-7 sm:p-10"
          >
            <h3 className="font-display text-[28px] font-light leading-[1.12] tracking-[-0.025em] text-[#051d54] sm:text-[36px]">
              {current.headline}
            </h3>

            {/* Live Graphic Preview */}
            <div className="my-7">
              <ModuleGraphic id={current.id} />
            </div>

            {/* Clean Open Input -> Output Row (no boxes) */}
            <div className="grid grid-cols-1 gap-5 border-t border-[#f1f5f9] pt-5 sm:grid-cols-2 sm:gap-8">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#94a3b8]">
                  Input
                </span>
                <span className="mt-1 block font-display text-[14.5px] font-medium text-[#051d54]">
                  {current.input}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#005eb8]">
                  Output
                </span>
                <span className="mt-1 block font-display text-[14.5px] font-medium text-[#051d54]">
                  {current.output}
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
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
      <div className="mt-24 lg:mt-28">
        <div
          ref={walkthroughRef}
          className="group relative overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-[#031538]"
        >
          <div className="relative grid min-h-[420px] w-full grid-cols-1 items-end lg:min-h-[480px] lg:grid-cols-12">
            <img
              ref={walkthroughImgRef}
              src="/assets/walkthrough-studio.jpg"
              alt="Clinician reviewing continuous patient trend curves in a serene modern care studio"
              className="absolute inset-0 h-full w-full object-cover object-right-top transition-transform duration-700 will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#020c26]/95 via-[#031538]/76 to-[#031538]/12"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#020c26]/80 via-transparent to-transparent lg:hidden"
            />

            <div className="relative z-10 flex flex-col justify-between p-8 text-white sm:p-12 lg:col-span-6 lg:py-14 lg:pl-14 lg:pr-8">
              <div className="max-w-[420px]">
                <h3 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px]">
                  See Carexa{' '}
                  <span className="text-[#8ac4ff]">in motion.</span>
                </h3>
                <div className="mt-8">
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
      </div>
    </section>
  );
}
