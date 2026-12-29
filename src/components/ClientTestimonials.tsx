import { ScrollBlurText } from './ScrollBlurText';

const testimonials = [
  {
    quote:
      'Having device readings, outreach history, and open escalations in one prioritized queue gave our nurses a much calmer morning review instead of juggling four separate portals.',
    role: 'Director of Clinical Operations',
    setting: 'Multi-Site Outpatient Practice',
  },
  {
    quote:
      'Carexa let us start with remote monitoring and layer chronic care workflows on the same patient timeline without forcing staff to relearn another disconnected tool.',
    role: 'VP of Population Health',
    setting: 'Value-Based Care Organization',
  },
  {
    quote:
      'Every automated summary stays tied to the underlying readings and waits for clinician sign-off, which made adoption straightforward for both nursing leads and physicians.',
    role: 'Lead Care Coordinator',
    setting: 'Post-Acute & Transitional Care',
  },
  {
    quote:
      'Clear escalation routing and shift handoff context cut down repetitive follow-up calls so our care team focuses on patients who actually changed.',
    role: 'Nursing Manager',
    setting: 'Regional Health System',
  },
];

export function ClientTestimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="w-full overflow-hidden bg-gradient-to-b from-white via-[#f8fafc] to-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ScrollBlurText blur={10} y={24} className="max-w-[640px]">
            <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
              What care teams{' '}
              <span className="text-[#005eb8]">say.</span>
            </h2>
          </ScrollBlurText>

          <p className="max-w-[270px] text-[12.5px] leading-[1.5] text-[#64748b]">
            Illustrative perspectives — replace with approved customer quotes before launch.
          </p>
        </div>
      </div>

      {/* Minimal infinite auto-scrolling marquee (pauses on hover) */}
      <div
        className="marquee-wrapper relative mt-12 w-full overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <div className="animate-marquee flex gap-6 py-1">
          {loop.map((item, idx) => (
            <article
              key={`${item.role}-${idx}`}
              className="flex w-[320px] shrink-0 flex-col justify-between rounded-[8px] border border-[#e2e8f0] bg-white p-7 sm:w-[400px] sm:p-8"
            >
              <p className="font-display text-[16px] font-light leading-[1.6] tracking-[-0.01em] text-[#0f172a] sm:text-[17px]">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="mt-7 border-t border-[#f1f5f9] pt-4">
                <p className="font-display text-[14px] font-semibold text-[#051d54]">
                  {item.role}
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#64748b]">
                  {item.setting}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
