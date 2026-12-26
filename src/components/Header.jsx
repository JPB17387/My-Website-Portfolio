import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#/' },
  { id: 'about', label: 'About', href: '#/about' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

export default function Header({ currentRoute, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (event, routeId) => {
    event.preventDefault();
    onNavigate(routeId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-400/20 bg-[#070b14]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#/"
          onClick={(event) => handleLinkClick(event, 'home')}
          className="font-display text-lg font-extrabold uppercase tracking-widest text-cyan-300 transition-colors hover:text-cyan-200 sm:text-xl"
        >
          {PROFILE.brand}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 font-heading text-sm font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/40'
                        : 'text-slate-200 hover:bg-slate-800/70 hover:text-cyan-300'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-slate-500/40 bg-slate-900/80 p-2 text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-400/15 bg-[#0a1020]/95 px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => handleLinkClick(event, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-md px-3 py-2.5 font-heading text-sm font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/40'
                        : 'text-slate-200 hover:bg-slate-800/70 hover:text-cyan-300'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
