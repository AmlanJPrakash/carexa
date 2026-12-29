import {
  Activity,
  Workflow,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Plug,
  type LucideIcon,
} from 'lucide-react';

/**
 * Single source of truth for Carexa icon styling so every icon
 * across the navbar, homepage, cards, and inner pages shares the
 * exact same Lucide family and stroke weight.
 */
export const ICON_STROKE = 1.75;

export const platformIcons = {
  monitor: Activity,
  flow: Workflow,
  engage: MessageSquare,
  copilot: Sparkles,
  predict: TrendingUp,
  connect: Plug,
} as const satisfies Record<string, LucideIcon>;

export type PlatformModuleId = keyof typeof platformIcons;
