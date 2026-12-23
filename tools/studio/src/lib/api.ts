export async function get<T>(url: string): Promise<T> {
  const r = await fetch(url); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText); return r.json();
}
export async function post<T = { ok: boolean; out?: string; error?: string }>(url: string, body: unknown): Promise<T> {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || j.out || r.statusText); return j;
}
import * as React from 'react';
/** fetch once (and again when `key` changes or reload() is called) */
export function useGet<T>(url: string | null, key: unknown = 0) {
  const [data, setData] = React.useState<T | null>(null); const [error, setError] = React.useState<string | null>(null);
  const [n, setN] = React.useState(0);
  React.useEffect(() => { if (!url) return; let live = true; get<T>(url).then((d) => live && (setData(d), setError(null))).catch((e) => live && setError(String(e.message || e))); return () => { live = false; }; }, [url, key, n]);
  return { data, error, reload: () => setN((x) => x + 1), setData };
}
export function usePoll(fn: () => void, ms: number, on = true) {
  const ref = React.useRef(fn); ref.current = fn;
  React.useEffect(() => { if (!on) return; const t = setInterval(() => ref.current(), ms); return () => clearInterval(t); }, [ms, on]);
}

export type StepStatus = 'locked' | 'in_progress' | 'awaiting_approval' | 'approved';
export interface Run { state: 'running' | 'proposed' | 'failed' | 'stopped'; started?: string; ended?: string; cost_usd?: number; model?: string }
export interface StepT { id: string; name: string; status: StepStatus; outputs: string[]; files?: string[]; run?: Run | null; summary?: string; history: { t: string; event: string; why?: string }[]; auto?: boolean; approved_at?: string; proposed_at?: string }
export interface ProjectT { slug: string; name: string; format: string; template?: string; created: string; brief_md?: string; steps: StepT[]; renders?: string[]; renders_info?: { name: string; mtime: number; size_mb: number }[]; pipeline?: { state?: string; mode?: string; step?: string; phase?: string } | null }
export interface Overview {
  sounds: { total: number; status: Record<string, number>; category: Record<string, number>; source: Record<string, number> };
  looks: { total: number; category: Record<string, number>; kind: Record<string, number> };
  projects: { slug: string; name: string; format: string; template?: string; steps: { id: string; name: string; status: StepStatus; running: boolean }[] }[];
  learning: { edits: number; sound_decisions: number; rules: number };
  templates: string[];
}
export interface Look { slug: string; name: string; desc: string; category: string; kind: string; duration?: number; width?: number; height?: number; mood: string[]; energy?: string; tags: string[]; install: string; video?: string; has_sheet: boolean; mine?: boolean }
export interface Sound { id: string; name: string; source: string; licence: string; category: string; tags?: string[]; description?: string; status: 'pending' | 'approved' | 'rejected'; notes?: string; rating?: number; analysis?: Record<string, number | string | boolean> }

export const STEP_LABEL: Record<StepStatus, string> = { locked: 'Locked', in_progress: 'In progress', awaiting_approval: 'Waiting for you', approved: 'Approved' };
export const plural = (n: number, one: string, many = one + 's') => `${n.toLocaleString()} ${n === 1 ? one : many}`;

export interface Connector { key: string; name: string; status?: string; tools: string[]; chat: boolean; agents: boolean; sends: number }
export interface ClaudeInfo {
  auth: { loggedIn: boolean; method?: string; email?: string; plan?: string; subscription?: boolean | null; error?: string };
  models: { id: string; label: string; hint: string }[];
  connectors: { t?: string; servers: Connector[] };
}
export interface ChatMeta { id: string; title: string; project?: string | null; model?: string; session?: string | null; created: string; updated: string; running?: boolean; cost_usd?: number }
export interface ChatEv { t: string; kind: 'user' | 'init' | 'delta' | 'say' | 'tool' | 'tool_done' | 'error' | 'end'; text: string; tool?: string; detail?: string; id?: string; error?: boolean; model?: string; connectors?: string[]; cost_usd?: number; tokens?: number; ms?: number }
export type Phase = 'making' | 'reviewing' | 'fixing' | 'proposed' | 'auto_advanced' | 'waiting';
export interface RunEv { t: string; kind: 'phase' | 'start' | 'say' | 'tool' | 'tool_error' | 'review' | 'error' | 'end'; text: string; step?: string; role?: 'maker' | 'reviewer' | 'fixer' | 'engine'; detail?: string; verdict?: string; issues?: Issue[]; phase?: Phase; round?: number }
export interface Issue { severity: 'blocker' | 'major' | 'minor'; what: string; where?: string; fix: string }
export interface Live {
  state: { state?: 'running' | 'waiting' | 'done' | 'failed' | 'stopped'; mode?: 'layers' | 'agentic'; step?: string; phase?: Phase; round?: number; waiting?: string; started?: string; ended?: string; cost_usd?: number; model?: string };
  steps: { id: string; name: string; status: StepStatus; auto: boolean; phase: { phase?: Phase; round?: number; verdict?: string; issues_open?: number } }[];
  events: RunEv[]; media: { step: string; path: string; m: number; size: number }[]; reviews: Record<string, { verdict: string; summary: string; issues: Issue[] }>;
}
export interface Comment { id: string; render: string; t: number; text: string; created: string; status: 'open' | 'done'; frame?: string | null }
export const stamp = (t: number) => { const m = Math.floor(t / 60); const s = t - m * 60; return `${m}:${s.toFixed(1).padStart(4, '0')}`; };
