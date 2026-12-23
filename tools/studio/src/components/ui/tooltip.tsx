import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import type * as React from 'react';
import { cn } from '@/kit/cn';

/** Mounted once in App: 400 ms before the first tooltip, none between neighbours. */
export function TooltipProvider({ children, delay = 400 }: { children: React.ReactNode; delay?: number }) {
  return (
    <TooltipPrimitive.Provider delay={delay} closeDelay={0} timeout={300}>
      {children}
    </TooltipPrimitive.Provider>
  );
}

export const TooltipRoot = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export function TooltipPopup({
  className,
  side = 'top',
  align = 'center',
  sideOffset = 6,
  children,
  ...props
}: TooltipPrimitive.Popup.Props & Pick<TooltipPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset'>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="z-[70]">
        <TooltipPrimitive.Popup
          data-slot="tooltip"
          className={cn('flex max-w-64 items-center gap-2 rounded-ctl glass px-2.5 py-1.5 text-small font-medium text-ink pop', className)}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

/**
 * The short form: `<Tooltip label="Close tab" keys="⌘W"><IconButton .../></Tooltip>`.
 * The child must be one element that takes a ref (every kit control does).
 */
export function Tooltip({
  label,
  keys,
  side,
  align,
  children,
  disabled,
}: {
  label: React.ReactNode;
  keys?: string;
  side?: TooltipPrimitive.Positioner.Props['side'];
  align?: TooltipPrimitive.Positioner.Props['align'];
  children: React.ReactElement<Record<string, unknown>>;
  disabled?: boolean;
}) {
  if (disabled || !label) return children;
  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger render={children} />
      <TooltipPopup side={side} align={align}>
        <span>{label}</span>
        {keys && <span className="num text-micro text-muted">{keys}</span>}
      </TooltipPopup>
    </TooltipPrimitive.Root>
  );
}
