import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { cn } from '@/kit/cn';

export function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn('flex min-w-0 flex-col', className)} {...props} />;
}
/** Soft tabs: rounded chips, the active one sits on a grey pill that slides. For a boxed switch between two or three views use Segmented. */
export function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List data-slot="tabs-list" className={cn('relative isolate flex h-9 shrink-0 items-center gap-1', className)} {...props}>
      {children}
      <TabsPrimitive.Indicator className="absolute top-1/2 left-0 -z-10 h-7 w-(--active-tab-width) translate-x-(--active-tab-left) -translate-y-1/2 rounded-full bg-track transition-[translate,width] duration-260 ease-out" />
    </TabsPrimitive.List>
  );
}
export function TabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-tab"
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-body font-medium whitespace-nowrap text-sub transition-colors duration-180 hover:text-ink data-active:text-ink data-disabled:opacity-45 active:scale-[0.97] [&_svg]:size-3.5',
        className,
      )}
      {...props}
    />
  );
}
export function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-panel" className={cn('min-w-0 outline-offset-2', className)} {...props} />;
}
