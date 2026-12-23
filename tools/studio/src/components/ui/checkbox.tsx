import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox';
import { cn } from '@/kit/cn';

export function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        'relative inline-grid size-[18px] shrink-0 place-items-center rounded-kbd bg-track text-primary-fg shadow-[inset_0_0_0_1px_var(--line-strong)]',
        'transition-[background-color,box-shadow,transform,translate,scale] duration-180 ease-out hover:bg-track-hover active:scale-[0.92]',
        'data-checked:bg-primary data-checked:shadow-none data-indeterminate:bg-primary data-indeterminate:shadow-none',
        'data-disabled:opacity-45',
        // the hit area is 26px though the box is 18
        'after:absolute after:-inset-1',
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-items-center transition-[opacity,transform,translate,scale] duration-120 ease-out data-starting-style:scale-50 data-starting-style:opacity-0 data-ending-style:scale-50 data-ending-style:opacity-0"
        render={(p, state) => (
          <span {...p}>
            {state.indeterminate ? (
              <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M3 6h6" /></svg>
            ) : (
              <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M2.75 6.25 5 8.5l4.25-5" /></svg>
            )}
          </span>
        )}
      />
    </CheckboxPrimitive.Root>
  );
}
