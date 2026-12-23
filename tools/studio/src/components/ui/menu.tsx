import { Menu as MenuPrimitive } from '@base-ui/react/menu';
import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu';
import { Check, ChevronRight } from 'lucide-react';
import type * as React from 'react';
import { cn } from '@/kit/cn';
import { popupItem, popupLabel, popupSeparator, popupSurface } from './surface';

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;
export const MenuGroup = MenuPrimitive.Group;
export const MenuRadioGroup = MenuPrimitive.RadioGroup;
export const MenuSub = MenuPrimitive.SubmenuRoot;

type Positioning = Pick<MenuPrimitive.Positioner.Props, 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'anchor'>;

export function MenuPopup({ className, side = 'bottom', align = 'start', sideOffset = 6, alignOffset = 0, anchor, children, ...props }: MenuPrimitive.Popup.Props & Positioning) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} anchor={anchor} className="z-[65]">
        <MenuPrimitive.Popup data-slot="menu" className={cn(popupSurface, 'max-h-(--available-height) min-w-48 overflow-y-auto p-1.5', className)} {...props}>
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

export interface MenuItemProps extends MenuPrimitive.Item.Props {
  icon?: React.ReactNode;
  /** shortcut shown at the right, e.g. "⌘W" */
  keys?: string;
  danger?: boolean;
}
/** Use `onClick`, never `onSelect`. */
export function MenuItem({ className, icon, keys, danger, children, ...props }: MenuItemProps) {
  return (
    <MenuPrimitive.Item data-slot="menu-item" className={cn(popupItem, danger && 'text-bad [&_svg]:text-bad data-highlighted:bg-bad-soft data-highlighted:[&_svg]:text-bad', className)} {...props}>
      {icon}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {keys && <span className="num ml-4 text-micro text-muted">{keys}</span>}
    </MenuPrimitive.Item>
  );
}
export function MenuCheckboxItem({ className, children, ...props }: MenuPrimitive.CheckboxItem.Props) {
  return (
    <MenuPrimitive.CheckboxItem data-slot="menu-checkbox-item" className={cn(popupItem, className)} {...props}>
      <span className="min-w-0 flex-1 truncate">{children as React.ReactNode}</span>
      <MenuPrimitive.CheckboxItemIndicator><Check className="text-ink!" /></MenuPrimitive.CheckboxItemIndicator>
    </MenuPrimitive.CheckboxItem>
  );
}
export function MenuRadioItem({ className, children, ...props }: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem data-slot="menu-radio-item" className={cn(popupItem, className)} {...props}>
      <span className="min-w-0 flex-1 truncate">{children as React.ReactNode}</span>
      <MenuPrimitive.RadioItemIndicator><Check className="text-ink!" /></MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}
export function MenuSubTrigger({ className, icon, children, ...props }: MenuPrimitive.SubmenuTrigger.Props & { icon?: React.ReactNode }) {
  return (
    <MenuPrimitive.SubmenuTrigger data-slot="menu-sub-trigger" className={cn(popupItem, 'data-popup-open:bg-hover', className)} {...props}>
      {icon}
      <span className="min-w-0 flex-1 truncate">{children as React.ReactNode}</span>
      <ChevronRight className="-mr-0.5" />
    </MenuPrimitive.SubmenuTrigger>
  );
}
export function MenuSubPopup(props: MenuPrimitive.Popup.Props & Positioning) {
  return <MenuPopup side="right" align="start" sideOffset={2} alignOffset={-7} {...props} />;
}
export function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  return <MenuPrimitive.Separator data-slot="menu-separator" className={cn(popupSeparator, className)} {...props} />;
}
export function MenuGroupLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return <MenuPrimitive.GroupLabel data-slot="menu-label" className={cn(popupLabel, className)} {...props} />;
}

// Context menu: the same items (MenuItem, MenuSeparator, ...) inside ContextMenuPopup.
export const ContextMenu = ContextMenuPrimitive.Root;
export function ContextMenuTrigger(props: ContextMenuPrimitive.Trigger.Props) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}
export function ContextMenuPopup({ className, children, ...props }: ContextMenuPrimitive.Popup.Props) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Positioner className="z-[65]">
        <ContextMenuPrimitive.Popup data-slot="context-menu" className={cn(popupSurface, 'max-h-(--available-height) min-w-48 overflow-y-auto p-1.5', className)} {...props}>
          {children}
        </ContextMenuPrimitive.Popup>
      </ContextMenuPrimitive.Positioner>
    </ContextMenuPrimitive.Portal>
  );
}
export { MenuPopup as MenuContent };
