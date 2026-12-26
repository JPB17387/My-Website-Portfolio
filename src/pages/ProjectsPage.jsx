import { useState } from 'react';
import { Award, ExternalLink, FolderGit2, Layers, Scale, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import { ARCHIVE_PROJECTS, FLAGSHIP_CASE_STUDIES, HACKATHONS } from '../data/portfolioData';
import { getPublicAssetUrl } from '../utils/assets';

const DETAIL_TABS = [
  { id: 'architecture', label: 'Architecture', icon: Layers },
  { id: 'securityAndData', label: 'Security & Data', icon: ShieldCheck },
  { id: 'tradeOffs', label: 'Trade-offs', icon: Scale },
];

function CaseStudyCard({ study }) {
  const [activeTab, setActiveTab] = useState('architecture');
  const items = study[activeTab] || [];

  return (
    <article className="glass-panel rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              {study.category}
            </span>
            <span className="rounded-full border border-purple-400/40 bg-purple-400/10 px-3 py-1 text-xs font-medium text-purple-200">
              {study.status}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white sm:text-2xl">{study.title}</h3>
        </div>

        {study.links.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {study.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-200 transition-colors hover:bg-cyan-400 hover:text-slate-950"
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : (
          <span className="rounded-lg border border-slate-600/60 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300">
            Desktop Build (Offline / Local)
          </span>
        )}
      </div>

      <p className="mt-4 text-sm text-slate-200 sm:text-base">{study.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {study.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-slate-600/50 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-cyan-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 border-t border-slate-700/70 pt-5">
        <div role="tablist" aria-label={`${study.title} engineering details`} className="flex flex-wrap gap-2">
          {DETAIL_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${study.id}-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`${study.id}-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  isSelected
                    ? 'bg-cyan-400/20 text-cyan-200 ring-1 ring-cyan-400/60'
                    : 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-cyan-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${study.id}-panel-${activeTab}`}
          aria-labelledby={`${study.id}-tab-${activeTab}`}
          className="mt-4 rounded-lg border border-slate-700/60 bg-slate-950/50 p-4"
        >
          <ul className="space-y-2.5 text-sm text-slate-200">
            {items.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <div className="space-y-20">
      <Reveal as="section" aria-labelledby="case-studies-heading">
        <h1 id="case-studies-heading" className="text-3xl font-extrabold text-cyan-300 sm:text-4xl">
          Engineering Case Studies
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
          In-depth breakdowns of flagship systems—covering architecture, security and data handling, and deliberate engineering trade-offs.
        </p>

        <div className="mt-8 space-y-8">
          {FLAGSHIP_CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="archive-heading">
        <div className="border-t border-slate-700/70 pt-12">
          <h2 id="archive-heading" className="text-2xl font-bold text-purple-300 sm:text-3xl">
            Archive &amp; Hackathons
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-300 sm:text-base">
            Earlier prototypes, developer tooling experiments, and beginner-focused hackathon initiatives separated from flagship case studies.
          </p>
        </div>

        <div className="mt-8 space-y-12">
          <div>
            <h3 className="text-lg font-bold text-cyan-200">Archived Projects &amp; Tools</h3>
            <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {ARCHIVE_PROJECTS.map((project) => (
                <article key={project.id} className="glass-panel flex flex-col justify-between rounded-xl p-5">
                  <div>
                    <div className="overflow-hidden rounded-lg border border-slate-700/70 bg-slate-950/60">
                      <img
                        src={getPublicAssetUrl(project.image)}
                        alt={project.alt}
                        width={project.width}
                        height={project.height}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                    <span className="mt-4 inline-block rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-0.5 text-xs font-medium text-purple-200">
                      {project.tag}
                    </span>
                    <h4 className="mt-2 text-lg font-bold text-white">{project.title}</h4>
                    <p className="mt-2 text-sm text-slate-300">{project.summary}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-700/60 pt-4">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300 transition-colors hover:text-purple-300"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-purple-200">Hackathon Experiences</h3>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {HACKATHONS.map((event) => (
                <article key={event.id} className="glass-panel flex flex-col justify-between rounded-xl p-6">
                  <div>
                    <div className="overflow-hidden rounded-lg border border-slate-700/70 bg-slate-950/60">
                      <img
                        src={getPublicAssetUrl(event.image)}
                        alt={event.alt}
                        width={event.width}
                        height={event.height}
                        loading="lazy"
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>{event.role}</span>
                    </div>
                    <h4 className="mt-2 text-xl font-bold text-white">{event.title}</h4>
                    <p className="mt-2 text-sm text-slate-300">{event.summary}</p>
                  </div>

                  <div className="mt-5 border-t border-slate-700/60 pt-4">
                    <a
                      href={event.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 transition-colors hover:text-cyan-300"
                    >
                      <span>View Devpost Event</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
