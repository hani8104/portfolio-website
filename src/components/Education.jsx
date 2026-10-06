import React from 'react';
import { motion as Motion } from 'framer-motion';
import { GraduationCap, Award, Sparkles, BookOpen } from 'lucide-react';
import TiltCard from './3d/TiltCard';

const educationData = [
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Amity University, Noida Online",
    date: "2024 – Present",
    badge: "In Progress",
    desc: "Studying programming, data structures, algorithms, and computer science fundamentals alongside my development projects."
  },
  {
    degree: "Full-Stack MERN Stack Certification",
    institution: "Tutedude Certification",
    date: "Certified 2024",
    badge: "Certification",
    desc: "Training in MongoDB, Express, React, and Node.js, including authentication, API development, and payment integration."
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
            <BookOpen size={12} className="text-cyan-400" />
            <span>EDUCATION & LEARNING</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">& certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-pblue via-pcyan to-ppurple rounded-full shadow-[0_0_15px_#06B6D4]"></div>
        </div>

        {/* 3D Education Cards */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {educationData.map((edu, index) => (
            <Motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <TiltCard maxTilt={8} glare={true} neonBorder={true} className="h-full">
                <div className="p-8 space-y-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500/20 to-cyan-400/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                        {index === 0 ? <GraduationCap size={24} /> : <Award size={24} />}
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                        {edu.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 leading-snug">{edu.degree}</h3>
                    <h4 className="text-indigo-300 text-sm font-semibold mb-3">{edu.institution}</h4>

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>DURATION / TIMELINE</span>
                    <span className="text-cyan-300 font-bold">{edu.date}</span>
                  </div>
                </div>
              </TiltCard>
            </Motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
