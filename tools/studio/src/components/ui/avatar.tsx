import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { cn } from '@/kit/cn';

const SIZES = { 16: 'size-4 text-[8px]', 20: 'size-5 text-[9px]', 24: 'size-6 text-[10px]', 32: 'size-8 text-small', 40: 'size-10 text-body', 64: 'size-16 text-h2' } as const;

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase() || '?';
}

export function Avatar({ src, name, size = 24, className }: { src?: string; name: string; size?: keyof typeof SIZES; className?: string }) {
  return (
    <AvatarPrimitive.Root data-slot="avatar" className={cn('inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-track-hover font-medium text-sub select-none', SIZES[size], className)}>
      {src && <AvatarPrimitive.Image src={src} alt={name} className="size-full object-cover" />}
      <AvatarPrimitive.Fallback className="leading-none tracking-normal">{initials(name)}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
