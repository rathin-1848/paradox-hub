import { HashRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './layouts/Layout';
import Home from './pages/Home';
import Apps from './pages/Apps';
import Details from './pages/Details';
import Workspace from './pages/Workspace';
import { About, Developers, Faq, Help, Privacy, Roadmap, Settings, Terms, WhatsNew } from './pages/Info';
import { StoreProvider } from './workspace/store';

export default function App() {
  return (
    <StoreProvider><MotionConfig reducedMotion="user"><HashRouter>
      <Routes><Route element={<Layout />}>
        <Route index element={<Home />} /><Route path="apps" element={<Apps />} /><Route path="apps/:id" element={<Details />} />
        <Route path="workspace" element={<Workspace />} /><Route path="whats-new" element={<WhatsNew />} /><Route path="roadmap" element={<Roadmap />} />
        <Route path="about" element={<About />} /><Route path="developers" element={<Developers />} /><Route path="help" element={<Help />} />
        <Route path="faq" element={<Faq />} /><Route path="privacy" element={<Privacy />} /><Route path="terms" element={<Terms />} /><Route path="settings" element={<Settings />} />
        <Route path="*" element={<Home />} />
      </Route></Routes>
    </HashRouter></MotionConfig></StoreProvider>
  );
}
