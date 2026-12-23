import { Check, MessageSquarePlus, Send, Trash2, Undo2 } from 'lucide-react';
import * as React from 'react';
import { Button, IconButton, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Switch, Textarea, Tooltip, cn, toast } from '@/kit';
import { post, stamp, useGet, type Comment } from '@/lib/api';

export interface RenderInfo { name: string; mtime: number; size_mb: number }

/** the render player with time-coded comments: pause anywhere, write what to change; the agents get every open comment */
export function Review({ slug, renders, onAsk }: { slug: string; renders: RenderInfo[]; onAsk: (draft: string) => void }) {
  const videos = renders.filter((r) => /\.(mp4|mov|webm)$/i.test(r.name));
  const pick = () => videos[videos.length - 1]?.name ?? '';   // the newest render (renders_info is sorted by time)
  const [render, setRender] = React.useState(pick);
  React.useEffect(() => { if (!videos.some((v) => v.name === render)) setRender(pick()); }, [videos.map((v) => v.name).join()]);
  const list = useGet<Comment[]>(`/api/projects/${slug}/comments`, slug);
  const all = list.data ?? [];
  const v = React.useRef<HTMLVideoElement>(null); const input = React.useRef<HTMLTextAreaElement>(null);
  const [t, setT] = React.useState(0); const [dur, setDur] = React.useState(0);
  const [at, setAt] = React.useState<number | null>(null); const [text, setText] = React.useState(''); const [busy, setBusy] = React.useState(false);
  const [everywhere, setEverywhere] = React.useState(false); const [showDone, setShowDone] = React.useState(false);
  const pending = React.useRef<number | null>(null);
  const mine = all.filter((c) => c.render === render);
  const shown = (everywhere ? all : mine).filter((c) => showDone || c.status !== 'done').sort((a, b) => (a.render === b.render ? a.t - b.t : a.render.localeCompare(b.render)));
  const open = all.filter((c) => c.status !== 'done');

  const seek = (c: { render: string; t: number }) => {
    if (c.render !== render) { pending.current = c.t; setRender(c.render); return; }
    if (v.current) { v.current.currentTime = c.t; v.current.pause(); }
  };
  const start = () => { v.current?.pause(); setAt(v.current?.currentTime ?? t); requestAnimationFrame(() => input.current?.focus()); };
  const add = async () => {
    if (!text.trim() || at === null) return; setBusy(true);
    try { await post(`/api/projects/${slug}/comments`, { render, t: at, text }); setText(''); setAt(null); list.reload(); }
    catch (e) { toast({ title: 'Not saved', description: String((e as Error).message), status: 'error' }); } finally { setBusy(false); }
  };
  const change = async (c: Comment, body: object) => { await post(`/api/projects/${slug}/comments/${c.id}`, body).catch(() => null); list.reload(); };
  const ask = () => {
    const by = open.reduce<Record<string, Comment[]>>((m, c) => ((m[c.render] ??= []).push(c), m), {});
    onAsk(['My open comments on the video:', ...Object.entries(by).flatMap(([r, cs]) => [`${r}:`, ...cs.sort((a, b) => a.t - b.t).map((c) => `- ${stamp(c.t)} ${c.text}`)]), '', 'Look at the frames, tell me what you would change and in which step.'].join('\n'));
  };

  React.useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest('input, textarea, [contenteditable="true"]')) return;
      if (e.key === 'c' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); start(); }
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });

  if (!videos.length) return <p className="rounded-card bg-sunken p-6 text-center text-small text-muted">No render yet. The first one shows up here after the rough cut.</p>;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <Select value={render} onValueChange={(x) => setRender(String(x))}>
          <SelectTrigger size="sm" className="w-64 rounded-full"><SelectValue /></SelectTrigger>
          <SelectPopup>{[...videos].reverse().map((r) => <SelectItem key={r.name} value={r.name}><span className="flex w-full items-center gap-3"><span className="min-w-0 flex-1 truncate">{r.name}</span><span className="num text-micro text-muted">{new Date(r.mtime * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span></span></SelectItem>)}</SelectPopup>
        </Select>
        <span className="num text-small text-muted">{mine.filter((c) => c.status !== 'done').length} open here</span>
        <span className="ml-auto" />
        <Tooltip label="Pauses the video and writes a comment at this moment (key C)"><Button size="sm" variant="primary" onClick={start}><MessageSquarePlus />Comment at {stamp(t)}</Button></Tooltip>
      </div>
      <div className="overflow-hidden rounded-card bg-black">
        <video ref={v} key={render} src={`/renders/${slug}/${render}`} controls preload="auto" className="aspect-video w-full"
          onLoadedMetadata={(e) => { setDur(e.currentTarget.duration || 0); if (pending.current !== null) { e.currentTarget.currentTime = pending.current; pending.current = null; } }}
          onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onSeeked={(e) => setT(e.currentTarget.currentTime)} />
      </div>
      {/* the comment marks along the video */}
      <div className="relative h-5 rounded-full bg-track" onClick={(e) => { if (!dur || !v.current) return; const r = e.currentTarget.getBoundingClientRect(); v.current.currentTime = ((e.clientX - r.left) / r.width) * dur; }}>
        <div className="absolute inset-y-0 left-0 rounded-full bg-ink/10" style={{ width: dur ? `${(t / dur) * 100}%` : 0 }} />
        {dur > 0 && mine.map((c) => (
          <Tooltip key={c.id} label={`${stamp(c.t)} ${c.text}`}>
            <button type="button" onClick={(e) => { e.stopPropagation(); seek(c); }}
              className={cn('absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-panel transition-transform hover:scale-125', c.status === 'done' ? 'bg-faint' : 'bg-warn')}
              style={{ left: `${(c.t / dur) * 100}%` }} />
          </Tooltip>
        ))}
        {at !== null && dur > 0 && <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-ink" style={{ left: `${(at / dur) * 100}%` }} />}
      </div>
      {at !== null && (
        <div className="flex animate-rise flex-col gap-2 rounded-card bg-panel p-3 shadow-1 dark:bg-raised">
          <span className="text-small text-muted">Comment at <b className="num font-medium text-ink">{stamp(at)}</b> on {render}</span>
          <Textarea ref={input} value={text} onChange={(e) => setText(e.target.value)} minRows={2} placeholder="What to change here… (Enter saves, Esc cancels)"
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void add(); } if (e.key === 'Escape') { setAt(null); setText(''); } }} />
          <div className="flex justify-end gap-1.5"><Button size="sm" variant="ghost" onClick={() => { setAt(null); setText(''); }}>Cancel</Button><Button size="sm" variant="primary" loading={busy} disabled={!text.trim()} onClick={add}>Save comment</Button></div>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 px-1">
        <label className="flex items-center gap-2 text-small text-sub"><Switch checked={everywhere} onCheckedChange={setEverywhere} />Every render</label>
        <label className="flex items-center gap-2 text-small text-sub"><Switch checked={showDone} onCheckedChange={setShowDone} />Show done</label>
        <span className="ml-auto" />
        {open.length > 0 && <Tooltip label="Puts your open comments into the project chat, so you can talk them through with the agent. Every pipeline agent of this project also gets all open comments by itself."><Button size="sm" variant="ghost" onClick={ask}><Send />Discuss {open.length} with the agent</Button></Tooltip>}
      </div>
      <div className="flex flex-col gap-1">
        {shown.length === 0 && <p className="px-1 text-small text-muted">{all.length ? 'Nothing open here.' : 'No comments yet. Pause where something is off and press Comment (or the C key).'}</p>}
        {shown.map((c) => (
          <div key={c.id} className={cn('group flex items-start gap-3 rounded-card px-2 py-2 hover:bg-hover', c.status === 'done' && 'opacity-55')}>
            <button type="button" onClick={() => seek(c)} className="shrink-0 overflow-hidden rounded-ctl bg-black">
              {c.frame ? <img src={`/api/projects/${slug}/review/frames/${c.id}.jpg`} alt="" className="h-12 w-[85px] object-cover" /> : <span className="block h-12 w-[85px]" />}
            </button>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <button type="button" onClick={() => seek(c)} className="num w-fit text-small font-medium text-ink hover:underline">{stamp(c.t)}{c.render !== render && <span className="font-normal text-muted"> · {c.render}</span>}</button>
              <span className="text-body whitespace-pre-wrap text-ink">{c.text}</span>
            </div>
            <span className="flex shrink-0 gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
              <IconButton label={c.status === 'done' ? 'Open again' : 'Mark done'} size="sm" onClick={() => change(c, { status: c.status === 'done' ? 'open' : 'done' })}>{c.status === 'done' ? <Undo2 /> : <Check />}</IconButton>
              <IconButton label="Delete" size="sm" onClick={() => change(c, { delete: true })}><Trash2 /></IconButton>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
