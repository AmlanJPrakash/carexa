import { Link } from 'react-router-dom';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';
import { ICON_STROKE } from './icons';

interface MinimalFeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  to?: string;
  muted?: boolean;
}

export function MinimalFeatureCard({
  icon: Icon,
  title,
  description,
  to,
  muted = false,
}: MinimalFeatureCardProps) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-4">
        <Icon
          className="h-[22px] w-[22px] shrink-0 text-[#94a3b8] transition-all duration-300 group-hover:scale-105 group-hover:text-[#005eb8]"
          strokeWidth={ICON_STROKE}
        />
        {to && (
          <span className="flex h-8 w-8 shrink-0 -translate-x-1 translate-y-1 items-center justify-center rounded-full border border-[#dbeafe] bg-[#f4f8ff] text-[#005eb8] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" strokeWidth={ICON_STROKE} />
          </span>
        )}
      </div>

      <h3 className="mt-6 font-display text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#051d54]">
        {title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.58] text-[#64748b]">
        {description}
      </p>
    </>
  );

  const baseClass = `group flex h-full flex-col rounded-[12px] border p-7 transition-colors duration-300 ${
    muted
      ? 'border-[#e2e8f0] bg-[#f4f6f9]'
      : 'border-[#e9edf3] bg-white hover:border-[#cbd5e1]'
  }`;

  if (to) {
    return (
      <Link to={to} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return <article className={baseClass}>{inner}</article>;
}
