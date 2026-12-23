import type * as React from 'react';
import { cn } from '@/kit';
/** The 52px pane header (Cortex shell/PaneHeader): title, children right after it, view controls on the right. */
export function PaneHeader({ title, crumb, right, children }: { title: React.ReactNode; crumb?: { label: string; href: string }; right?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="flex h-[52px] shrink-0 items-center gap-3 px-5">
      <div className="flex min-w-0 items-center gap-1.5">
        {crumb && <><a href={crumb.href} className="-mx-1.5 truncate rounded-full px-1.5 py-0.5 text-body text-sub transition-colors duration-120 hover:bg-hover hover:text-ink">{crumb.label}</a><span className="text-faint">/</span></>}
        <h1 className="min-w-0 truncate text-title text-ink">{title}</h1>
      </div>
      {children && <div className="flex min-w-0 items-center gap-2">{children}</div>}
      {right && <div className="ml-auto flex shrink-0 items-center gap-1.5">{right}</div>}
    </header>
  );
}
export function PaneBody({ className, children, padding = true, ...p }: React.ComponentProps<'div'> & { padding?: boolean }) {
  return <div className={cn('relative min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto', padding && 'px-5 pt-1 pb-5', className)} {...p}>{children}</div>;
}
/** a grey tray holding white cards 6px apart */
export function Tray({ className, ...p }: React.ComponentProps<'div'>) { return <div className={cn('rounded-box bg-tray p-1.5', className)} {...p} />; }
export function Eyebrow({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return <div className="flex h-7 items-center gap-2 px-1"><h2 className="eyebrow">{children}</h2>{right && <div className="ml-auto flex items-center gap-1.5">{right}</div>}</div>;
}
export function Stat({ label, value, hint, href }: { label: string; value: React.ReactNode; hint?: React.ReactNode; href?: string }) {
  const C = (href ? 'a' : 'div') as 'a';
  return (
    <C href={href} className={cn('flex min-w-0 flex-col gap-1 rounded-card bg-panel px-4 py-3.5 dark:bg-raised', href && 'transition-[background-color,transform] duration-180 hover:bg-sunken active:scale-[0.99] dark:hover:bg-track')}>
      <span className="text-small text-muted">{label}</span>
      <span className="num text-h2 text-ink">{value}</span>
      {hint && <span className="truncate text-small text-muted">{hint}</span>}
    </C>
  );
}
