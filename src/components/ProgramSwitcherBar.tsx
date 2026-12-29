import { Link } from 'react-router-dom';
import { HeartPulse, ClipboardCheck, Stethoscope } from 'lucide-react';
import { ICON_STROKE } from './icons';

const programs = [
  {
    id: 'rpm',
    to: '/programs/rpm',
    label: 'RPM',
    full: 'Remote Patient Monitoring',
    summary: 'Connected devices · Daily vitals',
    icon: HeartPulse,
  },
  {
    id: 'ccm',
    to: '/programs/ccm',
    label: 'CCM',
    full: 'Chronic Care Management',
    summary: '2+ conditions · No device needed',
    icon: ClipboardCheck,
  },
  {
    id: 'pcm',
    to: '/programs/pcm',
    label: 'PCM',
    full: 'Principal Care Management',
    summary: '1 high-risk condition · Specialist focus',
    icon: Stethoscope,
  },
] as const;

export function ProgramSwitcherBar({ active }: { active: 'rpm' | 'ccm' | 'pcm' }) {
  return (
    <div className="w-full border-b border-[#e2e8f0] bg-white">
      <div
        role="navigation"
        aria-label="Care programs"
        className="mx-auto grid max-w-[1280px] grid-cols-1 divide-y divide-[#e2e8f0] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10"
      >
        {programs.map((prog) => {
          const Icon = prog.icon;
          const isActive = prog.id === active;
          return (
            <Link
              key={prog.id}
              to={prog.to}
              className={`group relative flex items-center gap-3.5 px-4 py-4 transition-colors sm:justify-center sm:px-6 sm:py-5 ${
                isActive ? 'bg-[#f4f8ff]' : 'bg-white hover:bg-[#f8fafc]'
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                  isActive
                    ? 'border-[#005eb8] bg-[#005eb8] text-white'
                    : 'border-[#dbeafe] bg-[#eff6ff] text-[#005eb8] group-hover:border-[#005eb8]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={ICON_STROKE} />
              </span>
              <div className="min-w-0">
                <p
                  className={`font-display text-[14.5px] font-semibold leading-tight ${
                    isActive ? 'text-[#005eb8]' : 'text-[#051d54]'
                  }`}
                >
                  {prog.label} ·{' '}
                  <span className="font-normal text-[#475569]">{prog.full}</span>
                </p>
                <p className="mt-0.5 text-[12px] text-[#64748b]">{prog.summary}</p>
              </div>
              <span
                className={`absolute inset-x-0 bottom-0 h-[2px] transition-colors ${
                  isActive ? 'bg-[#005eb8]' : 'bg-transparent'
                }`}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

