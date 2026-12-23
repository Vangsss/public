import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { cn } from '@/kit/cn';
import { popupSurface } from './surface';

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;

export function PopoverPopup({
  className,
  side = 'bottom',
  align = 'start',
  sideOffset = 8,
  alignOffset = 0,
  anchor,
  children,
  ...props
}: PopoverPrimitive.Popup.Props & Pick<PopoverPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} anchor={anchor} className="z-[65]">
        <PopoverPrimitive.Popup data-slot="popover" className={cn(popupSurface, 'w-72 max-w-(--available-width) p-4', className)} {...props}>
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}
export function PopoverTitle({ className, ...props }: PopoverPrimitive.Title.Props) {
  return <PopoverPrimitive.Title className={cn('text-body font-medium text-ink', className)} {...props} />;
}
export function PopoverDescription({ className, ...props }: PopoverPrimitive.Description.Props) {
  return <PopoverPrimitive.Description className={cn('text-small text-sub', className)} {...props} />;
}
export { PopoverPopup as PopoverContent };
