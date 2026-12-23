import { Check, X } from 'lucide-react';
import * as React from 'react';
import { cn } from './cn';

/** Key hint: `<Kbd>⌘K</Kbd>`. A soft grey key, radius 6, micro type. */
export function Kbd({ className, children, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd data-slot="kbd" className={cn('inline-flex h-5 min-w-5 items-center justify-center rounded-kbd bg-track px-1.5 font-sans text-micro text-sub', className)} {...props}>
      {children}
    </kbd>
  );
}

export type Tone = 'neutral' | 'ok' | 'warn' | 'bad' | 'accent';
const TONES: Record<Tone, string> = {
  neutral: 'bg-track text-sub',
  ok: 'bg-ok-soft text-ok',
  warn: 'bg-warn-soft text-warn',
  bad: 'bg-bad-soft text-bad',
  accent: 'bg-accent-soft text-accent',
};
/** Pill: a soft chip, 20 high, 11/500, no edge. `dot` takes any CSS colour (an aesthetic's swatch); `icon` a 12px icon. */
export function Badge({ tone = 'neutral', dot, icon, className, children, ...props }: React.ComponentProps<'span'> & { tone?: Tone; dot?: string; icon?: React.ReactNode }) {
  return (
    <span data-slot="badge" className={cn('inline-flex h-5 max-w-full min-w-0 shrink-0 items-center gap-1 rounded-full px-2 text-micro whitespace-nowrap [&_svg]:size-3 [&_svg]:shrink-0', (dot || icon) && 'pl-1.5', TONES[tone], className)} {...props}>
      {dot && <span className="size-2 shrink-0 rounded-full shadow-[inset_0_0_0_1px_var(--line-strong)]" style={{ background: dot }} />}
      {icon}
      <span className="truncate">{children}</span>
    </span>
  );
}
export { Badge as Pill };

export type DotStatus = 'idle' | 'running' | 'ok' | 'warn' | 'bad';
const DOTS: Record<DotStatus, string> = { idle: 'bg-faint', running: 'bg-accent', ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad' };
const DOT_LABEL: Record<DotStatus, string> = { idle: 'Idle', running: 'Running', ok: 'Done', warn: 'Needs attention', bad: 'Failed' };
/** 6px dot in a 14px box (lines up with 14px icons). `running` pulses. */
export function StatusDot({ status = 'idle', label, className }: { status?: DotStatus; label?: string; className?: string }) {
  return (
    <span role="img" aria-label={label ?? DOT_LABEL[status]} title={label} data-slot="status-dot" data-status={status} className={cn('relative inline-grid size-3.5 shrink-0 place-items-center', className)}>
      {status === 'running' && <span className="absolute size-1.5 animate-pulse-ring rounded-full bg-accent" />}
      <span className={cn('relative size-1.5 rounded-full', DOTS[status])} />
    </span>
  );
}

/**
 * The one "this is being worked on" dot: a small dot with a ring that leaves it. It takes the text colour, so it works on
 * a white card (ink), on a picture (white) and on the night surfaces.  <LiveDot className="text-white" />
 */
export function LiveDot({ className }: { className?: string }) {
  return (
    <span aria-hidden data-slot="live-dot" className={cn('relative inline-grid size-1.5 shrink-0 place-items-center', className)}>
      <span className="absolute inset-0 animate-pulse-ring rounded-full bg-current" />
      <span className="relative size-full rounded-full bg-current" />
    </span>
  );
}

/** The engine's shared sweep: every skeleton on screen moves in one phase. Static under reduced motion. */
export function Skeleton({ className, style, ...props }: React.ComponentProps<'div'>) {
  const delay = React.useMemo(() => `${-Math.round(performance.now() % 1600)}ms`, []);
  return <div aria-hidden data-slot="skeleton" className={cn('cx-skeleton rounded-kbd', className)} style={{ ['--sweep-delay' as string]: delay, ...style }} {...props} />;
}

/** A white card, radius 20, lifted by a soft shadow (no border). Put it on a grey tray or straight on the pane. `interactive` adds a hover lift and a press. */
export function Card({ className, interactive, ...props }: React.ComponentProps<'div'> & { interactive?: boolean }) {
  return (
    <div
      data-slot="card"
      className={cn(
        'min-w-0 rounded-box bg-panel shadow-1 dark:bg-raised',
        interactive && 'transition-[box-shadow,transform,translate,scale] duration-180 ease-out hover:shadow-lift active:scale-[0.99] active:shadow-1',
        className,
      )}
      {...props}
    />
  );
}

/** Icon 20, title, one line, one action. Says what will appear here. */
export function EmptyState({ icon, title, description, action, className, size = 'md' }: { icon?: React.ReactNode; title: string; description?: React.ReactNode; action?: React.ReactNode; className?: string; size?: 'sm' | 'md' }) {
  return (
    // it arrives like every other block (fade, blur, a small rise) instead of popping in
    <div data-slot="empty-state" className={cn('flex min-h-0 animate-rise flex-col items-center justify-center text-center', size === 'md' ? 'gap-4 px-6 py-14' : 'gap-3 px-4 py-8', className)}>
      {icon && <div className="grid size-11 place-items-center rounded-card bg-track text-sub [&_svg]:size-5">{icon}</div>}
      <div className="flex max-w-[44ch] flex-col gap-1">
        <h3 className={cn(size === 'md' ? 'text-title' : 'text-body font-medium', 'text-balance text-ink')}>{title}</h3>
        {/* often an error in words: it can be selected and copied */}
        {description && <p data-selectable className="text-body text-pretty text-sub">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Chip: a 28 high pill, grey tone at rest. Selected is one step deeper with ink text and a small check, never an ink fill
 *  (a row of selected chips must not read as a row of primary buttons). Selectable (`selected` + `onClick`) and removable (`onRemove`). Used for custom types and quick revisions. */
export function Chip({ selected, onRemove, icon, className, children, disabled, onClick, ...props }: Omit<React.ComponentProps<'span'>, 'onClick'> & { selected?: boolean; onRemove?: () => void; icon?: React.ReactNode; disabled?: boolean; onClick?: () => void }) {
  const label = (
    <>
      {selected ? <Check data-slot="chip-check" className="-ml-0.5 size-3!" strokeWidth={2.4} /> : icon}
      <span className="truncate">{children}</span>
    </>
  );
  return (
    <span
      data-slot="chip"
      data-selected={selected ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      className={cn(
        'inline-flex h-7 max-w-full min-w-0 items-center rounded-full bg-track text-small font-medium text-sub select-none',
        'transition-[background-color,color,transform,translate,scale,box-shadow] duration-180 ease-out [&_svg]:size-3.5 [&_svg]:shrink-0',
        // picked reads at a glance: solid ink with its check (founder 2026-11-15: crisp, logical states everywhere)
        !selected && onClick && !disabled && 'hover:bg-track-hover hover:text-ink',
        onClick && !disabled && 'cursor-pointer active:scale-[0.96]',
        selected && 'bg-ink text-panel',
        disabled && 'opacity-45',
        className,
      )}
      {...props}
    >
      {onClick ? (
        <button type="button" onClick={onClick} disabled={disabled} aria-pressed={selected} className={cn('inline-flex h-full min-w-0 items-center gap-1.5 rounded-full pl-3 transition-transform duration-120 active:scale-[0.97]', onRemove ? 'pr-1' : 'pr-3', !selected && 'hover:text-ink')}>
          {label}
        </button>
      ) : (
        <span className={cn('inline-flex h-full min-w-0 items-center gap-1.5 pl-3', onRemove ? 'pr-1' : 'pr-3')}>{label}</span>
      )}
      {onRemove && (
        <button type="button" aria-label="Remove" onClick={onRemove} disabled={disabled} className={cn('mr-1 grid size-5 shrink-0 place-items-center rounded-full transition-[background-color,color,transform,translate,scale] duration-120 active:scale-90', selected ? 'text-sub hover:bg-hover hover:text-ink' : 'text-muted hover:bg-hover hover:text-ink')}>
          <X className="size-3!" />
        </button>
      )}
    </span>
  );
}

/** Drag gutter between two regions. 8px wide, a soft 4px grip shows on hover and turns accent while dragging. */
export function ResizeHandle({
  onDrag,
  onStart,
  onEnd,
  onReset,
  onStep,
  orientation = 'vertical',
  className,
  label = 'Resize',
}: {
  /** px moved since the drag started (x for a vertical handle, y for a horizontal one) */
  onDrag: (delta: number) => void;
  onStart?: () => void;
  onEnd?: () => void;
  /** double-click */
  onReset?: () => void;
  /** arrow keys: -1 or 1 */
  onStep?: (dir: -1 | 1) => void;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
  label?: string;
}) {
  const [dragging, setDragging] = React.useState(false);
  const origin = React.useRef(0);
  const vertical = orientation === 'vertical';
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      aria-label={label}
      tabIndex={0}
      data-slot="resize-handle"
      data-dragging={dragging ? '' : undefined}
      className={cn('group/handle relative z-10 shrink-0 touch-none outline-none select-none', vertical ? 'w-2 cursor-col-resize' : 'h-2 cursor-row-resize', className)}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        origin.current = vertical ? e.clientX : e.clientY;
        setDragging(true);
        document.body.style.cursor = vertical ? 'col-resize' : 'row-resize';
        onStart?.();
      }}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        onDrag((vertical ? e.clientX : e.clientY) - origin.current);
      }}
      onPointerUp={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        e.currentTarget.releasePointerCapture(e.pointerId);
        setDragging(false);
        document.body.style.cursor = '';
        onEnd?.();
      }}
      onPointerCancel={() => {
        setDragging(false);
        document.body.style.cursor = '';
        onEnd?.();
      }}
      onDoubleClick={onReset}
      onKeyDown={(e) => {
        const back = vertical ? 'ArrowLeft' : 'ArrowUp';
        const fwd = vertical ? 'ArrowRight' : 'ArrowDown';
        if (e.key === back) { e.preventDefault(); onStep?.(-1); }
        if (e.key === fwd) { e.preventDefault(); onStep?.(1); }
        if (e.key === 'Enter') onReset?.();
      }}
    >
      <span
        className={cn(
          'absolute rounded-full bg-faint opacity-0 transition-[opacity,background-color] duration-120 ease-out group-hover/handle:opacity-100 group-focus-visible/handle:bg-accent group-focus-visible/handle:opacity-100 group-data-dragging/handle:bg-accent group-data-dragging/handle:opacity-100',
          vertical ? 'inset-y-6 left-[2px] w-1' : 'inset-x-6 top-[2px] h-1',
        )}
      />
    </div>
  );
}
