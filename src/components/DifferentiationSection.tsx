import { Check, Minus } from 'lucide-react';
import { ICON_STROKE } from './icons';

const comparisons = [
  {
    num: '01',
    criterion: 'Scope',
    pointRpm: 'Vitals only',
    carexa: 'RPM · CCM · PCM unified',
  },
  {
    num: '02',
    criterion: 'Context',
    pointRpm: 'Split readings',
    carexa: 'One continuous timeline',
  },
  {
    num: '03',
    criterion: 'AI & safety',
    pointRpm: 'Manual charting',
    carexa: 'Clinician-verified drafts',
  },
  {
    num: '04',
    criterion: 'Coordination',
    pointRpm: 'Spreadsheets',
    carexa: 'Role-based SLA queues',
  },
  {
    num: '05',
    criterion: 'Governance',
    pointRpm: 'Isolated logins',
    carexa: 'EHR sync & audit logs',
  },
];

export function DifferentiationSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
      {/* Asymmetric 4 / 8 Graphic-First Comparison */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="font-display text-[36px] font-light leading-[1.04] tracking-[-0.03em] text-[#051d54] sm:text-[46px] lg:text-[48px]">
            An intelligence layer,{' '}
            <span className="block text-[#005eb8]">not a point portal.</span>
          </h2>
        </div>

        <div className="lg:col-span-8">
          <div className="mb-3 hidden grid-cols-12 gap-4 px-2 sm:grid">
            <span className="col-span-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              Area
            </span>
            <span className="col-span-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              Point RPM
            </span>
            <span className="col-span-5 pl-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
              Carexa
            </span>
          </div>

          <div className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
            {comparisons.map((row) => (
              <div
                key={row.criterion}
                className="grid grid-cols-1 items-center gap-3 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <div className="flex items-baseline gap-2.5 sm:col-span-3 sm:px-2">
                  <span className="font-mono text-[11px] font-semibold text-[#005eb8]">
                    {row.num}
                  </span>
                  <span className="font-display text-[15px] font-semibold text-[#051d54]">
                    {row.criterion}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[14px] text-[#64748b] sm:col-span-4 sm:px-2">
                  <Minus className="h-3.5 w-3.5 shrink-0 text-[#94a3b8]" strokeWidth={ICON_STROKE} />
                  <span>{row.pointRpm}</span>
                </div>

                <div className="rounded-[8px] border border-[#dbeafe] bg-[#f4f8ff] px-4 py-2.5 sm:col-span-5">
                  <div className="flex items-center gap-2.5 text-[14px] font-medium text-[#051d54]">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#005eb8]"
                      strokeWidth={2.25}
                    />
                    <span>{row.carexa}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
