import { ArrowRight, Code2, Cpu, Database, Github, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { FLAGSHIP_CASE_STUDIES, PROFILE } from '../data/portfolioData';
import { getPublicAssetUrl } from '../utils/assets';

export default function HomePage({ onNavigate }) {
  const navigateTo = (event, routeId) => {
    event.preventDefault();
    onNavigate(routeId);
  };

  return (
    <div className="space-y-20">
      <Reveal as="section" className="pt-4 sm:pt-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-center lg:col-span-7 lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 font-heading text-xs font-semibold uppercase tracking-widest text-cyan-300">
              Available for Web Engineering &amp; Technical VA Roles
            </p>

            <div className="space-y-2">
              <p className="font-display text-lg font-semibold text-cyan-300 sm:text-xl">
                Hello, I am
              </p>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {PROFILE.name}
              </h1>
            </div>

            <p className="font-heading text-lg font-medium text-purple-200 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mx-auto max-w-2xl text-base text-slate-300 lg:mx-0">
              {PROFILE.tagline}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
              <a
                href="#/projects"
                onClick={(event) => navigateTo(event, 'projects')}
                className="cyber-btn-primary"
              >
                <span>View Case Studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#/contact"
                onClick={(event) => navigateTo(event, 'contact')}
                className="cyber-btn-secondary"
              >
                <span>Hire Me</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-500/40 bg-slate-900/70 px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-slate-100 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-cyan-400/25 via-purple-400/20 to-cyan-300/25 blur-xl"
              />
              <img
                src={getPublicAssetUrl('profilepic.png')}
                alt="Portrait of Jhon Paul Baonil"
                width={864}
                height={1184}
                className="relative h-64 w-64 rounded-full border-2 border-cyan-400/70 object-cover object-top shadow-2xl shadow-cyan-500/20 sm:h-80 sm:w-80"
              />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="home-pillars-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="home-pillars-heading" className="text-2xl font-bold text-cyan-300 sm:text-3xl">
              Featured Systems Snapshot
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Selected engineering work spanning institutional full-stack portals, local-first analytics, computer vision, and desktop apps.
            </p>
          </div>
          <a
            href="#/projects"
            onClick={(event) => navigateTo(event, 'projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
          >
            <span>Explore full case studies</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {FLAGSHIP_CASE_STUDIES.map((study, index) => {
            const Icons = [ShieldCheck, Database, Cpu, Code2];
            const Icon = Icons[index % Icons.length];
            return (
              <article key={study.id} className="glass-panel flex flex-col justify-between rounded-xl p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                      <Icon className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      {study.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-50">{study.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{study.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {study.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-600/50 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
