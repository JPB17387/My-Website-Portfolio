import { useEffect, useState } from 'react';
import CyberBackdrop from './components/CyberBackdrop';
import Footer from './components/Footer';
import Header from './components/Header';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';

const ROUTE_TITLES = {
  home: 'JPBaonil | Home',
  about: 'JPBaonil | About Me',
  projects: 'JPBaonil | Engineering Case Studies',
  contact: 'JPBaonil | Contact & Availability',
};

function parseRouteFromHash() {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (rawHash === 'about' || rawHash === 'projects' || rawHash === 'contact') {
    return rawHash;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState(parseRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || ROUTE_TITLES.home;
  }, [route]);

  const navigate = (nextRoute) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="relative flex min-h-screen flex-col text-slate-100">
      <CyberBackdrop />
      <Header currentRoute={route} onNavigate={navigate} />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      >
        {route === 'home' && <HomePage onNavigate={navigate} />}
        {route === 'about' && <AboutPage />}
        {route === 'projects' && <ProjectsPage />}
        {route === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
