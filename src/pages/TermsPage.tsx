import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { ICON_STROKE } from '../components/icons';

const sections = [
  { id: 'who-we-are', num: '01', title: 'Who we are & contact' },
  { id: 'acceptance', num: '02', title: 'Acceptance & changes' },
  { id: 'availability', num: '03', title: 'Site availability' },
  { id: 'transfer', num: '04', title: 'Transfer of agreement' },
  { id: 'ip', num: '05', title: 'Intellectual property' },
  { id: 'business-liability', num: '06', title: 'Business user liability' },
  { id: 'consumer-liability', num: '07', title: 'Consumer user liability' },
  { id: 'personal-info', num: '08', title: 'Personal information' },
  { id: 'viruses', num: '09', title: 'Viruses & misuse' },
  { id: 'linking', num: '10', title: 'Linking rules' },
  { id: 'arbitration', num: '11', title: 'Governing law & arbitration' },
  { id: 'trademarks', num: '12', title: 'Trademarks' },
];

export function TermsPage() {
  return (
    <div className="bg-white text-[#0f172a]">
      {/* Editorial Royal-Blue Header */}
      <section className="carexa-royal-gradient w-full pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
            Carexa, Inc. · Legal
          </p>
          <h1 className="mt-4 font-display text-[40px] font-light leading-[1.06] tracking-[-0.035em] sm:text-[56px]">
            Terms of <span className="text-[#8ac4ff]">Service</span>
          </h1>
          <p className="mt-5 max-w-[600px] text-[16px] font-light leading-[1.68] text-white/84">
            The terms governing your access to and use of www.carexa.ai, operated by Carexa, Inc. and its affiliates.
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
            <nav aria-label="Terms of service sections" className="mt-4 space-y-2.5 border-l border-[#e2e8f0] pl-4">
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
                to="/privacy"
                className="group inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-[#005eb8] transition hover:text-[#051d54]"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={ICON_STROKE} />
              </Link>
            </div>
          </aside>

          {/* Right Clean Legal Copy */}
          <div className="max-w-[740px] divide-y divide-[#e2e8f0] lg:col-span-9">
            <article id="who-we-are" className="scroll-mt-28 pb-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">01</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Who we are and how to contact us
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                www.carexa.ai is a site operated by Carexa, Inc. and its affiliates (collectively referred to as &ldquo;We&rdquo;). To contact us, email{' '}
                <a href="mailto:contact@carexa.ai" className="font-medium text-[#005eb8] hover:underline">
                  contact@carexa.ai
                </a>{' '}
                or reach us via www.carexa.ai.
              </p>
            </article>

            <article id="acceptance" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">02</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Acceptance &amp; changes to these terms
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  By using our site, you confirm that you accept these terms of use and agree to comply with them. If you do not agree, you must not use our site.
                </p>
                <p>
                  We may amend these terms from time to time. Each time you wish to use our site, please review these terms to ensure you understand the terms that apply at that time.
                </p>
              </div>
            </article>

            <article id="availability" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">03</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                We may suspend or withdraw our site
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                Our site is made available free of charge. We do not guarantee that our site, or any content on it, will always be available or uninterrupted. We may suspend, withdraw, or restrict access to all or any part of our site for business and operational reasons. You are also responsible for ensuring that all persons who access our site through your internet connection are aware of these terms and comply with them.
              </p>
            </article>

            <article id="transfer" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">04</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                We may transfer this agreement to someone else
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                We may transfer our rights and obligations under these terms to another organization. We will always notify you in writing if this happens and ensure that the transfer does not affect your rights under these terms.
              </p>
            </article>

            <article id="ip" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">05</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                How you may use material on our site
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  We (or our licensors) own all intellectual property rights in our site and the material published on it. These works are protected by copyright laws worldwide. All rights are reserved.
                </p>
                <p>
                  You may print off one copy and download extracts of any page(s) from our site for your personal use and may draw the attention of others within your organization to content posted on our site.
                </p>
                <p>You must not:</p>
                <ul className="space-y-2 pl-5 marker:text-[#005eb8] list-disc">
                  <li>Modify the paper or digital copies of any materials you have printed or downloaded.</li>
                  <li>Use any illustrations, photographs, video, or audio separately from accompanying text.</li>
                  <li>Use any part of the content on our site for commercial purposes without obtaining a license from us.</li>
                </ul>
              </div>
            </article>

            <article id="business-liability" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">06</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Limitation on liability for business users
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  We exclude all implied conditions, warranties, representations, or other terms that may apply to our site or any content on it. We will not be liable for any loss or damage arising under or in connection with use of, or inability to use, our site; or use of or reliance on any content displayed on our site.
                </p>
                <p>
                  In particular, we will not be liable for loss of profits, sales, business, or revenue; business interruption; loss of anticipated savings; loss of business opportunity, goodwill, or reputation; or any indirect or consequential loss or damage.
                </p>
              </div>
            </article>

            <article id="consumer-liability" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">07</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Limitation on liability for consumer users
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                Where accessed for domestic and private use, you agree not to use our site for commercial or business purposes, and we have no liability to you for any loss of profit, loss of business, business interruption, or loss of business opportunity.
              </p>
            </article>

            <article id="personal-info" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">08</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                How we may use your personal information
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                We will only use your personal information as set out in our{' '}
                <Link to="/privacy" className="font-medium text-[#005eb8] hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </article>

            <article id="viruses" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">09</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Viruses &amp; misuse
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  We do not guarantee that our site will be secure or free from bugs or viruses. You are responsible for configuring your information technology, computer programs, and platform to access our site, and you should use your own virus protection software.
                </p>
                <p>
                  You must not misuse our site by knowingly introducing viruses, trojans, worms, logic bombs, or other material that is malicious or technologically harmful. You must not attempt to gain unauthorized access to our site, the server on which our site is stored, or any server, computer, or database connected to our site. We will report any such breach to the relevant law enforcement authorities, and your right to use our site will cease immediately.
                </p>
              </div>
            </article>

            <article id="linking" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">10</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Rules about linking to our site
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-[1.72] text-[#334155]">
                <p>
                  You may link to our home page, provided you do so in a way that is fair and legal and does not damage our reputation or take advantage of it. You must not establish a link in a way that suggests any form of association, approval, or endorsement where none exists, link from any website not owned by you, or frame our site on any other site.
                </p>
                <p>
                  We reserve the right to withdraw linking permission without notice. For other uses of our content, please contact{' '}
                  <a href="mailto:contact@carexa.ai" className="font-medium text-[#005eb8] hover:underline">
                    contact@carexa.ai
                  </a>
                  .
                </p>
              </div>
            </article>

            <article id="arbitration" className="scroll-mt-28 py-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">11</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Governing law &amp; arbitration
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                Any dispute, controversy, or claim arising out of or relating to these terms, or the breach, termination, or validity thereof, shall be resolved through final and binding arbitration under the American Arbitration Association&apos;s rules for commercial disputes. The arbitration will take place in Massachusetts, in the English language. Each party shall bear its own legal fees and share equally the arbitrator&apos;s fees.
              </p>
            </article>

            <article id="trademarks" className="scroll-mt-28 pt-10">
              <p className="font-mono text-[11px] font-semibold text-[#005eb8]">12</p>
              <h2 className="mt-2 font-display text-[26px] font-light tracking-[-0.025em] text-[#051d54]">
                Our trademarks
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-[#334155]">
                CareXa&trade; (and related logos and identifiers) are trademarks of Carexa, Inc. You are not permitted to use them without our prior written approval.
              </p>

              <div className="mt-6 flex flex-col justify-between gap-4 rounded-[12px] border border-[#e2e8f0] bg-[#f7faff] p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#eff6ff] text-[#005eb8]">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={ICON_STROKE} />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-semibold text-[#051d54]">
                      Questions about these terms?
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
