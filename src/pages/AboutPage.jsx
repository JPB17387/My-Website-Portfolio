import { Compass, Layers, Shield, Sparkles } from 'lucide-react';
import Reveal from '../components/Reveal';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <Reveal as="section" aria-labelledby="about-heading">
        <h1 id="about-heading" className="text-3xl font-extrabold text-cyan-300 sm:text-4xl">
          About Me
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Developer and technical support specialist focused on practical software, clean operational workflows, and dependable delivery.
        </p>

        <div className="glass-panel mt-6 space-y-4 rounded-xl p-6 text-slate-200 sm:p-8">
          <p>
            I am Jhon Paul Baonil, a full-stack web developer, systems builder, and virtual assistant focused on helping institutions, small businesses, and founders turn messy manual workflows into structured digital tools.
          </p>
          <p>
            My engineering work spans institutional web portals built with React, Vite, Tailwind CSS, Node.js, Express, and MySQL—including dynamic form schemas, ExcelJS reporting, security hardening, and decoupled Ollama + ChromaDB RAG assistants—alongside local-first SQLite analytics apps, real-time Python/OpenCV computer vision pipelines, and desktop GUI software.
          </p>
          <p>
            Through hands-on work immersion, organizing beginner-focused hackathons, and supporting technical operations, I developed strong attention to detail in coding, documentation, data organization, and non-voice administrative execution. I value clear communication, maintainable architecture, and solutions that remain reliable after handoff.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="text-2xl font-bold text-cyan-300 sm:text-3xl">
          Core Capabilities
        </h2>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Technical stack and operational disciplines applied across production systems and client support.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icons = [Layers, Sparkles, Shield];
            const Icon = Icons[idx % Icons.length];
            return (
              <article key={group.title} className="glass-panel flex flex-col justify-between rounded-xl p-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-50">{group.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{group.description}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-600/50 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-purple-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Reveal>

      <Reveal as="section" aria-labelledby="vision-heading">
        <div className="glass-panel rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Compass className="h-6 w-6 text-purple-300" aria-hidden="true" />
            <h2 id="vision-heading" className="text-2xl font-bold text-purple-300">
              Engineering Direction
            </h2>
          </div>
          <div className="mt-4 space-y-4 text-slate-200">
            <p>
              My focus is on building dependable software that respects real-world constraints—whether that means running smoothly on modest hardware, securing institutional student records, or letting non-technical staff export clean reports in a single click.
            </p>
            <p>
              Alongside engineering, I continue growing community initiatives like CodeSprout to help new builders ship their first practical applications with confidence.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
