import type { ReactNode } from 'react';

interface MasteryRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  colorVar?: string;
  trackVar?: string;
  label: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Tactile SVG Mastery Ring with rounded caps, tabular center readout, and accessible progress semantics.
 */
export function MasteryRing({
  percent,
  size = 112,
  strokeWidth = 9,
  colorVar,
  trackVar = 'var(--bg-subtle)',
  label,
  children,
  className = '',
}: MasteryRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  const resolvedColor =
    colorVar ??
    (clamped >= 100
      ? 'var(--success)'
      : clamped >= 50
        ? 'var(--accent)'
        : clamped > 0
          ? 'var(--accent)'
          : 'var(--border-strong)');

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackVar}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset,stroke] duration-500 ease-out"
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}
