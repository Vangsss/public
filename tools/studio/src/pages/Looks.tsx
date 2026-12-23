import { Check, Copy, X } from 'lucide-react';
import * as React from 'react';
import { Button, Chip, EmptyState, IconButton, SearchField, Segmented, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Skeleton, cn, toast } from '@/kit';
import { useGet, type Look } from '@/lib/api';
import { Markdown } from '@/lib/md';
import { PaneBody, PaneHeader } from '@/lib/pane';
import { go } from '@/lib/route';
import type { PageProps } from '@/App';

const KINDS = [{ value: 'all', label: 'All' }, { value: 'blocks', label: 'Blocks' }, { value: 'components', label: 'Components' }, { value: 'mine', label: 'Mine' }] as const;
const tall = (l: Look) => (l.height ?? 0) > (l.width ?? 0);

function score(l: Look, words: string[]) {
  if (!words.length) return 1;
  const hay = `${l.name} ${l.slug} ${l.category} ${l.desc} ${l.tags.join(' ')} ${l.mood.join(' ')}`.toLowerCase();
  let s = 0; for (const w of words) { if (!hay.includes(w)) return 0; s += l.name.toLowerCase().includes(w) ? 3 : l.tags.some((t) => t.includes(w)) ? 2 : 1; }
  return s;
}

function LookCard({ l, on }: { l: Look; on: boolean }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button type="button" onClick={() => go(`looks/${l.slug}`)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className={cn('group flex flex-col gap-2 rounded-box p-1.5 text-left transition-[background-color,transform] duration-180 hover:bg-sunken active:scale-[0.985]', on && 'bg-track hover:bg-track')}>
      <span className="relative block aspect-[16/10] overflow-hidden rounded-card bg-sunken shadow-[inset_0_0_0_1px_var(--line)]">
        <img src={`/looks/preview/${l.slug}.jpg`} alt="" loading="lazy" decoding="async" className={cn('size-full', tall(l) ? 'bg-black object-contain' : 'object-cover')} />
        {hover && l.video && <video src={l.video} autoPlay muted loop playsInline className={cn('absolute inset-0 size-full', tall(l) ? 'bg-black object-contain' : 'object-cover')} />}
        {l.mine && <span className="absolute top-1.5 left-1.5 rounded-full bg-white/90 px-1.5 py-px text-micro font-medium text-black">Mine</span>}
        {l.duration ? <span className="num absolute right-1.5 bottom-1.5 rounded-full bg-black/60 px-1.5 py-px text-micro text-white">{l.duration}s</span> : null}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 px-1 pb-1">
        <span className="truncate text-body font-medium text-ink" title={l.name}>{l.name}</span>
        <span className="truncate text-small text-muted">{l.category}{l.energy ? ` · ${l.energy} energy` : ''}</span>
      </span>
    </button>
  );
}

function Detail({ l }: { l: Look }) {
  const { data } = useGet<{ card: string; raw: string }>(`/api/looks/${l.slug}`, l.slug);
  const [copied, setCopied] = React.useState(false);
  const copy = () => { navigator.clipboard.writeText(l.install); setCopied(true); setTimeout(() => setCopied(false), 1400); toast({ title: 'Copied', description: l.install }); };
  return (
    <aside className="flex w-[440px] shrink-0 flex-col overflow-hidden rounded-box bg-tray @max-4xl/pane:fixed @max-4xl/pane:inset-y-2 @max-4xl/pane:right-2 @max-4xl/pane:z-30 @max-4xl/pane:shadow-3">
      <div className="flex h-12 shrink-0 items-center gap-2 pr-2 pl-4">
        <span className="min-w-0 flex-1 truncate text-title text-ink">{l.name}</span>
        <IconButton label="Close" onClick={() => go('looks')}><X /></IconButton>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-1.5 pb-1.5 *:shrink-0">
        <div className="overflow-hidden rounded-card bg-panel dark:bg-raised">
          {l.video ? <video key={l.slug} src={l.video} poster={`/looks/preview/${l.slug}.jpg`} autoPlay muted loop playsInline controls className={cn('w-full bg-black object-contain', tall(l) ? 'mx-auto aspect-[9/16] max-h-[560px]' : 'aspect-video')} />
            : <img src={`/looks/preview/${l.slug}.jpg`} alt="" className="aspect-video w-full object-cover" />}
          <div className="flex flex-col gap-3 p-4">
            <p className="text-body text-sub">{l.desc}</p>
            <div className="flex flex-wrap gap-1">{[...l.mood, ...l.tags.slice(0, 6)].map((t) => <Chip key={t}>{t}</Chip>)}</div>
            <div className="flex items-center gap-2 rounded-card bg-sunken py-1.5 pr-1.5 pl-3">
              <code className="min-w-0 flex-1 truncate font-mono text-small text-sub">{l.install}</code>
              <Button size="xs" variant="minimal" onClick={copy}>{copied ? <Check /> : <Copy />}{copied ? 'Copied' : 'Copy'}</Button>
            </div>
          </div>
        </div>
        {l.has_sheet && <div className="overflow-hidden rounded-card bg-panel p-1.5 dark:bg-raised"><img src={`/looks/sheet/${l.slug}.jpg`} alt="Six frames over time" loading="lazy" className="w-full rounded-[10px]" /><p className="px-1.5 pt-1.5 pb-0.5 text-small text-muted">Six frames over its length</p></div>}
        <div className="rounded-card bg-panel p-4 dark:bg-raised">{data ? <Markdown text={data.card} /> : <Skeleton className="h-64" />}</div>
        {l.mine && data?.raw && <div className="rounded-card bg-panel p-4 dark:bg-raised"><p className="pb-2 text-small text-muted">The full spec</p><Markdown text={data.raw} /></div>}
      </div>
    </aside>
  );
}

export default function Looks({ route, query }: PageProps) {
  const { data } = useGet<Look[]>('/api/looks');
  const [q, setQ] = React.useState(''); const [kind, setKind] = React.useState<'all' | 'blocks' | 'components' | 'mine'>('all');
  const [cat, setCat] = React.useState<string>(query.category || 'all');
  React.useEffect(() => { if (query.category) setCat(query.category); }, [query.category]);
  const cats = React.useMemo(() => [...new Set((data ?? []).map((l) => l.category))].sort(), [data]);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = React.useMemo(() => (data ?? []).map((l) => [l, score(l, words)] as const).filter(([l, s]) => s > 0 && (kind === 'all' || l.kind === kind || (kind === 'mine' && l.mine)) && (cat === 'all' || l.category === cat)).sort((a, b) => b[1] - a[1]).map(([l]) => l), [data, q, kind, cat]);
  const open = route[1] ? data?.find((l) => l.slug === route[1]) : undefined;
  return (
    <>
      <PaneHeader title="Looks" right={<span className="num text-small text-muted">{list.length} of {data?.length ?? '…'}</span>}>
        <SearchField value={q} onValueChange={setQ} placeholder="Search looks: glitch title, product, kinetic…" className="w-72" />
        <Segmented value={kind} onValueChange={setKind} options={[...KINDS]} label="Kind" />
        <Select value={cat} onValueChange={(v) => setCat(String(v))}>
          <SelectTrigger size="sm" className="w-44 rounded-full"><SelectValue>{(v: string) => (v === 'all' ? 'All categories' : v)}</SelectValue></SelectTrigger>
          <SelectPopup><SelectItem value="all">All categories</SelectItem>{cats.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectPopup>
        </Select>
      </PaneHeader>
      <PaneBody padding={false} className="flex gap-3 overflow-hidden px-5 pt-1 pb-5">
        <div className="min-w-0 flex-1 overflow-y-auto">
          {!data ? <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-1">{Array.from({ length: 12 }, (_, i) => <Skeleton key={i} className="aspect-[16/12] rounded-box" />)}</div>
            : list.length === 0 ? <EmptyState title="No look matches" description="Try fewer words, or another category." />
            : <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-1">{list.map((l) => <LookCard key={l.slug} l={l} on={open?.slug === l.slug} />)}</div>}
        </div>
        {open && <Detail l={open} />}
      </PaneBody>
    </>
  );
}
