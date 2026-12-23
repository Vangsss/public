import * as React from 'react';
import { cn } from '@/kit';
/** A small markdown reader for the brain's notes: headings, lists, tables, code, quotes, bold, code spans, links. */
function inline(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = []; const re = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g; let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('`')) out.push(<code key={k++} className="rounded-kbd bg-track px-1 py-px font-mono text-[0.92em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith('**')) out.push(<strong key={k++} className="font-medium text-ink">{t.slice(2, -2)}</strong>);
    else { const [, label, href] = /\[([^\]]+)\]\(([^)]+)\)/.exec(t)!; out.push(<a key={k++} href={href} target="_blank" rel="noreferrer" className="text-ink underline decoration-line-strong underline-offset-2 hover:decoration-ink">{label}</a>); }
    last = m.index + t.length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}
/** `base`: where relative image paths resolve (an image alone on its line renders as a picture) */
export function Markdown({ text, className, base }: { text: string; className?: string; base?: string }) {
  const src = text.replace(/^---\n[\s\S]*?\n---\n/, '');
  const lines = src.split('\n'); const blocks: React.ReactNode[] = []; let i = 0; let k = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith('```')) { const body: string[] = []; i++; while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]); i++;
      blocks.push(<pre key={k++} className="overflow-x-auto rounded-card bg-sunken p-3 font-mono text-small text-sub">{body.join('\n')}</pre>); continue; }
    const h = /^(#{1,4})\s+(.*)/.exec(l);
    if (h) { const lvl = h[1].length; blocks.push(<div key={k++} className={cn('text-ink', lvl === 1 ? 'pt-2 text-h2' : lvl === 2 ? 'pt-3 text-title' : 'pt-2 text-body font-medium')}>{inline(h[2])}</div>); i++; continue; }
    if (l.trim().startsWith('|')) { const rows: string[][] = []; while (i < lines.length && lines[i].trim().startsWith('|')) { const r = lines[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()); if (!r.every((c) => /^:?-+:?$/.test(c))) rows.push(r); i++; }
      blocks.push(<div key={k++} className="overflow-x-auto rounded-card bg-sunken"><table className="w-full text-left text-small"><thead><tr>{rows[0].map((c, j) => <th key={j} className="border-b border-line px-3 py-2 font-medium text-ink">{inline(c)}</th>)}</tr></thead><tbody>{rows.slice(1).map((r, j) => <tr key={j}>{r.map((c, x) => <td key={x} className="px-3 py-1.5 align-top text-sub">{inline(c)}</td>)}</tr>)}</tbody></table></div>); continue; }
    if (/^\s*([-*]|\d+\.)\s/.test(l)) { const items: { d: number; t: string }[] = []; while (i < lines.length && (/^\s*([-*]|\d+\.)\s/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) { const m = /^(\s*)(?:[-*]|\d+\.)\s+(.*)/.exec(lines[i]); if (m) items.push({ d: Math.min(2, Math.floor(m[1].length / 2)), t: m[2] }); else items[items.length - 1].t += ' ' + lines[i].trim(); i++; }
      blocks.push(<ul key={k++} className="flex flex-col gap-1">{items.map((it, j) => <li key={j} className="flex gap-2 text-sub" style={{ paddingLeft: it.d * 16 }}><span className="mt-[7px] size-1 shrink-0 rounded-full bg-faint" />{<span>{inline(it.t)}</span>}</li>)}</ul>); continue; }
    if (l.startsWith('>')) { const q: string[] = []; while (i < lines.length && lines[i].startsWith('>')) q.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push(<blockquote key={k++} className="rounded-card bg-sunken px-3 py-2 text-sub">{inline(q.join(' '))}</blockquote>); continue; }
    const im = /^\s*!\[([^\]]*)\]\(([^)\s]+)\)\s*$/.exec(l);
    if (im) { const s = /^(https?:|\/)/.test(im[2]) ? im[2] : base ? `${base}/${im[2]}` : ''; if (s) blocks.push(<a key={k++} href={s} target="_blank" rel="noreferrer"><img src={s} alt={im[1]} loading="lazy" className="w-full rounded-card bg-sunken" /></a>); i++; continue; }
    if (!l.trim()) { i++; continue; }
    const para: string[] = []; while (i < lines.length && lines[i].trim() && !/^(#|```|\||>|\s*([-*]|\d+\.)\s)/.test(lines[i])) para.push(lines[i++]);
    blocks.push(<p key={k++} className="text-sub">{inline(para.join(' '))}</p>);
  }
  return <div className={cn('flex flex-col gap-2.5 text-body', className)}>{blocks}</div>;
}
