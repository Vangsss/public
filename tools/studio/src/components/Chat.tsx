import { ArrowUp, ExternalLink, MessageSquarePlus, Sparkles, Square, TriangleAlert } from 'lucide-react';
import * as React from 'react';
import { IconButton, LiveDot, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Textarea, cn, toast } from '@/kit';
import { post, useGet, usePoll, type ChatEv, type ChatMeta, type ClaudeInfo } from '@/lib/api';
import { Markdown } from '@/lib/md';

/** one turn of the conversation, folded from the event log */
export interface Turn { role: 'user' | 'assistant'; text: string; tools: { id?: string; text: string; tool?: string; detail?: string; done: boolean; error?: boolean }[]; error?: string; live?: boolean; meta?: string }
export function fold(ev: ChatEv[], running: boolean): Turn[] {
  const out: Turn[] = []; let a: Turn | null = null; let streamed = '';
  for (const e of ev) {
    if (e.kind === 'user') { a = null; out.push({ role: 'user', text: e.text, tools: [] }); continue; }
    if (!a) { a = { role: 'assistant', text: '', tools: [] }; out.push(a); }
    if (e.kind === 'delta') { a.text += e.text; streamed += e.text; }
    else if (e.kind === 'say') { if (!streamed.trim()) a.text += e.text; a.text += '\n\n'; streamed = ''; }   // a finished block: its deltas already showed it
    else if (e.kind === 'tool') a.tools.push({ id: e.id, text: e.text, tool: e.tool, detail: e.detail, done: false });
    else if (e.kind === 'tool_done') { const t = a.tools.find((x) => x.id === e.id) ?? a.tools.find((x) => !x.done); if (t) { t.done = true; t.error = e.error; } }
    else if (e.kind === 'error') a.error = e.text;
    else if (e.kind === 'end') { a.tools.forEach((t) => (t.done = true)); a.meta = [e.cost_usd ? `$${e.cost_usd.toFixed(3)}` : '', e.ms ? `${(e.ms / 1000).toFixed(1)} s` : ''].filter(Boolean).join(' · '); a = null; }
  }
  const last = out[out.length - 1];
  if (running) { if (!last || last.role === 'user') out.push({ role: 'assistant', text: '', tools: [], live: true }); else last.live = true; }
  return out;
}

export function Message({ t }: { t: Turn }) {
  if (t.role === 'user') return <div className="flex animate-rise justify-end"><div className="max-w-[78%] rounded-[18px] rounded-br-[6px] bg-track px-4 py-2.5 text-body whitespace-pre-wrap text-ink">{t.text}</div></div>;
  return (
    <div className="flex animate-rise gap-3">
      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-night text-night-fg"><Sparkles className="size-3" /></span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {t.tools.length > 0 && (
          <div className="flex flex-col gap-0.5">
            {t.tools.map((x, i) => (
              <div key={i} title={x.detail} className="flex items-center gap-2 text-small">
                {x.done ? <span className={cn('size-1.5 rounded-full', x.error ? 'bg-bad' : 'bg-faint')} /> : <LiveDot className="text-ink" />}
                <span className={cn('min-w-0 truncate', x.done ? 'text-muted' : 'text-shimmer text-ink', x.tool?.startsWith('mcp__') && 'font-medium')}>{x.text}</span>
              </div>
            ))}
          </div>
        )}
        {t.text.trim() ? <div className="text-body text-ink"><Markdown text={t.text} /></div> : t.live && !t.tools.some((x) => !x.done) ? <span className="text-shimmer text-body text-muted">Thinking</span> : null}
        {t.error && <p className="flex gap-2 rounded-card bg-bad-soft px-3 py-2 text-small text-bad"><TriangleAlert className="mt-0.5 size-3.5 shrink-0" />{t.error}</p>}
        {t.meta && <span className="num text-micro text-faint">{t.meta}</span>}
      </div>
    </div>
  );
}


/** the project's own agent chat, docked on the project page: the latest chat attached to this project (made on the first message) */
export function ProjectChat({ slug, draft, onDraft }: { slug: string; draft?: string; onDraft?: () => void }) {
  const list = useGet<ChatMeta[]>('/api/chats');
  const claude = useGet<ClaudeInfo>('/api/claude');
  const [id, setId] = React.useState<string | null>(null);
  React.useEffect(() => { if (list.data && id === null) setId(list.data.find((c) => c.project === slug)?.id ?? ''); }, [list.data, slug, id]);
  const [ev, setEv] = React.useState<ChatEv[]>([]); const [meta, setMeta] = React.useState<ChatMeta | null>(null);
  const next = React.useRef(0); const box = React.useRef<HTMLDivElement>(null); const stick = React.useRef(true);
  const [text, setText] = React.useState(''); const [model, setModel] = React.useState(() => localStorage.getItem('studio.model') ?? '');
  React.useEffect(() => localStorage.setItem('studio.model', model), [model]);
  React.useEffect(() => { if (draft) { setText((t) => (t.trim() ? `${t}\n\n${draft}` : draft)); onDraft?.(); } }, [draft]);
  React.useEffect(() => { setEv([]); setMeta(null); next.current = 0; stick.current = true; }, [id]);
  const pull = React.useCallback(async () => {
    if (!id) return;
    const r = await fetch(`/api/chats/${id}?since=${next.current}`).then((x) => x.json()).catch(() => null);
    if (!r?.meta) return; setMeta(r.meta);
    if (r.events.length) { next.current = r.next; setEv((e) => [...e, ...r.events]); }
  }, [id]);
  React.useEffect(() => { void pull(); }, [pull]);
  usePoll(pull, meta?.running ? 300 : 3000, !!id);
  React.useLayoutEffect(() => { if (stick.current && box.current) box.current.scrollTop = box.current.scrollHeight; }, [ev, meta?.running]);
  const send = async () => {
    const t = text; if (!t.trim()) return; setText(''); stick.current = true;
    try {
      let cid = id;
      if (!cid) { const m = await post<ChatMeta>('/api/chats', { project: slug, model }); cid = m.id; next.current = 0; setId(cid); list.reload(); }
      await post(`/api/chats/${cid}/send`, { text: t, model }); setMeta((m) => (m ? { ...m, running: true } : m)); setTimeout(pull, 250);
    } catch (e) { toast({ title: 'Not sent', description: String((e as Error).message), status: 'error' }); setText(t); }
  };
  const turns = fold(ev, !!meta?.running);
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center gap-1 pb-2">
        <span className="min-w-0 flex-1 truncate text-small text-muted">{meta?.title && meta.title !== 'New chat' ? meta.title : 'Chat about this project'}</span>
        {id && <a href={`#/agent/${id}`} title="Open on the Agent page" className="grid size-7 place-items-center rounded-ctl text-muted hover:bg-hover hover:text-ink"><ExternalLink className="size-3.5" /></a>}
        <IconButton label="New chat" size="sm" onClick={() => { setId(''); setEv([]); setMeta(null); }}><MessageSquarePlus /></IconButton>
      </div>
      <div ref={box} onScroll={(e) => { const b = e.currentTarget; stick.current = b.scrollHeight - b.scrollTop - b.clientHeight < 60; }} className="min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="flex flex-col gap-4 pb-3">
          {turns.length === 0 && <p className="px-1 pt-6 text-center text-small text-muted">Ask about this video, your comments, the brief, or tell the agent what to change. It sees the project, your time-coded comments (with a frame for each) and your connectors.</p>}
          {turns.map((t, i) => <Message key={i} t={t} />)}
        </div>
      </div>
      <div className="flex flex-col gap-1.5 rounded-box bg-sunken p-1.5 shadow-[inset_0_0_0_1px_var(--line)]">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} minRows={2} placeholder="Message the agent…  (Enter sends)"
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!meta?.running) void send(); } }}
          className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        <div className="flex items-center gap-1.5">
          <Select value={model} onValueChange={(v) => setModel(String(v))}>
            <SelectTrigger size="sm" className="w-32 rounded-full"><SelectValue>{(v: string) => claude.data?.models.find((m) => m.id === v)?.label ?? 'Default'}</SelectValue></SelectTrigger>
            <SelectPopup>{(claude.data?.models ?? []).map((m) => <SelectItem key={m.id} value={m.id}><span className="flex flex-col"><span>{m.label}</span><span className="text-micro text-muted">{m.hint}</span></span></SelectItem>)}</SelectPopup>
          </Select>
          <span className="ml-auto" />
          {meta?.running ? <IconButton label="Stop" size="sm" onClick={() => post(`/api/chats/${id}/stop`, {})}><Square className="fill-current" /></IconButton>
            : <IconButton label="Send" size="sm" variant="primary" disabled={!text.trim()} onClick={send}><ArrowUp /></IconButton>}
        </div>
      </div>
    </div>
  );
}
