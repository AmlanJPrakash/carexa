import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  X,
} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { EmpatheticBreak } from '../components/EmpatheticBreak';
import { ICON_STROKE } from '../components/icons';

interface Leader {
  id: string;
  name: string;
  role: string;
  img: string;
  linkedin: string;
  bio: string[];
}

const pillars = [
  {
    num: '01',
    title: 'Clinician-directed action',
    body: 'Prioritized queues and draft notes that keep clinical decisions with licensed teams.',
  },
  {
    num: '02',
    title: 'Operational context',
    body: 'Readings combined with encounters, calls, and care plans on one timeline.',
  },
  {
    num: '03',
    title: 'Patient signals',
    body: 'Vitals, symptoms, and check-ins captured continuously without manual charting.',
  },
];

const leaders: Leader[] = [
  {
    id: 'bk-nayak',
    name: 'BK Nayak',
    role: 'Co-founder & CEO',
    img: '/assets/eb64d8b6badadaae56bca541ead355e43515e98f.png',
    linkedin: '#',
    bio: [
      'Dr. BK Nayak is the founder and CEO of Carexa Health and the Founder and CEO of Spikewell—a healthcare AI and software engineering company—that has partnered with leading U.S. hospitals and health systems to deliver advanced technology solutions. Previously, he led technology development at Corning Incorporated, where his work resulted in more than 20 U.S. patents and generated billions of dollars in revenue.',
      'Dr. Nayak holds a Ph.D. in Electrical Engineering from the University of Virginia and an Executive MBA from the MIT Sloan School of Management.',
    ],
  },
  {
    id: 'joseph-de-veyra',
    name: 'Joseph De Veyra',
    role: 'Co-founder & COO',
    img: '/assets/463ff30440d3de9187b61018821a9d46ecddb7d1.png',
    linkedin: '#',
    bio: [
      'Dr. Joseph de Veyra is Co-Founder and Chief Operating Officer of Carexa Health. He is a Doctor of Nursing Practice (DNP) and accomplished healthcare executive with extensive experience in clinical operations, quality improvement, and healthcare transformation. Prior to co-founding Carexa, Dr. de Veyra served as Associate Chief Nursing Officer and Administrator at Harborview Medical Center, the University of Washington’s Level I adult and pediatric trauma center and the only such center serving Washington, Alaska, Montana, and Idaho.',
      'During the COVID-19 pandemic, he led multiple nursing teams while overseeing critical clinical and operational functions. Earlier in his career, he served as Executive Director of the Medicare Quality Improvement Organization (QIO) for the state of California, leading statewide initiatives to improve healthcare quality, patient safety, and value-based care.',
      'Dr. de Veyra earned a DNP from California State University–Fullerton, a Master of Public Health (MPH) from Harvard University, and an Executive MBA from the MIT Sloan School of Management.',
    ],
  },
];

const featureCards = [
  {
    tag: 'Article',
    title: 'Nearly 800 Filipino nurses join global webinar on technology and patient care',
    img: '/assets/ede4ae8761f78a2fe6378dd3708963faaba0a9e2.png',
  },
  {
    tag: 'Interview',
    title: 'What if AI could give healthcare professionals more time to care?',
    img: '/assets/4aa0fb5ac20270da4b3a5e9769ee7c645b4955e6.png',
  },
  {
    tag: 'Podcast',
    title: 'Empowering Hospitals with AI-Enhanced IT w/ Spikewell CEO, BK Nayak, PhD',
    img: '/assets/5615191ffb66e9f389306902b9cd96a684021516.png',
  },
  {
    tag: 'Feature',
    title: "Dr. BK Nayak on AI's Transformative Role in Healthcare",
    img: '/assets/c469def174d8b8c4104618d792f5a1d3715fe791.png',
  },
];

interface AboutPageProps {
  onBookDemo: () => void;
}

export function AboutPage({ onBookDemo: _onBookDemo }: AboutPageProps) {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const openLeader = (leader: Leader) => {
    setIsClosing(false);
    setSelectedLeader(leader);
  };

  const closeLeader = () => {
    if (!selectedLeader || isClosing) return;
    setIsClosing(true);
    window.setTimeout(() => {
      setSelectedLeader(null);
      setIsClosing(false);
    }, 180);
  };

  useEffect(() => {
    if (!selectedLeader) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsClosing(true);
        window.setTimeout(() => {
          setSelectedLeader(null);
          setIsClosing(false);
        }, 180);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedLeader]);

  const [featuredMedia, ...otherMedia] = featureCards;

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
            src="/assets/org-health-systems-v2.jpg"
            alt="Clinicians walking through a serene modern hospital atrium in overcast daylight"
            className="h-full w-full object-cover object-center saturate-[0.92] contrast-[1.04]"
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
            <h1 className="font-display text-[42px] font-light leading-[1.04] tracking-[-0.035em] sm:text-[58px] lg:text-[68px]">
              About{' '}
              <span className="block text-[#8ac4ff]">Carexa Health</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Building software that helps care teams remain connected to patients across the time between visits, transitions, and settings.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#leadership"
                className="inline-flex h-[46px] items-center justify-center rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                Meet our team
              </a>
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
                  src="/assets/org-health-systems-v2.jpg"
                  alt="Clinicians walking through a serene modern hospital atrium in overcast daylight"
                  className="h-full w-full object-cover object-center saturate-[0.9] contrast-[1.03]"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Asymmetric 5 / 7 Mission & Operating Pillars */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollBlurText blur={10} y={24}>
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
                Extend the reach of{' '}
                <span className="block text-[#005eb8]">every care team.</span>
              </h2>
              <p className="mt-5 max-w-[420px] text-[15.5px] leading-[1.7] text-[#475569]">
                Our mission is to reduce avoidable operational burden and help organizations deliver more consistent continuous care through connected data, coordinated workflows, patient engagement, and responsible intelligence.
              </p>
            </ScrollBlurText>
          </div>

          <AnimatedContent
            distance={22}
            duration={0.75}
            stagger={0.07}
            blur={4}
            ease="expo.out"
            className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] lg:col-span-7"
          >
            {pillars.map((p) => (
              <div
                key={p.num}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex items-baseline gap-3 sm:col-span-5">
                  <span className="font-mono text-[12px] font-semibold text-[#005eb8]">
                    {p.num}
                  </span>
                  <h3 className="font-display text-[17.5px] font-semibold leading-[1.3] text-[#051d54]">
                    {p.title}
                  </h3>
                </div>
                <p className="text-[14.5px] leading-[1.62] text-[#475569] sm:col-span-7">
                  {p.body}
                </p>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Full-Bleed Editorial Leadership Quote Break */}
      <EmpatheticBreak
        image="/assets/org-aco-v2.jpg"
        imageAlt="Carexa operations leaders collaborating around a calm sunlit table"
        quote="“Continuous care works best when clinicians share one clear picture of what changed, what needs action, and what has already been documented.”"
        caption="Carexa Clinical Leadership · Quality, Patient Safety & Care Operations"
        objectPosition="object-[50%_28%]"
      />

      {/* Asymmetric 4 / 8 Leadership Grid + Interactive Bio Modal */}
      <section
        id="leadership"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <ScrollBlurText blur={10} y={22}>
              <h2 className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[46px]">
                Meet our{' '}
                <span className="block text-[#005eb8]">leadership.</span>
              </h2>
              <p className="mt-5 max-w-[340px] text-[15px] leading-[1.68] text-[#475569]">
                Complementary engineering and clinical operations leadership focused on putting responsible technology to work across health systems.
              </p>
            </ScrollBlurText>
          </div>

          <AnimatedContent
            distance={28}
            duration={0.8}
            stagger={0.12}
            blur={5}
            ease="expo.out"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8"
          >
            {leaders.map((leader) => (
              <button
                key={leader.id}
                type="button"
                onClick={() => openLeader(leader)}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white text-left transition-colors hover:border-[#005eb8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#005eb8]"
              >
                <div className="aspect-[4/4] w-full overflow-hidden bg-[#eff6ff]">
                  <img
                    src={leader.img}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#051d54] transition-colors group-hover:text-[#005eb8]">
                      {leader.name}
                    </h3>
                    <p className="mt-0.5 text-[14.5px] text-[#64748b]">{leader.role}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] transition-colors group-hover:border-[#005eb8] group-hover:bg-[#eff6ff] group-hover:text-[#005eb8]">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
                  </span>
                </div>
              </button>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Asymmetric Media & Features Bento */}
      <section className="w-full bg-gradient-to-b from-[#f8fbff] via-[#f8fbff] to-white">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <ScrollBlurText blur={10} y={20}>
              <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
                Media &amp; <span className="text-[#005eb8]">features.</span>
              </h2>
            </ScrollBlurText>
            <Link
              to="/company/features"
              className="group inline-flex items-center gap-2 font-display text-[14.5px] font-semibold text-[#005eb8] hover:text-[#051d54]"
            >
              <span>View all media</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={ICON_STROKE}
              />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lead Featured Article */}
            <AnimatedContent
              distance={26}
              duration={0.8}
              blur={4}
              ease="expo.out"
              className="lg:col-span-6"
            >
              <Link
                to="/company/features"
                className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors hover:border-[#005eb8]"
              >
                <div className="aspect-[16/10] w-full flex-1 overflow-hidden bg-[#f2f6fb]">
                  <img
                    src={featuredMedia.img}
                    alt={featuredMedia.title}
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                    {featuredMedia.tag}
                  </p>
                  <h3 className="mt-2 font-display text-[21px] font-semibold leading-[1.3] text-[#051d54] transition-colors group-hover:text-[#005eb8]">
                    {featuredMedia.title}
                  </h3>
                </div>
              </Link>
            </AnimatedContent>

            {/* Stacked Right Companion List */}
            <AnimatedContent
              distance={26}
              duration={0.8}
              stagger={0.08}
              blur={4}
              ease="expo.out"
              className="flex flex-col gap-5 lg:col-span-6"
            >
              {otherMedia.map((card, i) => (
                <Link
                  key={i}
                  to="/company/features"
                  className="group grid grid-cols-12 items-center overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors hover:border-[#005eb8]"
                >
                  <div className="col-span-5 h-full min-h-[112px] overflow-hidden bg-[#f2f6fb] sm:col-span-4">
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="col-span-7 p-5 sm:col-span-8 sm:p-6">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                      {card.tag}
                    </p>
                    <p className="mt-1.5 font-display text-[15.5px] font-semibold leading-[1.35] text-[#051d54] transition-colors group-hover:text-[#005eb8]">
                      {card.title}
                    </p>
                  </div>
                </Link>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* Leadership Profile Modal (portaled to document.body so it always centers above the fixed navbar) */}
      {selectedLeader &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leader-modal-name"
            onClick={closeLeader}
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#020c26]/50 p-4 backdrop-blur-[8px] sm:p-6 ${
              isClosing ? 'animate-backdrop-out' : 'animate-backdrop-in'
            }`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className={`relative max-h-[88vh] w-full max-w-[920px] overflow-y-auto rounded-[12px] border border-[#e2e8f0] bg-white p-7 sm:p-10 lg:p-12 ${
                isClosing ? 'animate-modal-out' : 'animate-modal-in'
              }`}
            >
              <button
                type="button"
                onClick={closeLeader}
                aria-label="Close profile"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#eff6ff] text-[#051d54] transition hover:bg-[#deeefd] sm:right-7 sm:top-7"
              >
                <X className="h-5 w-5" strokeWidth={ICON_STROKE} />
              </button>

              <div className="flex flex-col items-start gap-6 pr-10 sm:flex-row sm:items-center sm:gap-8">
                <div className="h-[136px] w-[136px] shrink-0 overflow-hidden rounded-[8px] bg-[#eff6ff] sm:h-[160px] sm:w-[160px]">
                  <img
                    src={selectedLeader.img}
                    alt={selectedLeader.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div>
                  <h3
                    id="leader-modal-name"
                    className="font-display text-[26px] font-semibold tracking-[-0.02em] text-[#051d54] sm:text-[30px]"
                  >
                    {selectedLeader.name}
                  </h3>
                  <p className="mt-1 text-[16px] font-medium text-[#64748b]">
                    {selectedLeader.role}
                  </p>
                  <a
                    href={selectedLeader.linkedin}
                    aria-label={`${selectedLeader.name} on LinkedIn`}
                    className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#e2e8f0] bg-[#f8fafc] text-[#051d54] transition hover:border-[#005eb8] hover:bg-[#eff6ff] hover:text-[#005eb8]"
                  >
                    <Linkedin className="h-[18px] w-[18px]" strokeWidth={ICON_STROKE} />
                  </a>
                </div>
              </div>

              <div className="mt-8 space-y-5 border-t border-[#f1f5f9] pt-8 text-[16px] leading-[1.7] text-[#334155]">
                {selectedLeader.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
