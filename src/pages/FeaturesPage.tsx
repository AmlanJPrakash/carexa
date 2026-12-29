import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import AnimatedContent from '../components/AnimatedContent';
import { ScrollBlurText } from '../components/ScrollBlurText';
import { ICON_STROKE } from '../components/icons';

interface FeaturesPageProps {
  onBookDemo: () => void;
}

type Filter = 'all' | 'video' | 'article';

const videoItems = [
  {
    id: 'ai-more-time',
    category: 'Interview',
    platform: 'YouTube',
    title: 'What if AI could give healthcare professionals more time to care?',
    summary:
      'A conversation on reducing administrative burden so clinicians can focus on high-priority patient decisions.',
    img: '/assets/4aa0fb5ac20270da4b3a5e9769ee7c645b4955e6.png',
  },
  {
    id: 'hospital-ai-it',
    category: 'Podcast',
    platform: 'YouTube',
    title: 'Empowering Hospitals with AI-Enhanced IT w/ Spikewell CEO, BK Nayak, PhD',
    summary:
      'How hospitals modernize clinical operations and integrate continuous-care workflows without disrupting frontline teams.',
    img: '/assets/5615191ffb66e9f389306902b9cd96a684021516.png',
  },
  {
    id: 'transformative-ai',
    category: 'Feature',
    platform: 'YouTube',
    title: "Dr. BK Nayak on AI's Transformative Role in Healthcare",
    summary:
      'Perspectives on responsible, clinician-directed AI designed to support care teams beyond the point of encounter.',
    img: '/assets/c469def174d8b8c4104618d792f5a1d3715fe791.png',
  },
];

const featuredArticle = {
  tag: 'Article',
  title: 'Nearly 800 Filipino nurses join global webinar on technology and patient care',
  summary:
    'Nearly 800 nurses, educators, healthcare leaders, students, and advocates from the Philippines and across the world came together to discuss practical technology adoption in patient care.',
  img: '/assets/ede4ae8761f78a2fe6378dd3708963faaba0a9e2.png',
  imgAlt: 'Global webinar with Filipino nurses',
};

const tabs: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'video', label: 'Videos' },
  { id: 'article', label: 'Articles' },
];

export function FeaturesPage({ onBookDemo }: FeaturesPageProps) {
  const [filter, setFilter] = useState<Filter>('all');

  const showVideos = filter === 'all' || filter === 'video';
  const showArticle = filter === 'all' || filter === 'article';
  const [leadVideo, ...companionVideos] = videoItems;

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
            src={featuredArticle.img}
            alt={featuredArticle.imgAlt}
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
              Media &amp;{' '}
              <span className="block text-[#8ac4ff]">features</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-[16.5px] font-light leading-[1.68] text-white/86 sm:text-[18px]">
              Company news, interviews, webinars, and perspectives on delivering proactive continuous care beyond the clinic.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#featured"
                className="inline-flex h-[46px] items-center justify-center rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
              >
                Browse library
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
                  src={featuredArticle.img}
                  alt={featuredArticle.imgAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Filter Bar */}
      <section
        id="featured"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-5 pt-20 sm:px-8 sm:pt-24 lg:px-10"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#e2e8f0] pb-6 sm:flex-row sm:items-end">
          <ScrollBlurText blur={10} y={20}>
            <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] text-[#051d54] sm:text-[44px]">
              Latest <span className="text-[#005eb8]">stories.</span>
            </h2>
          </ScrollBlurText>

          <div
            role="tablist"
            aria-label="Filter media items"
            className="inline-flex w-fit items-center gap-1 rounded-[8px] border border-[#e2e8f0] bg-[#f8fafc] p-1"
          >
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-[4px] px-4 py-1.5 font-display text-[13.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#005eb8] text-white'
                      : 'text-[#475569] hover:text-[#051d54]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Featured Article Spotlight (7 / 5) */}
      {showArticle && (
        <section className="mx-auto max-w-[1280px] px-5 pt-12 sm:px-8 lg:px-10">
          <AnimatedContent distance={26} duration={0.85} blur={4} ease="expo.out">
            <article className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] lg:grid-cols-12">
              <div className="overflow-hidden bg-[#031538] lg:col-span-7">
                <img
                  src={featuredArticle.img}
                  alt={featuredArticle.imgAlt}
                  className="h-full min-h-[280px] w-full object-cover object-center transition duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 lg:p-12">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                    Featured · {featuredArticle.tag}
                  </p>
                  <h3 className="mt-4 font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#051d54] sm:text-[30px]">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.68] text-[#475569]">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={onBookDemo}
                    className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[#005eb8] px-6 font-display text-[14px] font-semibold text-white transition hover:bg-[#004b93]"
                  >
                    <span>Request webinar details</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={ICON_STROKE}
                    />
                  </button>
                </div>
              </div>
            </article>
          </AnimatedContent>
        </section>
      )}

      {/* Asymmetric Conversations & Interviews Bento */}
      {showVideos && (
        <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <ScrollBlurText blur={10} y={20}>
              <h3 className="font-display text-[28px] font-light leading-[1.1] tracking-[-0.025em] text-[#051d54] sm:text-[36px]">
                Conversations &amp; <span className="text-[#005eb8]">interviews.</span>
              </h3>
            </ScrollBlurText>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748b]">
              03 Recordings
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lead Video Card (7 cols) */}
            <AnimatedContent
              distance={26}
              duration={0.85}
              blur={4}
              ease="expo.out"
              className="lg:col-span-7"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors hover:border-[#005eb8]">
                <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[#031538]">
                  <img
                    src={leadVideo.img}
                    alt={leadVideo.title}
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#020c26]/22 transition group-hover:bg-[#020c26]/38">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-white/95 text-[#051d54] transition group-hover:bg-[#005eb8] group-hover:text-white">
                      <Play className="ml-0.5 h-5 w-5 fill-current" strokeWidth={ICON_STROKE} />
                    </span>
                  </div>
                </div>
                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#005eb8]">
                      {leadVideo.category}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#94a3b8]">
                      {leadVideo.platform}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#051d54] transition-colors group-hover:text-[#005eb8]">
                    {leadVideo.title}
                  </h4>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#475569]">
                    {leadVideo.summary}
                  </p>
                  <button
                    type="button"
                    onClick={onBookDemo}
                    className="mt-6 inline-flex items-center gap-1.5 font-display text-[14px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
                  >
                    <span>Request recording</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      strokeWidth={ICON_STROKE}
                    />
                  </button>
                </div>
              </article>
            </AnimatedContent>

            {/* Stacked Companion Videos (5 cols) */}
            <AnimatedContent
              distance={26}
              duration={0.85}
              stagger={0.1}
              blur={4}
              ease="expo.out"
              className="flex flex-col gap-6 lg:col-span-5"
            >
              {companionVideos.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-1 flex-col overflow-hidden rounded-[12px] border border-[#e2e8f0] bg-white transition-colors hover:border-[#005eb8]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#031538]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-[#020c26]/22 transition group-hover:bg-[#020c26]/38">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/95 text-[#051d54] transition group-hover:bg-[#005eb8] group-hover:text-white">
                        <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={ICON_STROKE} />
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#005eb8]">
                          {item.category}
                        </span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#94a3b8]">
                          {item.platform}
                        </span>
                      </div>
                      <h4 className="mt-2.5 font-display text-[17px] font-semibold leading-[1.35] text-[#051d54] transition-colors group-hover:text-[#005eb8]">
                        {item.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={onBookDemo}
                      className="mt-5 inline-flex w-fit items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
                    >
                      <span>Request recording</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={ICON_STROKE}
                      />
                    </button>
                  </div>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </section>
      )}

      {/* Closing Royal-Blue Press & Media CTA */}
      <section className="mx-auto max-w-[1280px] px-5 pb-16 pt-4 sm:px-8 lg:px-10 lg:pb-20">
        <div className="carexa-royal-gradient flex flex-col items-start justify-between gap-8 rounded-[12px] p-8 text-white sm:flex-row sm:items-center sm:p-14">
          <div className="max-w-[560px]">
            <h2 className="font-display text-[30px] font-light leading-[1.12] tracking-[-0.025em] sm:text-[38px]">
              Speaking, press, or{' '}
              <span className="text-[#8ac4ff]">media inquiries?</span>
            </h2>
            <p className="mt-3 text-[15.5px] font-light leading-[1.65] text-white/82">
              Connect with our team for interviews, webinar participation, or briefing materials.
            </p>
          </div>
          <button
            type="button"
            onClick={onBookDemo}
            className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
          </button>
        </div>
      </section>
    </div>
  );
}
