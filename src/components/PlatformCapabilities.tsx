import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedContent from './AnimatedContent';
import { ScrollBlurText } from './ScrollBlurText';
import { ICON_STROKE, platformIcons, type PlatformModuleId } from './icons';

const capabilities: {
  id: PlatformModuleId;
  title: string;
  eyebrow: string;
  description: string;
  span: string;
}[] = [
  {
    id: 'monitor',
    title: 'Carexa Monitor',
    eyebrow: '01 · Telemetry',
    description:
      'Unify connected vitals and symptoms so clinicians catch meaningful change without hopping across device portals.',
    span: 'lg:col-span-7',
  },
  {
    id: 'flow',
    title: 'Carexa Flow',
    eyebrow: '02 · Orchestration',
    description:
      'Automate triage and SLA routing so nothing slips between shifts, coordinators, or escalations.',
    span: 'lg:col-span-5',
  },
  {
    id: 'engage',
    title: 'Carexa Engage',
    eyebrow: '03 · Outreach',
    description:
      'Automate reminders and two-way check-ins so patients stay responsive with fewer manual phone calls.',
    span: 'lg:col-span-5',
  },
  {
    id: 'copilot',
    title: 'Carexa Copilot',
    eyebrow: '04 · Clinical AI',
    description:
      'Generate source-linked summaries and SOAP drafts so clinicians spend less time charting and more time deciding.',
    span: 'lg:col-span-7',
  },
  {
    id: 'predict',
    title: 'Carexa Predict',
    eyebrow: '05 · Risk Signals',
    description:
      'Flag gradual clinical drift early with configurable rules so teams intervene before acute events escalate.',
    span: 'lg:col-span-6',
  },
  {
    id: 'connect',
    title: 'Carexa Connect',
    eyebrow: '06 · Interoperability',
    description:
      'Sync devices, FHIR APIs, and EHR records so care teams work from one trusted clinical timeline.',
    span: 'lg:col-span-6',
  },
];

export function PlatformCapabilities() {
  const [activeId, setActiveId] = useState<PlatformModuleId>('monitor');

  return (
    <section
      id="platform"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <ScrollBlurText blur={10} y={24} className="max-w-[660px]">
          <h2 className="font-display text-[36px] font-light leading-[1.08] tracking-[-0.03em] text-[#0f172a] sm:text-[50px]">
            Built for care{' '}
            <span className="text-[#005eb8]">between visits.</span>
          </h2>
        </ScrollBlurText>
        <p className="max-w-[330px] text-[15px] leading-[1.7] text-[#475569]">
          Six modular capabilities tied to real outcomes.
        </p>
      </div>

      {/* Crisp Light 12-Col Bento Grid */}
      <AnimatedContent
        distance={32}
        duration={0.75}
        stagger={0.06}
        ease="expo.out"
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
      >
        {capabilities.map((cap) => {
          const isActive = activeId === cap.id;
          const Icon = platformIcons[cap.id];
          return (
            <Link
              key={cap.id}
              to={`/platform/${cap.id}`}
              onMouseEnter={() => setActiveId(cap.id)}
              className={`group flex min-h-[240px] flex-col justify-between rounded-[4px] border p-7 transition-colors duration-300 sm:p-8 ${cap.span} ${
                isActive
                  ? 'border-[#002d5e] bg-[#002d5e] text-white'
                  : 'border-[#dbeafe] bg-[#eff6ff]/80 text-[#0f172a] hover:border-[#aed5f2] hover:bg-[#deeefd]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-[46px] w-[46px] items-center justify-center rounded-[4px] transition ${
                    isActive
                      ? 'bg-white/12 text-[#75cdd6]'
                      : 'border border-[#dbeafe] bg-white text-[#005eb8]'
                  }`}
                >
                  <Icon className="h-[21px] w-[21px]" strokeWidth={ICON_STROKE} />
                </div>
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.12em] ${
                    isActive ? 'text-[#aed5f2]' : 'text-[#005eb8]'
                  }`}
                >
                  {cap.eyebrow}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <h3
                  className={`font-display text-[23px] font-semibold leading-[1.2] tracking-[-0.02em] ${
                    isActive ? 'text-white' : 'text-[#0f172a]'
                  }`}
                >
                  {cap.title}
                </h3>
                <p
                  className={`max-w-[460px] text-[15px] leading-[1.6] ${
                    isActive ? 'text-white/80' : 'text-[#475569]'
                  }`}
                >
                  {cap.description}
                </p>

                <div
                  className={`mt-3 inline-flex items-center gap-2 font-display text-[14px] font-semibold ${
                    isActive ? 'text-[#75cdd6]' : 'text-[#003e7e]'
                  }`}
                >
                  <span>Explore module</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={ICON_STROKE}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </AnimatedContent>
    </section>
  );
}
