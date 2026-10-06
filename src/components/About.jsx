import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Layout, Server, Database, Globe, Eye, Download,
  Sparkles, Terminal, Shield, CheckCircle2, Smartphone, Cpu
} from 'lucide-react';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiFlutter } from 'react-icons/si';
import TiltCard from './3d/TiltCard';
import { sounds } from '../utils/SoundManager';

const StatItem = ({ count, label, subtitle }) => (
  <Motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -4, scale: 1.02 }}
    className="flex flex-col p-5 bg-neutral-950/80 backdrop-blur-xl border border-white/10 rounded-2xl flex-1 min-w-[140px] shadow-xl hover:border-cyan-400/40 transition-all"
  >
    <span className="text-3xl md:text-4xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-rose-400">
      {count}
    </span>
    <span className="text-xs uppercase tracking-wider text-slate-300 font-bold mt-1">
      {label}
    </span>
    {subtitle && (
      <span className="text-[10px] font-mono text-slate-500 mt-0.5">
        {subtitle}
      </span>
    )}
  </Motion.div>
);

const About = ({ onOpenResume }) => {
  return (
    <section id="about" className="py-28 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

          {/* Left Column: 3D Holographic Profile Display */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-2/5 flex justify-center relative perspective-1000"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 group">
              {/* Rotating Gradient Orbit */}
              <Motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-full p-[3px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-500 shadow-[0_0_50px_rgba(6,182,212,0.3)]"
              />

              {/* Profile Image Container */}
              <Motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute inset-[3px] rounded-full bg-black flex items-center justify-center p-3 overflow-hidden shadow-2xl"
              >
                <div className="w-full h-full rounded-full bg-neutral-950 flex items-center justify-center overflow-hidden relative">
                  <img
                    src="/profile.png"
                    alt="Hani Pathak"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-50"></div>
                </div>
              </Motion.div>

              {/* Floating 3D Tech Orbitals */}
              <Motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-3 -right-3 p-3.5 bg-black/90 backdrop-blur-xl border border-cyan-400/40 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.3)] text-cyan-400 z-20"
                title="Flutter"
              >
                <SiFlutter size={26} />
              </Motion.div>

              <Motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-6 -left-6 p-3.5 bg-black/90 backdrop-blur-xl border border-rose-500/40 rounded-2xl shadow-[0_0_20px_rgba(244,63,94,0.3)] text-rose-500 z-20"
                title="Node.js"
              >
                <FaNodeJs size={26} />
              </Motion.div>

              <Motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 right-10 p-3.5 bg-black/90 backdrop-blur-xl border border-blue-400/40 rounded-2xl shadow-[0_0_20px_rgba(96,165,250,0.3)] text-[#61DAFB] z-20"
                title="React"
              >
                <FaReact size={26} className="animate-[spin_6s_linear_infinite]" />
              </Motion.div>
            </div>
          </Motion.div>

          {/* Right Column: Bio Details */}
          <div className="about-bio lg:w-3/5 space-y-8">
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
                <Sparkles size={12} className="text-cyan-400" />
                <span>ABOUT ME</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                A little more <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-rose-400">about me</span>
              </h2>

              <h3 className="text-xl md:text-2xl font-semibold text-slate-300 font-mono">
                Based in Jaipur. Working across web and mobile.
              </h3>
            </Motion.div>

            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-base md:text-lg leading-relaxed font-normal"
            >
              I'm Hani, a developer based in Jaipur and a BCA student at Amity University Online. I've been working at <span className="text-cyan-300 font-semibold">Tech Acentria</span> since July, where my work includes VIVERA AI, a life management app, and manual testing. I work on both the interface and the backend: screens, forms, authentication, APIs, and databases. I use <span className="text-cyan-300 font-semibold">MERN</span> for web applications and <span className="text-cyan-300 font-semibold">Flutter</span> for mobile apps, with <span className="text-emerald-300 font-semibold">Node.js & Express</span> handling backend development.
            </Motion.p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-4 pt-2">
              <StatItem count="BCA" label="Currently studying" subtitle="Amity University Online" />
              <StatItem count="Jaipur" label="Based in India" subtitle="Rajasthan" />
              <StatItem count="Web + Mobile" label="Development focus" subtitle="MERN · Flutter" />
            </div>

            {/* Action Buttons */}
            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => {
                  sounds.play('click');
                  onOpenResume();
                }}
                onMouseEnter={() => sounds.play('hover')}
                className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 via-cyan-500 to-indigo-600 rounded-2xl text-white font-bold overflow-hidden shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] transition-all duration-300 flex items-center gap-3 justify-center"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <div className="relative z-10 flex items-center gap-2">
                  <Eye size={18} />
                  <span>View my resume</span>
                </div>
              </button>

              <a
                href="/Hani_Pathak_Resume.pdf"
                download="Hani_Pathak_Resume.pdf"
                onClick={() => sounds.play('click')}
                onMouseEnter={() => sounds.play('hover')}
                className="p-4 bg-neutral-950 hover:bg-neutral-900 rounded-2xl border border-white/10 hover:border-cyan-400/50 text-white transition-all backdrop-blur-xl flex items-center justify-center shadow-lg hover:shadow-[0_0_20px_rgba(6,182,212,0.25)]"
                title="Download Resume"
              >
                <Download size={20} className="text-cyan-400" />
              </a>
            </Motion.div>
          </div>
        </div>

        {/* Bottom Section: 3D Core Competencies */}
        <div className="mt-24">
          <div className="text-center mb-10">
            <h4 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-slate-400">
              WHAT I WORK WITH
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Smartphone, title: "Mobile Engineering", label: "Flutter, Dart, iOS & Android", color: "text-cyan-400" },
              { icon: Server, title: "Backend Development", label: "Node.js, Express, REST APIs", color: "text-emerald-400" },
              { icon: Layout, title: "Web Interfaces", label: "React, Next.js, Three.js", color: "text-blue-400" },
              { icon: Database, title: "Databases & Cloud", label: "MongoDB Atlas, PostgreSQL, Firebase", color: "text-emerald-400" },
              { icon: CheckCircle2, title: "Manual Testing", label: "Web & mobile apps, forms and user flows", color: "text-purple-400" },
            ].map((card, idx) => (
              <TiltCard key={idx} maxTilt={10} glare={true} neonBorder={true}>
                <div className="p-6 flex flex-col items-center text-center space-y-3">
                  <div className={`p-3.5 rounded-2xl bg-neutral-950 border border-white/10 ${card.color} shadow-lg`}>
                    <card.icon size={28} />
                  </div>
                  <h4 className="font-bold text-white text-lg">{card.title}</h4>
                  <span className="text-xs font-mono text-slate-400">{card.label}</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
