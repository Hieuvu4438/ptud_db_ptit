import {
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  Globe,
  Layers,
  Lightbulb,
  Radio,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import type { TopicId } from '../../types/quiz';

export type TopicPillarKey = 'foundation' | 'ui' | 'data' | 'ship';

export interface TopicVisualMeta {
  icon: LucideIcon;
  pillar: TopicPillarKey;
  pillarLabel: string;
  colorVar: string;
  softVar: string;
  borderVar: string;
}

const PILLAR_TOKENS: Record<
  TopicPillarKey,
  { label: string; colorVar: string; softVar: string; borderVar: string }
> = {
  foundation: {
    label: 'Sản phẩm & Kiến trúc',
    colorVar: 'var(--pillar-foundation)',
    softVar: 'var(--pillar-foundation-soft)',
    borderVar: 'var(--pillar-foundation-border)',
  },
  ui: {
    label: 'Giao diện & Thiết bị',
    colorVar: 'var(--pillar-ui)',
    softVar: 'var(--pillar-ui-soft)',
    borderVar: 'var(--pillar-ui-border)',
  },
  data: {
    label: 'Mạng, Dữ liệu & Async',
    colorVar: 'var(--pillar-data)',
    softVar: 'var(--pillar-data-soft)',
    borderVar: 'var(--pillar-data-border)',
  },
  ship: {
    label: 'Bảo mật, Kiểm thử & Phát hành',
    colorVar: 'var(--pillar-ship)',
    softVar: 'var(--pillar-ship-soft)',
    borderVar: 'var(--pillar-ship-border)',
  },
};

const TOPIC_ASSIGNMENTS: Record<TopicId, { icon: LucideIcon; pillar: TopicPillarKey }> = {
  'MAD-MVP': { icon: Lightbulb, pillar: 'foundation' },
  'MAD-ARCH': { icon: Layers, pillar: 'foundation' },
  'MAD-TEAM': { icon: GitBranch, pillar: 'foundation' },
  'MAD-UXUI': { icon: Smartphone, pillar: 'ui' },
  'MAD-FLOW': { icon: RefreshCw, pillar: 'ui' },
  'MAD-API': { icon: Globe, pillar: 'data' },
  'MAD-DATA': { icon: Database, pillar: 'data' },
  'MAD-ASYNC': { icon: Cpu, pillar: 'data' },
  'MAD-DEVICE': { icon: Radio, pillar: 'ui' },
  'MAD-SEC': { icon: ShieldCheck, pillar: 'ship' },
  'MAD-TEST': { icon: FlaskConical, pillar: 'ship' },
  'MAD-RELEASE': { icon: Rocket, pillar: 'ship' },
};

export const TOPIC_VISUAL_META: Record<TopicId, TopicVisualMeta> = (
  Object.keys(TOPIC_ASSIGNMENTS) as TopicId[]
).reduce(
  (acc, topicId) => {
    const { icon, pillar } = TOPIC_ASSIGNMENTS[topicId];
    const token = PILLAR_TOKENS[pillar];
    acc[topicId] = {
      icon,
      pillar,
      pillarLabel: token.label,
      colorVar: token.colorVar,
      softVar: token.softVar,
      borderVar: token.borderVar,
    };
    return acc;
  },
  {} as Record<TopicId, TopicVisualMeta>
);
