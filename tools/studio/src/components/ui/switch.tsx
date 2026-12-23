import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cn } from '@/kit/cn';

export function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'group/switch relative inline-flex h-5 w-[34px] shrink-0 items-center rounded-full bg-track-hover p-0.5 shadow-[inset_0_0_0_1px_var(--line)]',
        'transition-[background-color] duration-260 ease-out data-checked:bg-primary data-disabled:opacity-45 hover:bg-line-strong data-checked:hover:bg-primary data-checked:hover:brightness-125',
        'after:absolute after:-inset-x-0 after:-inset-y-1',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="block size-4 rounded-full bg-white shadow-[0_1px_2px_rgba(13,14,17,0.25),0_2px_4px_-1px_rgba(13,14,17,0.2)] transition-transform duration-260 ease-out group-active/switch:scale-x-[1.15] data-checked:translate-x-[14px] dark:bg-[#cdcdcd] dark:data-checked:bg-primary-fg"
      />
    </SwitchPrimitive.Root>
  );
}
