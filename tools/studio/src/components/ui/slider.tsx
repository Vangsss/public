import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import { cn } from '@/kit/cn';

/** Scalar slider: `value={5}`, not an array. */
export function Slider({ className, ...props }: SliderPrimitive.Root.Props<number>) {
  return (
    <SliderPrimitive.Root data-slot="slider" className={cn('relative w-full data-disabled:opacity-45', className)} {...props}>
      <SliderPrimitive.Control data-slot="slider-control" className="flex h-6 w-full cursor-grab touch-none items-center select-none active:cursor-grabbing">
        <SliderPrimitive.Track className="relative h-1.5 w-full rounded-full bg-track-hover">
          <SliderPrimitive.Indicator className="rounded-full bg-primary" />
          <SliderPrimitive.Thumb
            className="size-[18px] rounded-full bg-white shadow-[0_0_0_1px_rgba(22,23,28,0.06),0_1px_2px_rgba(13,14,17,0.2),0_3px_6px_-2px_rgba(13,14,17,0.25)] transition-transform duration-180 ease-out cursor-grab hover:scale-110 has-focus-visible:outline-1 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink data-dragging:scale-[1.16] data-dragging:cursor-grabbing"
          />
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}
export const SliderValue = SliderPrimitive.Value;
