import { cn } from '@/kit/cn';

const SIZE = { 12: 'size-3', 14: 'size-3.5', 16: 'size-4' } as const;

/** Spinner: 12 / 14 / 16. Never alone on an empty page (use a Skeleton there). */
export function Spinner({ size = 14, className, label = 'Loading' }: { size?: 12 | 14 | 16; className?: string; label?: string }) {
  return (
    <svg role="status" aria-label={label} viewBox="0 0 16 16" fill="none" className={cn('animate-spin', SIZE[size], className)} data-slot="spinner">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.75" />
      <path d="M14.25 8A6.25 6.25 0 0 0 8 1.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
