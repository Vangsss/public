import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { Check, ChevronsUpDown } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { fieldBase, fieldSizes, type FieldSize } from './input';
import { popupItem, popupLabel, popupSurface } from './surface';

/** `<Combobox items={items}>` with object items, like Select. */
export const Combobox = ComboboxPrimitive.Root;
export const ComboboxValue = ComboboxPrimitive.Value;
export const ComboboxGroup = ComboboxPrimitive.Group;
export const ComboboxCollection = ComboboxPrimitive.Collection;
export const useComboboxFilter = ComboboxPrimitive.useFilter;

export function ComboboxInput({ className, size = 'md', ...props }: Omit<ComboboxPrimitive.Input.Props, 'size'> & { size?: FieldSize }) {
  return (
    <div className="relative w-full min-w-0" data-slot="combobox-input">
      <ComboboxPrimitive.Input className={cn(fieldBase, fieldSizes[size], 'pr-8', className)} {...props} />
      <ComboboxPrimitive.Trigger aria-label="Open" className="absolute inset-y-0 right-0.5 grid w-7 place-items-center rounded-ctl text-muted transition-colors duration-120 hover:text-ink">
        <ChevronsUpDown className="size-3.5" />
      </ComboboxPrimitive.Trigger>
    </div>
  );
}
export function ComboboxPopup({
  className,
  children,
  side = 'bottom',
  align = 'start',
  sideOffset = 6,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props & Pick<ComboboxPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'anchor'>) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} anchor={anchor} className="z-[65] select-none">
        <ComboboxPrimitive.Popup data-slot="combobox-popup" className={cn(popupSurface, 'w-(--anchor-width) min-w-44', className)} {...props}>
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}
export function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return <ComboboxPrimitive.List data-slot="combobox-list" className={cn('max-h-[min(var(--available-height),280px)] overflow-y-auto p-1.5 empty:hidden', className)} {...props} />;
}
export function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item data-slot="combobox-item" className={cn(popupItem, 'pr-1.5', className)} {...props}>
      <span className="min-w-0 flex-1 truncate">{children as React.ReactNode}</span>
      <ComboboxPrimitive.ItemIndicator className="grid size-3.5 place-items-center">
        <Check className="text-ink!" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}
export function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return <ComboboxPrimitive.Empty data-slot="combobox-empty" className={cn('px-4 py-3 text-body text-muted empty:hidden', className)} {...props} />;
}
export function ComboboxGroupLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props) {
  return <ComboboxPrimitive.GroupLabel className={cn(popupLabel, className)} {...props} />;
}
