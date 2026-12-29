import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Linkedin, Twitter, Instagram } from 'lucide-react';
import { CarexaLogo } from './CarexaLogo';
import AnimatedContent from './AnimatedContent';
import { ScrollBlurText } from './ScrollBlurText';
import { ICON_STROKE } from './icons';

interface FooterProps {
  onBookDemo?: () => void;
  dark?: boolean;
  showCta?: boolean;
}

const columns = [
  {
    heading: 'Platform',
    links: [
      { label: 'Monitor', to: '/platform/monitor' },
      { label: 'Flow', to: '/platform/flow' },
      { label: 'Engage', to: '/platform/engage' },
      { label: 'Copilot', to: '/platform/copilot' },
      { label: 'Predict', to: '/platform/predict' },
      { label: 'Connect', to: '/platform/connect' },
    ],
  },
  {
    heading: 'Programs',
    links: [
      { label: 'RPM', to: '/programs/rpm' },
      { label: 'CCM', to: '/programs/ccm' },
      { label: 'PCM', to: '/programs/pcm' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Physician groups', to: '/solutions/physician-groups' },
      { label: 'Health systems', to: '/solutions/health-systems' },
      { label: 'Post-acute & SNF', to: '/solutions/skilled-nursing' },
      { label: 'Value-based care', to: '/solutions/value-based-care' },
      { label: 'Virtual care', to: '/solutions/virtual-care' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About us', to: '/company/about' },
      { label: 'Security', to: '/company/security' },
      { label: 'Media & features', to: '/company/features' },
      { label: 'Book a demo', to: '/book-demo' },
    ],
  },
];

export function Footer({ onBookDemo, showCta = false }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="w-full overflow-hidden bg-white pt-14 lg:pt-20">
      {/* Optional Pre-Footer CTA Panel (asymmetric 8 / 4 editorial split) */}
      {showCta && (
        <div className="mx-auto mb-10 max-w-[1280px] px-5 sm:px-8 lg:mb-12 lg:px-10">
          <AnimatedContent distance={26} duration={0.85} blur={5} ease="expo.out">
            <div className="carexa-royal-gradient relative overflow-hidden rounded-[12px] p-8 text-white sm:p-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-16">
              <ScrollBlurText blur={8} y={20} className="lg:col-span-8">
                <h2 className="font-display text-[32px] font-light leading-[1.08] tracking-[-0.03em] sm:text-[46px]">
                  Make continuous care{' '}
                  <span className="text-[#8ac4ff]">more actionable.</span>
                </h2>
                <p className="mt-4 max-w-[500px] text-[15.5px] font-light leading-[1.65] text-white/82">
                  See how Carexa supports remote monitoring, chronic care management, and coordinated care operations across your organization.
                </p>
              </ScrollBlurText>

              <div className="mt-8 flex flex-wrap items-center gap-3 lg:col-span-4 lg:mt-0 lg:justify-end">
                <button
                  type="button"
                  onClick={onBookDemo}
                  className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[8px] bg-white px-7 font-display text-[14.5px] font-semibold text-[#051d54] transition hover:bg-[#e6f2ff]"
                >
                  <span>Book a demo</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
                </button>
              </div>
            </div>
          </AnimatedContent>
        </div>
      )}

      {/* Asymmetric Two-Card Bento Footer (4 / 8 split, flat editorial finish, zero 3D assets) */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <AnimatedContent
          distance={24}
          duration={0.8}
          stagger={0.08}
          blur={4}
          ease="expo.out"
          className="grid grid-cols-1 gap-5 lg:grid-cols-12"
        >
          {/* Left Royal-Blue Brand Card */}
          <div className="carexa-royal-gradient flex min-h-[300px] flex-col justify-between rounded-[12px] p-8 text-white sm:p-10 lg:col-span-4 lg:min-h-[360px]">
            <Link to="/" className="w-fit">
              <CarexaLogo dark className="h-[26px] w-auto" />
            </Link>

            <div className="mt-14">
              <p className="max-w-[270px] font-display text-[21px] font-light leading-[1.32] tracking-[-0.02em] text-white">
                Continuous care intelligence,{' '}
                <span className="text-[#93c5fd]">built for clinical teams.</span>
              </p>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/70">
                  Connect
                </span>
                <div className="flex items-center gap-2">
                  {[
                    { label: 'LinkedIn', Icon: Linkedin },
                    { label: 'Twitter', Icon: Twitter },
                    { label: 'Instagram', Icon: Instagram },
                  ].map(({ label, Icon }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 bg-white/[0.06] text-white/90 transition hover:border-white hover:bg-white hover:text-[#051d54]"
                    >
                      <Icon className="h-[15px] w-[15px]" strokeWidth={ICON_STROKE} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Cool Neutral Navigation + Newsletter Card */}
          <div className="flex flex-col justify-between rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-8 sm:p-10 lg:col-span-8">
            {/* Link Columns */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-8">
              {columns.map((col) => (
                <div key={col.heading}>
                  <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#005eb8]">
                    {col.heading}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="font-display text-[14.5px] font-medium text-[#051d54] transition-colors hover:text-[#005eb8]"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Legal + Subscribe Row */}
            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#e2e8f0] pt-7 sm:flex-row sm:items-end">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#475569]">
                  <Link to="/privacy" className="transition hover:text-[#005eb8]">
                    Privacy policy
                  </Link>
                  <Link to="/terms-of-service" className="transition hover:text-[#005eb8]">
                    Terms of service
                  </Link>
                  <Link to="/company/security" className="transition hover:text-[#005eb8]">
                    Security &amp; HIPAA
                  </Link>
                </div>
                <p className="text-[12px] text-[#64748b]">
                  &copy; 2026 Carexa Health. All rights reserved.
                </p>
              </div>

              <div className="w-full max-w-[350px]">
                <p className="font-display text-[14.5px] font-semibold text-[#051d54]">
                  Stay updated with Carexa.
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#64748b]">
                  Occasional product notes and clinical insights.
                </p>

                {subscribed ? (
                  <div className="mt-3 flex h-[44px] items-center gap-2 rounded-[8px] border border-[#bfdbfe] bg-white px-4 text-[13.5px] font-medium text-[#005eb8]">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                    <span>Subscribed to Carexa updates.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="mt-3 flex items-center gap-1.5 rounded-[8px] border border-[#e2e8f0] bg-white p-1.5 transition-colors focus-within:border-[#005eb8]"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email address"
                      aria-label="Email address"
                      className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-[13.5px] text-[#051d54] placeholder:text-[#94a3b8] outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-[4px] bg-[#005eb8] px-4 py-2 font-display text-[12.5px] font-semibold text-white transition hover:bg-[#051d54]"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>

      {/* Subtle Soft-Fade Oversized Wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto mt-6 max-w-[1440px] select-none overflow-hidden px-4 text-center"
      >
        <p className="bg-gradient-to-b from-[#051d54]/[0.07] to-transparent bg-clip-text font-display text-[clamp(80px,19vw,248px)] font-light leading-[0.82] tracking-[-0.045em] text-transparent">
          CareXa
        </p>
      </div>
    </footer>
  );
}
