import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { Spinner } from './spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'minimal' | 'ghost' | 'danger' | 'glass' | 'overlay';
export type ControlSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Every button is a pill. Material, not outline: ink with a top highlight, white with a soft shadow, a grey tone, or nothing.
const base =
  'relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap rounded-full font-medium outline-offset-2 ' +
  'transition-[transform,translate,scale,background-color,color,box-shadow,opacity,filter] duration-180 ease-out active:scale-[0.97] active:duration-120 ' +
  'disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 data-loading:text-transparent data-loading:cursor-progress ' +
  '[&_svg]:pointer-events-none [&_svg]:shrink-0';

const variants: Record<ButtonVariant, string> = {
  /** the one clear action of a view: the tactile ink pill */
  // switched off it is a flat grey pill with quiet words, like a disabled secondary: 45% of the ink read as a muddy grey
  // button in both themes. While it loads it keeps its ink (the spinner is drawn in its colours).
  primary: 'bg-primary fill-primary text-primary-fg shadow-tactile hover:shadow-tactile-hover disabled:not-data-loading:bg-track disabled:not-data-loading:bg-none disabled:not-data-loading:text-muted disabled:not-data-loading:opacity-100 disabled:not-data-loading:shadow-none',
  /** the default: a white pill lifted by a soft shadow. On the white pane it answers the pointer with a grey tone, and a
   *  disabled one is a flat grey pill with no shadow, so it cannot be mistaken for one that works */
  secondary: 'bg-raised text-ink shadow-1 hover:bg-sunken hover:shadow-lift active:shadow-1 wash-active data-[popup-open]:bg-sunken disabled:bg-track disabled:shadow-none dark:bg-track-hover dark:hover:bg-[#2e2e2e] dark:data-[popup-open]:bg-track dark:disabled:bg-track',
  /** a quiet grey-tone pill for toolbars and rows of equal actions */
  minimal: 'bg-track text-ink hover:bg-track-hover active:bg-track-hover data-[popup-open]:bg-track-hover',
  ghost: 'text-sub hover:bg-hover hover:text-ink active:bg-active data-[popup-open]:bg-active data-[popup-open]:text-ink',
  danger: 'bg-bad text-bad-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(120,30,20,0.24)] hover:brightness-110',
  /** on the night or on media only */
  // a control that sits ON a picture: dark glass with white on it, so it reads on a white design and on a black one alike
  // (founder 2026-11-14: "just dark like black with bg blur and white stuff on it always... they're not visible at all")
  overlay: 'bg-black/60 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),0_1px_6px_rgba(0,0,0,0.25)] backdrop-blur-md hover:bg-black/75 active:bg-black/85',
  glass: 'bg-white/14 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-md hover:bg-white/22 active:bg-white/26',
};

const sizes: Record<ControlSize, string> = {
  xs: 'h-6 gap-1 px-2.5 text-small font-medium has-[>svg:first-child]:pl-2 has-[>svg:last-child]:pr-2 [&_svg]:size-3.5',
  sm: 'h-7 gap-1.5 px-3 text-body font-medium has-[>svg:first-child]:pl-2.5 has-[>svg:last-child]:pr-2.5 [&_svg]:size-3.5',
  md: 'h-8 gap-1.5 px-3.5 text-body font-medium has-[>svg:first-child]:pl-3 has-[>svg:last-child]:pr-3 [&_svg]:size-4',
  lg: 'h-9 gap-2 px-4 text-base font-medium has-[>svg:first-child]:pl-3.5 has-[>svg:last-child]:pr-3.5 [&_svg]:size-4',
  xl: 'h-10 gap-2 px-[18px] text-base font-medium has-[>svg:first-child]:pl-4 has-[>svg:last-child]:pr-4 [&_svg]:size-4',
};

const iconSizes: Record<ControlSize, string> = {
  xs: 'size-6 [&_svg]:size-3.5',
  sm: 'size-7 [&_svg]:size-3.5',
  md: 'size-8 [&_svg]:size-4',
  lg: 'size-9 [&_svg]:size-4',
  xl: 'size-10 [&_svg]:size-[18px]',
};

export function buttonClass(opts: { variant?: ButtonVariant; size?: ControlSize; icon?: boolean; className?: string } = {}) {
  const { variant = 'secondary', size = 'sm', icon, className } = opts;
  return cn(base, variants[variant], icon ? iconSizes[size] : sizes[size], className);
}

export interface ButtonProps extends useRender.ComponentProps<'button'> {
  variant?: ButtonVariant;
  /** xs 24, sm 28 (default; toolbars and rows), md 32 (forms), lg 36 (one primary action per view), xl 40 (the start screen) */
  size?: ControlSize;
  loading?: boolean;
}

export function Button({ className, variant = 'secondary', size = 'sm', render, children, loading = false, disabled, ...props }: ButtonProps): React.ReactElement {
  const defaultProps = {
    children: (
      <>
        {children}
        {loading && (
          <span className="absolute inset-0 grid place-items-center text-current" data-slot="button-loading">
            <Spinner size={size === 'xs' || size === 'sm' ? 12 : 14} className={variant === 'primary' ? 'text-primary-fg' : variant === 'danger' ? 'text-bad-fg' : variant === 'glass' || variant === 'overlay' ? 'text-white' : 'text-ink'} />
          </span>
        )}
      </>
    ),
    className: buttonClass({ variant, size, className }),
    'aria-busy': loading || undefined,
    'data-loading': loading ? '' : undefined,
    'data-slot': 'button',
    disabled: Boolean(disabled || loading),
    type: render ? undefined : ('button' as const),
  };
  return useRender({ defaultTagName: 'button', props: mergeProps<'button'>(defaultProps, props), render });
}

export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  /** the accessible name; also shown as the native title unless a Tooltip wraps the button */
  label: string;
  children?: React.ReactNode;
}

export function IconButton({ className, variant = 'ghost', size = 'sm', render, children, loading = false, disabled, label, ...props }: IconButtonProps): React.ReactElement {
  const defaultProps = {
    children: loading ? <Spinner size={12} className={variant === 'glass' || variant === 'overlay' ? 'text-white' : variant === 'primary' ? 'text-primary-fg' : undefined} /> : children,
    className: buttonClass({ variant, size, icon: true, className }),
    'aria-label': label,
    'aria-busy': loading || undefined,
    'data-slot': 'icon-button',
    disabled: Boolean(disabled || loading),
    type: render ? undefined : ('button' as const),
  };
  return useRender({ defaultTagName: 'button', props: mergeProps<'button'>(defaultProps, props), render });
}
