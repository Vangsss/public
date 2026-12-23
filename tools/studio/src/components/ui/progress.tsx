import { cn } from '@/kit/cn';

/** The 3px progress line. `value` 0..100; leave it out for an indeterminate run. */
export function Progress({ value, className, tone = 'accent', label = 'Progress' }: { value?: number; className?: string; tone?: 'accent' | 'ink' | 'ok'; label?: string }) {
  const fill = tone === 'ink' ? 'bg-ink' : tone === 'ok' ? 'bg-ok' : 'bg-accent';
  const known = typeof value === 'number';
  const pct = known ? Math.max(0, Math.min(100, value!)) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={known ? Math.round(pct) : undefined} data-slot="progress" className={cn('relative h-[3px] w-full overflow-hidden rounded-full bg-active', className)}>
      {known ? (
        <div className={cn('absolute inset-0 origin-left rounded-full transition-transform duration-260 ease-out', fill)} style={{ transform: `scaleX(${pct / 100})` }} />
      ) : (
        <div className={cn('absolute inset-y-0 left-0 w-full origin-left animate-indeterminate rounded-full', fill)} />
      )}
    </div>
  );
}
