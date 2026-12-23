import { AudioLines, Bot, BookOpenText, Clapperboard, FolderKanban, GraduationCap, LayoutDashboard, Moon, Sparkles, Sun, Workflow } from 'lucide-react';
import * as React from 'react';
import { cn, Dither, LiveDot, ToastProvider, TooltipProvider } from '@/kit';
import { useGet, usePoll, type Overview as OverviewT } from '@/lib/api';
import { useRoute } from '@/lib/route';
import Overview from '@/pages/Overview';
import Agent from '@/pages/Agent';
import Projects from '@/pages/Projects';
import Looks from '@/pages/Looks';
import Sounds from '@/pages/Sounds';
import Pipeline from '@/pages/Pipeline';
import Learning from '@/pages/Learning';

const PAGES = [
  { id: 'overview', title: 'Overview', icon: LayoutDashboard, key: '1' },
  { id: 'agent', title: 'Agent', icon: Bot, key: '2' },
  { id: 'projects', title: 'Projects', icon: FolderKanban, key: '3' },
  { id: 'looks', title: 'Looks', icon: Sparkles, key: '4' },
  { id: 'sounds', title: 'Sounds', icon: AudioLines, key: '5' },
  { id: 'pipeline', title: 'Pipeline', icon: Workflow, key: '6' },
  { id: 'learning', title: 'Learning', icon: GraduationCap, key: '7' },
] as const;
const row = 'group flex h-8 w-full min-w-0 items-center gap-2.5 rounded-ctl px-2.5 text-left text-body font-medium text-sub transition-[background-color,color,transform] duration-180 ease-out hover:bg-hover hover:text-ink active:scale-[0.985] active:bg-active';
const rowOn = 'bg-panel text-ink hover:bg-panel active:bg-panel dark:bg-track dark:hover:bg-track';

export function App() {
  const [route, nav, query] = useRoute();
  const ov = useGet<OverviewT>('/api/overview');
  usePoll(ov.reload, 4000);
  const [dark, setDark] = React.useState(() => localStorage.getItem('studio.theme') === 'dark');
  React.useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('studio.theme', dark ? 'dark' : 'light'); }, [dark]);
  React.useEffect(() => {
    const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && /^[1-7]$/.test(e.key)) { e.preventDefault(); nav(PAGES[+e.key - 1].id); } };
    addEventListener('keydown', on); return () => removeEventListener('keydown', on);
  }, []);
  const o = ov.data;
  const counts: Record<string, number | undefined> = { projects: o?.projects.length, looks: o?.looks.total, sounds: o?.sounds.status.approved, learning: o?.learning.rules };
  const running = o?.projects.flatMap((p) => p.steps.filter((s) => s.running).map((s) => ({ p, s }))) ?? [];
  const waiting = o?.projects.flatMap((p) => p.steps.filter((s) => s.status === 'awaiting_approval').map((s) => ({ p, s }))) ?? [];
  const page = route[0];
  const Page = { overview: Overview, agent: Agent, projects: Projects, looks: Looks, sounds: Sounds, pipeline: Pipeline, learning: Learning }[page] ?? Overview;
  return (
    <TooltipProvider>
      <ToastProvider>
        <div className="flex h-screen min-h-[640px] bg-app text-ink">
          <aside className="flex w-[232px] shrink-0 flex-col gap-1 px-2 pt-3 pb-2">
            <div className="flex h-9 items-center gap-2.5 px-2.5">
              <span className="grid size-6 place-items-center rounded-[8px] bg-night text-night-fg"><Clapperboard className="size-3.5" strokeWidth={1.8} /></span>
              <span className="text-title text-ink">Studio</span>
              <button type="button" aria-label="Switch light and dark" onClick={() => setDark((d) => !d)} className="ml-auto grid size-7 place-items-center rounded-full text-muted transition-colors duration-120 hover:bg-hover hover:text-ink">{dark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}</button>
            </div>
            <nav aria-label="Pages" className="flex flex-col gap-0.5 pt-2">
              {PAGES.map((p) => (
                <a key={p.id} href={`#/${p.id}`} aria-current={page === p.id ? 'page' : undefined} className={cn(row, page === p.id && rowOn)}>
                  <p.icon className="size-4 shrink-0 text-muted group-aria-[current=page]:text-ink" strokeWidth={1.7} />
                  <span className="min-w-0 flex-1 truncate">{p.title}</span>
                  {counts[p.id] != null && <span className="num text-micro text-muted">{counts[p.id]!.toLocaleString()}</span>}
                </a>
              ))}
            </nav>
            <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pt-3">
              <div className="flex h-7 items-center px-2.5"><h2 className="eyebrow">Projects</h2></div>
              {o?.projects.length === 0 && <p className="px-2.5 text-small text-muted">None yet. Make one in Projects.</p>}
              {o?.projects.map((p) => {
                const cur = p.steps.find((s) => s.status !== 'approved');
                const on = route[0] === 'projects' && route[1] === p.slug;
                return (
                  <a key={p.slug} href={`#/projects/${p.slug}`} className={cn(row, 'font-[450]', on && rowOn)}>
                    {cur?.status === 'awaiting_approval' ? <span className="size-1.5 shrink-0 rounded-full bg-warn" /> : p.steps.some((s) => s.running) ? <LiveDot className="text-ink" /> : <span className={cn('size-1.5 shrink-0 rounded-full', cur ? 'bg-faint' : 'bg-ok')} />}
                    <span className="min-w-0 flex-1 truncate" title={p.name}>{p.name}</span>
                    <span className="num text-micro text-muted">{cur ? cur.id.slice(0, 2) : '✓'}</span>
                  </a>
                );
              })}
            </div>
            <a href={running[0] ? `#/projects/${running[0].p.slug}` : waiting[0] ? `#/projects/${waiting[0].p.slug}` : '#/agent'} className="dark relative isolate flex min-h-12 items-center gap-2.5 overflow-hidden rounded-card bg-night py-2 pr-2.5 pl-3 text-night-fg">
              <Dither className="-z-10" px={2} density={0.5} mask="radial" origin="right" reach={0.55} drift={running.length > 0} />
              {running.length ? <LiveDot className="text-night-fg" /> : <span className={cn('size-1.5 shrink-0 rounded-full', waiting.length ? 'bg-warn' : 'bg-night-fg/40')} />}
              <span className="flex min-w-0 flex-col">
                <span className="text-small font-medium">{running.length ? 'Agent working' : waiting.length ? 'Waiting for you' : 'Agent idle'}</span>
                <span className="truncate text-micro text-night-fg/60">{running.length ? `${running[0].p.name}, ${running[0].s.name}` : waiting.length ? `${waiting.length} step${waiting.length > 1 ? 's' : ''} to approve` : 'Open Agent to chat or run'}</span>
              </span>
            </a>
          </aside>
          <main className="flex min-w-0 flex-1 pt-2 pr-2 pb-2">
            <section className="pane relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-tray bg-panel shadow-pane">
              <Page route={route} query={query} overview={o} reloadOverview={ov.reload} />
            </section>
          </main>
        </div>
      </ToastProvider>
    </TooltipProvider>
  );
}
export interface PageProps { route: string[]; query: Record<string, string>; overview: OverviewT | null; reloadOverview: () => void }
export const PageIcon = { BookOpenText };
