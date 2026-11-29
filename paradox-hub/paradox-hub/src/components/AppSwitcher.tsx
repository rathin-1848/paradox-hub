import { useEffect, useRef, useState } from 'react';
import { Grid3x3, Home, Search, Star } from 'lucide-react';
import type { AppDef } from '../types';
import { canLaunch } from '../config/apps';
import { iconFor } from '../utils/icons';

/**
 * Reusable nine-dot app switcher. Hub-agnostic: pass data and callbacks as props, so Paradox Slides,
 * Excel, Code etc. can copy this single file and feed it the same registry (apps.ts).
 */
interface Props {
  apps: AppDef[]; favorites?: string[]; hubUrl: string;
  onLaunch(app: AppDef): void; onHub?(): void;
}
export function AppSwitcher({ apps, favorites = [], hubUrl, onLaunch, onHub }: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const shown = apps.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id)));
  return (
    <div ref={box} className="relative">
      <button className="btn-ghost !p-2" aria-label="Paradox applications" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}><Grid3x3 size={20} /></button>
      {open && (
        <div role="dialog" aria-label="Paradox applications" className="glass absolute right-0 z-50 mt-2 w-[min(22rem,92vw)] rounded-2xl p-3 shadow-2xl">
          <label className="relative block"><span className="sr-only">Search applications</span>
            <Search size={16} className="absolute left-3 top-2.5 text-mute" aria-hidden="true" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search applications" className="w-full rounded-lg border border-line bg-transparent py-2 pl-9 pr-3 text-sm" /></label>
          <ul className="mt-3 grid max-h-72 grid-cols-3 gap-1 overflow-y-auto">
            {shown.map((a) => { const I = iconFor(a.icon), ok = canLaunch(a); return (
              <li key={a.id}><button disabled={!ok} onClick={() => { onLaunch(a); setOpen(false); }} title={ok ? a.name : `${a.name}: not launchable yet`}
                className="relative flex w-full flex-col items-center gap-1 rounded-lg p-2 text-center text-xs hover:bg-fg/5 disabled:opacity-45">
                {favorites.includes(a.id) && <Star size={11} className="absolute right-1 top-1 text-amber-400" fill="currentColor" aria-label="Favorite" />}
                <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: a.color + '26', color: a.color }}><I size={18} /></span>{a.name.replace('Paradox ', '')}</button></li>); })}
            {shown.length === 0 && <li className="col-span-3 p-3 text-sm text-mute">No applications match.</li>}
          </ul>
          <a href={hubUrl} onClick={onHub} className="mt-2 flex items-center gap-2 rounded-lg border-t border-line px-2 pt-3 text-sm text-link"><Home size={16} />Back to Paradox Hub</a>
        </div>)}
    </div>
  );
}
