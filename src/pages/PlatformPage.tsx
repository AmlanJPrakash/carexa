import { Link, useParams, Navigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { MinimalFeatureCard } from '../components/MinimalFeatureCard';
import { ICON_STROKE, platformIcons, type PlatformModuleId } from '../components/icons';

interface PlatformData {
  slug: PlatformModuleId;
  shortName: string;
  name: string;
  subtitle: string;
  contextHeading: string;
  contextBody: string;
  contextVisualTitle: string;
  contextVisualPoints: string[];
  auditHeading: string;
  auditBody: string;
  image: string;
  imageAlt: string;
  heroObjectPosition?: string;
  cards: { title: string; description: string }[];
}

const moduleOrder: PlatformModuleId[] = [
  'monitor',
  'flow',
  'engage',
  'copilot',
  'predict',
  'connect',
];

const platforms: Record<PlatformModuleId, PlatformData> = {
  monitor: {
    slug: 'monitor',
    shortName: 'Monitor',
    name: 'Carexa Monitor',
    subtitle:
      'See connected patient measurements and reported symptoms in one longitudinal view — helping care teams move from fragmented portals to prioritized clinical action.',
    contextHeading: 'Continuous vitals and symptoms in a single timeline',
    contextBody:
      'Unify cellular device readings, patient-reported symptoms, and threshold exceptions so clinicians see meaningful physiological change without hopping between vendor portals.',
    contextVisualTitle: 'Prioritized Monitoring Queue',
    contextVisualPoints: [
      'Automatic blood pressure, glucose, SpO2, and weight ingestion',
      'Configurable clinical alert thresholds per condition and patient',
      'Longitudinal 7-, 30-, and 90-day trend visualization',
    ],
    auditHeading: 'Built for clean review and compliant operations',
    auditBody:
      'Maintain measurement histories, outreach records, tasks, escalation activity, encounter documentation, and timestamps in a consistent workflow.',
    image: '/assets/rpm-empathetic-home.jpg',
    imageAlt: 'Family caregiver sitting with an older adult beside a connected blood pressure cuff',
    heroObjectPosition: 'object-[56%_30%]',
    cards: [
      {
        title: 'Unified Vitals & Symptoms',
        description:
          'Combine device measurements with patient-reported symptoms inside one structured clinical record.',
      },
      {
        title: 'Configurable Threshold Rules',
        description:
          'Set organization-controlled ranges by cohort, condition, or individual patient to focus clinician attention.',
      },
      {
        title: 'Longitudinal Trend Context',
        description:
          'Review multi-week baselines alongside recent readings and prior interventions before reaching out.',
      },
    ],
  },
  flow: {
    slug: 'flow',
    shortName: 'Flow',
    name: 'Carexa Flow',
    subtitle:
      'Coordinate care plans, tasks, handoffs and escalation workflows with configurable queues built for continuous care operations.',
    contextHeading: 'Turn incoming signals into prioritized worklists',
    contextBody:
      'Replace ad-hoc spreadsheets and inbox triage with structured operational queues that route patients to the right nurse, coordinator, or physician based on urgency and SLA.',
    contextVisualTitle: 'Team Queue & Escalation Engine',
    contextVisualPoints: [
      'Role-based worklists for MAs, RNs, coordinators, and clinicians',
      'Automated SLA tracking and escalation rules',
      'Seamless handoffs with preserved clinical context',
    ],
    auditHeading: 'Every action captured with full traceability',
    auditBody:
      'Track call attempts, completed reviews, escalations, and care-plan updates in one auditable activity timeline designed for operational clarity.',
    image: '/assets/org-aco-v2.jpg',
    imageAlt: 'Care team coordinating patient tasks and escalation workflows together',
    heroObjectPosition: 'object-[52%_28%]',
    cards: [
      {
        title: 'Configurable Escalation Trees',
        description:
          'Route urgent alerts automatically to on-call clinicians or designated triage teams based on your protocols.',
      },
      {
        title: 'Care Team Task Orchestration',
        description:
          'Assign, track, and complete recurring monthly outreach and clinical follow-ups without dropped handoffs.',
      },
      {
        title: 'Time & SLA Tracking',
        description:
          'Capture interactive minutes and program milestones cleanly as part of daily care execution.',
      },
    ],
  },
  engage: {
    slug: 'engage',
    shortName: 'Engage',
    name: 'Carexa Engage',
    subtitle:
      'Connect with patients through outreach, reminders, education and telehealth workflows designed for consistent participation between visits.',
    contextHeading: 'Meaningful outreach without overwhelming staff',
    contextBody:
      'Combine automated SMS reminders, symptom surveys, and two-way clinician messaging so patients stay engaged with their care plans while teams focus on exceptions.',
    contextVisualTitle: 'Two-Way Engagement Hub',
    contextVisualPoints: [
      'Automated reading reminders and adherence nudges',
      'Structured symptom check-ins linked directly to patient timelines',
      'Multilingual patient outreach templates',
    ],
    auditHeading: 'Every touchpoint tied to the patient record',
    auditBody:
      'Maintain complete records of messages, calls, outreach attempts, and patient-reported responses alongside clinical measurements and notes.',
    image: '/assets/org-outpatient-v2.jpg',
    imageAlt: 'Physician listening attentively to a patient during a calm outpatient check-in',
    heroObjectPosition: 'object-[52%_26%]',
    cards: [
      {
        title: 'Smart Adherence Reminders',
        description:
          'Gently prompt patients who miss readings or scheduled check-ins before they drift out of cadence.',
      },
      {
        title: 'Two-Way Clinical Messaging',
        description:
          'Communicate directly with patients or caregivers inside a secure, auditable workspace.',
      },
      {
        title: 'Caregiver Participation',
        description:
          'Loop in family members or home aides when appropriate to support complex and post-acute populations.',
      },
    ],
  },
  copilot: {
    slug: 'copilot',
    shortName: 'Copilot',
    name: 'Carexa Copilot',
    subtitle:
      'Prepare clinical summaries and draft documentation for clinician review — helping teams act faster while preserving full clinical accountability.',
    contextHeading: 'Understand what changed in seconds, not minutes',
    contextBody:
      'Carexa Copilot synthesizes device readings, prior notes, outreach logs, and symptom trends into concise review briefs so clinicians act with complete context.',
    contextVisualTitle: 'Structured Review & Draft Workspace',
    contextVisualPoints: [
      'Auto-summarized vitals drift and medication context',
      'Structured SOAP and program note drafts ready for edit',
      'Human-in-the-loop review required before finalizing',
    ],
    auditHeading: 'Supportive drafts with clinician accountability',
    auditBody:
      'Every summary and draft links back to source measurements and activity timestamps so qualified professionals retain full control over clinical decisions.',
    image: '/assets/org-virtual-care-v2.jpg',
    imageAlt: 'Focused clinician reviewing draft summaries across sleek dual monitors',
    heroObjectPosition: 'object-[52%_26%]',
    cards: [
      {
        title: 'Longitudinal Patient Briefs',
        description:
          'Surface key changes since the last encounter without clicking through dozens of disconnected screens.',
      },
      {
        title: 'Draft Encounter Notes',
        description:
          'Generate structured documentation drafts tailored to RPM, CCM, and PCM workflows for rapid clinician review.',
      },
      {
        title: 'Citation-Backed Context',
        description:
          'Every highlighted finding traces directly back to underlying readings, outreach logs, and clinical timestamps.',
      },
    ],
  },
  predict: {
    slug: 'predict',
    shortName: 'Predict',
    name: 'Carexa Predict',
    subtitle:
      'Surface trends and configurable risk signals that may warrant clinical review using transparent, organization-controlled rules.',
    contextHeading: 'Surface meaningful change before it escalates',
    contextBody:
      'Combine multi-day physiological trends, missed readings, and symptom patterns to help teams prioritize patients who may benefit from earlier outreach.',
    contextVisualTitle: 'Trend & Drift Intelligence',
    contextVisualPoints: [
      'Multi-metric rolling baseline comparisons',
      'Configurable clinical rules governed by your medical directors',
      'Clear prioritization rationale without black-box diagnosis',
    ],
    auditHeading: 'Transparent logic aligned with your protocols',
    auditBody:
      'Keep full visibility into why a patient was surfaced, what rules fired, and how the care team responded over time.',
    image: '/assets/org-health-systems-v2.jpg',
    imageAlt: 'Modern hospital atrium supporting longitudinal population monitoring',
    heroObjectPosition: 'object-center',
    cards: [
      {
        title: 'Multi-Signal Trend Detection',
        description:
          'Identify gradual weight gain, rising blood pressure averages, or declining engagement across configurable windows.',
      },
      {
        title: 'Organization-Controlled Rules',
        description:
          'Tune alert sensitivity by cohort, condition, or clinic so teams minimize noise and alert fatigue.',
      },
      {
        title: 'Cohort Risk Stratification',
        description:
          'Review population-level views to allocate nursing capacity toward highest-need patients first.',
      },
    ],
  },
  connect: {
    slug: 'connect',
    shortName: 'Connect',
    name: 'Carexa Connect',
    subtitle:
      'Connect supported devices and clinical systems to shared patient context through secure, auditable APIs and integration workflows.',
    contextHeading: 'Connect systems without losing accountability',
    contextBody:
      'Carexa Connect bridges device ecosystems, FHIR-ready EHR endpoints, and downstream billing or reporting systems so data flows cleanly into clinical work.',
    contextVisualTitle: 'Enterprise Integration Architecture',
    contextVisualPoints: [
      'Bi-directional integration patterns for Epic, Oracle Cerner, athenahealth, and more',
      'Cellular medical device provisioning and webhook ingestion',
      'Role-scoped API permissions and full sync audit logs',
    ],
    auditHeading: 'Clear data ownership across every endpoint',
    auditBody:
      'Monitor sync health, mapping status, and documented integration scopes for every connected facility and vendor.',
    image: '/assets/org-post-acute-v2.jpg',
    imageAlt: 'Nurse supporting a resident in a serene modern post-acute care setting',
    heroObjectPosition: 'object-[52%_26%]',
    cards: [
      {
        title: 'EHR & Clinical Data Sync',
        description:
          'Push structured summaries, encounters, and relevant readings cleanly into your system of record.',
      },
      {
        title: 'Device Ecosystem Connectivity',
        description:
          'Support cellular blood pressure monitors, glucometers, pulse oximeters, scales, and thermometers.',
      },
      {
        title: 'Webhook & FHIR APIs',
        description:
          'Extend continuous care data into internal analytics, care management, or billing pipelines securely.',
      },
    ],
  },
};

interface PlatformPageProps {
  onBookDemo: () => void;
}

export function PlatformPage({ onBookDemo }: PlatformPageProps) {
  const { module } = useParams<{ module: string }>();
  const data = module ? platforms[module as PlatformModuleId] : undefined;

  if (!data) {
    return <Navigate to="/platform/monitor" replace />;
  }

  const otherModules = moduleOrder
    .filter((id) => id !== data.slug)
    .slice(0, 3)
    .map((id) => platforms[id]);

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
            src={data.image}
            alt={data.imageAlt}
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
            <h1 className="font-display text-[42px] font-light leading-[1.04] tracking-[-0.035em] sm:text-[60px] lg:text-[68px]">
              Carexa <span className="text-[#8ac4ff]">{data.shortName}</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              {data.subtitle}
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
                  src={data.image}
                  alt={data.imageAlt}
                  className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Equal-Width 6-Module Navigation Switcher */}
      <div className="w-full border-b border-[#e2e8f0] bg-white">
        <div
          role="navigation"
          aria-label="Platform modules"
          className="mx-auto grid max-w-[1280px] grid-cols-2 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-6 lg:px-10"
        >
          {moduleOrder.map((id) => {
            const mod = platforms[id];
            const ModIcon = platformIcons[id];
            const active = id === data.slug;
            return (
              <Link
                key={id}
                to={`/platform/${id}`}
                className={`group relative flex items-center justify-center gap-2 px-3 py-4 font-display text-[14px] font-semibold transition-colors ${
                  active ? 'text-[#005eb8]' : 'text-[#64748b] hover:text-[#051d54]'
                }`}
              >
                <ModIcon className="h-4 w-4 shrink-0" strokeWidth={ICON_STROKE} />
                <span>{mod.shortName}</span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                    active ? 'bg-[#005eb8]' : 'bg-transparent group-hover:bg-[#cbd5e1]'
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Asymmetric 5 / 7 Shared Context Section */}
      <section
        id="capabilities-detail"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                {data.contextHeading}
              </h2>
            </ScrollBlurText>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#475569]">
              {data.contextBody}
            </p>

            <ul className="mt-8 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
              {data.contextVisualPoints.map((pt, i) => (
                <li key={pt} className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 font-mono text-[11.5px] font-semibold text-[#005eb8]">
                    0{i + 1}
                  </span>
                  <span className="flex-1 text-[14.5px] font-medium leading-[1.55] text-[#051d54]">
                    {pt}
                  </span>
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#005eb8]"
                    strokeWidth={2.25}
                  />
                </li>
              ))}
            </ul>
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
                src={data.image}
                alt={data.imageAlt}
                className="aspect-[16/10] w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
              />
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Sticky 4 / 8 Capabilities & Governance Band */}
      <section className="w-full bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <ScrollBlurText blur={10} y={20}>
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[42px]">
                  {data.auditHeading}
                </h2>
                <p className="mt-5 text-[15px] leading-[1.68] text-[#475569]">
                  {data.auditBody}
                </p>
              </ScrollBlurText>
            </div>

            <AnimatedContent
              distance={24}
              duration={0.8}
              stagger={0.08}
              blur={4}
              ease="expo.out"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
            >
              {data.cards.map((card, i) => (
                <div key={card.title} className={i === 2 ? 'sm:col-span-2' : ''}>
                  <MinimalFeatureCard
                    icon={platformIcons[data.slug]}
                    title={card.title}
                    description={card.description}
                  />
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Explore Other Modules */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <ScrollBlurText blur={10} y={20}>
          <h3 className="font-display text-[28px] font-light tracking-[-0.025em] text-[#051d54] sm:text-[36px]">
            Explore other <span className="text-[#005eb8]">modules.</span>
          </h3>
        </ScrollBlurText>
        <AnimatedContent
          distance={24}
          duration={0.75}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {otherModules.map((other) => (
            <MinimalFeatureCard
              key={other.slug}
              icon={platformIcons[other.slug]}
              title={other.name}
              description={other.subtitle}
              to={`/platform/${other.slug}`}
            />
          ))}
        </AnimatedContent>
      </section>

      {/* Closing Royal-Blue CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
        <div className="carexa-royal-gradient flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[580px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              See how <span className="text-[#8ac4ff]">{data.name}</span> fits your team.
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              Schedule a tailored walkthrough around your remote monitoring and continuous care workflows.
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
