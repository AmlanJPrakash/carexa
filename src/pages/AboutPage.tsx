import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Heart,
  Linkedin,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ICON_STROKE } from '../components/icons';

gsap.registerPlugin(ScrollTrigger);

interface Leader {
  id: string;
  name: string;
  role: string;
  img: string;
  linkedin: string;
  bio: string[];
}

const milestones = [
  {
    year: '2021',
    title: 'Founded in New York',
    body: 'Started to close the care gap between visits for chronic patients.',
  },
  {
    year: '2022',
    title: 'First clinic pilots',
    body: 'Three NY primary care clinics live; first Medicare claim approved in 14 days.',
  },
  {
    year: '2024',
    title: 'EHR & automated engine',
    body: 'Nine EHR integrations paired with trend detection and structured billing.',
  },
  {
    year: '2026',
    title: 'Scaling nationwide',
    body: 'Expanding proactive continuous care across clinics and skilled nursing.',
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

const pedigreeItems = [
  { label: 'Spikewell', sub: 'Healthcare AI' },
  { label: 'Harborview / UW', sub: 'Clinical ops' },
  { label: 'California QIO', sub: 'Medicare quality' },
  { label: 'Corning Inc.', sub: '20+ patents' },
  { label: 'MIT Sloan', sub: 'Executive MBA' },
  { label: 'Harvard MPH', sub: 'Public health' },
  { label: 'UVA PhD', sub: 'Engineering' },
];

const values = [
  {
    icon: Heart,
    title: 'Patient first, always',
    body: 'Every decision starts with the patient measuring vitals at home.',
  },
  {
    icon: Brain,
    title: 'Intelligence with humility',
    body: 'AI removes friction; nurses and physicians stay in control.',
  },
  {
    icon: Sparkles,
    title: 'Radical simplicity',
    body: 'The best technology disappears—clear for patients and staff alike.',
  },
  {
    icon: TrendingUp,
    title: 'Outcomes over optics',
    body: 'Measured in steadier patients and lighter days for care teams.',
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

/** Single-axis continuous spine segment shared across blue and white bands. */
function SpineLine({
  tone,
  className = '',
}: {
  tone: 'light' | 'blue';
  className?: string;
}) {
  const railColor = tone === 'light' ? 'bg-white/25' : 'bg-[#dbe7f5]';
  const fillColor = tone === 'light' ? 'bg-white' : 'bg-[#005eb8]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 left-5 z-10 w-px sm:left-8 lg:left-[48px] ${className}`}
    >
      <div className={`h-full w-full ${railColor}`} />
      <div
        data-spine-progress
        className={`absolute inset-x-0 top-0 h-full origin-top ${fillColor}`}
        style={{ transform: 'scaleY(0)' }}
      />
    </div>
  );
}

/** Node dot anchored directly on the continuous spine line. */
function SpineNode({ tone }: { tone: 'light' | 'blue' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute left-5 top-1.5 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 sm:left-8 lg:left-[48px] ${
        tone === 'light'
          ? 'border-white bg-[#052a73]'
          : 'border-[#005eb8] bg-white'
      }`}
    />
  );
}

interface AboutPageProps {
  onBookDemo: () => void;
}

export function AboutPage({ onBookDemo: _onBookDemo }: AboutPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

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

  const handlePlayVideo = () => {
    setVideoMissing(false);
    setIsPlayingVideo(true);
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {
          setVideoMissing(true);
        });
      }
    }, 50);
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

  // Continuous scroll-linked spine line & fade-in / fade-out chapter choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray<HTMLElement>('[data-spine-progress]');
      if (prefersReduced) {
        bars.forEach((bar) => gsap.set(bar, { scaleY: 1 }));
        return;
      }

      // Draw each spine segment seamlessly as its band scrolls through center viewport
      bars.forEach((bar) => {
        const hostBand = bar.closest('[data-spine-band]');
        if (!hostBand) return;
        gsap.fromTo(
          bar,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: hostBand,
              start: 'top 62%',
              end: 'bottom 62%',
              scrub: 0.35,
            },
          }
        );
      });

      // Gentle scroll-linked fade-in / fade-out on chapter headers
      const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter-fade]');
      chapters.forEach((el) => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 12%',
              scrub: 0.4,
            },
          })
          .fromTo(
            el,
            { opacity: 0.18, y: 22 },
            { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }
          )
          .to(el, { opacity: 1, y: 0, duration: 0.44 })
          .to(el, { opacity: 0.22, y: -14, duration: 0.28, ease: 'power2.in' });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const [featuredMedia, ...otherMedia] = featureCards;

  return (
    <div ref={pageRef} className="bg-white text-[#0f172a]">
      {/* =========================================================
          CHAPTER 01 — Full-Page Blue Gradient Hero + Mission
          White spine line begins here and flows into white below
         ========================================================= */}
      <section
        data-spine-band
        className="amaterasu-gradient relative w-full overflow-hidden text-white"
      >
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <SpineLine tone="light" />

          {/* Opening Full-Viewport About Title */}
          <div className="relative flex min-h-[92svh] flex-col justify-center pb-20 pl-9 pt-28 sm:pl-14 lg:pl-20">
            <SpineNode tone="light" />
            <AnimatedContent
              trigger="mount"
              distance={34}
              duration={1.0}
              ease="expo.out"
              blur={10}
              stagger={0.12}
              className="max-w-[820px]"
            >
              <h1 className="font-display text-[48px] font-light leading-[1.02] tracking-[-0.04em] sm:text-[72px] lg:text-[88px]">
                About{' '}
                <span className="block text-[#93c5fd]">Carexa Health.</span>
              </h1>
              <p className="mt-8 max-w-[540px] text-[18px] font-light leading-[1.6] text-white/85 sm:text-[21px]">
                Software that keeps care teams connected to patients across every day between visits.
              </p>
            </AnimatedContent>

            {/* Subtle scroll cue */}
            <div className="mt-16 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/60">
              <span>Scroll the story</span>
              <span className="h-px w-10 bg-white/40" />
            </div>
          </div>

          {/* Our Mission — Full-bleed continuation inside the blue gradient */}
          <div className="relative border-t border-white/15 pb-28 pl-9 pt-24 sm:pb-36 sm:pl-14 sm:pt-32 lg:pl-20">
            <SpineNode tone="light" />
            <div
              data-chapter-fade
              className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
                  01 · Our mission
                </p>
                <h2 className="mt-4 font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[46px]">
                  Extend every care team.
                </h2>
              </div>
              <div className="lg:col-span-8">
                <p className="max-w-[660px] font-display text-[22px] font-light leading-[1.45] tracking-[-0.02em] text-white/92 sm:text-[28px] lg:text-[32px]">
                  Reduce avoidable burden so organizations can deliver consistent continuous care—through connected signals, coordinated workflows, and clinician-directed intelligence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 02 — From Idea to Platform (Minimal, 4 Years)
          Pure white canvas linked by the continuous spine
         ========================================================= */}
      <section data-spine-band className="relative w-full bg-white">
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <SpineLine tone="blue" />

          <div className="relative py-24 pl-9 sm:py-32 sm:pl-14 lg:py-36 lg:pl-20">
            <SpineNode tone="blue" />
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
              <div data-chapter-fade className="lg:sticky lg:top-28 lg:col-span-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005eb8]">
                  02 · Journey
                </p>
                <h2 className="mt-4 font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[48px]">
                  From idea to{' '}
                  <span className="block text-[#005eb8]">platform.</span>
                </h2>
              </div>

              <AnimatedContent
                distance={24}
                duration={0.8}
                stagger={0.1}
                blur={5}
                ease="expo.out"
                className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] lg:col-span-8"
              >
                {milestones.map((item) => (
                  <div
                    key={item.year}
                    className="group grid grid-cols-1 gap-3 py-8 sm:grid-cols-[110px_1fr] sm:items-baseline sm:gap-8 sm:py-9"
                  >
                    <span className="font-mono text-[22px] font-semibold tracking-[-0.03em] text-[#005eb8] sm:text-[26px]">
                      {item.year}
                    </span>
                    <div>
                      <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#051d54] transition-colors group-hover:text-[#005eb8] sm:text-[22px]">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[460px] text-[15px] leading-[1.62] text-[#475569]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </AnimatedContent>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 03 — Founder Video Spotlight
          Full royal-blue gradient band; spine flips back to white
         ========================================================= */}
      <section
        data-spine-band
        className="carexa-royal-gradient relative w-full overflow-hidden text-white"
      >
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <SpineLine tone="light" />

          <div className="relative py-24 pl-9 sm:py-32 sm:pl-14 lg:py-36 lg:pl-20">
            <SpineNode tone="light" />
            <div data-chapter-fade className="max-w-[640px]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
                03 · Founder message
              </p>
              <h2 className="mt-4 font-display text-[34px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
                Why we built Carexa.
              </h2>
            </div>

            <AnimatedContent
              distance={30}
              duration={0.9}
              blur={6}
              ease="expo.out"
              className="mt-12"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-white/20 bg-[#020c26]">
                {isPlayingVideo && !videoMissing ? (
                  <video
                    ref={videoRef}
                    src="/assets/founder-message.mp4"
                    controls
                    playsInline
                    onError={() => setVideoMissing(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src="/assets/org-aco-v2.jpg"
                      alt="Carexa Health founders discussing continuous care"
                      className="h-full w-full object-cover object-[50%_28%] saturate-[0.88] contrast-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020c26]/80 via-[#041848]/35 to-transparent" />

                    <button
                      type="button"
                      onClick={handlePlayVideo}
                      aria-label="Play founder message video"
                      className="group absolute inset-0 flex flex-col items-center justify-center gap-5 focus:outline-none"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-[8px] transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#051d54]">
                        <Play className="ml-1 h-7 w-7" strokeWidth={ICON_STROKE} />
                      </span>
                      <span className="font-display text-[15px] font-medium tracking-[-0.01em] text-white/90">
                        {videoMissing
                          ? 'Founder video coming soon'
                          : 'Watch the founder story'}
                      </span>
                    </button>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5 sm:px-8">
                      <p className="font-display text-[14.5px] font-medium text-white/90">
                        BK Nayak &amp; Joseph De Veyra
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/65">
                        Co-founders
                      </p>
                    </div>
                  </>
                )}
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* =========================================================
          CHAPTER 04 — The Founders + Pedigree Strip
          Pure white canvas linked by the continuous spine
         ========================================================= */}
      <section
        id="leadership"
        data-spine-band
        className="relative w-full scroll-mt-24 bg-white"
      >
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          <SpineLine tone="blue" />

          <div className="relative py-24 pl-9 sm:py-32 sm:pl-14 lg:pl-20">
            <SpineNode tone="blue" />
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div data-chapter-fade className="lg:sticky lg:top-28 lg:col-span-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005eb8]">
                  04 · Founders
                </p>
                <h2 className="mt-4 font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[48px]">
                  Engineering meets{' '}
                  <span className="block text-[#005eb8]">clinical care.</span>
                </h2>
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

            {/* Founder Pedigree Strip */}
            <div className="mt-16 border-t border-[#e2e8f0] pt-10">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#64748b] lg:col-span-3">
                  Built by leaders from
                </p>
                <div className="flex flex-wrap gap-x-8 gap-y-4 lg:col-span-9 lg:justify-between">
                  {pedigreeItems.map((item) => (
                    <div key={item.label} className="min-w-[104px]">
                      <p className="font-display text-[14.5px] font-semibold tracking-[-0.015em] text-[#051d54]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[12px] text-[#64748b]">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              CHAPTER 05 — What Carexa Stands For
             ========================================================= */}
          <div className="relative border-t border-[#e2e8f0] py-24 pl-9 sm:py-32 sm:pl-14 lg:pl-20">
            <SpineNode tone="blue" />
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              <div data-chapter-fade className="lg:sticky lg:top-28 lg:col-span-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005eb8]">
                  05 · Values
                </p>
                <h2 className="mt-4 font-display text-[36px] font-light leading-[1.06] tracking-[-0.03em] text-[#051d54] sm:text-[48px]">
                  What Carexa{' '}
                  <span className="block text-[#005eb8]">stands for.</span>
                </h2>
              </div>

              <AnimatedContent
                distance={24}
                duration={0.78}
                stagger={0.08}
                blur={4}
                ease="expo.out"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8"
              >
                {values.map((val, i) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={val.title}
                      className="group flex flex-col justify-between rounded-[12px] border border-[#e2e8f0] bg-[#f8fbff] p-7 transition-colors hover:border-[#005eb8] hover:bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#dbe7f5] bg-white text-[#005eb8] transition-colors group-hover:border-[#005eb8] group-hover:bg-[#005eb8] group-hover:text-white">
                          <Icon className="h-[18px] w-[18px]" strokeWidth={ICON_STROKE} />
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#94a3b8]">
                          0{i + 1}
                        </span>
                      </div>
                      <div className="mt-8">
                        <h3 className="font-display text-[19px] font-semibold tracking-[-0.015em] text-[#051d54]">
                          {val.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.62] text-[#475569]">
                          {val.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </AnimatedContent>
            </div>
          </div>

          {/* =========================================================
              CHAPTER 06 — Media & Features
             ========================================================= */}
          <div className="relative border-t border-[#e2e8f0] py-24 pl-9 sm:py-32 sm:pl-14 lg:pl-20">
            <SpineNode tone="blue" />
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div data-chapter-fade>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005eb8]">
                  06 · Press &amp; media
                </p>
                <h2 className="mt-3 font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
                  Media &amp; <span className="text-[#005eb8]">features.</span>
                </h2>
              </div>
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
