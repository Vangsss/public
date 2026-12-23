import { Input as InputPrimitive } from '@base-ui/react/input';
import * as React from 'react';
import { cn } from '@/kit/cn';

export type FieldSize = 'sm' | 'md' | 'lg';

export const fieldBase =
  'w-full min-w-0 rounded-ctl bg-field text-ink shadow-field placeholder:text-faint ' +
  'transition-[background-color,box-shadow] duration-180 ease-out hover:bg-field-hover field-focus ' +
  'disabled:opacity-45 ' +
  'aria-invalid:shadow-[inset_0_0_0_1px_var(--bad),0_0_0_3px_var(--bad-soft)] data-invalid:shadow-[inset_0_0_0_1px_var(--bad),0_0_0_3px_var(--bad-soft)]';

export const fieldSizes: Record<FieldSize, string> = {
  sm: 'h-7 px-2.5 text-body',
  md: 'h-8 px-3 text-body',
  lg: 'h-9 px-3.5 text-base',
};

export interface InputProps extends Omit<InputPrimitive.Props, 'size'> {
  /** sm 28, md 32 (default), lg 36 */
  size?: FieldSize;
  /** a pill, for a field that shares a row with pill buttons (a toolbar, an inline "add" row); forms keep the 10px field */
  pill?: boolean;
}

export function Input({ className, size = 'md', pill, ...props }: InputProps) {
  return <InputPrimitive data-slot="input" {...({ writingsuggestions: 'false' } as object)} data-pill={pill ? '' : undefined} className={cn(fieldBase, fieldSizes[size], pill && 'rounded-full px-3.5', className)} {...props} />;
}

export interface TextareaProps extends Omit<React.ComponentProps<'textarea'>, 'size'> {
  size?: FieldSize;
  /** grow with the content between minRows and maxRows (default on) */
  autoGrow?: boolean;
  minRows?: number;
  maxRows?: number;
}

const LINE: Record<FieldSize, number> = { sm: 18, md: 18, lg: 20 };
const PAD: Record<FieldSize, number> = { sm: 5, md: 7, lg: 8 }; // (control height - line) / 2: there is no border any more

export function Textarea({ className, size = 'md', autoGrow = true, minRows = 2, maxRows = 12, onInput, ref, style, ...props }: TextareaProps) {
  const inner = React.useRef<HTMLTextAreaElement | null>(null);
  const fit = React.useCallback(() => {
    const el = inner.current;
    if (!el || !autoGrow) return;
    el.style.height = 'auto';
    const min = minRows * LINE[size] + PAD[size] * 2;
    const max = maxRows * LINE[size] + PAD[size] * 2;
    const next = Math.max(min, Math.min(max, el.scrollHeight));
    el.style.height = `${next}px`;
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
  }, [autoGrow, minRows, maxRows, size]);
  React.useLayoutEffect(fit, [fit, props.value, props.defaultValue]);
  return (
    <textarea
      data-slot="textarea"
      {...({ writingsuggestions: 'false' } as object)}
      ref={(el) => {
        inner.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) (ref as React.RefObject<HTMLTextAreaElement | null>).current = el;
      }}
      rows={minRows}
      onInput={(e) => {
        fit();
        onInput?.(e);
      }}
      style={{ paddingTop: PAD[size], paddingBottom: PAD[size], ...style }}
      className={cn(fieldBase, 'block resize-none', size === 'lg' ? 'px-3.5 text-base' : size === 'sm' ? 'px-2.5 text-body' : 'px-3 text-body', className)}
      {...props}
    />
  );
}
