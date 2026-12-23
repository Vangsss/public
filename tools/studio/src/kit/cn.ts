import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge has to know our custom scales, or it reads `text-body` as a colour and drops `text-ink`.
const twMerge = extendTailwindMerge<'text-shimmer'>({
  extend: {
    // `text-shimmer` is an effect, not a colour: it must never knock out `text-ink` / `text-sub` (or be knocked out by them)
    classGroups: { 'text-shimmer': ['text-shimmer'] },
    theme: {
      text: ['micro', 'small', 'body', 'base', 'title', 'h2', 'h1'],
      radius: ['kbd', 'ctl', 'card', 'inset', 'pop', 'pane', 'dialog', 'box', 'tray'],
      shadow: ['1', '2', '3', 'pane', 'lift', 'tactile', 'tactile-hover', 'night', 'field', 'focus'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
