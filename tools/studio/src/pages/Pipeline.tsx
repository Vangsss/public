import { Bot, Check, GraduationCap, MessageSquareText, UserRound } from 'lucide-react';
import { Skeleton, cn } from '@/kit';
import { useGet } from '@/lib/api';
import { Markdown } from '@/lib/md';
import { PaneBody, PaneHeader, Tray } from '@/lib/pane';
import type { PageProps } from '@/App';

interface Step { id: string; name: string; outputs: string[]; playbook: string }
const LOOP = [
  { icon: Bot, title: 'The agent works', text: 'One Claude Code session reads the playbook, the brief, your learned rules and the approved steps before it, then makes this step.' },
  { icon: MessageSquareText, title: 'It proposes and stops', text: 'It snapshots what it made, writes a short summary of its choices, and waits. It cannot approve or start the next step.' },
  { icon: UserRound, title: 'You decide', text: 'Approve with a few words on why, change the files first, or send it back with what to change. The agent runs again on your note.' },
  { icon: GraduationCap, title: 'The brain learns', text: 'Your changes against its proposal and your words go to edits.jsonl, and the rules you keep repeating go into preferences.' },
];

export default function Pipeline({ route }: PageProps) {
  const { data } = useGet<Step[]>('/api/pipeline');
  const i = Math.min(6, Math.max(0, Number(route[1] ?? 0) || 0)); const s = data?.[i];
  return (
    <>
      <PaneHeader title="Pipeline" />
      <PaneBody className="flex flex-col gap-5">
        <Tray className="grid grid-cols-1 gap-1.5 @3xl/pane:grid-cols-4">
          {LOOP.map((l, k) => (
            <div key={l.title} className="flex flex-col gap-2 rounded-card bg-panel p-4 dark:bg-raised">
              <span className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-full bg-track text-sub"><l.icon className="size-3.5" strokeWidth={1.7} /></span><span className="num text-micro text-muted">{k + 1}</span></span>
              <span className="text-body font-medium text-ink">{l.title}</span>
              <span className="text-small text-muted">{l.text}</span>
            </div>
          ))}
        </Tray>
        <div className="flex min-h-0 flex-col gap-3 @3xl/pane:flex-row">
          <nav className="flex shrink-0 flex-col gap-0.5 @3xl/pane:w-56">
            {(data ?? Array.from({ length: 7 }, () => null)).map((st, k) => st ? (
              <a key={st.id} href={`#/pipeline/${k}`} className={cn('flex h-9 items-center gap-2.5 rounded-ctl px-2.5 text-body font-medium text-sub transition-colors duration-120 hover:bg-hover hover:text-ink', k === i && 'bg-track text-ink hover:bg-track')}>
                <span className={cn('num grid size-5 place-items-center rounded-full text-micro', k < i ? 'bg-ink text-panel' : 'bg-track text-sub', k === i && 'bg-ink text-panel')}>{k < i ? <Check className="size-3" /> : k + 1}</span>{st.name}
              </a>) : <Skeleton key={k} className="h-9 rounded-ctl" />)}
          </nav>
          <article className="min-w-0 flex-1 rounded-box bg-tray p-1.5">
            <div className="flex flex-col gap-3 rounded-card bg-panel p-5 dark:bg-raised">
              {s ? <>
                <div className="flex flex-wrap items-center gap-2"><span className="text-small text-muted">Writes</span>{s.outputs.map((o) => <code key={o} className="rounded-kbd bg-track px-1.5 py-0.5 font-mono text-small text-sub">{s.id}/{o}</code>)}</div>
                <Markdown text={s.playbook} />
              </> : <Skeleton className="h-80" />}
            </div>
          </article>
        </div>
      </PaneBody>
    </>
  );
}
