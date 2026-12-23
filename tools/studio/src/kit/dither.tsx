import * as React from 'react';
import { cn } from './cn';

// The Larpo dither (brand v4): a soft light field put through an 8x8 Bayer threshold, drawn in square pixels.
// It is the brand's texture: on the night it uses the four night tones, on light surfaces a monotone grey.
// Level 0 is always transparent, so the surface under it shows through and a third of the frame stays plain.

const B8 = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
// the night's three lit tones (slate, dull blue, cool white); the night itself is the surface underneath
const NIGHT: [number, number, number, number][] = [[0x3a, 0x3a, 0x3a, 255], [0x80, 0x80, 0x80, 255], [0xf2, 0xf2, 0xf2, 255]];
// in dark mode the night is graphite, not blue: the same three steps, neutral
const NIGHT_DARK: [number, number, number, number][] = [[0x36, 0x36, 0x36, 255], [0x72, 0x72, 0x72, 255], [0xe8, 0xe8, 0xe8, 255]];
const nightTones = () => (typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? NIGHT_DARK : NIGHT);
// monotone: three steps of the element's own text colour
const MONO_ALPHA = [0.07, 0.13, 0.2];
/** the Brain page's blue (its live pulses), for what is working right now: three steps of one blue, light last */
const BRAIN: [number, number, number, number][] = [[46, 98, 255, 46], [70, 128, 255, 92], [150, 190, 255, 150]];

export type DitherOrigin = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top' | 'bottom' | 'left' | 'right' | 'center';
const ORIGIN: Record<DitherOrigin, [number, number]> = { 'top-right': [1, 0], 'top-left': [0, 0], 'bottom-right': [1, 1], 'bottom-left': [0, 1], top: [0.5, 0], bottom: [0.5, 1], left: [0, 0.5], right: [1, 0.5], center: [0.5, 0.5] };

export interface DitherProps {
  /** `night`: slate, dull blue and cool white, for `bg-night` surfaces. `mono`: steps of the current text colour, for light or dark neutral surfaces. */
  tone?: 'night' | 'mono' | 'brain';
  /** size of one dither pixel on screen: 2 (fine, the default), 3 (the brand book's size) or 4 */
  px?: 2 | 3 | 4;
  /** how much light there is, 0 to 1 (default 0.55). Below 0.4 no cool white appears. */
  density?: number;
  /** the shape the light falls off in: from a point (`radial`), from an edge (`linear`), or everywhere (`none`) */
  mask?: 'radial' | 'linear' | 'none';
  /** where the light comes from (default `top-right`) */
  origin?: DitherOrigin;
  /** how far the light reaches across the box, 0 to 1 (default 0.8) */
  reach?: number;
  /** a slow drift of the light (about one pixel a frame at 10 fps); stops under reduced motion and while off screen */
  drift?: boolean;
  /** changes the cloud pattern */
  seed?: number;
  className?: string;
}

function makeNoise(seed: number) {
  let s = seed >>> 0 || 1;
  const G = 32;
  const grid = new Float32Array(G * G);
  for (let i = 0; i < grid.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; grid[i] = s / 4294967296; }
  const at = (x: number, y: number) => grid[(((y % G) + G) % G) * G + (((x % G) + G) % G)];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const n = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), tx = smooth(x - xi), ty = smooth(y - yi);
    const a = at(xi, yi), b = at(xi + 1, yi), c = at(xi, yi + 1), d = at(xi + 1, yi + 1);
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
  return (x: number, y: number) => 0.6 * n(x, y) + 0.3 * n(x * 2.1, y * 2.1) + 0.1 * n(x * 4.3, y * 4.3);
}

/**
 * The brand texture as a layer. Put it inside a `relative` box (add `overflow-hidden` and a radius to the box); it fills it.
 *   <div className="relative overflow-hidden rounded-pane bg-night text-night-fg"><Dither /> ...</div>
 *   <div className="relative overflow-hidden rounded-box bg-sunken text-ink"><Dither tone="mono" mask="linear" origin="bottom" /> ...</div>
 * Keep words on the plain part. One per view, never inside a repeated grid item.
 */
export function Dither({ tone = 'night', px = 2, density = 0.55, mask = 'radial', origin = 'top-right', reach = 0.8, drift = false, seed = 7, className }: DitherProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const noise = makeNoise(seed);
    const [ox, oy] = ORIGIN[origin];
    let raf = 0;
    let last = 0;
    let t = 0;
    let visible = true;
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const box = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(box.width / px));
      const h = Math.max(1, Math.round(box.height / px));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      let tones = nightTones();
      if (tone === 'brain') tones = BRAIN;
      if (tone === 'mono') {
        const m = getComputedStyle(canvas).color.match(/[\d.]+/g)?.map(Number) ?? [26, 27, 30];
        tones = MONO_ALPHA.map((a) => [m[0], m[1], m[2], Math.round(a * 255)] as [number, number, number, number]);
      }
      const img = ctx.createImageData(w, h);
      const d = img.data;
      const span = Math.max(w, h);
      const far = Math.max(0.05, reach);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let glow = 1;
          if (mask === 'radial') {
            glow = 1 - Math.hypot(x - ox * (w - 1), y - oy * (h - 1)) / (span * far);
          } else if (mask === 'linear') {
            const dx = ox === 0.5 ? 0 : Math.abs(x / (w - 1 || 1) - ox);
            const dy = oy === 0.5 ? 0 : Math.abs(y / (h - 1 || 1) - oy);
            glow = 1 - Math.max(dx, dy) / far;
          }
          if (glow <= 0) continue;
          const cloud = noise((x + t) / 46 + 3.1, (y + t * 0.35) / 30 + 1.7);
          // a steep falloff keeps the bright tones near the source and leaves a thinning haze beyond it
          const v = Math.min(0.999, Math.pow(glow, mask === 'none' ? 1 : 2.1) * (0.55 + 0.9 * cloud) * density * 1.7);
          const s = v * 3;
          const lo = Math.floor(s);
          const level = lo + (s - lo > (B8[(y & 7) * 8 + (x & 7)] + 0.5) / 64 ? 1 : 0);
          if (level === 0) continue;
          const c = tones[Math.min(3, level) - 1];
          const i = (y * w + x) * 4;
          d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = c[3];
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || now - last < 100) return;
      last = now;
      t += 0.5;
      draw();
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    // the mono tone follows the theme
    const mo = new MutationObserver(draw);
    if (tone === 'mono') mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (drift && !reduce) raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io.disconnect(); };
  }, [tone, px, density, mask, origin, reach, drift, seed]);

  return <canvas ref={ref} aria-hidden data-slot="dither" data-tone={tone} className={cn('pointer-events-none absolute inset-0 size-full rounded-[inherit] [image-rendering:pixelated]', className)} />;
}
