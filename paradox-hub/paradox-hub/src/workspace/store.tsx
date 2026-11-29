import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const P = 'paradox-hub:';
function load<T>(k: string, d: T): T { try { const v = localStorage.getItem(P + k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } }
function save(k: string, v: unknown) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch { /* storage unavailable */ } }

export type Theme = 'dark' | 'light';
export interface Layout { clock: boolean; favorites: boolean; recent: boolean; compact: boolean }
const DEF_LAYOUT: Layout = { clock: true, favorites: true, recent: true, compact: false };

interface Store {
  theme: Theme; setTheme(t: Theme): void;
  view: 'grid' | 'list'; setView(v: 'grid' | 'list'): void;
  name: string; setName(n: string): void;
  layout: Layout; setLayout(l: Layout): void;
  favorites: string[]; toggleFavorite(id: string): void; moveFavorite(id: string, dir: -1 | 1): void;
  recent: string[]; counts: Record<string, number>; recordLaunch(id: string): void;
  resetWorkspace(): void; resetAll(): void;
}
const Ctx = createContext<Store | null>(null);
export const useStore = () => { const c = useContext(Ctx); if (!c) throw new Error('StoreProvider missing'); return c; };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => load('theme', 'dark'));
  const [view, setView] = useState<'grid' | 'list'>(() => load('view', 'grid'));
  const [name, setName] = useState<string>(() => load('name', ''));
  const [layout, setLayout] = useState<Layout>(() => ({ ...DEF_LAYOUT, ...load('layout', {}) }));
  const [favorites, setFav] = useState<string[]>(() => load('favorites', []));
  const [recent, setRecent] = useState<string[]>(() => load('recent', []));
  const [counts, setCounts] = useState<Record<string, number>>(() => load('counts', {}));

  useEffect(() => { save('theme', theme); document.documentElement.className = theme; }, [theme]);
  useEffect(() => save('view', view), [view]);
  useEffect(() => save('name', name), [name]);
  useEffect(() => save('layout', layout), [layout]);
  useEffect(() => save('favorites', favorites), [favorites]);
  useEffect(() => save('recent', recent), [recent]);
  useEffect(() => save('counts', counts), [counts]);

  const toggleFavorite = useCallback((id: string) => setFav((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])), []);
  const moveFavorite = useCallback((id: string, dir: -1 | 1) => setFav((f) => {
    const i = f.indexOf(id), j = i + dir; if (i < 0 || j < 0 || j >= f.length) return f;
    const n = [...f]; [n[i], n[j]] = [n[j], n[i]]; return n;
  }), []);
  const recordLaunch = useCallback((id: string) => {
    setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 8));
    setCounts((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }, []);
  const resetWorkspace = useCallback(() => { setFav([]); setRecent([]); setCounts({}); setLayout(DEF_LAYOUT); setName(''); }, []);
  const resetAll = useCallback(() => {
    try { Object.keys(localStorage).filter((k) => k.startsWith(P)).forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ }
    resetWorkspace(); setTheme('dark'); setView('grid');
  }, [resetWorkspace]);

  const value = useMemo(() => ({ theme, setTheme, view, setView, name, setName, layout, setLayout, favorites, toggleFavorite, moveFavorite, recent, counts, recordLaunch, resetWorkspace, resetAll }),
    [theme, view, name, layout, favorites, recent, counts, toggleFavorite, moveFavorite, recordLaunch, resetWorkspace, resetAll]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
