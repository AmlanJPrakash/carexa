import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { MinimalFeatureCard } from '../components/MinimalFeatureCard';
import { ICON_STROKE, platformIcons, type PlatformModuleId } from '../components/icons';

interface SolutionData {
  slug: string;
  title: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  heroObjectPosition?: string;
  contextHeading: string;
  contextParagraphs: string[];
  dashboardImg: string;
  growthTitle: string;
  growthHighlight: string;
  growthBody: string;
  growthImg: string;
  highlights: string[];
  modules: { id: PlatformModuleId; name: string; benefit: string }[];
  related: { label: string; to: string; img: string; imgClass?: string }[];
}

const allCards = {
  skilled: {
    label: 'Post-Acute & Residential Facilities',
    to: '/solutions/skilled-nursing',
    img: '/assets/org-post-acute-v2.jpg',
  },
  healthSystems: {
    label: 'Enterprise Health Systems',
    to: '/solutions/health-systems',
    img: '/assets/org-health-systems-v2.jpg',
  },
  valueBased: {
    label: 'Population Health & ACOs',
    to: '/solutions/value-based-care',
    img: '/assets/org-aco-v2.jpg',
  },
  virtualCare: {
    label: 'Distributed & Digital Clinics',
    to: '/solutions/virtual-care',
    img: '/assets/org-virtual-care-v2.jpg',
  },
  physicianGroups: {
    label: 'Clinics & Outpatient Practices',
    to: '/solutions/physician-groups',
    img: '/assets/org-outpatient-v2.jpg',
  },
};

const solutions: Record<string, SolutionData> = {
  'physician-groups': {
    slug: 'physician-groups',
    title: 'Physician Groups',
    heroTitle: 'Extend care',
    heroHighlight: 'between office visits',
    heroSubtitle:
      'Support RPM & longitudinal programs with patient enrollment, connected readings, outreach, telehealth, documentation, & focused care-team worklists.',
    heroObjectPosition: 'object-[54%_26%]',
    contextHeading: 'Keep clinic teams focused without adding portal fatigue.',
    contextParagraphs: [
      'Outpatient practices and physician groups frequently manage chronic populations across disconnected device dashboards, manual phone logs, spreadsheets, and separate EHR documentation screens.',
      'Carexa consolidates patient enrollment, home readings, outreach history, and structured documentation drafts into one continuous workspace — allowing medical assistants, care coordinators, and physicians to collaborate around a single patient timeline.',
    ],
    dashboardImg: '/assets/a6c35af70e73760d39296514fcce26b55156da0c.png',
    growthTitle: 'Launch remote monitoring and',
    growthHighlight: 'grow into longitudinal care',
    growthBody:
      "Begin with a targeted remote patient monitoring cohort and configure additional chronic-care workflows around your practice's patient populations without deploying separate tools for every condition.",
    growthImg: '/assets/org-outpatient-v2.jpg',
    highlights: [
      'Start with one chronic cohort and expand on the same timeline',
      'Role-based queues for MAs, nurses, and supervising physicians',
      'Clinician-reviewed documentation support tied to timestamps',
    ],
    modules: [
      { id: 'monitor', name: 'Monitor', benefit: 'See connected patient measurements and reported symptoms in one longitudinal view.' },
      { id: 'engage', name: 'Engage', benefit: 'Connect with patients through outreach, reminders, education and telehealth.' },
      { id: 'copilot', name: 'Copilot', benefit: 'Prepare clinical summaries and draft documentation for clinician review.' },
    ],
    related: [allCards.skilled, allCards.healthSystems, allCards.valueBased],
  },
  'skilled-nursing': {
    slug: 'skilled-nursing',
    title: 'Skilled Nursing & Post-Acute',
    heroTitle: 'Give frontline teams a',
    heroHighlight: 'connected operating view',
    heroSubtitle:
      'Coordinate resident monitoring, care plans, tasks, escalation, telehealth, and documentation across facilities and clinical partners.',
    heroObjectPosition: 'object-[54%_24%]',
    contextHeading: 'Coordinate resident transitions across every shift and partner.',
    contextParagraphs: [
      'Skilled nursing and residential care teams juggle shifting acuity, physician coverage, family communication, and compliance documentation across multiple facilities.',
      'Carexa provides a single operational view of readings, escalations, tasks, and encounter notes so frontline nurses and clinical partners stay aligned around each resident.',
    ],
    dashboardImg: '/assets/438b0b1ba3f28855fc062be21169af51cffdbef6.png',
    growthTitle: 'Standardize post-acute workflows',
    growthHighlight: 'across every facility',
    growthBody:
      'Deploy consistent escalation rules, telehealth coordination, and audit-ready documentation templates that scale smoothly from one building to an entire regional network.',
    growthImg: '/assets/org-post-acute-v2.jpg',
    highlights: [
      'Clear shift-to-shift handoff context across residential teams',
      'Configurable escalation routing to on-call clinicians',
      'Auditable activity trail across readings, outreach, and notes',
    ],
    modules: [
      { id: 'flow', name: 'Flow', benefit: 'Coordinate care plans, tasks, handoffs and escalation workflows.' },
      { id: 'monitor', name: 'Monitor', benefit: 'See connected patient measurements and reported symptoms in one longitudinal view.' },
      { id: 'copilot', name: 'Copilot', benefit: 'Prepare clinical summaries and draft documentation for clinician review.' },
    ],
    related: [allCards.valueBased, allCards.physicianGroups, allCards.virtualCare],
  },
  'health-systems': {
    slug: 'health-systems',
    title: 'Health Systems',
    heroTitle: 'Connect patient-generated data',
    heroHighlight: 'with enterprise workflows',
    heroSubtitle:
      'Create a more consistent layer for monitoring, coordination, engagement, and documentation across outpatient, post-discharge, and virtual-care programs.',
    heroObjectPosition: 'object-center',
    contextHeading: 'One continuous care layer across service lines.',
    contextParagraphs: [
      'Health systems often run separate RPM, post-discharge, and chronic-care pilots that create siloed vendor portals and inconsistent clinician experiences.',
      'Carexa unifies device telemetry, triage queues, outreach timelines, and structured documentation so enterprise teams operate from one governed platform alongside their EHR.',
    ],
    dashboardImg: '/assets/729a2adcdec0284f71172aac8ab57be08a52fc45.png',
    growthTitle: 'Expand from targeted pilots',
    growthHighlight: 'to enterprise operations',
    growthBody:
      'Launch high-impact cardiology, post-discharge, or ambulatory cohorts first, then extend shared workflows, governance, and reporting across additional departments.',
    growthImg: '/assets/org-health-systems-v2.jpg',
    highlights: [
      'Consistent governance and role-based access across departments',
      'Integration patterns designed to connect with existing EHRs',
      'Shared operating view for outpatient, transitional, and virtual teams',
    ],
    modules: [
      { id: 'connect', name: 'Connect', benefit: 'Connect supported devices and clinical systems to shared patient context.' },
      { id: 'flow', name: 'Flow', benefit: 'Coordinate care plans, tasks, handoffs and escalation workflows.' },
      { id: 'predict', name: 'Predict', benefit: 'Surface trends and configurable risk signals that may warrant clinical review.' },
    ],
    related: [allCards.skilled, allCards.virtualCare, allCards.valueBased],
  },
  'value-based-care': {
    slug: 'value-based-care',
    title: 'Value-Based Care',
    heroTitle: 'Support consistent',
    heroHighlight: 'population workflows',
    heroSubtitle:
      'Organize engagement, monitoring, follow-up, and risk-related signals so distributed teams can work from a shared operating view.',
    heroObjectPosition: 'object-[52%_28%]',
    contextHeading: 'Focus care management capacity where it matters most.',
    contextParagraphs: [
      'ACOs and risk-bearing organizations need timely visibility into patient stability, adherence gaps, and follow-up completion across thousands of lives.',
      'Carexa surfaces rising-risk signals, coordinates outreach across distributed coordinators, and maintains an auditable timeline of every intervention.',
    ],
    dashboardImg: '/assets/0b3186ccaf3d834f115b8e86fc26993827d1fd36.png',
    growthTitle: 'Align monitoring, outreach,',
    growthHighlight: 'and quality outcomes',
    growthBody:
      'Bring together RPM, CCM, and PCM cohorts into one operational framework so your teams close care gaps proactively without duplicating manual tracking.',
    growthImg: '/assets/org-aco-v2.jpg',
    highlights: [
      'Unify RPM, CCM, and PCM populations inside one queue',
      'Configurable trend signals governed by clinical leadership',
      'Structured outreach logs to support program documentation',
    ],
    modules: [
      { id: 'predict', name: 'Predict', benefit: 'Surface trends and configurable risk signals that may warrant clinical review.' },
      { id: 'engage', name: 'Engage', benefit: 'Connect with patients through outreach, reminders, education and telehealth.' },
      { id: 'flow', name: 'Flow', benefit: 'Coordinate care plans, tasks, handoffs and escalation workflows.' },
    ],
    related: [allCards.healthSystems, allCards.physicianGroups, allCards.virtualCare],
  },
  'virtual-care': {
    slug: 'virtual-care',
    title: 'Virtual Care',
    heroTitle: 'Coordinate work across a',
    heroHighlight: 'distributed care model',
    heroSubtitle:
      'Prioritize patients, manage outreach, support virtual encounters, and preserve an auditable timeline from one workspace.',
    heroObjectPosition: 'object-[54%_26%]',
    contextHeading: 'Run high-volume digital clinics without losing clinical context.',
    contextParagraphs: [
      'Remote and hybrid care teams rely on rapid handoffs between intake specialists, nurses, and clinicians working across time zones.',
      'Carexa keeps vitals, messaging, escalation status, and draft documentation together so distributed teams can move faster with confidence.',
    ],
    dashboardImg: '/assets/99e5cee1e975534adcacfcc3d711aecfc6b80138.png',
    growthTitle: 'Scale patient capacity',
    growthHighlight: 'without scaling chaos',
    growthBody:
      'Automate routine check-ins and threshold routing so clinicians spend their time delivering care instead of piecing together patient histories.',
    growthImg: '/assets/org-virtual-care-v2.jpg',
    highlights: [
      'Fast handoffs across distributed nurses, intake, and providers',
      'Two-way reminders and check-ins recorded on the timeline',
      'Structured encounter drafts awaiting clinician sign-off',
    ],
    modules: [
      { id: 'engage', name: 'Engage', benefit: 'Connect with patients through outreach, reminders, education and telehealth.' },
      { id: 'copilot', name: 'Copilot', benefit: 'Prepare clinical summaries and draft documentation for clinician review.' },
      { id: 'connect', name: 'Connect', benefit: 'Connect supported devices and clinical systems to shared patient context.' },
    ],
    related: [allCards.valueBased, allCards.physicianGroups, allCards.healthSystems],
  },
};

interface SolutionPageProps {
  onBookDemo: () => void;
}

export function SolutionPage({ onBookDemo }: SolutionPageProps) {
  const { vertical } = useParams<{ vertical: string }>();
  const data = vertical ? solutions[vertical] : undefined;

  if (!data) {
    return <Navigate to="/solutions/physician-groups" replace />;
  }

  return (
    <div className="bg-white text-[#0f172a]">
      {/* Asymmetric Full-Bleed Royal-Blue Hero (~80% viewport) with seamless right-edge blend */}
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
            src={data.growthImg}
            alt={`${data.title} continuous care`}
            className={`h-full w-full object-cover saturate-[0.92] contrast-[1.04] ${data.heroObjectPosition ?? 'object-center'}`}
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
              {data.heroTitle}{' '}
              <span className="block text-[#8ac4ff]">{data.heroHighlight}</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              {data.heroSubtitle}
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
                  src={data.growthImg}
                  alt={`${data.title} continuous care`}
                  className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Asymmetric 5 / 7 Shared Patient Context */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-16">
          <ScrollBlurText blur={10} y={24} className="lg:col-span-5">
            <h2 className="font-display text-[32px] font-light leading-[1.1] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
              {data.contextHeading}
            </h2>
          </ScrollBlurText>
          <div className="space-y-4 text-[16px] leading-[1.7] text-[#475569] lg:col-span-7">
            {data.contextParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <AnimatedContent distance={28} duration={0.85} blur={4} ease="expo.out" className="mt-12">
          <div className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f7faff]">
            <img
              src={data.dashboardImg}
              alt={`${data.title} Carexa workflow`}
              className="h-auto max-h-[540px] w-full object-cover"
            />
          </div>
        </AnimatedContent>
      </section>

      {/* Sticky 4 / 8 Practical Capabilities & Connected Modules */}
      <section className="w-full bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <ScrollBlurText blur={10} y={20}>
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[40px]">
                  Built for <span className="block text-[#005eb8]">{data.title}.</span>
                </h2>
              </ScrollBlurText>
              <ul className="mt-7 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-[14.5px] font-medium text-[#051d54]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#005eb8]" strokeWidth={2.25} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <AnimatedContent
              distance={24}
              duration={0.8}
              stagger={0.08}
              blur={4}
              ease="expo.out"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
            >
              {data.modules.map((mod, i) => (
                <div key={mod.id} className={i === 2 ? 'sm:col-span-2' : ''}>
                  <MinimalFeatureCard
                    icon={platformIcons[mod.id]}
                    title={`Carexa ${mod.name}`}
                    description={mod.benefit}
                    to={`/platform/${mod.id}`}
                  />
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Asymmetric 5 / 7 Launch & Grow */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={22}>
              <h2 className="font-display text-[32px] font-light leading-[1.1] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                {data.growthTitle}{' '}
                <span className="block text-[#005eb8]">{data.growthHighlight}</span>
              </h2>
            </ScrollBlurText>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
              {data.growthBody}
            </p>
          </div>
          <AnimatedContent
            distance={28}
            duration={0.85}
            blur={5}
            ease="expo.out"
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f2f6fb]">
              <img
                src={data.growthImg}
                alt={`${data.title} continuous care`}
                className="aspect-[16/10] w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
              />
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Explore Other Care Settings */}
      <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-8 sm:px-8 lg:px-10 lg:pb-16">
        <ScrollBlurText blur={10} y={20}>
          <h3 className="font-display text-[28px] font-light tracking-[-0.025em] text-[#051d54] sm:text-[36px]">
            Explore other <span className="text-[#005eb8]">care settings.</span>
          </h3>
        </ScrollBlurText>
        <AnimatedContent
          distance={24}
          duration={0.8}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3"
        >
          {data.related.map((card) => (
            <Link
              key={card.to}
              to={card.to}
              className="group flex flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors hover:border-[#005eb8]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#f2f6fb]">
                <img
                  src={card.img}
                  alt={card.label}
                  className={`h-full w-full object-cover saturate-[0.9] contrast-[1.03] transition duration-500 group-hover:scale-[1.03] ${card.imgClass || ''}`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <h4 className="font-display text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#051d54] group-hover:text-[#005eb8]">
                  {card.label}
                </h4>
                <span className="mt-5 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8]">
                  <span>Learn more</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={ICON_STROKE}
                  />
                </span>
              </div>
            </Link>
          ))}
        </AnimatedContent>
      </section>
    </div>
  );
}
