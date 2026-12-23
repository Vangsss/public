import { Check, Search, Upload, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import * as React from 'react';
import { cn } from './cn';
import { Kbd } from './basics';

export const SPRING = { type: 'spring', stiffness: 500, damping: 40 } as const;
export const EASE = [0.22, 1, 0.36, 1] as const;

export interface SegmentedOption<V extends string> { value: V; label?: React.ReactNode; icon?: React.ReactNode; title?: string; disabled?: boolean }
/** A grey pill track with a white thumb that slides. Arrow keys move the choice. */
export function Segmented<V extends string>({
  value,
  onValueChange,
  options,
  size = 'sm',
  className,
  label,
  fill,
  disabled,
}: {
  value: V;
  onValueChange: (v: V) => void;
  options: SegmentedOption<V>[];
  /** sm 28, md 32 */
  size?: 'sm' | 'md';
  className?: string;
  /** accessible name of the group */
  label?: string;
  /** stretch to the container, equal segments */
  fill?: boolean;
  /** the whole control is locked (it still shows its value) */
  disabled?: boolean;
}) {
  const id = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const move = (from: number, dir: number) => {
    for (let n = 1; n <= options.length; n++) {
      const i = (from + dir * n + options.length) % options.length;
      if (!options[i].disabled) {
        onValueChange(options[i].value);
        refs.current[i]?.focus();
        return;
      }
    }
  };
  return (
    <div role="radiogroup" aria-label={label} data-slot="segmented" className={cn('relative inline-flex shrink-0 items-stretch rounded-full bg-track p-0.5 shadow-[inset_0_0_0_1px_var(--line)]', size === 'sm' ? 'h-7' : 'h-8', fill && 'flex w-full', disabled && 'opacity-55', className)} aria-disabled={disabled || undefined}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={typeof o.label === 'string' || !o.title ? undefined : o.title}
            title={o.title}
            disabled={o.disabled || disabled}
            tabIndex={on ? 0 : -1}
            onClick={() => onValueChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
              if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
            }}
            className={cn(
              'group/seg relative inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full text-body font-medium whitespace-nowrap transition-colors duration-180 ease-out disabled:opacity-45 [&_svg]:size-3.5 [&_svg]:shrink-0',
              o.label != null ? 'px-3' : size === 'sm' ? 'w-7' : 'w-8',
              fill && 'flex-1',
              // an option that is not chosen answers the pointer: a wash on hover, a deeper one on press (inside the track's radius)
              on ? 'text-ink' : 'text-sub hover:bg-hover hover:text-ink active:bg-active',
            )}
          >
            {on && <motion.span layoutId={`seg-${id}`} transition={SPRING} className="absolute inset-0 rounded-full bg-raised shadow-1 dark:bg-[#2e2e2e]" style={{ borderRadius: 999 }} />}
            <span className="relative inline-flex min-w-0 items-center gap-1.5 transition-transform duration-120 ease-out group-active/seg:scale-[0.97]">
              {o.icon}
              {o.label != null && <span className="truncate">{o.label}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export interface Step { id: string; label: string; hint?: string }
/** The create stepper: done steps show an ink check on the grey tone and can be clicked to go back. Ink and greys only (green is for a real status), 1px connectors. */
export function SegmentedSteps({ steps, current, onStepClick, className }: { steps: Step[]; current: string; onStepClick?: (id: string) => void; className?: string }) {
  const at = Math.max(0, steps.findIndex((s) => s.id === current));
  return (
    <ol data-slot="steps" className={cn('flex min-w-0 items-center gap-1', className)}>
      {steps.map((s, i) => {
        const state = i < at ? 'done' : i === at ? 'current' : 'todo';
        const clickable = state === 'done' && !!onStepClick;
        const inner = (
          <>
            <span className={cn('grid size-[18px] shrink-0 place-items-center rounded-full text-[10px] leading-none font-medium transition-colors duration-180 ease-out', state === 'done' && 'bg-track text-ink', state === 'current' && 'bg-primary text-primary-fg', state === 'todo' && 'bg-track text-muted')}>
              {state === 'done' ? <Check className="size-2.5!" strokeWidth={2.5} /> : <span className="num">{i + 1}</span>}
            </span>
            <span className={cn('truncate text-body font-medium transition-colors duration-180', state === 'current' ? 'text-ink' : state === 'done' ? 'text-sub' : 'text-muted')}>{s.label}</span>
          </>
        );
        return (
          <li key={s.id} className="flex min-w-0 items-center gap-1" aria-current={state === 'current' ? 'step' : undefined}>
            {i > 0 && <span aria-hidden className={cn('h-px w-4 shrink-0 transition-colors duration-180', i <= at ? 'bg-faint' : 'bg-line-strong')} />}
            {clickable ? (
              <button type="button" title={s.hint ?? `Back to ${s.label.toLowerCase()}`} onClick={() => onStepClick!(s.id)} className="flex h-7 min-w-0 items-center gap-1.5 rounded-full pr-2.5 pl-1.5 transition-colors duration-120 hover:bg-hover active:bg-active">
                {inner}
              </button>
            ) : (
              <span title={s.hint} className="flex h-7 min-w-0 items-center gap-1.5 pr-2.5 pl-1.5">{inner}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Search input: a soft grey pill that turns white with a halo on focus. Icon, clear button, optional key hint. Controlled. */
export function SearchField({
  value,
  onValueChange,
  placeholder = 'Search',
  size = 'sm',
  keys,
  className,
  autoFocus,
  onKeyDown,
  ref,
  label,
}: {
  value: string;
  onValueChange: (v: string) => void;
  placeholder?: string;
  size?: 'sm' | 'md';
  /** key hint shown while empty, e.g. "⌘K" or "/" */
  keys?: string;
  className?: string;
  autoFocus?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  ref?: React.Ref<HTMLInputElement>;
  label?: string;
}) {
  return (
    <div data-slot="search-field" className={cn('relative flex w-full min-w-0 items-center rounded-full bg-field shadow-field transition-[background-color,box-shadow] duration-180 ease-out hover:bg-field-hover field-focus', size === 'sm' ? 'h-7' : 'h-8', className)}>
      <Search className={cn('pointer-events-none absolute text-muted', size === 'sm' ? 'left-2.5 size-3.5' : 'left-3 size-4')} />
      <input
        ref={ref}
        type="text"
        role="searchbox"
        aria-label={label ?? placeholder}
        value={value}
        autoFocus={autoFocus}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) { e.stopPropagation(); onValueChange(''); }
          onKeyDown?.(e);
        }}
        className={cn('h-full w-full min-w-0 rounded-full bg-transparent text-body text-ink outline-none placeholder:text-faint', size === 'sm' ? 'pr-8 pl-8' : 'pr-9 pl-9')}
      />
      {value ? (
        <button type="button" aria-label="Clear search" onClick={() => onValueChange('')} className="absolute right-1 grid size-5 place-items-center rounded-full text-muted transition-colors duration-120 hover:bg-hover hover:text-ink">
          <X className="size-3.5" />
        </button>
      ) : keys ? (
        <Kbd className="pointer-events-none absolute right-1.5 bg-transparent px-1 text-muted">{keys}</Kbd>
      ) : null}
    </div>
  );
}

/** File drop target with a click-to-pick fallback. `active` lets a drag-and-drop owner force the highlight. */
export function DropZone({
  onFiles,
  accept,
  multiple = true,
  title = 'Drop files here',
  hint = 'or click to choose',
  icon,
  active,
  disabled,
  className,
  children,
}: {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  title?: string;
  hint?: string;
  icon?: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const [over, setOver] = React.useState(false);
  const input = React.useRef<HTMLInputElement>(null);
  const on = active || over;
  return (
    <div
      data-slot="drop-zone"
      data-active={on ? '' : undefined}
      onDragOver={(e) => { if (disabled || !e.dataTransfer.types.includes('Files')) return; e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        if (disabled) return;
        e.preventDefault();
        setOver(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
      }}
      className={cn(
        'relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-box border border-dashed border-line-strong bg-sunken px-4 py-6 text-center transition-[border-color,background-color] duration-180 ease-out',
        !disabled && 'hover:border-faint hover:bg-tray',
        on && 'border-ink bg-accent-soft hover:border-ink',
        disabled && 'opacity-45',
        className,
      )}
    >
      {children ?? (
        <>
          <span className={cn('mb-1 text-muted [&_svg]:size-5', on && 'text-ink')}>{icon ?? <Upload />}</span>
          <span className="text-body font-medium text-ink">{title}</span>
          <span className="text-small text-muted">{hint}</span>
        </>
      )}
      <button type="button" disabled={disabled} aria-label={title} onClick={() => input.current?.click()} className="absolute inset-0 rounded-box" />
      <input ref={input} type="file" hidden accept={accept} multiple={multiple} onChange={(e) => { const files = Array.from(e.target.files ?? []); e.target.value = ''; if (files.length) onFiles(files); }} />
    </div>
  );
}

/** The selection action pill. Put it inside a `relative` pane body; it floats at the bottom centre. */
export function FloatingBar({ open, children, className, label = 'Selection actions' }: { open: boolean; children: React.ReactNode; className?: string; label?: string }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-4" data-slot="floating-bar">
          <motion.div
            role="toolbar"
            aria-label={label}
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE }}
            className={cn('pointer-events-auto flex h-11 max-w-full min-w-0 items-center gap-1 rounded-full bg-raised p-1.5 shadow-2', className)}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
/** The count at the start of a FloatingBar: "3 selected". */
export function FloatingBarLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('px-2.5 text-body font-medium whitespace-nowrap text-ink', className)}>{children}</span>;
}
export function FloatingBarDivider() {
  return <span aria-hidden className="mx-1 h-4 w-px shrink-0 bg-line-strong" />;
}
