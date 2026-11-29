import { Link } from 'react-router-dom';
import { Heart, Rocket } from 'lucide-react';
import type { AppDef } from '../types';
import { STATUS_LABEL, canLaunch } from '../config/apps';
import { iconFor } from '../utils/icons';
import { openApp } from '../utils/launch';
import { useStore } from '../workspace/store';

export function AppIcon({ app, size = 44 }: { app: AppDef; size?: number }) {
  const I = iconFor(app.icon);
  return <span className="grid shrink-0 place-items-center rounded-xl" style={{ width: size, height: size, background: app.color + '26', color: app.color }}><I size={size * 0.5} aria-hidden="true" /></span>;
}

export function StatusBadge({ status }: { status: AppDef['status'] }) {
  const tone = status === 'available' ? 'text-emerald-500 border-emerald-500/40' : status === 'beta' ? 'text-amber-500 border-amber-500/40' : 'text-mute border-line';
  return <span className={`chip ${tone}`}>{STATUS_LABEL[status]}</span>;
}

export function AppCard({ app, layout = 'grid' }: { app: AppDef; layout?: 'grid' | 'list' }) {
  const { favorites, toggleFavorite, recordLaunch } = useStore();
  const fav = favorites.includes(app.id), ok = canLaunch(app);
  const list = layout === 'list';
  return (
    <article className={`glass rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-primary/60 motion-reduce:hover:translate-y-0 ${list ? 'flex flex-wrap items-center gap-4' : 'flex flex-col gap-3'}`}>
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <AppIcon app={app} />
        <div className="min-w-0">
          <h3 className="font-semibold">{app.name}</h3>
          <p className="text-sm text-mute">{app.description}</p>
          <div className="mt-2 flex flex-wrap gap-1.5"><span className="chip">{app.category}</span><StatusBadge status={app.status} />{app.version && <span className="chip">v{app.version}</span>}</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button className="btn-primary" disabled={!ok} onClick={() => openApp(app, recordLaunch)}
          title={ok ? `Open ${app.name} in a new tab` : 'No launch URL is configured for this application yet'}>
          <Rocket size={16} aria-hidden="true" />Launch Application
        </button>
        <Link className="btn-ghost" to={`/apps/${app.id}`}>View Details</Link>
        <button className="btn-ghost" aria-pressed={fav} onClick={() => toggleFavorite(app.id)} aria-label={fav ? `Remove ${app.name} from favorites` : `Add ${app.name} to favorites`}>
          <Heart size={16} aria-hidden="true" fill={fav ? 'currentColor' : 'none'} className={fav ? 'text-pink-500' : ''} />{fav ? 'Favorited' : 'Add to Favorites'}
        </button>
      </div>
    </article>
  );
}
