import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { ICON_STROKE } from '../components/icons';

const sections = [
  { id: 'overview', num: '01', title: 'Overview & HIPAA notice' },
  { id: 'collect', num: '02', title: 'Information we collect' },
  { id: 'use', num: '03', title: 'How we use personal data' },
  { id: 'sharing', num: '04', title: 'Sharing & disclosures' },
  { id: 'retention', num: '05', title: 'Data retention' },
  { id: 'cookies', num: '06', title: 'Cookies & tracking' },
  { id: 'rights', num: '07', title: 'Your rights & children’s privacy' },
  { id: 'security', num: '08', title: 'Security & contact' },
];

export function PrivacyPage() {
  return (
    <div className="bg-white text-[#0f172a]">
      {/* Editorial Royal-Blue Header */}
      <section className="carexa-royal-gradient w-full pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
            Carexa, Inc. · Legal
          </p>
          <h1 className="mt-4 font-display text-[40px] font-light leading-[1.06] tracking-[-0.035em] sm:text-[56px]">
            Privacy <span className="text-[#8ac4ff]">Policy</span>
          </h1>
          <p className="mt-5 max-w-[600px] text-[16px] font-light leading-[1.68] text-white/84">
            How Carexa, Inc. collects, uses, retains, and safeguards personal data when you visit www.carexa.ai and affiliated Carexa sites.
          </p>
        </div>
      </section>

      {/* Asymmetric 3 / 9 Reading Layout */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Table of Contents */}
          <aside className="lg:sticky lg:top-28 lg:col-span-3">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94a3b8]">
              On this page
            </p>
            <nav aria-label="Privacy policy sections" className="mt-4 space-y-2.5 border-l border-[#e2e8f0] pl-4">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-baseline gap-2.5 text-[13.5px] text-[#475569] transition-colors hover:text-[#005eb8]"
                >
                  <span className="font-mono text-[10.5px] text-[#94a3b8]">{s.num}</span>
                  <span>{s.title}</span>
                </a>
              ))}
            </nav>

            <div className="mt-8 border-t border-[#e2e8f0] pt-5">
              <Link
                to="/terms-of-service"
                className="group inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
              >
                <span>Terms of Service</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={ICON_STROKE} />
              </Link>
            </div>
          </aside>

          {/* Right Clean Legal Copy */}
          <div className="max-w-[740px] divide-y divide-[#e2e8f0] lg:col-span-9">
            <article id="overview" className="scroll-mt-28 pb-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">01</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Overview &amp; HIPAA notice
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  This site is owned and operated by Carexa, Inc. or one or more of its affiliates (collectively &ldquo;Carexa,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). This Policy explains what we may do with information we collect from or about you when you use www.carexa.ai or affiliated Carexa sites linking here.
                </p>
                <p>
                  By visiting Carexa sites, you consent to the collection, use, and transfer of your personal data in accordance with this Privacy Policy.
                </p>
                <div className="rounded-[8px] border border-[#dbeafe] bg-[#f4f8ff] p-5 text-[14.5px] leading-[1.65] text-[#051d54]">
                  <strong>Protected Health Information (PHI):</strong> Certain uses or disclosures of personal information may be governed by separate privacy notices. Where Carexa collects PHI under HIPAA, our use and disclosure of PHI is subject to our (or our customer&apos;s) HIPAA Notice of Privacy Practices rather than this website Policy.
                </div>
              </div>
            </article>

            <article id="collect" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">02</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Information we collect
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  &ldquo;Personal data&rdquo; means information that may identify you directly or indirectly. It does not include data that has been de-identified so your identity cannot reasonably be determined. We indicate where specific personal data categories are mandatory; if required data is not provided, we may be unable to offer certain services.
                </p>
                <ul className="space-y-3 pl-5 marker:text-[#005eb8] list-disc">
                  <li>
                    <strong className="text-[#051d54]">When you visit our sites:</strong> We collect industry-standard log data from visitors—including browser type, operating system, referrer URL, actions performed, and IP address—to tailor your experience, prevent misuse, and keep the sites running smoothly.
                  </li>
                  <li>
                    <strong className="text-[#051d54]">When you contact us:</strong> If you submit a form or contact us directly, we collect the information you choose to provide—such as your name, email address, phone number, geographic region, and message—so we can respond and assist you.
                  </li>
                </ul>
              </div>
            </article>

            <article id="use" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">03</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                How we use personal data
              </h2>
              <div className="mt-4 space-y-3 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>Carexa may collect, use, and disclose personal data for purposes including:</p>
                <ul className="space-y-2.5 pl-5 marker:text-[#005eb8] list-disc">
                  <li>Responding to, handling, and processing queries, requests, applications, complaints, and feedback.</li>
                  <li>Sending notifications and updates about new features, products, or services where you have consented (you may withdraw consent at any time).</li>
                  <li>Tailoring user experience, preventing misuse, troubleshooting, and maintaining reliable site functionality.</li>
                  <li>Conducting research to understand and improve our sites, and detecting or protecting against error, fraud, or unlawful activity.</li>
                  <li>Complying with applicable laws, regulations, and lawful inquiries from governmental or regulatory authorities.</li>
                </ul>
              </div>
            </article>

            <article id="sharing" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">04</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Sharing &amp; disclosures
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  Personal data may be disclosed or transferred to other entities within the Carexa group of companies as needed to provide requested services and support site operations.
                </p>
                <p>
                  In the event of a corporate sale, merger, acquisition, or similar transaction, personal data may be transferred as part of the business assets in accordance with applicable law.
                </p>
              </div>
            </article>

            <article id="retention" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">05</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Data retention
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                We retain personal data only for as long as it serves the purpose for which it was collected, or as otherwise required by law or legitimate business needs. When personal data is no longer needed, we destroy or anonymize it.
              </p>
            </article>

            <article id="cookies" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">06</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Cookies &amp; tracking technologies
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  Carexa and its partners may use cookies and similar technologies to support functionality and analytics. You can clear or decline cookies through your browser or device settings, though disabling them may prevent certain site features from working properly.
                </p>
                <p>
                  To opt out of Google Analytics tracking, you may install Google&apos;s opt-out browser add-on. Interest-based advertising preferences can be managed through the respective platform settings (such as Google Ads, Facebook, or Pinterest).
                </p>
              </div>
            </article>

            <article id="rights" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">07</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Your rights &amp; children’s privacy
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  You may contact us at{' '}
                  <a href="mailto:contact@carexa.ai" className="font-medium text-[#005eb8] hover:underline">
                    contact@carexa.ai
                  </a>{' '}
                  to request access to, correction of, or deletion of your personal data, or to withdraw consent. Deletion requests remain subject to legal record-keeping obligations and may affect our ability to provide certain services.
                </p>
                <p>
                  Carexa sites are not directed at children under the age of 13, and we do not knowingly collect personal data from children under 13. Visitors under 18 should use our sites only with parental or guardian consent and supervision.
                </p>
              </div>
            </article>

            <article id="security" className="scroll-mt-28 pt-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">08</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Security &amp; contact
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                We maintain administrative, technical, and physical safeguards designed to protect personal data stored and processed through our sites. For more about our security posture, review our{' '}
                <Link to="/company/security" className="font-medium text-[#005eb8] hover:underline">
                  Security page
                </Link>
                .
              </p>

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#eff6ff] text-[#005eb8]">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={ICON_STROKE} />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold text-[#051d54]">
                      Questions about this policy?
                    </p>
                    <p className="text-[13.5px] text-[#475569]">
                      Reach our team at contact@carexa.ai
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:contact@carexa.ai"
                  className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-[8px] bg-[#005eb8] px-5 font-display text-[13.5px] font-semibold text-white transition hover:bg-[#051d54]"
                >
                  Email us
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
