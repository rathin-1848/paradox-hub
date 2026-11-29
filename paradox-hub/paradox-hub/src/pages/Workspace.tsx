import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppIcon } from '../components/AppCard';
import { APPS, canLaunch, getApp } from '../config/apps';
import { openApp } from '../utils/launch';
import { useStore } from '../workspace/store';

export default function Workspace() {
  const s = useStore();
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  const h = now.getHours(), hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const favs = s.favorites.map(getApp).filter((a) => !!a), recents = s.recent.map(getApp).filter((a) => !!a);
  const Tile = ({ a, reorder }: { a: NonNullable<ReturnType<typeof getApp>>; reorder?: boolean }) => (
    <li className="glass flex items-center gap-3 rounded-xl p-3">
      <AppIcon app={a} size={s.layout.compact ? 32 : 44} />
      <Link to={`/apps/${a.id}`} className="min-w-0 flex-1 truncate font-medium hover:underline">{a.name}</Link>
      {reorder && <><button className="btn-ghost !p-1.5" aria-label={`Move ${a.name} up`} onClick={() => s.moveFavorite(a.id, -1)}><ArrowUp size={14} /></button><button className="btn-ghost !p-1.5" aria-label={`Move ${a.name} down`} onClick={() => s.moveFavorite(a.id, 1)}><ArrowDown size={14} /></button></>}
      <button className="btn-primary !p-1.5" disabled={!canLaunch(a)} aria-label={`Launch ${a.name}`} title={canLaunch(a) ? 'Launch' : 'No launch URL configured'} onClick={() => openApp(a, s.recordLaunch)}><Rocket size={14} /></button>
    </li>);
  const toggles: [keyof typeof s.layout, string][] = [['clock', 'Clock'], ['favorites', 'Favorites'], ['recent', 'Recent'], ['compact', 'Compact tiles']];
  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-bold">{hello}{s.name ? `, ${s.name}` : ''}</h1>
          <label className="mt-2 block text-sm text-mute">Your name (stored on this device only)<input value={s.name} onChange={(e) => s.setName(e.target.value)} maxLength={40} className="ml-2 rounded-lg border border-line bg-card px-3 py-1.5 text-fg" /></label></div>
        {s.layout.clock && <div className="text-right"><div className="text-3xl font-semibold tabular-nums">{now.toLocaleTimeString()}</div><div className="text-mute">{now.toLocaleDateString(undefined, { dateStyle: 'full' })}</div></div>}
      </header>
      <fieldset className="flex flex-wrap gap-4 text-sm"><legend className="sr-only">Dashboard layout</legend>
        {toggles.map(([k, l]) => <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={s.layout[k]} onChange={(e) => s.setLayout({ ...s.layout, [k]: e.target.checked })} />{l}</label>)}</fieldset>
      {s.layout.favorites && <section><h2 className="text-xl font-semibold">Favorites &amp; quick access</h2>
        {favs.length ? <ul className="mt-3 grid gap-3 md:grid-cols-2">{favs.map((a) => <Tile key={a!.id} a={a!} reorder />)}</ul>
          : <p className="mt-2 text-mute">No favorites yet. Add some from <Link to="/apps" className="text-link underline">All applications</Link>, then reorder them here.</p>}</section>}
      {s.layout.recent && <section><h2 className="text-xl font-semibold">Recently opened</h2>
        {recents.length ? <ul className="mt-3 grid gap-3 md:grid-cols-2">{recents.map((a) => <Tile key={a!.id} a={a!} />)}</ul> : <p className="mt-2 text-mute">Applications you open from this Hub on this device will appear here.</p>}</section>}
      <p className="text-sm text-mute">Your workspace is saved in this browser only. Documents created in other Paradox applications are not synchronized with the Hub.</p>
      <button className="btn-ghost" onClick={() => { if (confirm('Reset favorites, recents, name and layout on this device?')) s.resetWorkspace(); }}>Reset workspace</button>
      <p className="sr-only">{APPS.length} applications registered.</p>
    </div>
  );
}
