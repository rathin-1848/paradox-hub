import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import { AppCard } from '../components/AppCard';
import { APPS, CATEGORIES, STATUS_LABEL, canLaunch } from '../config/apps';
import { useStore } from '../workspace/store';
import type { Status } from '../types';

export default function Apps() {
  const { view, setView, favorites, recent, counts } = useStore();
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'all' | Status>('all');
  const [sort, setSort] = useState('name');
  const [favOnly, setFavOnly] = useState(false);
  const cat = sp.get('cat') ?? 'all';
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement)) { e.preventDefault(); input.current?.focus(); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const r = APPS.filter((a) => (cat === 'all' || a.category === cat) && (status === 'all' || a.status === status) && (!favOnly || favorites.includes(a.id)) &&
      (!t || [a.name, a.description, a.category, ...a.features].some((s) => s.toLowerCase().includes(t))));
    return r.sort((a, b) => sort === 'category' ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
      : sort === 'status' ? Number(canLaunch(b)) - Number(canLaunch(a)) || a.name.localeCompare(b.name)
      : sort === 'used' ? (counts[b.id] ?? 0) - (counts[a.id] ?? 0) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
  }, [q, cat, status, sort, favOnly, favorites, counts]);
  const recents = recent.map((id) => APPS.find((a) => a.id === id)).filter(Boolean);
  const frequent = APPS.filter((a) => (counts[a.id] ?? 0) > 1).sort((a, b) => counts[b.id] - counts[a.id]).slice(0, 4);
  const sel = 'rounded-lg border border-line bg-card px-3 py-2 text-sm';
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">All applications</h1>
      <div className="flex flex-wrap items-end gap-3">
        <label className="relative min-w-[14rem] flex-1"><span className="sr-only">Search applications</span><Search size={16} className="absolute left-3 top-3 text-mute" aria-hidden="true" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search applications (press / to focus)" className="w-full rounded-lg border border-line bg-card py-2 pl-9 pr-3 text-sm" /></label>
        <label className="text-sm">Category <select className={sel} value={cat} onChange={(e) => setSp(e.target.value === 'all' ? {} : { cat: e.target.value })}><option value="all">All</option>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label className="text-sm">Status <select className={sel} value={status} onChange={(e) => setStatus(e.target.value as 'all' | Status)}><option value="all">All</option>{(Object.keys(STATUS_LABEL) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}</select></label>
        <label className="text-sm">Sort <select className={sel} value={sort} onChange={(e) => setSort(e.target.value)}><option value="name">Name</option><option value="category">Category</option><option value="status">Launchable first</option><option value="used">Opened most on this device</option></select></label>
        <button className="btn-ghost" aria-pressed={favOnly} onClick={() => setFavOnly(!favOnly)}>Favorites only</button>
        <div className="flex gap-1" role="group" aria-label="View">
          <button className="btn-ghost !p-2" aria-pressed={view === 'grid'} aria-label="Grid view" onClick={() => setView('grid')}><LayoutGrid size={18} /></button>
          <button className="btn-ghost !p-2" aria-pressed={view === 'list'} aria-label="List view" onClick={() => setView('list')}><List size={18} /></button></div>
      </div>
      {(recents.length > 0 || frequent.length > 0) && (
        <div className="glass rounded-2xl p-4 text-sm">
          {recents.length > 0 && <p><strong>Recently opened on this device:</strong> {recents.map((a) => <Link key={a!.id} to={`/apps/${a!.id}`} className="mr-3 text-link underline">{a!.name}</Link>)}</p>}
          {frequent.length > 0 && <p className="mt-1"><strong>Frequently opened on this device:</strong> {frequent.map((a) => <Link key={a.id} to={`/apps/${a.id}`} className="mr-3 text-link underline">{a.name}</Link>)}</p>}
        </div>)}
      <p className="text-sm text-mute" role="status">{list.length} of {APPS.length} applications</p>
      {list.length === 0 ? <p className="glass rounded-2xl p-8 text-center text-mute">No applications match. Clear the search or filters to see everything.</p>
        : <div className={view === 'grid' ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3' : 'space-y-3'}>{list.map((a) => <AppCard key={a.id} app={a} layout={view} />)}</div>}
    </div>
  );
}
