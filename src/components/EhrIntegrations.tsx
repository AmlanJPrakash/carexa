const COMPANY_FOLDER = '/assets/list%20of%20company';

const logoPath = (file: string) => `${COMPANY_FOLDER}/${encodeURIComponent(file)}`;

const logos = [
  {
    name: 'Oracle Cerner',
    src: logoPath('oraclecerner 1.png'),
    className: 'h-[24px] sm:h-[30px] w-auto',
  },
  {
    name: 'Epic',
    src: logoPath('epic-logo 1.png'),
    className: 'h-[28px] sm:h-[35px] w-auto',
  },
  {
    name: 'MEDITECH',
    src: logoPath('Meditech-logo%201 1.png'),
    className: 'h-[14px] sm:h-[17px] w-auto',
  },
  {
    name: 'athenahealth',
    src: logoPath('athenamarketplace 1.png'),
    className: 'h-[31px] sm:h-[38px] w-auto',
  },
  {
    name: 'Practice Fusion',
    src: logoPath('what-is-practice-fusion-and-should-your-medical-practice-use-it-thumbnail 1.png'),
    className: 'h-[22px] sm:h-[27px] w-auto',
  },
  {
    name: 'Clinical Partner',
    src: logoPath('Group%20210 1.png'),
    className: 'h-[28px] sm:h-[34px] w-auto',
  },
];

// Repeat inside each half so the loop has zero gap even on ultrawide displays
const halfTrack = [...logos, ...logos];

export function EhrIntegrations() {
  return (
    <section className="w-full overflow-hidden bg-[#081b39] py-6 lg:h-[140px] lg:py-0">
      <div className="flex h-full w-full flex-col items-center justify-center gap-5">
        <p className="px-6 text-center text-[15px] font-medium leading-[1.6] text-[#e2e8f0]">
          EHR &amp; Clinical System Integrations
        </p>

        <div className="marquee-wrapper relative w-full overflow-hidden">
          {/* Soft edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#081b39] to-transparent sm:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#081b39] to-transparent sm:w-28" />

          <div className="animate-marquee items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-24 lg:pr-24"
              >
                {halfTrack.map((logo, idx) => (
                  <img
                    key={`${dup}-${idx}-${logo.name}`}
                    src={logo.src}
                    alt={dup === 0 ? logo.name : ''}
                    className={`${logo.className} shrink-0 select-none object-contain opacity-90 transition duration-200 hover:opacity-100`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
