// One recipe for every floating layer: frosted glass (founder 2026-11-15), radius 16, a hairline of light for the edge.
export const popupSurface = 'rounded-pop glass text-ink outline-none pop';
// rows inside a popup: 32 high, radius 10 = popup radius (16) - padding (6)
export const popupItem =
  'relative flex h-8 min-w-0 cursor-pointer select-none items-center gap-2 rounded-ctl px-2.5 text-body text-ink outline-none transition-colors duration-120 ' +
  'data-highlighted:bg-hover active:bg-active data-disabled:cursor-not-allowed data-disabled:opacity-45 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-muted data-highlighted:[&_svg]:text-sub';
export const popupLabel = 'flex h-7 items-center px-2.5 text-micro text-muted';
// a group break inside a popup is space with the quietest line
export const popupSeparator = 'mx-2.5 my-1.5 h-px bg-line';
