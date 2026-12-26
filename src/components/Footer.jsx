import { Coffee, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { NAV_ITEMS } from './Header';

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-20 border-t border-slate-400/20 bg-[#070b14]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-cyan-300">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Full-Stack Web Development, Systems Building &amp; Virtual Assistance.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 text-sm">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.id);
              }}
              className="text-slate-300 transition-colors hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-slate-600/50 bg-slate-900/70 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.buyMeACoffeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-purple-400/40 bg-purple-500/10 px-3 py-1.5 text-sm text-purple-200 transition-colors hover:border-purple-300 hover:text-purple-100"
          >
            <Coffee className="h-4 w-4" aria-hidden="true" />
            <span>Buy Me a Coffee</span>
          </a>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {PROFILE.name}. Released under the MIT License.
      </div>
    </footer>
  );
}
