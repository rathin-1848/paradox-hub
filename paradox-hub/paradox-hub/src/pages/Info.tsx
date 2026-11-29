import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { APPS, STATUS_LABEL } from '../config/apps';
import { RESOURCES, SITE, type Resource } from '../config/site';
import { HUB_VERSION, UPDATES } from '../data/updates';
import { auth } from '../auth/adapter';
import { useStore } from '../workspace/store';

const Page = ({ title, children }: { title: string; children: ReactNode }) => <article className="max-w-3xl space-y-4"><h1 className="text-3xl font-bold">{title}</h1>{children}</article>;
const P = ({ children }: { children: ReactNode }) => <p className="text-mute">{children}</p>;
const H = ({ children }: { children: ReactNode }) => <h2 className="pt-2 text-xl font-semibold">{children}</h2>;

export function WhatsNew() {
  return <Page title="What’s new"><P>Product news, versions and fixes. This list is loaded from <code>src/data/updates.ts</code>, so no backend is needed.</P>
    <ol className="space-y-3">{UPDATES.map((u) => <li key={u.id} className="glass rounded-xl p-4"><div className="flex gap-2"><span className="chip">{u.type}</span><span className="text-sm text-mute">{u.date}</span></div><h2 className="mt-1 font-semibold">{u.title}</h2><P>{u.body}</P></li>)}</ol>
    <H>Changelog</H><P>Paradox Hub v{HUB_VERSION}: initial release.</P></Page>;
}

export function Roadmap() {
  const groups = (['available', 'beta', 'under-development', 'coming-soon'] as const).map((s) => [s, APPS.filter((a) => a.status === s)] as const);
  return <Page title="Ecosystem roadmap"><P>The roadmap reflects each application’s current status in the registry. No release dates are promised.</P>
    {groups.map(([s, list]) => <section key={s}><H>{STATUS_LABEL[s]} ({list.length})</H>{list.length ? <ul className="mt-2 flex flex-wrap gap-2">{list.map((a) => <li key={a.id}><Link className="chip hover:text-fg" to={`/apps/${a.id}`}>{a.name}</Link></li>)}</ul> : <P>None right now.</P>}</section>)}</Page>;
}

export function About() {
  return <Page title="About Paradox Orbit"><P>Paradox Orbit makes technology, productivity, programming, education and innovation accessible to everyone through a unified digital ecosystem. Paradox Hub is the central gateway to the Paradox applications.</P>
    <P>This page intentionally contains no company, contact or team details beyond this mission. Add verified information here when it is ready to be published.</P></Page>;
}

const Links = ({ items, empty }: { items: Resource[]; empty: string }) => items.length
  ? <ul className="mt-2 space-y-2">{items.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="text-link underline">{r.label}</a>{r.description && <span className="text-mute"> – {r.description}</span>}</li>)}</ul> : <P>{empty}</P>;

export function Developers() {
  const sec: [keyof typeof RESOURCES, string, string][] = [['repositories', 'Public repositories', 'No public repositories are listed yet.'], ['documentation', 'Documentation', 'No documentation is published yet.'], ['contributing', 'Contribution guidelines', 'No contribution guidelines are published yet.'], ['api', 'API documentation', 'No public API is available yet.'], ['bugs', 'Report a bug', 'No bug tracker is linked yet.'], ['features', 'Request a feature', 'No feature request channel is linked yet.']];
  return <Page title="Developer resources"><P>Links appear here only when they exist. Add them to <code>src/config/site.ts</code>; applications can also list their own repo and docs in <code>src/config/apps.ts</code>.</P>
    {sec.map(([k, t, e]) => <section key={k}><H>{t}</H><Links items={RESOURCES[k]} empty={e} /></section>)}
    <H>Open-source</H><P>Paradox Hub uses free and open-source dependencies: React, Vite, Tailwind CSS, Framer Motion and Lucide.</P></Page>;
}

export function Help() {
  return <Page title="Help Center"><H>Launching an application</H><P>Open All applications and press Launch Application. If the button is disabled, the app has no configured URL yet or is still in development.</P>
    <H>Favorites and workspace</H><P>Use Add to Favorites on any card. In My Workspace you can reorder favorites, hide sections and reset everything.</P>
    <H>Keyboard</H><P>Press “/” on the Applications page to focus search. All controls are reachable with Tab; Escape closes the app switcher.</P>
    <P>More answers are in the <Link className="text-link underline" to="/faq">FAQ</Link>.</P></Page>;
}

export function Faq() {
  const q: [string, string][] = [
    ['Do I need an account?', 'No. Paradox Hub runs in Guest Mode. Sign in with a Paradox Account is planned for the future and is not available yet.'],
    ['Where is my data stored?', 'Favorites, recents and preferences are stored in your browser’s local storage on this device. Nothing is sent to a server.'],
    ['Are the “most opened” lists global statistics?', 'No. They only count launches from this browser.'],
    ['Do documents sync with the Hub?', 'No. Paradox applications are independent and the Hub does not sync their documents.'],
    ['Why is a Launch button disabled?', 'Launch is enabled only for Available or Beta applications that have a configured URL.'],
    ['Does it work offline?', 'The Hub interface can be cached for offline use after your first visit. Launching an application still needs that application to be reachable.'],
  ];
  return <Page title="Frequently asked questions">{q.map(([a, b]) => <details key={a} className="glass rounded-xl p-4"><summary className="cursor-pointer font-medium">{a}</summary><P>{b}</P></details>)}</Page>;
}

export function Privacy() {
  return <Page title="Privacy policy"><P>Plain-language summary for Paradox Hub. This is not a substitute for a legal review by Paradox Orbit.</P>
    <H>What Paradox Hub does</H><ul className="list-disc pl-5 text-mute"><li>Runs entirely in your browser with no backend, database or account.</li><li>Stores preferences, favorites, recent apps and launch counts in local storage under the <code>paradox-hub:</code> prefix.</li><li>Does not include analytics or tracking scripts, does not collect personal information and does not store passwords.</li><li>Does not add tokens or personal data to application URLs.</li></ul>
    <H>Linked applications</H><P>Applications open in a new tab and are separate products. Each application’s details page states whether it works locally or needs online services when that is known. Their data handling is described by those applications.</P>
    <H>Your control</H><P>Delete everything the Hub stores in <Link to="/settings" className="text-link underline">Settings</Link>.</P></Page>;
}

export function Terms() {
  return <Page title="Terms of use"><P>Paradox Hub is a launcher that links to separately hosted Paradox applications. Use of each application may be subject to its own terms.</P>
    <P>Formal legal terms have not been published yet. Paradox Orbit should replace this page with reviewed terms before wider release.</P></Page>;
}

export function Settings() {
  const s = useStore();
  return <Page title="Settings">
    <H>Appearance</H><div className="flex gap-2">{(['dark', 'light'] as const).map((t) => <button key={t} className="btn-ghost" aria-pressed={s.theme === t} onClick={() => s.setTheme(t)}>{t === 'dark' ? 'Dark' : 'Light'}</button>)}</div>
    <H>Default applications view</H><div className="flex gap-2">{(['grid', 'list'] as const).map((v) => <button key={v} className="btn-ghost" aria-pressed={s.view === v} onClick={() => s.setView(v)}>{v === 'grid' ? 'Grid' : 'List'}</button>)}</div>
    <H>Account</H><P>Guest Mode ({auth.kind}). Sign in with Paradox Account is not available yet.</P><button className="btn-ghost" disabled>Sign in with Paradox Account</button>
    <H>Local data</H><P>Removes favorites, recents, launch counts, name, layout and theme from this browser.</P>
    <button className="btn-ghost" onClick={() => { if (confirm('Delete all Paradox Hub data stored in this browser?')) s.resetAll(); }}>Reset all local data</button>
    <p className="pt-4 text-xs text-mute">{SITE.name} v{HUB_VERSION}</p></Page>;
}
