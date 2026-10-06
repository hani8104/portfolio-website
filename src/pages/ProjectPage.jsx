import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import {
  ArrowLeft,
  Globe,
  ChevronRight,
  Code2,
  Rocket,
  Lightbulb,
  Layers,
  Zap,
  Users,
  Cpu,
  ArrowUpRight,
  Sparkles,
  Terminal,
  CheckCircle2
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/projectsData.jsx';
import TiltCard from '../components/3d/TiltCard';
import { sounds } from '../utils/SoundManager';

const ProjectPage = () => {
  const { id } = useParams();
  const project = projectsData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-transparent text-white p-6">
        <h2 className="text-3xl font-bold mb-4 font-mono">Project not found</h2>
        <Link
          to="/"
          onClick={() => sounds.play('click')}
          className="text-cyan-400 flex items-center gap-2 hover:underline font-mono text-sm"
        >
          <ArrowLeft size={18} />
          <span>Back to portfolio</span>
        </Link>
      </div>
    );
  }

  return (
    <Motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-transparent text-white selection:bg-cyan-500/30 selection:text-cyan-300 relative"
    >
      <div className="relative z-10">

        {/* Navigation Header */}
        <header className="sticky top-0 z-50 backdrop-blur-2xl border-b border-white/10 bg-black/80">
          <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <Link
              to="/"
              onClick={() => sounds.play('click')}
              className="group flex items-center gap-3 text-slate-400 hover:text-cyan-300 transition-colors"
            >
              <div className="p-2 rounded-xl group-hover:bg-cyan-500/10 border border-transparent group-hover:border-cyan-400/30 transition-all">
                <ArrowLeft size={20} />
              </div>
              <span className="font-mono text-sm font-bold tracking-tight">Back to projects</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
              <span>PROJECTS</span>
              <ChevronRight size={14} className="text-cyan-400" />
              <span className="text-cyan-300">{project.title}</span>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-12 lg:py-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-stretch">

            {/* Left Column: Visual Showcase Frame */}
            <Motion.div
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="w-full lg:w-1/2 static lg:sticky lg:top-32 h-fit space-y-8"
            >
              <TiltCard maxTilt={6} glare={true} neonBorder={true} className="w-full">
                <div className="p-4 sm:p-6 space-y-4">
                  {/* Browser Bar */}
                  <div className="h-7 px-3 bg-neutral-950 rounded-xl border border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 truncate max-w-[220px]">
                      {project.liveLink && project.liveLink !== '#' ? project.liveLink : 'Project preview'}
                    </span>
                    <div className="w-4" />
                  </div>

                  {/* Main Preview Image */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-950 border border-white/10 group">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider ${
                        project.status === 'Live' ? 'bg-emerald-500 text-white' : 'bg-cyan-500 text-black'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                {project.liveLink && project.liveLink !== "#" && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.play('click')}
                    onMouseEnter={() => sounds.play('hover')}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600 rounded-2xl text-white font-mono text-xs font-bold uppercase tracking-wider hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transform hover:-translate-y-1 transition-all text-center cursor-pointer"
                  >
                    <Globe size={18} className="shrink-0" />
                    <span>{project.liveLinkLabel || "Visit website"}</span>
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.play('click')}
                    onMouseEnter={() => sounds.play('hover')}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-black/80 text-white border border-white/15 hover:border-cyan-400/50 rounded-2xl font-mono text-xs font-bold uppercase tracking-wider transform hover:-translate-y-1 transition-all text-center cursor-pointer shadow-xl"
                  >
                    <FaGithub size={18} className="shrink-0" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>
            </Motion.div>

            {/* Right Column: Narrative & Technical Blueprint */}
            <Motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2 space-y-12"
            >
              {/* Header Title */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
                  <Sparkles size={12} className="text-cyan-400" />
                  <span>{project.workType === 'testing' ? 'MANUAL TESTING WORK' : 'PROJECT OVERVIEW'}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight text-white font-mono">
                  {project.title}
                </h1>

                <p className="text-lg text-slate-300 font-light leading-relaxed">
                  {project.shortDescription}
                </p>
              </div>

              {/* Project Deep Overview */}
              <TiltCard maxTilt={4} glare={true} neonBorder={true}>
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
                    <Terminal size={16} />
                    <span>About the project</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base">
                    {project.fullDescription}
                  </p>
                </div>
              </TiltCard>

              {/* Metrics HUD */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(project.stats || []).map((stat, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-black/80 border border-white/10 backdrop-blur-xl shadow-xl">
                    <div className="mb-2">
                      {stat.icon || <Zap size={18} className="text-cyan-400" />}
                    </div>
                    <p className="text-2xl font-black font-mono text-white">{stat.value}</p>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Technical Challenges */}
              {project.challenges && (
                <TiltCard maxTilt={4} glare={true} neonBorder={true}>
                  <div className="p-8 space-y-3">
                    <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-widest">
                      <Lightbulb size={16} />
                      <span>What I worked through</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed italic text-sm md:text-base">
                      "{project.challenges}"
                    </p>
                  </div>
                </TiltCard>
              )}

              {/* Core Features */}
              {project.coreFeatures && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
                    <Rocket size={16} />
                    <span>Core Functional Modules</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.coreFeatures.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-black/70 border border-white/10 backdrop-blur-xl">
                        <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                        <span className="text-slate-300 text-xs font-mono">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Chips */}
              {project.techStack?.length > 0 && <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold uppercase tracking-widest">
                  <Code2 size={16} />
                  <span>{project.workType === 'testing' ? 'Testing focus' : 'Technologies'}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {project.techStack?.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 text-xs font-mono font-bold text-cyan-300 bg-black/80 border border-cyan-400/30 rounded-xl backdrop-blur-xl shadow-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>}

            </Motion.div>
          </div>
        </main>
      </div>
    </Motion.div>
  );
};

export default ProjectPage;
