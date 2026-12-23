import { ArrowUp, Bot, CircleStop, LogIn, MessageSquarePlus, Plug, Play, RefreshCw, Sparkles, Square, TriangleAlert } from 'lucide-react';
import * as React from 'react';
import { Button, IconButton, LiveDot, Segmented, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Switch, Textarea, Tooltip, cn, toast } from '@/kit';
import { post, useGet, usePoll, type ChatEv, type ChatMeta, type ClaudeInfo } from '@/lib/api';
import { Markdown } from '@/lib/md';
import { PaneHeader } from '@/lib/pane';
import { go } from '@/lib/route';
import { RunView } from '@/components/RunView';
import { fold, Message } from '@/components/Chat';
import type { PageProps } from '@/App';

type Mode = 'agentic' | 'layers';
const MODES = [{ value: 'agentic' as Mode, label: 'Agentic' }, { value: 'layers' as Mode, label: 'Layers' }];

function Account({ info, reload }: { info: ClaudeInfo | null; reload: () => void }) {
  const [busy, setBusy] = React.useState(false);
  if (!info) return null;
  const a = info.auth;
  if (a.loggedIn) return (
    <Tooltip label={`${a.email ?? ''}${a.plan ? ` · ${a.plan}` : ''}. Every agent and chat uses this account's Claude usage.`}>
      <span className="flex h-7 items-center gap-1.5 rounded-full bg-track px-2.5 text-small text-sub"><span className="size-1.5 rounded-full bg-ok" />Claude {a.subscription === false ? '(API key)' : 'subscription'}</span>
    </Tooltip>
  );
  return <Button size="sm" variant="primary" loading={busy} onClick={async () => { setBusy(true); try { const r = await post('/api/claude/login', {}); toast({ title: 'Sign in', description: r.out }); setTimeout(reload, 8000); } finally { setBusy(false); } }}><LogIn />Sign in to Claude</Button>;
}

function Connectors({ info, reload }: { info: ClaudeInfo | null; reload: () => void }) {
  const [open, setOpen] = React.useState(false); const [busy, setBusy] = React.useState(false);
  const servers = info?.connectors.servers ?? [];
  const set = async (key: string, scope: 'chat' | 'agents', v: boolean) => { await post('/api/claude/connectors', { connectors: { [key]: { [scope]: v } } }); reload(); };
  const probe = async () => { setBusy(true); try { const r = await post<{ ok: boolean; servers?: number; error?: string }>('/api/claude/probe', {}); toast(r.ok ? { title: 'Connectors read', description: `${r.servers} found` } : { title: 'Could not read them', description: r.error, status: 'error' }); reload(); } finally { setBusy(false); } };
  return (
    <div className="relative">
      <Button size="sm" variant="ghost" onClick={() => setOpen((o) => !o)}><Plug />Connectors{servers.length ? <span className="num text-muted">{servers.filter((s) => s.chat).length}</span> : null}</Button>
      {open && (
        <div className="glass absolute top-9 right-0 z-40 flex w-[380px] animate-rise flex-col gap-1 rounded-box p-2 shadow-3">
          <div className="flex items-center gap-2 px-2 pt-1 pb-2">
            <span className="min-w-0 flex-1 text-small text-muted">Your Claude account's connectors. <b className="font-medium text-sub">Chat</b>: this chat may use it. <b className="font-medium text-sub">Agents</b>: pipeline agents may use it (never its send, share or delete tools).</span>
            <IconButton label="Read them again" size="sm" onClick={probe} disabled={busy}><RefreshCw className={cn(busy && 'animate-spin')} /></IconButton>
          </div>
          {servers.length === 0 && <p className="px-2 pb-2 text-small text-muted">None read yet. Sign in, then press the refresh button: Studio starts a session only to list them.</p>}
          {servers.map((s) => (
            <div key={s.key} className="flex items-center gap-3 rounded-ctl px-2 py-1.5 hover:bg-hover">
              <span className={cn('size-1.5 shrink-0 rounded-full', s.status === 'needs-auth' || s.status === 'failed' ? 'bg-warn' : 'bg-ok')} title={s.status} />
              <span className="min-w-0 flex-1"><span className="block truncate text-body text-ink">{s.name}</span><span className="text-micro text-muted">{s.status === 'needs-auth' ? 'needs sign-in at claude.ai' : s.tools.length ? `${s.tools.length} tools used so far` : 'tools load when used'}</span></span>
              <label className="flex items-center gap-1.5 text-micro text-muted">Chat<Switch checked={s.chat} onCheckedChange={(v) => set(s.key, 'chat', v)} /></label>
              <label className="flex items-center gap-1.5 text-micro text-muted">Agents<Switch checked={s.agents} onCheckedChange={(v) => set(s.key, 'agents', v)} /></label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Conversation({ id, info, projects, model, setModel }: { id: string; info: ClaudeInfo | null; projects: { slug: string; name: string }[]; model: string; setModel: (m: string) => void }) {
  const [ev, setEv] = React.useState<ChatEv[]>([]); const [meta, setMeta] = React.useState<ChatMeta | null>(null);
  const next = React.useRef(0); const box = React.useRef<HTMLDivElement>(null); const stick = React.useRef(true);
  const [text, setText] = React.useState(''); const [mode, setMode] = React.useState<Mode>(() => (localStorage.getItem('studio.mode') as Mode) || 'layers');
  React.useEffect(() => localStorage.setItem('studio.mode', mode), [mode]);
  React.useEffect(() => { setEv([]); setMeta(null); next.current = 0; stick.current = true; }, [id]);
  const pull = React.useCallback(async () => {
    const r = await fetch(`/api/chats/${id}?since=${next.current}`).then((x) => x.json()).catch(() => null);
    if (!r?.meta) return; setMeta(r.meta);
    if (r.events.length) { next.current = r.next; setEv((e) => [...e, ...r.events]); }
  }, [id]);
  React.useEffect(() => { void pull(); }, [pull]);
  usePoll(pull, meta?.running ? 300 : 3000);
  React.useLayoutEffect(() => { if (stick.current && box.current) box.current.scrollTop = box.current.scrollHeight; }, [ev, meta?.running]);
  const turns = fold(ev, !!meta?.running);
  const send = async (t = text) => {
    if (!t.trim()) return; setText(''); stick.current = true;
    try { await post(`/api/chats/${id}/send`, { text: t, model }); setMeta((m) => m && { ...m, running: true }); setTimeout(pull, 200); }
    catch (e) { toast({ title: 'Not sent', description: String((e as Error).message), status: 'error' }); setText(t); }
  };
  const project = meta?.project ?? '';
  const setProject = async (v: string) => { await post(`/api/chats/${id}/update`, { project: v }); void pull(); };
  const runPipeline = async () => {
    try { const r = await post(`/api/projects/${project}/run`, { mode, model }); toast({ title: mode === 'agentic' ? 'Agentic run started' : 'Layers run started', description: r.out }); }
    catch (e) { toast({ title: 'Not started', description: String((e as Error).message), status: 'error' }); }
  };
  const stopPipeline = async () => { await post(`/api/projects/${project}/stop`, {}).catch(() => null); };
  return (
    <div className="flex min-h-0 min-w-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <div ref={box} onScroll={(e) => { const b = e.currentTarget; stick.current = b.scrollHeight - b.scrollTop - b.clientHeight < 80; }} className="min-h-0 flex-1 overflow-y-auto px-6 pt-4 pb-6">
          <div className="mx-auto flex max-w-[720px] flex-col gap-5">
            {turns.length === 0 && (
              <div className="flex flex-col items-center gap-4 pt-16 text-center">
                <span className="grid size-10 place-items-center rounded-full bg-night text-night-fg"><Bot className="size-5" strokeWidth={1.6} /></span>
                <span className="text-h2 text-ink">What are we making?</span>
                <span className="max-w-[440px] text-body text-muted">Ask about the brain, plan a video, generate a voice-over with ElevenLabs, pull files from Drive, or run a project's pipeline from the bar below.</span>
                <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                  {['Which approved sounds fit a product reveal?', 'Write a 30 s script for a reel about…', 'Make a Lithuanian voice-over of this line with ElevenLabs: …', 'Summarise what the brain has learned about my taste'].map((s) => (
                    <button key={s} type="button" onClick={() => setText(s)} className="rounded-full bg-track px-3 py-1.5 text-small text-sub transition-colors duration-120 hover:bg-track-hover hover:text-ink">{s}</button>
                  ))}
                </div>
              </div>
            )}
            {turns.map((t, i) => <Message key={i} t={t} />)}
          </div>
        </div>
        <div className="px-6 pb-4">
          <div className="mx-auto flex max-w-[720px] flex-col gap-2 rounded-box bg-sunken p-2 shadow-[inset_0_0_0_1px_var(--line)]">
            <Textarea value={text} onChange={(e) => setText(e.target.value)} minRows={2} placeholder={info?.auth.loggedIn === false ? 'Sign in to Claude first (top right)…' : 'Message Claude…  (Enter sends, Shift+Enter is a new line)'}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!meta?.running) void send(); } }}
              className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
            <div className="flex flex-wrap items-center gap-1.5">
              <Select value={model} onValueChange={(v) => setModel(String(v))}>
                <SelectTrigger size="sm" className="w-36 rounded-full"><SelectValue>{(v: string) => info?.models.find((m) => m.id === v)?.label ?? 'Default'}</SelectValue></SelectTrigger>
                <SelectPopup>{(info?.models ?? []).map((m) => <SelectItem key={m.id} value={m.id}><span className="flex flex-col"><span>{m.label}</span><span className="text-micro text-muted">{m.hint}</span></span></SelectItem>)}</SelectPopup>
              </Select>
              <Select value={project} onValueChange={(v) => setProject(String(v))}>
                <SelectTrigger size="sm" className="w-44 rounded-full"><SelectValue>{(v: string) => projects.find((p) => p.slug === v)?.name ?? 'No project'}</SelectValue></SelectTrigger>
                <SelectPopup><SelectItem value="">No project</SelectItem>{projects.map((p) => <SelectItem key={p.slug} value={p.slug}>{p.name}</SelectItem>)}</SelectPopup>
              </Select>
              {project && <>
                <Segmented value={mode} onValueChange={setMode} options={MODES} label="Pipeline mode" />
                <Tooltip label={mode === 'agentic' ? 'Runs every step from A to Z by itself: each step is made, reviewed by a second agent, fixed, then advanced. Stops at the final render, or when the reviewer still finds a blocker.' : 'Makes one step, has it reviewed and fixed, then stops for your approval.'}>
                  <Button size="sm" variant="ghost" onClick={runPipeline}><Play />Run pipeline</Button>
                </Tooltip>
              </>}
              <span className="ml-auto" />
              {meta?.running ? <IconButton label="Stop" size="sm" onClick={() => post(`/api/chats/${id}/stop`, {})}><Square className="fill-current" /></IconButton>
                : <IconButton label="Send" size="sm" variant="primary" disabled={!text.trim()} onClick={() => send()}><ArrowUp /></IconButton>}
            </div>
          </div>
        </div>
      </div>
      {project && (
        <aside className="hidden w-[360px] shrink-0 flex-col gap-2 overflow-y-auto border-l border-line px-4 pt-4 pb-4 @4xl/pane:flex">
          <div className="flex items-center gap-2"><a href={`#/projects/${project}`} className="min-w-0 flex-1 truncate text-title text-ink hover:underline">{projects.find((p) => p.slug === project)?.name}</a>
            <IconButton label="Stop the pipeline" size="sm" onClick={stopPipeline}><CircleStop /></IconButton></div>
          <RunView slug={project} compact />
        </aside>
      )}
    </div>
  );
}

export default function Agent({ route, overview }: PageProps) {
  const claude = useGet<ClaudeInfo>('/api/claude');
  usePoll(claude.reload, claude.data?.auth.loggedIn ? 30000 : 6000);
  const list = useGet<ChatMeta[]>('/api/chats');
  usePoll(list.reload, 4000);
  const [model, setModel] = React.useState(() => localStorage.getItem('studio.model') ?? '');
  React.useEffect(() => localStorage.setItem('studio.model', model), [model]);
  const id = route[1] ?? list.data?.[0]?.id;
  const projects = overview?.projects ?? [];
  const fresh = async () => { const m = await post<ChatMeta>('/api/chats', { model }); list.reload(); go(`agent/${m.id}`); };
  React.useEffect(() => { if (list.data && list.data.length === 0) void fresh(); }, [list.data?.length]);
  return (
    <>
      <PaneHeader title="Agent" right={<><Connectors info={claude.data} reload={claude.reload} /><Account info={claude.data} reload={claude.reload} /></>} />
      <div className="flex min-h-0 flex-1">
        <nav className="flex w-[220px] shrink-0 flex-col gap-0.5 overflow-y-auto px-2 pb-3">
          <Button size="sm" variant="ghost" className="mb-1 justify-start" onClick={fresh}><MessageSquarePlus />New chat</Button>
          {(list.data ?? []).map((c) => (
            <a key={c.id} href={`#/agent/${c.id}`} className={cn('flex h-8 items-center gap-2 rounded-ctl px-2.5 text-body text-sub transition-colors duration-120 hover:bg-hover hover:text-ink', c.id === id && 'bg-track text-ink hover:bg-track')}>
              {c.running && <LiveDot className="text-ink" />}<span className="min-w-0 flex-1 truncate">{c.title}</span>
            </a>
          ))}
        </nav>
        {id ? <Conversation key={id} id={id} info={claude.data} projects={projects} model={model} setModel={setModel} /> : <div className="flex-1" />}
      </div>
    </>
  );
}
