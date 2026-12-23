import * as React from 'react';
import { EmptyState, Segmented, Skeleton, cn } from '@/kit';
import { useGet } from '@/lib/api';
import { Markdown } from '@/lib/md';
import { PaneBody, PaneHeader } from '@/lib/pane';
import type { PageProps } from '@/App';

interface Edit { t: string; project: string; step: string; event: string; why: string; changes: { file: string; diff: string }[] }
interface Decision { t: string; name: string; source: string; before: { status: string; category: string }; after: { status: string; category: string; rating?: number; notes?: string } }
interface L { preferences: string; edits: Edit[]; sound_decisions: Decision[]; plugins: string; sources: string; candy: string }
type Tab = 'rules' | 'edits' | 'sounds' | 'tools' | 'sources' | 'candy';

function Diff({ text }: { text: string }) {
  return <pre className="max-h-80 overflow-auto rounded-card bg-sunken p-3 font-mono text-micro leading-[17px]">{text.split('\n').map((l, i) => <div key={i} className={cn(l.startsWith('+') && !l.startsWith('+++') ? 'text-ok' : l.startsWith('-') && !l.startsWith('---') ? 'text-bad' : 'text-muted')}>{l || ' '}</div>)}</pre>;
}

export default function Learning(_: PageProps) {
  const { data } = useGet<L>('/api/learning'); const [tab, setTab] = React.useState<Tab>('rules');
  return (
    <>
      <PaneHeader title="Learning">
        <Segmented value={tab} onValueChange={setTab} label="Section" options={[{ value: 'rules', label: 'Your rules' }, { value: 'edits', label: `Approvals${data ? ` ${data.edits.length}` : ''}` }, { value: 'sounds', label: `Sound decisions${data ? ` ${data.sound_decisions.length}` : ''}` }, { value: 'tools', label: 'Tools' }, { value: 'sources', label: 'Sound sources' }, { value: 'candy', label: 'Candy study' }]} />
      </PaneHeader>
      <PaneBody padding={false} className="px-6 pt-1 pb-6">
        {!data ? <Skeleton className="h-96 rounded-box" /> : (
          <div className="mx-auto flex max-w-[860px] flex-col gap-3">
            {tab === 'rules' && <div className="rounded-box bg-tray p-1.5"><div className="rounded-card bg-panel p-5 dark:bg-raised"><Markdown text={data.preferences} /></div></div>}
            {tab === 'tools' && <div className="rounded-box bg-tray p-1.5"><div className="rounded-card bg-panel p-5 dark:bg-raised"><Markdown text={data.plugins} /></div></div>}
            {tab === 'sources' && <div className="rounded-box bg-tray p-1.5"><div className="rounded-card bg-panel p-5 dark:bg-raised"><Markdown text={data.sources} /></div></div>}
            {tab === 'candy' && <div className="rounded-box bg-tray p-1.5"><div className="rounded-card bg-panel p-5 dark:bg-raised"><Markdown text={data.candy} /></div></div>}
            {tab === 'edits' && (data.edits.length === 0 ? <EmptyState title="No approvals yet" description="Each time you approve or send back a step, what you changed against the agent's proposal and why shows here." /> :
              data.edits.map((e, i) => (
                <div key={i} className="rounded-box bg-tray p-1.5"><div className="flex flex-col gap-2 rounded-card bg-panel p-4 dark:bg-raised">
                  <div className="flex items-center gap-2 text-small"><span className={cn('rounded-full px-2 py-0.5 text-micro', e.event === 'approved' ? 'bg-ok-soft text-ok' : 'bg-warn-soft text-warn')}>{e.event === 'approved' ? 'Approved' : 'Sent back'}</span><span className="font-medium text-ink">{e.project}</span><span className="text-muted">{e.step}</span><span className="num ml-auto text-muted">{e.t.replace('T', ' ')}</span></div>
                  {e.why && <p className="text-body text-ink">“{e.why}”</p>}
                  {e.changes.length ? e.changes.map((c) => <div key={c.file} className="flex flex-col gap-1"><span className="font-mono text-small text-sub">{c.file}</span><Diff text={c.diff} /></div>) : <span className="text-small text-muted">No file changes against the proposal.</span>}
                </div></div>)))}
            {tab === 'sounds' && (data.sound_decisions.length === 0 ? <EmptyState title="No sound changes yet" description="Rate, tag, recategorise or delete sounds in Sounds: each change lands here and teaches the brain your taste." /> : (
              <div className="rounded-box bg-tray p-1.5"><div className="flex flex-col rounded-card bg-panel p-1.5 dark:bg-raised">
                {data.sound_decisions.map((d, i) => (
                  <div key={i} className="flex h-9 items-center gap-3 rounded-ctl px-2.5 hover:bg-hover">
                    <span className={cn('size-1.5 shrink-0 rounded-full', d.after.status === 'approved' ? 'bg-ok' : d.after.status === 'rejected' ? 'bg-bad' : 'bg-faint')} />
                    <span className="min-w-0 flex-1 truncate text-body text-ink">{d.name}</span>
                    <span className="truncate text-small text-muted">{d.before.category !== d.after.category ? `${d.before.category} → ${d.after.category}` : d.after.category}</span>
                    <span className="w-24 truncate text-small text-muted">{d.source}</span>
                    <span className="num w-32 text-right text-small text-muted">{d.t.replace('T', ' ')}</span>
                  </div>))}
              </div></div>))}
          </div>
        )}
      </PaneBody>
    </>
  );
}
