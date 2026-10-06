import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Zap,
  Rocket,
  Users,
  ExternalLink,
  Sparkles,
  Layers,
  Smartphone,
  Server,
  Eye,
  X,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/projectsData.jsx';
import TiltCard from './3d/TiltCard';
import { sounds } from '../utils/SoundManager';

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [quickViewProject, setQuickViewProject] = useState(null);

  const filteredProjects = projectsData.filter((p) => {
    if (filter === 'flutter') return p.stackCategory === 'flutter';
    if (filter === 'mern') return p.stackCategory === 'mern';
    if (filter === 'testing') return p.workType === 'testing';
    if (filter === 'live') return p.status === 'Live';
    return true;
  });

  return (
    <section id="projects" className="py-28 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
            <Sparkles size={12} className="text-cyan-400" />
            <span>SELECTED WORK</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-sans">
            Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-rose-400">testing work</span>
          </h2>
          <p className="text-slate-400 text-base max-w-2xl font-light">
            Development projects and manual testing work, including my current work at Tech Acentria.
          </p>

          {/* Multi-Stack Filter Pills */}
          <div className="flex flex-wrap justify-center items-center gap-2 p-1.5 rounded-2xl bg-neutral-950/80 border border-white/10 backdrop-blur-xl mt-4">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'flutter', label: 'Flutter Mobile' },
              { id: 'mern', label: 'MERN Full Stack' },
              { id: 'testing', label: 'Manual Testing' },
              { id: 'live', label: 'Live Websites' },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => {
                  setFilter(btn.id);
                  sounds.play('click');
                }}
                onMouseEnter={() => sounds.play('hover')}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  filter === btn.id
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <Motion.div
          layout
          className="project-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          data-count={filteredProjects.length}
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <Motion.div
                key={project.id}
                className={'project-card' + (filter === 'all' && idx === 0 ? ' project-featured' : '')}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <TiltCard maxTilt={8} glare={true} neonBorder={true} className="h-full">
                  <div className="project-surface flex flex-col h-full bg-neutral-950/80 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/10 group">

                    {/* Image Preview Container */}
                    <div className="relative aspect-video overflow-hidden bg-black">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider ${
                          project.status === 'Live' ? 'bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-cyan-500 text-black'
                        }`}>
                          {project.status}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-black/80 border border-white/15 text-slate-300 backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      {/* Quick Specs HUD Trigger */}
                      <button
                        onClick={() => {
                          sounds.play('click');
                          setQuickViewProject(project);
                        }}
                        className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/80 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all text-xs font-mono font-bold flex items-center gap-1.5 backdrop-blur-md cursor-pointer"
                        title="Quick Specs Preview"
                      >
                        <Eye size={13} />
                        <span>Quick Specs</span>
                      </button>
                    </div>

                    {/* Content Body */}
                    <div className="project-body p-6 flex flex-col flex-1 justify-between space-y-5">
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold font-sans text-white group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                          {project.shortDescription}
                        </p>
                      </div>

                      {/* Tech Chips */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300 font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 4 && (
                            <span className="px-2 py-1 rounded-lg bg-white/5 text-[10px] font-mono text-slate-500">
                              +{project.techStack.length - 4}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center justify-between pt-2 border-t border-white/10">
                          <Link
                            to={`/project/${project.id}`}
                            onClick={() => sounds.play('click')}
                            className="text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group/link"
                          >
                            <span>About this project</span>
                            <ChevronRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {project.githubLink && (
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => sounds.play('click')}
                                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                                title="Repository"
                              >
                                <FaGithub size={15} />
                              </a>
                            )}
                            {project.liveLink && project.liveLink !== '#' && (
                              <a
                                href={project.liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => sounds.play('click')}
                                className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all"
                                title="Live Demo"
                              >
                                <ExternalLink size={15} />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                </TiltCard>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>

      </div>

      {/* Quick Specs Blueprint Modal */}
      <AnimatePresence>
        {quickViewProject && (
          <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
            <Motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <Motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative w-full max-w-xl bg-neutral-950 border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(6,182,212,0.3)] z-10 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">QUICK BLUEPRINT SPECS</span>
                  <h3 className="text-2xl font-bold text-white font-sans">{quickViewProject.title}</h3>
                </div>
                <button
                  onClick={() => setQuickViewProject(null)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed">
                {quickViewProject.fullDescription}
              </p>

              {/* Stats Row */}
              {quickViewProject.stats && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {quickViewProject.stats.map((s, i) => (
                    <div key={i} className="p-3 rounded-xl bg-black border border-white/10 text-center">
                      <div className="text-lg font-mono font-black text-cyan-300">{s.value}</div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tech Stack Chips */}
              {quickViewProject.techStack.length > 0 && <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 font-bold uppercase">{quickViewProject.workType === 'testing' ? 'Testing focus:' : 'Tech stack:'}</span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProject.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-cyan-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <Link
                  to={`/project/${quickViewProject.id}`}
                  onClick={() => setQuickViewProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-mono text-xs font-bold uppercase tracking-wider"
                >
                  View Full Case Study ↗
                </Link>

                {quickViewProject.liveLink && quickViewProject.liveLink !== '#' && (
                  <a
                    href={quickViewProject.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-white"
                  >
                    <span>Visit website</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </Motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
