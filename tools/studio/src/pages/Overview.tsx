import { ArrowRight } from 'lucide-react';
import { Button, Dither, Skeleton, cn } from '@/kit';
import { plural, STEP_LABEL } from '@/lib/api';
import { Eyebrow, PaneBody, PaneHeader, Stat, Tray } from '@/lib/pane';
import type { PageProps } from '@/App';

const STEPS = ['Setup', 'Rough cut', 'Storyboard', 'Edit', 'VFX', 'Sound', 'Final render'];

function Bars({ data, href, max = 10 }: { data: Record<string, number>; href: (k: string) => string; max?: number }) {
  const rows = Object.entries(data).slice(0, max); const top = rows[0]?.[1] || 1;
  return (
    <div className="flex flex-col">
      {rows.map(([k, v]) => (
        <a key={k} href={href(k)} className="group flex h-8 items-center gap-3 rounded-ctl px-2.5 transition-colors duration-120 hover:bg-hover">
          <span className="w-28 shrink-0 truncate text-body text-sub group-hover:text-ink" title={k}>{k || 'none'}</span>
          <span className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-track"><span className="absolute inset-y-0 left-0 rounded-full bg-ink/70" style={{ width: `${Math.max(2, (v / top) * 100)}%` }} /></span>
          <span className="num w-12 shrink-0 text-right text-small text-muted">{v.toLocaleString()}</span>
        </a>
      ))}
    </div>
  );
}

export default function Overview({ overview: o }: PageProps) {
  const approved = o?.sounds.status.approved ?? 0, pending = o?.sounds.status.pending ?? 0, rejected = o?.sounds.status.rejected ?? 0;
  return (
    <>
      <PaneHeader title="Overview" right={<Button size="sm" variant="primary" render={<a href="#/projects/new" />}>New project</Button>} />
      <PaneBody className="flex flex-col gap-5">
        <div className="dark relative isolate flex min-h-[176px] flex-col justify-end overflow-hidden rounded-pane bg-night p-6 text-night-fg">
          <Dither className="-z-10" px={3} density={0.6} mask="radial" origin="top-right" reach={0.85} drift />
          <span className="text-small text-night-fg/60">The brain</span>
          <h2 className="max-w-[30ch] text-h1">Everything the engine knows, and every edit it is making.</h2>
          <p className="mt-2 max-w-[60ch] text-body text-night-fg/70">
            {o ? `${plural(o.looks.total, 'look')}, ${plural(o.sounds.total, 'sound')} (${approved.toLocaleString()} approved), ${plural(o.projects.length, 'project')}, ${plural(o.learning.rules, 'learned rule')}.` : 'Loading…'}
          </p>
        </div>

        <Tray className="grid grid-cols-2 gap-1.5 @3xl/pane:grid-cols-4">
          {o ? <>
            <Stat label="Looks" value={o.looks.total} hint={`${Object.keys(o.looks.category).length} categories, HyperFrames`} href="#/looks" />
            <Stat label="Sounds approved" value={approved.toLocaleString()} hint={`${pending.toLocaleString()} to review, ${rejected.toLocaleString()} deleted`} href="#/sounds" />
            <Stat label="Projects" value={o.projects.length} hint={o.templates.length ? `${o.templates.length} templates` : undefined} href="#/projects" />
            <Stat label="Learned" value={o.learning.rules} hint={`${plural(o.learning.edits, 'approval')}, ${plural(o.learning.sound_decisions, 'sound decision')}`} href="#/learning" />
          </> : Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[92px] rounded-card" />)}
        </Tray>

        <section>
          <Eyebrow right={<a href="#/pipeline" className="flex items-center gap-1 rounded-full px-2 py-0.5 text-small text-muted hover:bg-hover hover:text-ink">How it works <ArrowRight className="size-3" /></a>}>The pipeline</Eyebrow>
          <Tray className="grid grid-cols-2 gap-1.5 @2xl/pane:grid-cols-4 @5xl/pane:grid-cols-7">
            {STEPS.map((s, i) => (
              <a key={s} href={`#/pipeline/${i}`} className="flex flex-col gap-2 rounded-card bg-panel p-3 transition-[background-color,transform] duration-180 hover:bg-sunken active:scale-[0.99] dark:bg-raised">
                <span className="num grid size-6 place-items-center rounded-full bg-track text-micro text-sub">{i + 1}</span>
                <span className="text-body font-medium text-ink">{s}</span>
                <span className="text-small text-muted">{i === 0 ? 'You import' : 'Agent, then you'}</span>
              </a>
            ))}
          </Tray>
        </section>

        {o && o.projects.length > 0 && (
          <section>
            <Eyebrow>Projects</Eyebrow>
            <Tray className="flex flex-col gap-1.5">
              {o.projects.map((p) => {
                const cur = p.steps.find((s) => s.status !== 'approved');
                return (
                  <a key={p.slug} href={`#/projects/${p.slug}`} className="flex items-center gap-4 rounded-card bg-panel px-4 py-3 transition-colors duration-180 hover:bg-sunken dark:bg-raised">
                    <span className="min-w-0 flex-1"><span className="block truncate text-body font-medium text-ink">{p.name}</span><span className="text-small text-muted">{p.format}{p.template ? ` · ${p.template}` : ''}</span></span>
                    <span className="flex gap-1">{p.steps.map((s) => <span key={s.id} title={`${s.name}: ${STEP_LABEL[s.status]}`} className={cn('h-1.5 w-5 rounded-full', s.status === 'approved' ? 'bg-ink' : s.status === 'awaiting_approval' ? 'bg-warn' : s.running || s.status === 'in_progress' ? 'bg-ink/35' : 'bg-track')} />)}</span>
                    <span className="w-32 shrink-0 text-right text-small text-muted">{cur ? `${cur.name}: ${STEP_LABEL[cur.status]}` : 'Done'}</span>
                  </a>
                );
              })}
            </Tray>
          </section>
        )}

        <div className="grid gap-5 @3xl/pane:grid-cols-2">
          <section><Eyebrow>Sounds by category</Eyebrow>{o ? <Bars data={o.sounds.category} href={(k) => `#/sounds?category=${encodeURIComponent(k)}`} max={12} /> : <Skeleton className="h-64 rounded-card" />}</section>
          <section><Eyebrow>Looks by category</Eyebrow>{o ? <Bars data={o.looks.category} href={(k) => `#/looks?category=${encodeURIComponent(k)}`} max={12} /> : <Skeleton className="h-64 rounded-card" />}</section>
        </div>
      </PaneBody>
    </>
  );
}
