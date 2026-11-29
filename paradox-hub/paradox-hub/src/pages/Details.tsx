import { Link, useParams } from 'react-router-dom';
import { BookOpen, Github, Heart, Rocket } from 'lucide-react';
import { AppIcon, StatusBadge } from '../components/AppCard';
import { canLaunch, getApp } from '../config/apps';
import { openApp } from '../utils/launch';
import { useStore } from '../workspace/store';

const NA = <span className="text-mute">Not yet specified</span>;
export default function Details() {
  const app = getApp(useParams().id);
  const { favorites, toggleFavorite, recordLaunch } = useStore();
  if (!app) return <div><h1 className="text-2xl font-bold">Application not found</h1><Link to="/apps" className="text-link underline">Back to all applications</Link></div>;
  const ok = canLaunch(app), fav = favorites.includes(app.id);
  const conn = { local: 'Works locally in your browser', online: 'Requires online services', mixed: 'Local with some online services' } as const;
  const off = { yes: 'Available offline', partial: 'Partially available offline', no: 'Not available offline' } as const;
  const Row = ({ k, v }: { k: string; v: React.ReactNode }) => <div className="border-b border-line/60 py-3"><dt className="text-sm text-mute">{k}</dt><dd>{v}</dd></div>;
  return (
    <div className="space-y-8">
      <Link to="/apps" className="text-sm text-link underline">All applications</Link>
      <header className="flex flex-wrap items-center gap-4"><AppIcon app={app} size={72} />
        <div className="min-w-0 flex-1"><h1 className="text-3xl font-bold">{app.name}</h1><p className="text-mute">{app.description}</p><div className="mt-2 flex gap-2"><span className="chip">{app.category}</span><StatusBadge status={app.status} />{app.version && <span className="chip">v{app.version}</span>}</div></div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" disabled={!ok} onClick={() => openApp(app, recordLaunch)}><Rocket size={16} />Launch Application</button>
          <button className="btn-ghost" aria-pressed={fav} onClick={() => toggleFavorite(app.id)}><Heart size={16} fill={fav ? 'currentColor' : 'none'} />{fav ? 'Favorited' : 'Add to Favorites'}</button></div>
      </header>
      {!ok && <p className="glass rounded-xl p-4 text-sm text-mute">This application can’t be launched yet: no launch URL is configured or it is not Available/Beta.</p>}
      <div className="grid gap-8 md:grid-cols-2">
        <section><h2 className="text-xl font-semibold">Overview</h2><p className="mt-2 text-mute">{app.overview ?? app.description}</p>
          <h2 className="mt-6 text-xl font-semibold">Key features</h2><ul className="mt-2 list-disc pl-5 text-mute">{app.features.map((f) => <li key={f}>{f}</li>)}</ul></section>
        <dl className="glass rounded-2xl px-5">
          <Row k="Current version" v={app.version ? `v${app.version}` : NA} /><Row k="Development status" v={<StatusBadge status={app.status} />} />
          <Row k="System requirements" v={app.requirements ?? NA} /><Row k="Privacy" v={app.privacy ?? NA} />
          <Row k="Connectivity" v={app.connectivity ? conn[app.connectivity] : NA} /><Row k="Offline availability" v={app.offline ? off[app.offline] : NA} />
        </dl>
      </div>
      <section><h2 className="text-xl font-semibold">Screenshots</h2>{app.screenshots?.length ? <div className="mt-3 grid gap-3 sm:grid-cols-2">{app.screenshots.map((s) => <img key={s} src={s} alt={`${app.name} screenshot`} className="rounded-xl border border-line" loading="lazy" />)}</div> : <p className="mt-2 text-mute">No screenshots available yet.</p>}</section>
      <section><h2 className="text-xl font-semibold">Release notes</h2>{app.releaseNotes?.length ? app.releaseNotes.map((r) => <div key={r.version} className="mt-3"><strong>v{r.version}</strong> {r.date && <span className="text-mute">({r.date})</span>}<ul className="list-disc pl-5 text-mute">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul></div>) : <p className="mt-2 text-mute">No releases yet.</p>}</section>
      <section className="flex flex-wrap gap-3">
        {app.repo && <a className="btn-ghost" href={app.repo} target="_blank" rel="noopener noreferrer"><Github size={16} />GitHub repository</a>}
        {app.docs && <a className="btn-ghost" href={app.docs} target="_blank" rel="noopener noreferrer"><BookOpen size={16} />User documentation</a>}
        {!app.repo && !app.docs && <p className="text-mute">No public repository or documentation is linked yet.</p>}</section>
    </div>
  );
}
