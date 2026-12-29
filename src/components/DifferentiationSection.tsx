import { Link } from 'react-router-dom';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { ScrollBlurText } from './ScrollBlurText';
import AnimatedContent from './AnimatedContent';
import { ICON_STROKE } from './icons';

const comparisons = [
  {
    num: '01',
    criterion: 'Scope beyond RPM',
    pointRpm: 'Single-purpose vitals portal only',
    carexa: 'Unified RPM, CCM, PCM, outreach & workflows',
  },
  {
    num: '02',
    criterion: 'Patient context',
    pointRpm: 'Readings separated from notes & calls',
    carexa: 'One continuous longitudinal timeline',
  },
  {
    num: '03',
    criterion: 'Clinical AI & safety',
    pointRpm: 'Unexplained alerts or manual charting',
    carexa: 'Source-linked drafts with mandatory clinician review',
  },
  {
    num: '04',
    criterion: 'Team coordination',
    pointRpm: 'Ad-hoc spreadsheets and email handoffs',
    carexa: 'Role-based worklists, SLAs & escalation routing',
  },
  {
    num: '05',
    criterion: 'EHR & governance',
    pointRpm: 'Isolated logins and limited audit trails',
    carexa: 'EHR-connected architecture with full activity logs',
  },
];

export function DifferentiationSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      {/* Asymmetric 4 / 8 Editorial Split */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Narrative Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <ScrollBlurText blur={10} y={24}>
            <h2 className="font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[46px] lg:text-[48px]">
              An intelligence layer,{' '}
              <span className="block text-[#005eb8]">not a point portal.</span>
            </h2>
            <p className="mt-5 max-w-[340px] text-[15.5px] leading-[1.7] text-[#475569]">
              Start with RPM and expand cleanly across programs — without migrating teams or stitching together separate portals.
            </p>
          </ScrollBlurText>

          <div className="mt-8 flex items-center gap-6 border-t border-[#e2e8f0] pt-6">
            <div>
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
                Compare
              </p>
              <p className="mt-1 font-display text-[14px] font-medium text-[#475569]">
                Point RPM vs. Carexa
              </p>
            </div>
            <Link
              to="/platform/monitor"
              className="group ml-auto inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
            >
              <span>Platform</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={ICON_STROKE}
              />
            </Link>
          </div>
        </div>

        {/* Right Open Editorial Comparison Rows (no boxed table chrome) */}
        <div className="lg:col-span-8">
          {/* Minimal column headers */}
          <div className="mb-3 hidden grid-cols-12 gap-4 px-2 sm:grid">
            <span className="col-span-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              Capability
            </span>
            <span className="col-span-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              Point RPM Vendors
            </span>
            <span className="col-span-5 pl-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
              Carexa Intelligence Layer
            </span>
          </div>

          <AnimatedContent
            distance={22}
            duration={0.75}
            stagger={0.07}
            blur={4}
            ease="expo.out"
            className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]"
          >
            {comparisons.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 items-center gap-3 py-5 sm:grid-cols-12 sm:gap-4 sm:py-5"
              >
                <div className="flex items-baseline gap-2.5 sm:col-span-3 sm:px-2">
                  <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                    {row.num}
                  </span>
                  <span className="font-display text-[15px] font-semibold leading-[1.3] text-[#051d54]">
                    {row.criterion}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[14px] leading-[1.5] text-[#64748b] sm:col-span-4 sm:px-2">
                  <Minus className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" strokeWidth={ICON_STROKE} />
                  <span>{row.pointRpm}</span>
                </div>

                <div className="rounded-[8px] border border-[#dbeafe] bg-[#f4f8ff] px-4 py-3 sm:col-span-5">
                  <div className="flex items-start gap-2.5 text-[14px] font-medium leading-[1.5] text-[#051d54]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#005eb8]"
                      strokeWidth={2.25}
                    />
                    <span>{row.carexa}</span>
                  </div>
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
