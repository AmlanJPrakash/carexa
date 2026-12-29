import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimatedContent from './AnimatedContent';
import { ScrollBlurText } from './ScrollBlurText';
import { ICON_STROKE } from './icons';

interface OrgCard {
  num: string;
  tag: string;
  title: string;
  summary: string;
  img: string;
  to: string;
}

const organizations: OrgCard[] = [
  {
    num: '01',
    tag: 'Enterprise',
    title: 'Enterprise Health Systems',
    summary: 'Unify remote telemetry, escalations, and discharge follow-up across multi-hospital networks.',
    img: '/assets/org-health-systems-v2.jpg',
    to: '/solutions/health-systems',
  },
  {
    num: '02',
    tag: 'Post-Acute',
    title: 'Post-Acute & Residential Facilities',
    summary: 'Support residents and skilled nursing staff with calm, structured daily monitoring.',
    img: '/assets/org-post-acute-v2.jpg',
    to: '/solutions/skilled-nursing',
  },
  {
    num: '03',
    tag: 'Ambulatory',
    title: 'Clinics & Outpatient Practices',
    summary: 'Keep chronic care moving between office visits without expanding manual nursing queues.',
    img: '/assets/org-outpatient-v2.jpg',
    to: '/solutions/physician-groups',
  },
  {
    num: '04',
    tag: 'Value-Based',
    title: 'Population Health & ACOs',
    summary: 'Surface rising risk early across attributed panels with auditable documentation.',
    img: '/assets/org-aco-v2.jpg',
    to: '/solutions/value-based-care',
  },
  {
    num: '05',
    tag: 'Virtual',
    title: 'Distributed & Digital Clinics',
    summary: 'Coordinate remote clinicians, devices, and patient outreach inside one shared view.',
    img: '/assets/org-virtual-care-v2.jpg',
    to: '/solutions/virtual-care',
  },
  {
    num: '06',
    tag: 'Pharmacy',
    title: 'Pharmacy Chronic Care Management',
    summary: 'Pair medication adherence reviews with real-time home biometric context.',
    img: '/assets/org-pharmacy.png',
    to: '/programs/ccm',
  },
];

function FeatureOverlayCard({ org, className = '' }: { org: OrgCard; className?: string }) {
  return (
    <Link
      to={org.to}
      className={`group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[12px] border border-[#cbd5e1] bg-[#031538] sm:min-h-[380px] ${className}`}
    >
      <img
        src={org.img}
        alt={org.title}
        className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#020c26]/92 via-[#031538]/42 to-transparent"
      />
      <div className="relative z-10 p-7 text-white sm:p-9">
        <div className="flex items-end justify-between gap-4">
          <div className="max-w-[460px]">
            <h3 className="font-display text-[24px] font-light leading-[1.15] tracking-[-0.025em] text-white sm:text-[30px]">
              {org.title}
            </h3>
            <p className="mt-2 text-[14.5px] font-light leading-[1.58] text-white/82">
              {org.summary}
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-[#68b2fc] group-hover:bg-[#005eb8]">
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={ICON_STROKE}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function EditorialVerticalCard({ org, className = '' }: { org: OrgCard; className?: string }) {
  return (
    <Link
      to={org.to}
      className={`group flex flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors duration-300 hover:border-[#005eb8] ${className}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2f6fb]">
        <img
          src={org.img}
          alt={org.title}
          className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
            {org.num} · {org.tag}
          </p>
          <h3 className="mt-2 font-display text-[20px] font-semibold leading-[1.24] tracking-[-0.02em] text-[#051d54] sm:text-[22px]">
            {org.title}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#475569]">
            {org.summary}
          </p>
        </div>
        <div className="mt-5 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8]">
          <span>Learn more</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={ICON_STROKE}
          />
        </div>
      </div>
    </Link>
  );
}

function HorizontalSplitCard({ org, className = '' }: { org: OrgCard; className?: string }) {
  return (
    <Link
      to={org.to}
      className={`group grid grid-cols-1 overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] transition-colors duration-300 hover:border-[#005eb8] sm:grid-cols-12 ${className}`}
    >
      <div className="relative min-h-[240px] overflow-hidden bg-[#eef3f9] sm:col-span-7 sm:min-h-[340px]">
        <img
          src={org.img}
          alt={org.title}
          className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-between p-6 sm:col-span-5 sm:p-8">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
            {org.num} · {org.tag}
          </p>
          <h3 className="mt-2.5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#051d54] sm:text-[24px]">
            {org.title}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.62] text-[#475569]">
            {org.summary}
          </p>
        </div>
        <div className="mt-6 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8]">
          <span>Learn more</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={ICON_STROKE}
          />
        </div>
      </div>
    </Link>
  );
}

export function OrganizationsWeSupport() {
  const [healthSystems, postAcute, outpatient, aco, virtualCare, pharmacy] = organizations;

  return (
    <section
      id="solutions"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      {/* Asymmetric Section Header */}
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <ScrollBlurText blur={10} y={24} className="lg:col-span-7">
          <h2 className="font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[50px]">
            For care{' '}
            <span className="text-[#005eb8]">between encounters.</span>
          </h2>
        </ScrollBlurText>
        <p className="max-w-[380px] text-[15.5px] leading-[1.68] text-[#475569] lg:col-span-5 lg:justify-self-end lg:text-right">
          Built to adapt across ambulatory practices, post-acute communities, virtual clinics, and multi-site networks.
        </p>
      </div>

      {/* Asymmetric 3-Row Editorial Bento (7/5 → 5/7 → 7/5) */}
      <div className="mt-12 space-y-5 sm:mt-14 lg:space-y-6">
        {/* Row 1: 7 / 5 */}
        <AnimatedContent
          distance={28}
          duration={0.85}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6"
        >
          <FeatureOverlayCard org={healthSystems} className="lg:col-span-7" />
          <EditorialVerticalCard org={postAcute} className="lg:col-span-5" />
        </AnimatedContent>

        {/* Row 2: 5 / 7 */}
        <AnimatedContent
          distance={28}
          duration={0.85}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6"
        >
          <EditorialVerticalCard org={outpatient} className="lg:col-span-5" />
          <HorizontalSplitCard org={aco} className="lg:col-span-7" />
        </AnimatedContent>

        {/* Row 3: 7 / 5 */}
        <AnimatedContent
          distance={28}
          duration={0.85}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6"
        >
          <FeatureOverlayCard org={virtualCare} className="lg:col-span-7" />
          <EditorialVerticalCard org={pharmacy} className="lg:col-span-5" />
        </AnimatedContent>
      </div>
    </section>
  );
}
