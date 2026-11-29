import { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Logo } from '../components/Logo';
import { AppSwitcher } from '../components/AppSwitcher';
import { APPS } from '../config/apps';
import { SITE } from '../config/site';
import { useStore } from '../workspace/store';
import { openApp } from '../utils/launch';

const NAV = [['/', 'Home'], ['/apps', 'Applications'], ['/workspace', 'My Workspace'], ['/whats-new', "What's New"], ['/roadmap', 'Roadmap'], ['/developers', 'Developers']] as const;
const FOOT = [['/about', 'About'], ['/help', 'Help Center'], ['/faq', 'FAQ'], ['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Use'], ['/settings', 'Settings']] as const;

export function Layout() {
  const { theme, setTheme, favorites, recordLaunch } = useStore();
  const [menu, setMenu] = useState(false);
  const loc = useLocation(); const nav = useNavigate();
  const link = ({ isActive }: { isActive: boolean }) => `rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-primary/20 text-fg' : 'text-mute hover:text-fg'}`;
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-3">Skip to content</a>
      <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2 font-semibold" onClick={() => setMenu(false)}><Logo />Paradox Hub</NavLink>
          <nav className="ml-4 hidden gap-1 lg:flex" aria-label="Main">{NAV.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className={link}>{l}</NavLink>)}</nav>
          <div className="ml-auto flex items-center gap-2">
            <AppSwitcher apps={APPS} favorites={favorites} hubUrl="#/" onLaunch={(a) => openApp(a, recordLaunch)} onHub={() => nav('/')} />
            <button className="btn-ghost !p-2" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</button>
            <button className="btn-ghost !p-2 lg:hidden" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {menu && <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-3 lg:hidden" aria-label="Mobile">{NAV.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className={link} onClick={() => setMenu(false)}>{l}</NavLink>)}</nav>}
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}><Outlet /></motion.div>
        </AnimatePresence>
      </main>
      <footer className="border-t border-line/70 py-8 text-sm text-mute">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 md:flex-row md:items-center md:justify-between">
          <div><div className="flex items-center gap-2 font-semibold text-fg"><Logo size={22} />Paradox Hub</div><p>{SITE.tagline}</p></div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1">{FOOT.map(([to, l]) => <NavLink key={to} to={to} className="hover:text-fg">{l}</NavLink>)}</nav>
          <p>© {SITE.year} {SITE.org}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
