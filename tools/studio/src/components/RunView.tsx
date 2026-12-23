import { Check, Eye, Hammer, PenLine, Pause, Sparkles, TriangleAlert, Wrench } from 'lucide-react';
import * as React from 'react';
import { LiveDot, cn } from '@/kit';
import { usePoll, useGet, type Live, type RunEv } from '@/lib/api';

const ROLE: Record<string, { label: string; icon: typeof Hammer }> = {
  maker: { label: 'Maker', icon: PenLine }, reviewer: { label: 'Reviewer', icon: Eye }, fixer: { label: 'Fixer', icon: Wrench }, engine: { label: 'Engine', icon: Sparkles },
};
const PHASES = [{ id: 'making', label: 'Make' }, { id: 'reviewing', label: 'Review' }, { id: 'fixing', label: 'Fix' }, { id: 'proposed', label: 'Ready' }] as const;
const since = (t?: string) => { if (!t) return ''; const s = Math.max(0, Math.round((Date.now() - new Date(t).getTime()) / 1000)); return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`; };
const isVideo = (p: string) => /\.(mp4|mov|webm)$/i.test(p); const isAudio = (p: string) => /\.(wav|mp3|m4a)$/i.test(p);
const src = (slug: string, m: { step: string; path: string; m: number }) => (m.step === 'renders' ? `/renders/${slug}/${m.path}` : `/api/projects/${slug}/file/${m.step}/${m.path}`) + `?v=${Math.round(m.m)}`;

/** what the pipeline is doing right now: the steps, the phase of the current one, the agent's last moves, what it made */
export function RunView({ slug, compact }: { slug: string; compact?: boolean }) {
  const { data, reload } = useGet<Live>(`/api/projects/${slug}/live`, slug);
  const live = data?.state.state === 'running';
  usePoll(reload, live ? 1200 : 5000);
  const [, tick] = React.useState(0); usePoll(() => tick((x) => x + 1), 1000, live);
  if (!data) return null;
  const st = data.state; const cur = data.steps.find((s) => s.id === st.step);
  const recent = data.events.filter((e) => e.kind !== 'phase' && (!st.step || e.step === st.step)).slice(compact ? -5 : -9);
  const last = [...data.events].reverse().find((e) => e.kind === 'tool' || e.kind === 'start');
  const review = st.step ? data.reviews[st.step] : undefined;
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className={cn('rounded-full px-2 py-0.5 text-micro font-medium', st.mode === 'agentic' ? 'bg-night text-night-fg' : 'bg-track text-sub')}>{st.mode === 'agentic' ? 'Agentic' : st.mode === 'layers' ? 'Layers' : 'No run yet'}</span>
        {live ? <span className="flex items-center gap-1.5 text-small text-ink"><LiveDot className="text-ink" />Running {since(st.started)}</span>
          : st.state === 'waiting' ? <span className="flex items-center gap-1.5 text-small text-warn"><Pause className="size-3.5" />Waiting for you</span>
          : st.state ? <span className="text-small text-muted">{st.state === 'done' ? 'Done' : st.state === 'failed' ? 'Failed' : 'Stopped'}</span> : null}
        {st.cost_usd ? <span className="num ml-auto text-micro text-muted">${st.cost_usd.toFixed(2)} of usage</span> : null}
      </div>

      <ol className="flex flex-col gap-0.5">
        {data.steps.map((s, i) => {
          const on = s.id === st.step; const done = s.status === 'approved'; const ph = s.phase.phase;
          return (
            <li key={s.id} className={cn('flex flex-col gap-2 rounded-card px-2.5 py-2 transition-colors duration-300', on && 'bg-sunken')}>
              <div className="flex items-center gap-2.5">
                <span className={cn('num grid size-5 shrink-0 place-items-center rounded-full text-micro transition-colors duration-300', done ? 'bg-ink text-panel' : on ? 'bg-ink/10 text-ink' : 'bg-track text-faint')}>
                  {done ? <Check className="size-3" /> : on && live ? <span className="size-2 animate-breathe rounded-full bg-ink" /> : i + 1}
                </span>
                <span className={cn('min-w-0 flex-1 truncate text-body', done || on ? 'text-ink' : 'text-muted')}>{s.name}</span>
                <span className="shrink-0 text-micro text-muted">
                  {done ? (s.auto ? 'Auto' : 'Approved') : s.status === 'awaiting_approval' ? <span className="text-warn">Your call</span> : on && ph ? '' : s.status === 'locked' ? '' : ph ? ph : ''}
                </span>
              </div>
              {on && (live || ph) && (
                <div className="flex items-center gap-1 pl-7">
                  {PHASES.map((p, k) => {
                    const at = PHASES.findIndex((x) => x.id === (ph === 'auto_advanced' || ph === 'waiting' ? 'proposed' : ph));
                    const now = k === at && live; const past = k < at || (k === at && !live);
                    return <span key={p.id} className={cn('flex h-5 items-center gap-1 rounded-full px-2 text-micro transition-all duration-300', now ? 'bg-ink text-panel' : past ? 'bg-track text-sub' : 'text-faint')}>
                      {now && <span className="size-1 animate-breathe rounded-full bg-panel" />}{p.label}{p.id === 'reviewing' && s.phase.round ? ` ${s.phase.round}` : ''}</span>;
                  })}
                  {s.phase.issues_open ? <span className="ml-1 flex items-center gap-1 text-micro text-warn"><TriangleAlert className="size-3" />{s.phase.issues_open} to fix</span> : null}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {live && last && (
        <div className="flex items-center gap-2 rounded-card bg-sunken px-3 py-2.5">
          <RoleIcon role={last.role} />
          <span className="text-shimmer min-w-0 truncate text-body text-ink">{last.text}</span>
        </div>
      )}
      {st.state === 'waiting' && st.waiting && <p className="rounded-card bg-warn-soft px-3 py-2 text-small text-warn">{st.waiting}</p>}

      {data.media.length > 0 && (
        <section className="flex flex-col gap-1.5">
          <span className="px-1 text-small text-muted">Made so far</span>
          <div className={cn('grid gap-1.5', compact ? 'grid-cols-3' : 'grid-cols-3 @3xl/pane:grid-cols-4')}>
            {data.media.slice(0, compact ? 6 : 12).map((m) => (
              <a key={m.step + m.path + m.m} href={src(slug, m)} target="_blank" rel="noreferrer" title={`${m.step}/${m.path}`}
                className="group relative block aspect-square animate-reveal overflow-hidden rounded-[10px] bg-sunken shadow-[inset_0_0_0_1px_var(--line)]">
                {isVideo(m.path) ? <video src={src(slug, m)} autoPlay muted loop playsInline className="size-full object-cover" />
                  : isAudio(m.path) ? <span className="grid size-full place-items-center text-micro text-muted">♪ {m.path.split('/').pop()}</span>
                  : <img src={src(slug, m)} alt="" loading="lazy" className="size-full object-cover" />}
                <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/70 px-1.5 pt-3 pb-1 text-micro text-white opacity-0 transition-opacity duration-180 group-hover:opacity-100">{m.step.slice(3)} · {m.path.split('/').pop()}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {review && review.issues.length > 0 && (
        <section className="flex flex-col gap-1">
          <span className="px-1 text-small text-muted">Reviewer: {review.summary}</span>
          {review.issues.map((x, i) => (
            <div key={i} className="flex gap-2 rounded-ctl px-2 py-1 text-small">
              <span className={cn('h-5 shrink-0 rounded-full px-1.5 text-micro leading-5', x.severity === 'minor' ? 'bg-track text-sub' : 'bg-warn-soft text-warn')}>{x.severity}</span>
              <span className="min-w-0 text-ink">{x.what}{x.where ? <span className="text-muted"> · {x.where}</span> : null}</span>
            </div>
          ))}
        </section>
      )}

      {recent.length > 0 && (
        <section className="flex flex-col gap-0.5">
          <span className="px-1 text-small text-muted">Latest moves</span>
          {recent.map((e) => <Move key={`${e.t}|${e.role}|${e.kind}|${e.text.slice(0, 40)}`} e={e} />)}
        </section>
      )}
    </div>
  );
}

function RoleIcon({ role }: { role?: string }) {
  const R = ROLE[role || 'engine'] ?? ROLE.engine;
  return <span title={R.label} className="grid size-5 shrink-0 place-items-center rounded-full bg-track text-sub"><R.icon className="size-3" strokeWidth={1.8} /></span>;
}
function Move({ e }: { e: RunEv }) {
  return (
    <div className={cn('flex animate-rise items-start gap-2 rounded-ctl px-1.5 py-1 text-small', e.kind === 'error' || e.kind === 'tool_error' ? 'text-bad' : e.kind === 'say' || e.kind === 'review' ? 'text-ink' : 'text-sub')}>
      <RoleIcon role={e.role} />
      <span className="min-w-0 flex-1 leading-5"><span className="line-clamp-3 whitespace-pre-wrap">{e.text}</span></span>
      <span className="num shrink-0 text-micro leading-5 text-faint">{e.t.slice(11, 16)}</span>
    </div>
  );
}
