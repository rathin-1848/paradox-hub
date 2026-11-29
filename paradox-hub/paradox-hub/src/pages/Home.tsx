import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { OrbitGraphic } from '../components/Logo';
import { AppCard } from '../components/AppCard';
import { APPS, CATEGORIES, canLaunch } from '../config/apps';
import { UPDATES } from '../data/updates';

export default function Home() {
  const featured = APPS.filter((a) => a.featured);
  const stats = [[APPS.length, 'Applications in registry'], [CATEGORIES.length, 'Categories'], [APPS.filter(canLaunch).length, 'Ready to launch'], [APPS.filter((a) => a.status === 'under-development' || a.status === 'coming-soon').length, 'In development or coming soon']] as const;
  const upcoming = APPS.filter((a) => a.status === 'under-development' || a.status === 'coming-soon');
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">One Platform. <br />Infinite Possibilities.</h1>
          <p className="mt-5 max-w-xl text-lg text-mute">Discover a unified ecosystem of productivity applications, developer tools, artificial intelligence, education, and innovation. Everything you need to create, build, and grow.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link to="/apps" className="btn-primary !px-6 !py-3">Explore Applications</Link><Link to="/workspace" className="btn-ghost !px-6 !py-3">Launch Workspace</Link></div>
        </div>
        <div className="flex justify-center"><OrbitGraphic /></div>
      </section>

      <section aria-labelledby="eco"><h2 id="eco" className="text-2xl font-semibold">The Paradox ecosystem</h2>
        <p className="mt-2 max-w-3xl text-mute">Paradox Hub is the starting point for every Paradox application. Each app is hosted independently; the Hub helps you find, favorite and open them.</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{stats.map(([n, l]) => <div key={l} className="glass rounded-2xl p-4"><dt className="text-sm text-mute">{l}</dt><dd className="text-3xl font-bold">{n}</dd></div>)}</dl>
        <p className="mt-2 text-xs text-mute">Figures are counted from the application registry, not from usage data.</p></section>

      <section aria-labelledby="feat"><h2 id="feat" className="text-2xl font-semibold">Featured applications</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{featured.map((a) => <AppCard key={a.id} app={a} />)}</div></section>

      <section aria-labelledby="cats"><h2 id="cats" className="text-2xl font-semibold">Categories</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{CATEGORIES.map((c) => (
          <Link key={c} to={`/apps?cat=${encodeURIComponent(c)}`} className="glass rounded-2xl p-4 hover:border-primary/60"><div className="font-semibold">{c}</div>
            <div className="text-sm text-mute">{APPS.filter((a) => a.category === c).length} applications</div></Link>))}</div></section>

      <section className="grid gap-8 md:grid-cols-2">
        <div><h2 className="text-2xl font-semibold">Latest product updates</h2><ul className="mt-4 space-y-3">{UPDATES.slice(0, 3).map((u) => <li key={u.id} className="glass rounded-xl p-4"><div className="font-medium">{u.title}</div><p className="text-sm text-mute">{u.body}</p></li>)}</ul>
          <Link to="/whats-new" className="mt-3 inline-block text-link underline">See all updates</Link></div>
        <div><h2 className="text-2xl font-semibold">Upcoming applications</h2><ul className="mt-4 flex flex-wrap gap-2">{upcoming.map((a) => <li key={a.id}><Link to={`/apps/${a.id}`} className="chip hover:text-fg">{a.name}</Link></li>)}</ul></div>
      </section>

      <section className="glass flex gap-4 rounded-2xl p-6"><ShieldCheck className="shrink-0 text-accent" aria-hidden="true" />
        <div><h2 className="text-xl font-semibold">About Paradox Orbit and your privacy</h2>
          <p className="mt-2 text-mute">Paradox Hub is built by Paradox Orbit. It runs entirely in your browser: there is no sign-in, no tracking and no server storing your data. Favorites and preferences stay on this device. <Link to="/about" className="text-link underline">About</Link> · <Link to="/privacy" className="text-link underline">Privacy</Link></p></div></section>
    </div>
  );
}
