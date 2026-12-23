import { Bot, Check, CircleStop, FileText, FolderInput, History, MessageSquare, Play, Plus, RotateCcw } from 'lucide-react';
import * as React from 'react';
import { Button, Segmented, Dialog, DialogFooter, DialogHeader, DialogPanel, DialogPopup, DialogTitle, EmptyState, Input, LiveDot, Select, SelectItem, SelectPopup, SelectTrigger, SelectValue, Skeleton, Switch, Textarea, cn, toast } from '@/kit';
import { post, STEP_LABEL, useGet, usePoll, type ProjectT, type StepT } from '@/lib/api';
import { Markdown } from '@/lib/md';
import { RunView } from '@/components/RunView';
import { ProjectChat } from '@/components/Chat';
import { Review } from '@/components/Review';
import { Eyebrow, PaneBody, PaneHeader, Tray } from '@/lib/pane';
import { go } from '@/lib/route';
import type { PageProps } from '@/App';

const MODELS = [{ v: '', l: 'Default model' }, { v: 'opus', l: 'Opus 5.5' }, { v: 'sonnet', l: 'Sonnet 5.5' }, { v: 'haiku', l: 'Haiku 5.5' }, { v: 'claude-fable-5-2', l: 'Fable 5.2' }];
type Mode = 'agentic' | 'layers';
interface Ev { t: string; kind: 'start' | 'say' | 'tool' | 'error' | 'end'; text: string; detail?: string; state?: string }

function NewProject({ open, templates, done }: { open: boolean; templates: string[]; done: () => void }) {
  const [name, setName] = React.useState(''); const [format, setFormat] = React.useState('16:9'); const [template, setTemplate] = React.useState(''); const [brief, setBrief] = React.useState(''); const [busy, setBusy] = React.useState(false);
  const make = async () => {
    setBusy(true);
    try { await post('/api/projects', { name, format, template, brief }); const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); done(); go(`projects/${slug}`); toast({ title: 'Project made', description: 'Step 1: import your footage.' }); }
    catch (e) { toast({ title: 'Could not make it', description: String((e as Error).message), status: 'error' }); } finally { setBusy(false); }
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && go('projects')}>
      <DialogPopup className="w-[520px]">
        <DialogHeader><DialogTitle>New project</DialogTitle></DialogHeader>
        <DialogPanel className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5"><span className="text-small text-muted">Name</span><Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Launch video for…" /></label>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1.5"><span className="text-small text-muted">Format</span>
              <Select value={format} onValueChange={(v) => setFormat(String(v))}><SelectTrigger><SelectValue /></SelectTrigger><SelectPopup>{['16:9', '9:16', '1:1', '4:5'].map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectPopup></Select></label>
            <label className="flex flex-col gap-1.5"><span className="text-small text-muted">Template</span>
              <Select value={template} onValueChange={(v) => setTemplate(String(v))}><SelectTrigger><SelectValue>{(v: string) => v || 'None'}</SelectValue></SelectTrigger><SelectPopup><SelectItem value="">None</SelectItem>{templates.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectPopup></Select></label>
          </div>
          <label className="flex flex-col gap-1.5"><span className="text-small text-muted">Brief: what the video is, for whom, where it runs, how long, the tone</span><Textarea value={brief} onChange={(e) => setBrief(e.target.value)} minRows={4} /></label>
        </DialogPanel>
        <DialogFooter><Button variant="ghost" onClick={() => go('projects')}>Cancel</Button><Button variant="primary" loading={busy} disabled={!name.trim()} onClick={make}>Make project</Button></DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}

function Log({ slug, step, live }: { slug: string; step: string; live: boolean }) {
  const [ev, setEv] = React.useState<Ev[]>([]); const next = React.useRef(0); const box = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => { setEv([]); next.current = 0; }, [slug, step]);
  const pull = React.useCallback(async () => {
    const r = await fetch(`/api/projects/${slug}/log/${step}?since=${next.current}`).then((x) => x.json()).catch(() => null);
    if (r?.events?.length) { next.current = r.next; setEv((e) => [...e, ...r.events]); requestAnimationFrame(() => box.current && (box.current.scrollTop = box.current.scrollHeight)); }
  }, [slug, step]);
  React.useEffect(() => { void pull(); }, [pull]);
  usePoll(pull, 1500, live);
  if (!ev.length) return <p className="px-1 text-small text-muted">{live ? 'Starting the session…' : 'No agent run on this step yet.'}</p>;
  return (
    <div ref={box} className="flex max-h-[360px] flex-col gap-1 overflow-y-auto rounded-card bg-sunken p-2">
      {ev.map((e, i) => (
        <div key={i} className={cn('flex gap-2.5 rounded-ctl px-2 py-1 text-small', e.kind === 'say' && 'text-ink', e.kind === 'error' && 'text-bad', e.kind === 'tool' && 'text-muted', (e.kind === 'start' || e.kind === 'end') && 'font-medium text-sub')}>
          <span className="num w-14 shrink-0 text-micro leading-[18px] text-faint">{e.t.slice(11)}</span>
          {e.kind === 'tool' ? <span className="min-w-0 truncate"><span className="text-sub">{e.text}</span> <span className="font-mono text-micro">{e.detail}</span></span> : <span className="min-w-0 whitespace-pre-wrap">{e.text}</span>}
        </div>
      ))}
      {live && <div className="flex items-center gap-2 px-2 py-1 text-small text-muted"><LiveDot className="text-ink" />Working</div>}
    </div>
  );
}

/** what a step made, front and centre: its frames, the agent's plain summary, the main document */
function Proposal({ p, s }: { p: ProjectT; s: StepT }) {
  const files = s.files ?? []; const base = `/api/projects/${p.slug}/file/${s.id}`;
  const pics = files.filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith('_'));
  const sheet = pics.find((f) => /overview|contact|sheet/i.test(f));
  const frames = pics.filter((f) => f !== sheet && !/look_/i.test(f));
  const doc = files.find((f) => s.outputs.includes(f) && f.endsWith('.md')) ?? files.find((f) => /\.md$/.test(f) && !f.includes('/'));
  const [md, setMd] = React.useState(''); const [open, setOpen] = React.useState(false);
  React.useEffect(() => { setMd(''); if (doc) fetch(`${base}/${doc}`).then((r) => r.text()).then(setMd).catch(() => null); }, [base, doc, s.proposed_at]);
  if (!pics.length && !s.summary && !md) return null;
  return (
    <section className="flex flex-col gap-3">
      <Eyebrow>{s.status === 'awaiting_approval' ? 'What is proposed: look, then approve or send back below' : 'What this step made'}</Eyebrow>
      {sheet && <a href={`${base}/${sheet}`} target="_blank" rel="noreferrer" className="overflow-hidden rounded-card bg-sunken"><img src={`${base}/${sheet}`} alt="all frames" className="w-full" /></a>}
      {frames.length > 0 && (
        <div className="grid grid-cols-2 gap-1.5 @3xl/pane:grid-cols-3">
          {frames.map((f) => (
            <a key={f} href={`${base}/${f}`} target="_blank" rel="noreferrer" className="group flex flex-col overflow-hidden rounded-card bg-sunken">
              <img src={`${base}/${f}`} alt={f} loading="lazy" className="aspect-video w-full object-cover transition-opacity group-hover:opacity-90" />
              <span className="truncate px-2.5 py-1.5 text-micro text-muted">{f.split('/').pop()?.replace(/\.\w+$/, '').replace(/[_-]/g, ' ')}</span>
            </a>
          ))}
        </div>
      )}
      {s.summary && <Tray><div className="rounded-card bg-panel p-4 dark:bg-raised"><Markdown text={s.summary} /></div></Tray>}
      {md && (
        <div className="rounded-card bg-sunken">
          <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-center gap-2 px-4 py-3 text-left text-body font-medium text-ink hover:bg-hover">
            <FileText className="size-4 text-muted" />{open ? 'Hide' : 'Read'} the full {doc}<span className="ml-auto text-small font-normal text-muted">{open ? '' : 'every beat, with times'}</span>
          </button>
          {open && <div className="px-4 pb-4"><Markdown text={md} base={base} /></div>}
        </div>
      )}
    </section>
  );
}

function StepPanel({ p, s, reload }: { p: ProjectT; s: StepT; reload: () => void }) {
  const [why, setWhy] = React.useState(''); const [change, setChange] = React.useState(''); const [note, setNote] = React.useState('');
  const [autoNext, setAutoNext] = React.useState(false); const [model, setModel] = React.useState('');
  const [mode, setMode] = React.useState<Mode>(() => (localStorage.getItem('studio.mode') as Mode) || 'layers');
  React.useEffect(() => localStorage.setItem('studio.mode', mode), [mode]); const [busy, setBusy] = React.useState('');
  const [paths, setPaths] = React.useState(''); const [transcribe, setTranscribe] = React.useState(true);
  const running = s.run?.state === 'running' || (p.pipeline?.state === 'running' && p.pipeline?.step === s.id); const current = p.steps.find((x) => x.status !== 'approved')?.id === s.id;
  const act = async (what: string, body: object, ok: string) => {
    setBusy(what);
    try { const r = await post(`/api/projects/${p.slug}/${what}`, body); toast({ title: ok, description: r.out?.split('\n').slice(-1)[0] }); setWhy(''); setChange(''); setNote(''); reload(); }
    catch (e) { toast({ title: 'Not done', description: String((e as Error).message), status: 'error' }); } finally { setBusy(''); }
  };
  const files = s.files ?? [];
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-h2 text-ink">{s.name}</h2>
        <span className={cn('rounded-full px-2 py-0.5 text-micro', s.status === 'approved' ? 'bg-ok-soft text-ok' : s.status === 'awaiting_approval' ? 'bg-warn-soft text-warn' : 'bg-track text-sub')}>{running ? 'Agent working' : STEP_LABEL[s.status]}</span>
        {s.run?.cost_usd != null && <span className="num text-small text-muted">last run ${s.run.cost_usd.toFixed(2)}</span>}
        <span className="ml-auto flex items-center gap-1.5">
          {current && !running && s.status !== 'locked' && (
            <Select value={model} onValueChange={(v) => setModel(String(v))}><SelectTrigger size="sm" className="w-36 rounded-full"><SelectValue>{(v: string) => MODELS.find((m) => m.v === v)?.l}</SelectValue></SelectTrigger><SelectPopup>{MODELS.map((m) => <SelectItem key={m.v} value={m.v}>{m.l}</SelectItem>)}</SelectPopup></Select>
          )}
          {running && <Button size="sm" onClick={() => act('stop', {}, 'Stopping')} loading={busy === 'stop'}><CircleStop />Stop</Button>}
          {current && !running && s.status === 'in_progress' && <Segmented value={mode} onValueChange={setMode} options={[{ value: 'agentic' as Mode, label: 'Agentic' }, { value: 'layers' as Mode, label: 'Layers' }]} label="Mode" />}
          {current && !running && s.status === 'in_progress' && <Button size="sm" variant="primary" loading={busy === 'run'} onClick={() => act('run', { note, model, mode }, mode === 'agentic' ? 'Agentic run started' : 'Layers run started')}><Bot />Run</Button>}
        </span>
      </div>

      {current && s.id === '01-setup' && s.status === 'in_progress' && (
        <Tray><div className="flex flex-col gap-2 rounded-card bg-panel p-4 dark:bg-raised">
          <span className="flex items-center gap-2 text-body font-medium text-ink"><FolderInput className="size-4 text-muted" />Import footage</span>
          <span className="text-small text-muted">Paste folders or files, one per line. They are linked, never moved or changed.</span>
          <Textarea value={paths} onChange={(e) => setPaths(e.target.value)} minRows={2} placeholder="/Users/you/Footage/shoot-01" className="font-mono text-small" />
          <div className="flex items-center gap-3"><label className="flex items-center gap-2 text-small text-sub"><Switch checked={transcribe} onCheckedChange={setTranscribe} />Transcribe (word timings)</label>
            <Button size="sm" className="ml-auto" loading={busy === 'import'} disabled={!paths.trim()} onClick={() => act('import', { paths: paths.split('\n').map((x) => x.trim()), transcribe }, 'Footage imported')}>Import</Button></div>
        </div></Tray>
      )}

      {current && s.status === 'in_progress' && !running && (
        <label className="flex flex-col gap-1.5"><span className="px-1 text-small text-muted">Anything the agent should know for this step (optional)</span><Textarea value={note} onChange={(e) => setNote(e.target.value)} minRows={1} placeholder="Keep it under 60 s, open on the product shot…" /></label>
      )}

      {!running && <Proposal p={p} s={s} />}

      {running ? <section><Eyebrow>Agent log for this step</Eyebrow><Log slug={p.slug} step={s.id} live /></section>
        : s.run && <details className="rounded-card bg-sunken px-4 py-3"><summary className="cursor-pointer list-none text-small text-sub hover:text-ink">Agent log for this step</summary><div className="mt-2"><Log slug={p.slug} step={s.id} live={false} /></div></details>}

      {s.status === 'awaiting_approval' && (
        <Tray className="grid gap-1.5 @3xl/pane:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-card bg-panel p-4 dark:bg-raised">
            <span className="text-body font-medium text-ink">Approve</span>
            <span className="text-small text-muted">Edit the files first if you want: your changes against the proposal are what the brain learns from. Say why in a few words.</span>
            <Textarea value={why} onChange={(e) => setWhy(e.target.value)} minRows={2} placeholder="Good pacing; I tightened the intro because…" />
            <div className="flex items-center gap-3"><label className="flex items-center gap-2 text-small text-sub"><Switch checked={autoNext} onCheckedChange={setAutoNext} />Start the next step</label>
              <Button size="md" variant="primary" className="ml-auto" loading={busy === 'approve'} onClick={() => act('approve', { why, auto_next: autoNext, model, mode }, 'Approved')}><Check />Approve</Button></div>
          </div>
          <div className="flex flex-col gap-2 rounded-card bg-panel p-4 dark:bg-raised">
            <span className="text-body font-medium text-ink">Send back</span>
            <span className="text-small text-muted">Say what to change. The agent runs this step again on your words.</span>
            <Textarea value={change} onChange={(e) => setChange(e.target.value)} minRows={2} placeholder="Too slow in the middle; cut the second take…" />
            <div className="flex justify-end"><Button size="md" loading={busy === 'revise'} disabled={!change.trim()} onClick={() => act('revise', { why: change, rerun: true, model, mode }, 'Sent back, agent running')}><RotateCcw />Send back and rerun</Button></div>
          </div>
        </Tray>
      )}

      {s.status === 'approved' && !running && (
        <details className="group rounded-card bg-sunken px-4 py-3">
          <summary className="flex cursor-pointer list-none items-center gap-2 text-small text-sub hover:text-ink"><History className="size-3.5" />Redo from this step</summary>
          <div className="mt-2 flex flex-col gap-2">
            <span className="text-small text-muted">This step goes back to in progress and every later step is locked and made again. What they made now is kept in cache/ for comparison.</span>
            <Textarea value={change} onChange={(e) => setChange(e.target.value)} minRows={2} placeholder="A different style: like the reference…" />
            <div className="flex justify-end"><Button size="sm" loading={busy === 'reopen'} disabled={!change.trim()} onClick={() => act('reopen', { to: s.id, why: change }, `Back to ${s.name}`)}><History />Redo from {s.name}</Button></div>
          </div>
        </details>
      )}

      {files.length > 0 && (
        <section><Eyebrow>Files</Eyebrow>
          <div className="flex flex-wrap gap-1">{files.map((f) => <a key={f} href={`/api/projects/${p.slug}/file/${s.id}/${f}`} target="_blank" rel="noreferrer" className="flex h-7 items-center gap-1.5 rounded-full bg-track px-3 text-small text-sub transition-colors duration-120 hover:bg-track-hover hover:text-ink"><FileText className="size-3.5" />{f}</a>)}</div>
        </section>
      )}

      {s.history.length > 0 && (
        <section><Eyebrow>History</Eyebrow>
          <div className="flex flex-col">{[...s.history].reverse().map((h, i) => (
            <div key={i} className="flex gap-3 rounded-ctl px-2.5 py-1.5 text-small"><span className="num w-36 shrink-0 text-muted">{h.t.replace('T', ' ')}</span><span className="w-20 shrink-0 text-sub">{h.event}</span><span className="min-w-0 text-ink">{h.why}</span></div>
          ))}</div>
        </section>
      )}
    </div>
  );
}

function Project({ slug }: { slug: string }) {
  const { data: p, reload, error } = useGet<ProjectT>(`/api/projects/${slug}`, slug);
  const running = p?.steps.some((s) => s.run?.state === 'running');
  usePoll(reload, running || p?.pipeline?.state === 'running' ? 2000 : 6000);
  const cur = p?.steps.find((s) => s.status !== 'approved');
  const [view, setView] = React.useState<string | null>(null); const [draft, setDraft] = React.useState('');
  React.useEffect(() => setView(null), [slug, cur?.id]);
  if (error) return <EmptyState title="No such project" description={error} />;
  if (!p) return <PaneBody><Skeleton className="h-96 rounded-box" /></PaneBody>;
  const shown = p.steps.find((s) => s.id === (view ?? cur?.id)) ?? p.steps[p.steps.length - 1];
  return (
    <>
      <PaneHeader title={p.name} crumb={{ label: 'Projects', href: '#/projects' }}>
        <span className="text-small text-muted">{p.format}{p.template ? ` · ${p.template}` : ''}</span>
      </PaneHeader>
      <PaneBody className="flex flex-col gap-5">
        <Tray className="grid grid-cols-2 gap-1.5 @2xl/pane:grid-cols-4 @5xl/pane:grid-cols-7">
          {p.steps.map((s, i) => {
            const on = s.id === shown.id; const run = s.run?.state === 'running';
            return (
              <button key={s.id} type="button" disabled={s.status === 'locked'} onClick={() => setView(s.id)}
                className={cn('flex flex-col gap-1.5 rounded-card px-3 py-2.5 text-left transition-[background-color,transform] duration-180 active:scale-[0.99] disabled:cursor-default disabled:opacity-55',
                  on ? 'bg-panel shadow-1 dark:bg-raised' : 'hover:bg-panel/60 dark:hover:bg-raised/60')}>
                <span className="flex items-center gap-2">
                  <span className={cn('num grid size-5 place-items-center rounded-full text-micro', s.status === 'approved' ? 'bg-ink text-panel' : 'bg-track text-sub')}>{s.status === 'approved' ? <Check className="size-3" /> : i + 1}</span>
                  {run ? <LiveDot className="text-ink" /> : s.status === 'awaiting_approval' ? <span className="size-1.5 rounded-full bg-warn" /> : null}
                </span>
                <span className="truncate text-body font-medium text-ink">{s.name}</span>
                <span className="truncate text-micro text-muted">{run ? 'Agent working' : STEP_LABEL[s.status]}</span>
              </button>
            );
          })}
        </Tray>
        <div className="grid gap-5 @5xl/pane:grid-cols-[minmax(0,1fr)_380px]">
          <section className="min-w-0"><Eyebrow>Review</Eyebrow><Review slug={p.slug} renders={p.renders_info ?? []} onAsk={setDraft} /></section>
          <aside className="flex min-h-0 min-w-0 flex-col">
            <Eyebrow><span className="flex items-center gap-1.5"><MessageSquare className="size-3.5" />Agent</span></Eyebrow>
            <div className="flex h-[640px] min-h-0 flex-col rounded-card bg-panel p-3 shadow-1 @5xl/pane:sticky @5xl/pane:top-3 dark:bg-raised"><ProjectChat slug={p.slug} draft={draft} onDraft={() => setDraft('')} /></div>
          </aside>
        </div>
        <div className="grid gap-5 @5xl/pane:grid-cols-[minmax(0,1fr)_380px]">
          <StepPanel p={p} s={shown} reload={reload} />
          <aside className="flex min-w-0 flex-col gap-3">
            {p.pipeline && <section><Eyebrow>Live</Eyebrow><div className="rounded-card bg-panel p-3 shadow-1 dark:bg-raised"><RunView slug={p.slug} compact /></div></section>}
            <section><Eyebrow>Brief</Eyebrow><div className="max-h-[520px] overflow-y-auto rounded-card bg-sunken p-4"><Markdown text={p.brief_md || ''} /></div></section>
          </aside>
        </div>
      </PaneBody>
    </>
  );
}

export default function Projects({ route, overview, reloadOverview }: PageProps) {
  if (route[1] && route[1] !== 'new') return <Project slug={route[1]} />;
  const list = overview?.projects;
  return (
    <>
      <PaneHeader title="Projects" right={<Button size="sm" variant="primary" onClick={() => go('projects/new')}><Plus />New project</Button>} />
      <PaneBody className="flex flex-col gap-3">
        {!list ? <Skeleton className="h-40 rounded-box" /> : list.length === 0 ? (
          <EmptyState title="No projects yet" description="Make one, import your footage, and the agent takes it a step at a time: it proposes, you approve." action={<Button variant="primary" onClick={() => go('projects/new')}><Plus />New project</Button>} />
        ) : (
          <Tray className="flex flex-col gap-1.5">{list.map((p) => {
            const c = p.steps.find((s) => s.status !== 'approved'); const run = p.steps.some((s) => s.running);
            return (
              <a key={p.slug} href={`#/projects/${p.slug}`} className="flex items-center gap-4 rounded-card bg-panel px-4 py-3.5 transition-colors duration-180 hover:bg-sunken dark:bg-raised">
                <span className="min-w-0 flex-1"><span className="block truncate text-body font-medium text-ink">{p.name}</span><span className="text-small text-muted">{p.format}{p.template ? ` · ${p.template}` : ''}</span></span>
                <span className="flex gap-1">{p.steps.map((s) => <span key={s.id} title={`${s.name}: ${STEP_LABEL[s.status]}`} className={cn('h-1.5 w-6 rounded-full', s.status === 'approved' ? 'bg-ink' : s.status === 'awaiting_approval' ? 'bg-warn' : s.running ? 'bg-ink/40' : 'bg-track')} />)}</span>
                <span className="flex w-40 shrink-0 items-center justify-end gap-2 text-small text-muted">{run && <LiveDot className="text-ink" />}{c ? `${c.name}: ${run ? 'agent working' : STEP_LABEL[c.status]}` : 'Done'}</span>
                {c?.status === 'in_progress' && !run && <Play className="size-3.5 text-faint" />}
              </a>
            );
          })}</Tray>
        )}
      </PaneBody>
      <NewProject open={route[1] === 'new'} templates={overview?.templates ?? []} done={reloadOverview} />
    </>
  );
}
