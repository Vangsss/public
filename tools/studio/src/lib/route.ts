import * as React from 'react';
/** hash routes: #/overview, #/projects/<slug>, #/looks?category=X, #/sounds?category=X, #/pipeline/<n>, #/learning */
const parse = () => {
  const [p, q = ''] = location.hash.replace(/^#\/?/, '').split('?');
  return { parts: (p || 'overview').split('/').map(decodeURIComponent), query: Object.fromEntries(new URLSearchParams(q)) };
};
export function useRoute(): [string[], (to: string) => void, Record<string, string>] {
  const [r, setR] = React.useState(parse);
  React.useEffect(() => { const on = () => setR(parse()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on); }, []);
  return [r.parts, (to: string) => { location.hash = '#/' + to; }, r.query];
}
export const go = (to: string) => { location.hash = '#/' + to; };
