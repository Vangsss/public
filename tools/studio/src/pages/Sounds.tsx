import { Check, Pause, Play, SkipForward, Star, Trash2, Undo2 } from 'lucide-react';
import * as React from 'react';
import { Button, Chip, EmptyState, Input, Kbd, SearchField, Segmented, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Skeleton, Switch, Textarea, cn, toast } from '@/kit';
import { post, useGet, type Sound } from '@/lib/api';
import { PaneBody, PaneHeader } from '@/lib/pane';
import type { PageProps } from '@/App';

type Status = 'pending' | 'approved' | 'rejected' | 'all';
const ROW = 36;

/** a windowed list: only the rows in view are in the DOM (10k sounds) */
function VirtualList<T>({ items, render, selected, onEnd }: { items: T[]; render: (it: T, i: number) => React.ReactNode; selected: number; onEnd?: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null); const [top, setTop] = React.useState(0); const [h, setH] = React.useState(600);
  React.useLayoutEffect(() => { const el = ref.current!; const ro = new ResizeObserver(() => setH(el.clientHeight)); ro.observe(el); return () => ro.disconnect(); }, []);
  React.useEffect(() => { const el = ref.current; if (!el || selected < 0) return; const y = selected * ROW; if (y < el.scrollTop) el.scrollTop = y; else if (y + ROW > el.scrollTop + el.clientHeight) el.scrollTop = y + ROW - el.clientHeight; }, [selected]);
  const from = Math.max(0, Math.floor(top / ROW) - 8), to = Math.min(items.length, Math.ceil((top + h) / ROW) + 8);
  return (
    <div ref={ref} onScroll={(e) => setTop(e.currentTarget.scrollTop)} className="min-h-0 flex-1 overflow-y-auto">
      <div style={{ height: items.length * ROW, position: 'relative' }}>
        {items.slice(from, to).map((it, k) => <div key={from + k} style={{ position: 'absolute', top: (from + k) * ROW, left: 0, right: 0, height: ROW }}>{render(it, from + k)}</div>)}
      </div>
    </div>
  );
}

function Wave({ src, audio }: { src: string; audio: React.RefObject<HTMLAudioElement | null> }) {
  const cv = React.useRef<HTMLCanvasElement>(null); const peaks = React.useRef<Float32Array | null>(null); const [, tick] = React.useState(0);
  React.useEffect(() => {
    let live = true; peaks.current = null; tick((x) => x + 1);
    fetch(src).then((r) => r.arrayBuffer()).then((b) => new OfflineAudioContext(1, 1, 44100).decodeAudioData(b)).then((buf) => {
      if (!live) return; const d = buf.getChannelData(0); const n = 600; const step = Math.max(1, Math.floor(d.length / n)); const p = new Float32Array(n);
      for (let i = 0; i < n; i++) { let m = 0; for (let j = i * step; j < Math.min(d.length, (i + 1) * step); j++) m = Math.max(m, Math.abs(d[j])); p[i] = m; }
      peaks.current = p; tick((x) => x + 1);
    }).catch(() => {});
    return () => { live = false; };
  }, [src]);
  React.useEffect(() => {
    let raf = 0;
    const draw = () => {
      const c = cv.current; if (!c) return; const r = c.getBoundingClientRect(); const dpr = devicePixelRatio || 1;
      if (c.width !== r.width * dpr) { c.width = r.width * dpr; c.height = r.height * dpr; }
      const g = c.getContext('2d')!; g.clearRect(0, 0, c.width, c.height);
      const ink = getComputedStyle(c).color; const p = peaks.current; const a = audio.current;
      const prog = a && a.duration ? a.currentTime / a.duration : 0;
      if (p) { const w = c.width / p.length; const mid = c.height / 2;
        for (let i = 0; i < p.length; i++) { g.globalAlpha = i / p.length < prog ? 0.95 : 0.28; g.fillStyle = ink; const hh = Math.max(1 * dpr, p[i] * mid * 0.92); g.fillRect(i * w, mid - hh, Math.max(1, w - dpr * 0.6), hh * 2); } }
      g.globalAlpha = 1; if (prog) { g.fillStyle = ink; g.fillRect(prog * c.width, 0, dpr, c.height); }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw); return () => cancelAnimationFrame(raf);
  }, [audio]);
  return <canvas ref={cv} onClick={(e) => { const a = audio.current; if (!a || !a.duration) return; const r = e.currentTarget.getBoundingClientRect(); a.currentTime = ((e.clientX - r.left) / r.width) * a.duration; a.play(); }}
    className="h-28 w-full cursor-pointer text-ink" aria-label="Waveform: click to play from there" />;
}

export default function Sounds({ query, reloadOverview }: PageProps) {
  const { data, setData } = useGet<{ categories: string[]; items: Sound[] }>('/api/items');
  const [status, setStatus] = React.useState<Status>('pending'); const [q, setQ] = React.useState(query.q || '');
  const [source, setSource] = React.useState(query.source || 'all'); const [cat, setCat] = React.useState(query.category || 'all');
  React.useEffect(() => { if (query.category) { setCat(query.category); setStatus('all'); } }, [query.category]);
  React.useEffect(() => { if (query.q !== undefined) setQ(query.q); if (query.source) setSource(query.source); }, [query.q, query.source]);
  const [sel, setSel] = React.useState<string | null>(null); const [auto, setAuto] = React.useState(true); const [playing, setPlaying] = React.useState(false);
  const audio = React.useRef<HTMLAudioElement>(null); const undo = React.useRef<{ id: string; prev: Partial<Sound> }[]>([]);
  const items = data?.items ?? [];
  const sources = React.useMemo(() => [...new Set(items.map((i) => i.source))].sort(), [items]);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const list = React.useMemo(() => items.filter((i) => (status === 'all' || i.status === status) && (source === 'all' || i.source === source) && (cat === 'all' || i.category === cat)
    && words.every((w) => `${i.name} ${i.category} ${(i.tags ?? []).join(' ')} ${i.description ?? ''} ${i.source}`.toLowerCase().includes(w))), [items, status, source, cat, q]);
  const idx = list.findIndex((i) => i.id === sel); const cur = idx >= 0 ? list[idx] : list[0];
  React.useEffect(() => { if (!sel && list[0]) setSel(list[0].id); }, [list, sel]);
  React.useEffect(() => { const a = audio.current; if (a && cur && auto) { a.load(); a.play().catch(() => {}); } }, [cur?.id]);

  const patch = (id: string, p: Partial<Sound>) => setData((d) => d && { ...d, items: d.items.map((i) => (i.id === id ? { ...i, ...p } : i)) });
  const decide = async (it: Sound, p: Partial<Sound>, advance = true) => {
    undo.current.push({ id: it.id, prev: { status: it.status, category: it.category, tags: it.tags, notes: it.notes, rating: it.rating } });
    const i = list.findIndex((x) => x.id === it.id); const leaves = p.status && status !== 'all' && p.status !== status;
    const next = list[i + 1] ?? list[i - 1];
    patch(it.id, p);
    if (advance && next) setSel(leaves || p.status ? next.id : it.id);
    try { await post('/api/decide', { id: it.id, ...p }); reloadOverview(); } catch (e) { toast({ title: 'Not saved', description: String(e), status: 'error' }); patch(it.id, undo.current.pop()!.prev); }
  };
  const doUndo = async () => { const u = undo.current.pop(); if (!u) return; patch(u.id, u.prev); setSel(u.id); await post('/api/decide', { id: u.id, ...u.prev }); reloadOverview(); };
  const move = (d: number) => { const n = list[Math.min(list.length - 1, Math.max(0, (idx < 0 ? 0 : idx) + d))]; if (n) setSel(n.id); };
  const toggle = () => { const a = audio.current; if (!a) return; a.paused ? a.play() : a.pause(); };

  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement; if (t.closest('input, textarea, [contenteditable]') || e.metaKey || e.ctrlKey || !cur) return;
      const k = e.key.toLowerCase();
      if (k === ' ') { e.preventDefault(); toggle(); }
      else if (k === 'a') decide(cur, { status: 'approved' });
      else if (k === 'd' || k === 'backspace') decide(cur, { status: 'rejected' });
      else if (k === 's' || k === 'arrowdown' || k === 'j') { e.preventDefault(); move(1); }
      else if (k === 'arrowup' || k === 'k') { e.preventDefault(); move(-1); }
      else if (k === 'u') doUndo();
      else if (/^[1-9]$/.test(k) && data) { const c = data.categories[+k - 1]; if (c) decide(cur, { category: c }, false); }
    };
    addEventListener('keydown', on); return () => removeEventListener('keydown', on);
  });

  const a = cur?.analysis ?? {};
  return (
    <>
      <PaneHeader title="Sounds" right={<span className="num text-small text-muted">{list.length.toLocaleString()} shown</span>}>
        <Segmented value={status} onValueChange={(v) => { setStatus(v); setSel(null); }} label="Status" options={[{ value: 'pending', label: 'To review' }, { value: 'approved', label: 'Approved' }, { value: 'rejected', label: 'Deleted' }, { value: 'all', label: 'All' }]} />
      </PaneHeader>
      <PaneBody padding={false} className="flex gap-3 overflow-hidden px-5 pt-1 pb-5">
        <div className="flex w-[340px] shrink-0 flex-col gap-2">
          <SearchField value={q} onValueChange={(v) => { setQ(v); setSel(null); }} placeholder="Search name, tag, source" />
          <div className="flex gap-1.5">
            <Select value={source} onValueChange={(v) => { setSource(String(v)); setSel(null); }}><SelectTrigger size="sm" className="min-w-0 flex-1 rounded-full"><SelectValue>{(v: string) => (v === 'all' ? 'All sources' : v)}</SelectValue></SelectTrigger><SelectPopup><SelectItem value="all">All sources</SelectItem>{sources.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectPopup></Select>
            <Select value={cat} onValueChange={(v) => { setCat(String(v)); setSel(null); }}><SelectTrigger size="sm" className="min-w-0 flex-1 rounded-full"><SelectValue>{(v: string) => (v === 'all' ? 'All categories' : v)}</SelectValue></SelectTrigger><SelectPopup><SelectItem value="all">All categories</SelectItem>{data?.categories.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectPopup></Select>
          </div>
          <div className="flex min-h-0 flex-1 flex-col rounded-box bg-tray p-1.5">
            {!data ? <Skeleton className="h-full rounded-card" /> : list.length === 0 ? <EmptyState size="sm" title="Nothing here" description="All reviewed, or the filters hide everything." /> : (
              <VirtualList items={list} selected={idx} render={(it) => (
                <button type="button" onClick={() => setSel(it.id)} className={cn('flex h-[34px] w-full items-center gap-2.5 rounded-ctl px-2.5 text-left transition-colors duration-120 hover:bg-panel dark:hover:bg-raised', it.id === cur?.id && 'bg-panel dark:bg-raised')}>
                  <span className={cn('size-1.5 shrink-0 rounded-full', it.status === 'approved' ? 'bg-ok' : it.status === 'rejected' ? 'bg-bad' : 'bg-faint')} />
                  <span className="min-w-0 flex-1 truncate text-body text-ink" title={it.name}>{it.name}</span>
                  <span className="shrink-0 text-micro text-muted">{it.category}</span>
                </button>
              )} />
            )}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto">
          {!cur ? <EmptyState title="Pick a sound" description="Space plays, A approves, D deletes (moves it to rejected, recoverable), S skips, U undoes, 1-9 sets the category." /> : <>
            <audio ref={audio} src={`/audio/${cur.id}`} preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
            <div className="flex flex-col gap-1 px-1">
              <div className="flex items-center gap-2"><h2 className="min-w-0 truncate text-h2 text-ink" title={cur.name}>{cur.name}</h2>
                <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-micro', cur.status === 'approved' ? 'bg-ok-soft text-ok' : cur.status === 'rejected' ? 'bg-bad-soft text-bad' : 'bg-track text-sub')}>{cur.status === 'pending' ? 'To review' : cur.status === 'approved' ? 'Approved' : 'Deleted'}</span></div>
              <p className="truncate text-small text-muted">{cur.source} · {cur.licence}</p>
            </div>
            <div className="rounded-box bg-tray p-1.5"><div className="rounded-card bg-panel p-3 dark:bg-raised"><Wave src={`/audio/${cur.id}`} audio={audio} /></div></div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button size="md" variant="minimal" onClick={toggle}>{playing ? <Pause /> : <Play />}{playing ? 'Pause' : 'Play'}<Kbd>Space</Kbd></Button>
              <Button size="md" variant="primary" onClick={() => decide(cur, { status: 'approved' })}><Check />Approve<Kbd className="bg-white/15 text-primary-fg">A</Kbd></Button>
              <Button size="md" onClick={() => decide(cur, { status: 'rejected' })}><Trash2 />Delete<Kbd>D</Kbd></Button>
              <Button size="md" variant="ghost" onClick={() => move(1)}><SkipForward />Skip<Kbd>S</Kbd></Button>
              <Button size="md" variant="ghost" onClick={doUndo} disabled={!undo.current.length}><Undo2 />Undo<Kbd>U</Kbd></Button>
              <span className="ml-auto flex items-center gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} stars`} onClick={() => decide(cur, { rating: n }, false)} className="grid size-7 place-items-center rounded-full text-muted hover:bg-hover hover:text-ink"><Star className={cn('size-4', (cur.rating ?? 0) >= n && 'fill-ink text-ink')} /></button>)}</span>
              <label className="flex items-center gap-2 pl-2 text-small text-muted"><Switch checked={auto} onCheckedChange={setAuto} />Autoplay</label>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="px-1 text-small text-muted">Category <span className="text-faint">· keys 1-9</span></span>
              <div className="flex flex-wrap gap-1">{data!.categories.map((c, i) => <Chip key={c} selected={cur.category === c} onClick={() => decide(cur, { category: c }, false)}>{i < 9 && <span className="num text-faint">{i + 1}</span>}{c}</Chip>)}</div>
            </div>
            <div className="grid gap-2 @3xl/pane:grid-cols-2">
              <label className="flex flex-col gap-1.5"><span className="px-1 text-small text-muted">Tags</span>
                <Input key={cur.id + 't'} defaultValue={(cur.tags ?? []).join(', ')} onBlur={(e) => { const t = e.target.value.split(',').map((x) => x.trim()).filter(Boolean); if (t.join() !== (cur.tags ?? []).join()) decide(cur, { tags: t }, false); }} /></label>
              <label className="flex flex-col gap-1.5"><span className="px-1 text-small text-muted">Notes (why you like it, where it fits)</span>
                <Textarea key={cur.id + 'n'} minRows={1} defaultValue={cur.notes ?? ''} onBlur={(e) => { if (e.target.value !== (cur.notes ?? '')) decide(cur, { notes: e.target.value }, false); }} /></label>
            </div>
            {cur.description && <p className="px-1 text-body text-sub">{cur.description}</p>}
            <div className="grid grid-cols-2 gap-1.5 rounded-box bg-tray p-1.5 @3xl/pane:grid-cols-4">
              {([['Length', a.duration_s != null ? `${a.duration_s} s` : '–'], ['Peak', a.peak_dbfs != null ? `${a.peak_dbfs} dBFS` : '–'], ['Loudness', a.rms_dbfs != null ? `${a.rms_dbfs} dB rms` : '–'], ['Brightness', a.brightness_hz != null ? `${Number(a.brightness_hz).toLocaleString()} Hz` : '–'],
                ['Loudest at', a.loudest_at_s != null ? `${a.loudest_at_s} s` : '–'], ['Tail', a.tail_s != null ? `${a.tail_s} s` : '–'], ['Shape', String(a.shape ?? '–')], ['Loops', a.loopable ? 'yes' : 'no']] as const).map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 rounded-card bg-panel px-3 py-2 dark:bg-raised"><span className="text-micro text-muted">{k}</span><span className="num truncate text-body text-ink">{v}</span></div>
              ))}
            </div>
          </>}
        </div>
      </PaneBody>
    </>
  );
}
