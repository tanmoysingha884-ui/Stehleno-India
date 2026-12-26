import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect, lazy, Suspense } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Homepage from './pages/Homepage';
import NotFound from './pages/NotFound';
import ErrorBoundary from './components/ErrorBoundary';

// Secondary routes are code-split so the landing page ships the smallest bundle.
const AboutPage = lazy(() => import('./pages/AboutPage'));
const Contact = lazy(() => import('./pages/Contact'));
const Project = lazy(() => import('./pages/Project'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Service = lazy(() => import('./pages/Service'));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Own the scroll position ourselves. Left on the browser's "auto" restoration,
  // a back-navigation silently re-scrolls the page a frame *after* a route's
  // ScrollTrigger setup has measured against y=0, desyncing scrubbed reveals
  // (e.g. the Projects hero strip coming back blank). `clearScrollMemory` is
  // GSAP's own hook for this — a plain `history.scrollRestoration = 'manual'`
  // gets reset back to 'auto' on the next ScrollTrigger.refresh().
  useLayoutEffect(() => {
    ScrollTrigger.clearScrollMemory('manual');
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Minimal, theme-matching placeholder while a route chunk loads.
const RouteFallback = () => (
  <div style={{ minHeight: '100vh', background: '#0a0a0a' }} />
);

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/project" element={<Project />} />
            <Route path="/project/:slug" element={<ProjectDetail />} />
            <Route path="/service" element={<Service />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
