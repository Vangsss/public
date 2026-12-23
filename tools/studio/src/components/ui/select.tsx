import { Select as SelectPrimitive } from '@base-ui/react/select';
import { Check, ChevronsUpDown } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { popupItem, popupLabel, popupSeparator, popupSurface } from './surface';
import type { FieldSize } from './input';

/** Items are objects first: `<Select items={items}>` and `<SelectItem value={item}>`. */
export const Select = SelectPrimitive.Root;
export const SelectGroup = SelectPrimitive.Group;

const triggerSizes: Record<FieldSize, string> = { sm: 'h-7 pl-3 pr-2 text-body', md: 'h-8 pl-3.5 pr-2.5 text-body', lg: 'h-9 pl-4 pr-3 text-base' };

export function SelectTrigger({ className, size = 'md', children, ...props }: SelectPrimitive.Trigger.Props & { size?: FieldSize }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        'inline-flex w-full min-w-0 select-none items-center justify-between gap-2 rounded-full bg-track text-left font-medium text-ink',
        'transition-[background-color,box-shadow,transform,translate,scale] duration-180 ease-out hover:bg-track-hover active:scale-[0.99] data-popup-open:bg-track-hover data-disabled:opacity-45',
        triggerSizes[size],
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon data-slot="select-icon" className="shrink-0 text-muted">
        <ChevronsUpDown className="size-3.5" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}
export function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return <SelectPrimitive.Value data-slot="select-value" className={cn('min-w-0 flex-1 truncate data-placeholder:text-faint', className)} {...props} />;
}
export function SelectPopup({
  className,
  children,
  side = 'bottom',
  align = 'start',
  sideOffset = 6,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props & Pick<SelectPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignItemWithTrigger'>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} alignItemWithTrigger={alignItemWithTrigger} className="z-[65] select-none">
        <SelectPrimitive.Popup data-slot="select-popup" className={cn(popupSurface, 'min-w-(--anchor-width)', className)} {...props}>
          <SelectPrimitive.List className="max-h-[min(var(--available-height),320px)] overflow-y-auto p-1.5">{children}</SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}
export function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item data-slot="select-item" className={cn(popupItem, 'pr-1.5', className)} {...props}>
      <SelectPrimitive.ItemText className="min-w-0 flex-1 truncate">{children as React.ReactNode}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="grid size-3.5 place-items-center">
        <Check className="text-ink!" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}
export function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return <SelectPrimitive.Separator className={cn(popupSeparator, className)} {...props} />;
}
export function SelectGroupLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return <SelectPrimitive.GroupLabel className={cn(popupLabel, className)} {...props} />;
}
export { SelectPopup as SelectContent };
