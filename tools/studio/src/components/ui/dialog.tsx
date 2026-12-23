import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { X } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { IconButton } from './button';

export const Dialog = DialogPrimitive.Root;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogBackdrop({ className, ...props }: DialogPrimitive.Backdrop.Props) {
  return (
    <DialogPrimitive.Backdrop
      data-slot="dialog-backdrop"
      // a dialog opened from a dialog (a confirm inside Settings) dims the one under it too
      forceRender
      className={cn('fixed inset-0 z-50 bg-scrim backdrop-blur-[2px] transition-opacity duration-260 ease-out data-ending-style:opacity-0 data-ending-style:duration-160 data-starting-style:opacity-0', className)}
      {...props}
    />
  );
}

const WIDTH = { sm: 'max-w-[400px]', md: 'max-w-[480px]', lg: 'max-w-[640px]', xl: 'max-w-[820px]' } as const;

/** Structure is strict: DialogPopup > DialogHeader + DialogPanel + DialogFooter. A form wraps Panel + Footer with `className="contents"`. */
export function DialogPopup({
  className,
  children,
  size = 'md',
  showCloseButton = true,
  ...props
}: DialogPrimitive.Popup.Props & { size?: keyof typeof WIDTH; showCloseButton?: boolean }) {
  return (
    <DialogPortal>
      <DialogBackdrop />
      <div className="pointer-events-none fixed inset-0 z-50 grid grid-rows-[1fr_auto_2fr] justify-items-center p-6" data-slot="dialog-viewport">
        <DialogPrimitive.Popup
          data-slot="dialog-popup"
          className={cn(
            // near-solid: at 88% a dialog as large as Settings showed the page under it as grey blotches
            'pointer-events-auto relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-tray glass text-ink outline-none [--glass:color-mix(in_oklab,var(--raised)_94%,transparent)]',
            // the house entrance (fade, blur, a small rise), and a quicker way out
            'origin-center transition-[opacity,transform,translate,scale,filter] duration-260 ease-out data-starting-style:translate-y-2 data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-starting-style:blur-[6px] data-ending-style:translate-y-1 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:blur-[2px] data-ending-style:duration-160',
            WIDTH[size],
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton && <DialogPrimitive.Close render={<IconButton label="Close" variant="ghost" size="sm" className="absolute top-4 right-4" />}><X /></DialogPrimitive.Close>}
        </DialogPrimitive.Popup>
      </div>
    </DialogPortal>
  );
}

export function DialogHeader({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({ defaultTagName: 'div', render, props: mergeProps<'div'>({ className: cn('flex shrink-0 flex-col gap-1.5 px-6 pt-5 pr-14 pb-4', className), 'data-slot': 'dialog-header' } as React.ComponentProps<'div'>, props) });
}
export function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return <DialogPrimitive.Title data-slot="dialog-title" className={cn('text-title text-ink', className)} {...props} />;
}
export function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return <DialogPrimitive.Description data-slot="dialog-description" className={cn('text-body text-sub', className)} {...props} />;
}
/** The scrolling middle. */
export function DialogPanel({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({ defaultTagName: 'div', render, props: mergeProps<'div'>({ className: cn('min-h-0 flex-1 overflow-y-auto px-6 pt-1 pb-6', className), 'data-slot': 'dialog-panel' } as React.ComponentProps<'div'>, props) });
}
export function DialogFooter({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({ defaultTagName: 'div', render, props: mergeProps<'div'>({ className: cn('flex shrink-0 items-center justify-end gap-2 bg-sunken px-6 py-4', className), 'data-slot': 'dialog-footer' } as React.ComponentProps<'div'>, props) });
}

// Sheet: the same dialog, docked right, 420 wide.
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export function SheetPopup({ className, children, width = 420, showCloseButton = true, style, ...props }: DialogPrimitive.Popup.Props & { width?: number; showCloseButton?: boolean }) {
  return (
    <DialogPortal>
      <DialogBackdrop />
      <DialogPrimitive.Popup
        data-slot="sheet-popup"
        style={{ width, ...(style as React.CSSProperties) }}
        className={cn(
          'fixed inset-y-2 right-2 z-50 flex max-w-[calc(100vw-16px)] flex-col overflow-hidden rounded-tray glass text-ink outline-none [--glass:color-mix(in_oklab,var(--raised)_94%,transparent)]',
          'transition-[opacity,transform,translate,scale,filter] duration-260 ease-out data-starting-style:translate-x-6 data-starting-style:opacity-0 data-starting-style:blur-[6px] data-ending-style:translate-x-6 data-ending-style:opacity-0 data-ending-style:blur-[2px] data-ending-style:duration-160',
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && <DialogPrimitive.Close render={<IconButton label="Close" variant="ghost" size="sm" className="absolute top-4 right-4" />}><X /></DialogPrimitive.Close>}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}
export { DialogHeader as SheetHeader, DialogTitle as SheetTitle, DialogDescription as SheetDescription, DialogPanel as SheetPanel, DialogFooter as SheetFooter };
export { DialogPopup as DialogContent, SheetPopup as SheetContent };
