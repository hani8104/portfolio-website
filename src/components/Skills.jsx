import { lazy, Suspense, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { CheckCheck, Database, GitBranch, Globe, Layout, Orbit, Server, Smartphone } from 'lucide-react';

const SkillSphere3D = lazy(() => import('./3d/SkillSphere3D'));

const TOOLKIT = [
  {
    title: 'Web interfaces',
    icon: Layout,
    tools: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    context: 'Components, forms, navigation, and responsive layouts.',
    accent: 'text-cyan-300'
  },
  {
    title: 'Node.js & APIs',
    icon: Server,
    tools: ['Node.js', 'Express', 'REST APIs', 'JWT'],
    context: 'Routes, authentication, and the data behind the interface.',
    accent: 'text-emerald-300'
  },
  {
    title: 'Mobile apps',
    icon: Smartphone,
    tools: ['Flutter', 'Dart', 'BLoC', 'Provider'],
    context: 'Mobile screens, app state, and API integration.',
    accent: 'text-blue-300'
  },
  {
    title: 'Data & storage',
    icon: Database,
    tools: ['MongoDB', 'PostgreSQL', 'Firebase', 'SQLite'],
    context: 'Application data, queries, and local storage.',
    accent: 'text-indigo-300'
  },
  {
    title: 'Development tools',
    icon: GitBranch,
    tools: ['Git', 'GitHub', 'Docker', 'Framer Motion', 'Three.js'],
    context: 'Version control, development environments, and interactive UI.',
    accent: 'text-amber-300'
  },
  {
    title: 'Manual testing',
    icon: CheckCheck,
    tools: ['Web testing', 'App testing', 'Responsive UI', 'Regression checks'],
    context: 'Checking forms, navigation, and user flows across web and mobile apps.',
    accent: 'text-purple-300'
  }
];

const Skills = () => {
  const [view, setView] = useState('overview');

  return (
    <section id="skills" className="relative py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/5 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cyan-300">My toolkit</span>
          <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Tools I <span className="bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent">work with</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-400">The languages, frameworks, and tools I use across web, mobile, and backend projects.</p>
          <div role="group" aria-label="Skills view" className="flex gap-1 rounded-xl border border-white/10 bg-black/60 p-1">
            {[
              { id: 'overview', label: 'Overview', icon: Globe },
              { id: '3d', label: 'Explore in 3D', icon: Orbit }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={'flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs transition-colors ' + (view === id ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-500 hover:text-white')}
              >
                <Icon size={14} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>

        {view === 'overview' ? (
          <div className="toolkit-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLKIT.map(({ title, icon: Icon, tools, context, accent }, index) => (
              <Motion.div
                key={title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="toolkit-card rounded-2xl border border-white/10 bg-[#080d16]/85 p-6 transition-colors hover:border-white/20"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Icon size={21} className={accent} aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-slate-400">{context}</p>
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => <span key={tool} className="rounded-lg border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-slate-300">{tool}</span>)}
                </div>
              </Motion.div>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-5xl">
            <Suspense fallback={<div role="status" className="flex h-[540px] items-center justify-center rounded-2xl border border-white/10 text-slate-400">Opening the 3D view…</div>}>
              <SkillSphere3D />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
