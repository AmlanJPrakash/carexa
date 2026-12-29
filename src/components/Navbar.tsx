import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Building2,
  Home,
  Hospital,
  HeartHandshake,
  MonitorSmartphone,
  Info,
  ShieldCheck,
  PlaySquare,
  Contact,
  Stethoscope,
  ClipboardCheck,
  HeartPulse,
  type LucideIcon,
} from 'lucide-react';
import { CarexaLogo } from './CarexaLogo';
import { ICON_STROKE, platformIcons } from './icons';

interface NavbarProps {
  onBookDemo: () => void;
  dark?: boolean;
  autoSwitchOnScroll?: boolean;
}

interface MenuItem {
  label: string;
  description: string;
  to: string;
  icon: LucideIcon;
  action?: 'demo';
}

interface FeaturedStory {
  image: string;
  title: string;
  tag: string;
  to: string;
  imageClass?: string;
}

interface MenuGroup {
  id: 'platform' | 'solutions' | 'programs' | 'company';
  label: string;
  basePath: string;
  heading: string;
  subheading: string;
  layout: 'two-col' | 'with-feature';
  items: MenuItem[];
  featured?: FeaturedStory;
}

const menuGroups: MenuGroup[] = [
  {
    id: 'platform',
    label: 'Platform',
    basePath: '/platform',
    heading: 'PLATFORM',
    subheading: 'One connected workspace for continuous care beyond the clinic',
    layout: 'two-col',
    items: [
      {
        label: 'Carexa Monitor',
        description: 'Collect patient readings & symptoms',
        to: '/platform/monitor',
        icon: platformIcons.monitor,
      },
      {
        label: 'Carexa Flow',
        description: 'Coordinate care plans, worklists & tasks',
        to: '/platform/flow',
        icon: platformIcons.flow,
      },
      {
        label: 'Carexa Engage',
        description: 'Reminders, surveys & two-way outreach',
        to: '/platform/engage',
        icon: platformIcons.engage,
      },
      {
        label: 'Carexa Copilot',
        description: 'Summarize activity & draft SOAP notes',
        to: '/platform/copilot',
        icon: platformIcons.copilot,
      },
      {
        label: 'Carexa Predict',
        description: 'Surface developing patterns & trend signals',
        to: '/platform/predict',
        icon: platformIcons.predict,
      },
      {
        label: 'Carexa Connect',
        description: 'Sync devices, APIs & EHR workflows',
        to: '/platform/connect',
        icon: platformIcons.connect,
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    basePath: '/solutions',
    heading: 'SOLUTIONS',
    subheading: 'Configure continuous-care operations',
    layout: 'with-feature',
    items: [
      {
        label: 'Clinics & Outpatient Practices',
        description: 'Extend care between office visits',
        to: '/solutions/physician-groups',
        icon: Building2,
      },
      {
        label: 'Post-Acute & Residential Facilities',
        description: 'Give frontline teams a connected operating view',
        to: '/solutions/skilled-nursing',
        icon: Home,
      },
      {
        label: 'Enterprise Health Systems',
        description: 'Connect patient-generated information',
        to: '/solutions/health-systems',
        icon: Hospital,
      },
      {
        label: 'Population Health & ACOs',
        description: 'Support consistent population workflows',
        to: '/solutions/value-based-care',
        icon: HeartHandshake,
      },
      {
        label: 'Distributed & Digital Clinics',
        description: 'Coordinate work across a distributed care model',
        to: '/solutions/virtual-care',
        icon: MonitorSmartphone,
      },
    ],
    featured: {
      image: '/assets/3532ee2bb86870fc3681ec14ed9010ba8ee03d39.png',
      title: 'Nearly 800 Filipino nurses join global webinar on technology and patient care',
      tag: 'FEATURE',
      to: '/company/features',
    },
  },
  {
    id: 'programs',
    label: 'Programs',
    basePath: '/programs',
    heading: 'PROGRAMS',
    subheading: 'Structured, compliant monthly care programs',
    layout: 'with-feature',
    items: [
      {
        label: 'Remote Patient Monitoring (RPM)',
        description: 'Connected devices, review queues & audit trails',
        to: '/programs/rpm',
        icon: HeartPulse,
      },
      {
        label: 'Chronic Care Management (CCM)',
        description: 'Monthly care coordination with no device required',
        to: '/programs/ccm',
        icon: ClipboardCheck,
      },
      {
        label: 'Principal Care Management (PCM)',
        description: 'Intensive single-condition specialist workflows',
        to: '/programs/pcm',
        icon: Stethoscope,
      },
    ],
    featured: {
      image: '/assets/cb8008fbfeb0ff9da24b4a4e40ee28b93e3d9b0c.png',
      title: 'Launch remote monitoring & grow into broader care operations',
      tag: 'PROGRAMS',
      to: '/programs/rpm',
    },
  },
  {
    id: 'company',
    label: 'Company',
    basePath: '/company',
    heading: 'COMPANY',
    subheading: 'Extending the reach of care teams beyond the clinic',
    layout: 'with-feature',
    items: [
      {
        label: 'About',
        description: 'Mission, leadership, and our continuous-care story',
        to: '/company/about',
        icon: Info,
      },
      {
        label: 'Security',
        description: 'Role-based access, auditability, and human oversight',
        to: '/company/security',
        icon: ShieldCheck,
      },
      {
        label: 'Media',
        description: 'Articles, implementation guides, and operational workflows',
        to: '/company/features',
        icon: PlaySquare,
      },
      {
        label: 'Contact',
        description: 'Schedule a platform conversation or security review',
        to: '/#contact',
        icon: Contact,
        action: 'demo',
      },
    ],
    featured: {
      image: '/assets/80dc8b2fd1808dc876bce1c5b6cd4c3316805dcc.png',
      title: 'Care should not end when the encounter does',
      tag: 'OUR STORY',
      to: '/company/about',
    },
  },
];

export function Navbar({
  onBookDemo,
  dark: darkProp = false,
  autoSwitchOnScroll = false,
}: NavbarProps) {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const dark = autoSwitchOnScroll ? !pastHero : darkProp;
  const activeGroup = menuGroups.find((g) => g.id === openMenu) ?? null;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      setPastHero(window.scrollY > window.innerHeight * 0.85);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Luma-style frosted page blur backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          setOpenMenu(null);
          setMobileOpen(false);
        }}
        className={`fixed inset-0 z-40 bg-[#0f172a]/20 backdrop-blur-[10px] transition-all duration-300 ${activeGroup || mobileOpen
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
          }`}
      />

      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${dark
          ? scrolled || openMenu || mobileOpen
            ? 'border-white/15 bg-[#031538]/92 text-white'
            : 'border-white/10 bg-[#031538]/60 text-white'
          : scrolled || openMenu || mobileOpen
            ? 'border-[#e2e8f0] bg-white/98 text-[#0f172a]'
            : 'border-[#e2e8f0]/80 bg-white/95 text-[#0f172a]'
          }`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
          {/* Flush Full-Width Fixed Top Navbar */}
          <nav className="flex h-[64px] w-full items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
            {/* Left: Logo */}
            <div className="flex items-center justify-start">
              <Link to="/" className="shrink-0" onClick={() => setOpenMenu(null)}>
                <CarexaLogo dark={dark} className="h-[22px] w-auto" />
              </Link>
            </div>

            {/* Center: Main Hover Nav Links */}
            <div className="hidden items-center justify-center gap-4 lg:flex xl:gap-6">
              {menuGroups.map((group) => {
                const isRouteActive = pathname.startsWith(group.basePath);
                const isOpen = openMenu === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onMouseEnter={() => setOpenMenu(group.id)}
                    onClick={() => setOpenMenu(isOpen ? null : group.id)}
                    className={`flex h-[38px] items-center gap-1.5 rounded-[8px] px-4 text-[14px] font-medium tracking-[-0.005em] transition-colors duration-200 ${dark
                      ? isOpen || isRouteActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/85 hover:bg-white/10 hover:text-white'
                      : isOpen || isRouteActive
                        ? 'bg-[#eff6ff] text-[#002d5e]'
                        : 'text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a]'
                      }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen
                        ? dark
                          ? 'rotate-180 text-white'
                          : 'rotate-180 text-[#005eb8]'
                        : dark
                          ? 'text-white/65'
                          : 'text-[#94a3b8]'
                        }`}
                      strokeWidth={ICON_STROKE}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Primary CTA + Mobile Toggle */}
            <div className="flex items-center justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onBookDemo}
                className={`hidden h-[40px] items-center justify-center rounded-[8px] px-5 font-display text-[14px] font-semibold tracking-[-0.01em] transition sm:inline-flex ${dark
                  ? 'bg-white text-[#031538] hover:bg-[#e6f2ff]'
                  : 'bg-[#005eb8] text-white hover:bg-[#003e7e]'
                  }`}
              >
                Book a demo
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                className={`rounded-[4px] p-2 transition lg:hidden ${dark
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0f172a] hover:bg-[#f1f5f9]'
                  }`}
              >
                {mobileOpen ? <X className="h-5 w-5" strokeWidth={ICON_STROKE} /> : <Menu className="h-5 w-5" strokeWidth={ICON_STROKE} />}
              </button>
            </div>
          </nav>

          {/* Desktop Floating Mega Menu with side & top padding below fixed navbar */}
          {activeGroup && (
            <div className="absolute inset-x-0 top-full hidden lg:block">
              <div className="mx-auto max-w-[1280px] px-5 pt-2.5 sm:px-8 lg:px-10">
                <div className="animate-dropdown-in rounded-[12px] border border-[#e2e8f0] bg-white px-8 py-9 text-[#0f172a] xl:px-10">
                  <div className="grid grid-cols-3 gap-x-10 gap-y-7">
                  {activeGroup.items.map((item, idx) => {
                    const Icon = item.icon;
                    const isItemActive = pathname === item.to;
                    const iconColors = [
                      'text-[#005eb8]',
                      'text-[#1e7ee0]',
                      'text-[#0a3586]',
                      'text-[#2563eb]',
                      'text-[#0369a1]',
                      'text-[#0284c7]',
                    ];
                    const iconColor = iconColors[idx % iconColors.length];

                    const content = (
                      <>
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={`h-[20px] w-[20px] shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconColor}`}
                            strokeWidth={ICON_STROKE}
                          />
                          <span
                            className={`font-display text-[18px] font-medium leading-[1.2] tracking-[-0.02em] transition-colors ${isItemActive
                              ? 'text-[#005eb8]'
                              : 'text-[#051d54] group-hover:text-[#005eb8]'
                              }`}
                          >
                            {item.label}
                          </span>
                        </div>
                        <p className="mt-1.5 pl-[30px] text-[13.5px] font-normal leading-[1.5] text-[#475569]">
                          {item.description}
                        </p>
                      </>
                    );

                    const itemClass = `group -m-3 flex flex-col items-start rounded-[8px] p-3 text-left transition-colors ${isItemActive ? 'bg-[#f4f7ff]' : 'hover:bg-[#f8fafc]'
                      }`;

                    if (item.action === 'demo') {
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            onBookDemo();
                          }}
                          className={itemClass}
                        >
                          {content}
                        </button>
                      );
                    }

                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className={itemClass}
                      >
                        {content}
                      </Link>
                    );
                  })}

                  {/* Fill empty grid space cleanly without box clutter */}
                  {activeGroup.items.length === 5 && (
                    <div className="flex items-center px-3 py-2">
                      <p className="text-[14px] leading-[1.5] text-[#64748b]">
                        {activeGroup.subheading}
                      </p>
                    </div>
                  )}

                  {activeGroup.items.length === 4 && (
                    <div className="col-span-2 flex items-center px-3 py-2">
                      <p className="text-[14px] leading-[1.5] text-[#64748b]">
                        {activeGroup.subheading}
                      </p>
                    </div>
                  )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile Responsive Drawer */}
          {mobileOpen && (
            <div className="absolute inset-x-0 top-full px-3 pt-2 lg:hidden">
              <div
                className={`max-h-[80vh] overflow-y-auto rounded-[8px] border p-4 ${dark
                  ? 'border-white/15 bg-[#071226] text-white'
                  : 'border-[#e2e8f0] bg-white text-[#0f172a]'
                  }`}
              >
                <div className="flex flex-col gap-1">
                  {menuGroups.map((group) => {
                    const expanded = mobileExpanded === group.id;
                    return (
                      <div
                        key={group.id}
                        className={`border-b last:border-none ${dark ? 'border-white/10' : 'border-[#f1f5f9]'
                          }`}
                      >
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(expanded ? null : group.id)}
                          className="flex w-full items-center justify-between rounded-[4px] px-3 py-3 text-left text-[15px] font-semibold"
                        >
                          <span>{group.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${expanded
                              ? dark
                                ? 'rotate-180 text-[#7cc0ff]'
                                : 'rotate-180 text-[#005eb8]'
                              : 'text-[#94a3b8]'
                              }`}
                            strokeWidth={ICON_STROKE}
                          />
                        </button>
                        {expanded && (
                          <div className="mb-3 flex flex-col gap-1 pl-1">
                            {group.items.map((item) => {
                              const Icon = item.icon;
                              if (item.action === 'demo') {
                                return (
                                  <button
                                    key={item.label}
                                    type="button"
                                    onClick={() => {
                                      setMobileOpen(false);
                                      onBookDemo();
                                    }}
                                    className={`flex items-start gap-3 rounded-[4px] px-3 py-2.5 text-left ${dark ? 'hover:bg-white/5' : 'hover:bg-[#f8fafc]'
                                      }`}
                                  >
                                    <span
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] ${dark
                                        ? 'border border-white/12 bg-[#030916] text-[#7cc0ff]'
                                        : 'bg-[#eff6ff] text-[#002d5e]'
                                        }`}
                                    >
                                      <Icon className="h-4 w-4" strokeWidth={ICON_STROKE} />
                                    </span>
                                    <div>
                                      <div className="text-[14px] font-semibold">{item.label}</div>
                                      <div className={`text-[12px] ${dark ? 'text-[#94a3b8]' : 'text-[#64748b]'}`}>
                                        {item.description}
                                      </div>
                                    </div>
                                  </button>
                                );
                              }
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  onClick={() => setMobileOpen(false)}
                                  className={`flex items-start gap-3 rounded-[4px] px-3 py-2.5 ${dark ? 'hover:bg-white/5' : 'hover:bg-[#f8fafc]'
                                    }`}
                                >
                                  <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] ${dark
                                      ? 'border border-white/12 bg-[#030916] text-[#7cc0ff]'
                                      : 'bg-[#eff6ff] text-[#002d5e]'
                                      }`}
                                  >
                                    <Icon className="h-4 w-4" strokeWidth={ICON_STROKE} />
                                  </span>
                                  <div>
                                    <div className="text-[14px] font-semibold">{item.label}</div>
                                    <div className={`text-[12px] ${dark ? 'text-[#94a3b8]' : 'text-[#64748b]'}`}>
                                      {item.description}
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onBookDemo();
                    }}
                    className={`mt-3 h-[44px] w-full rounded-[4px] font-display text-[15px] font-semibold ${dark
                      ? 'bg-[#7cc0ff] text-[#030916]'
                      : 'bg-[#005eb8] text-white'
                      }`}
                  >
                    Book a demo
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
