import React, { useCallback, useState, useEffect, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FolderGit2,
  Cpu,
  FileText,
  Mail,
  Phone,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Code2,
  Compass
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { scroller } from 'react-scroll';
import { sounds } from '../../utils/SoundManager';
import { projectsData } from '../../data/projectsData.jsx';

const CommandPalette = ({ isOpen, onClose, onOpenResume }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const closePalette = useCallback(() => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Global key listener for Ctrl+K / Cmd+K and Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) closePalette();
        else {
          sounds.play('click');
          // Trigger open via custom event or prop
          window.dispatchEvent(new CustomEvent('toggle-command-palette'));
        }
      }
      if (e.key === 'Escape' && isOpen) {
        closePalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closePalette]);

  // Command items definitions
  const allItems = [
    // 1. Navigation Actions
    { id: 'nav-home', title: 'Home', category: 'Navigation', icon: Compass, action: () => scrollToSection('home') },
    { id: 'nav-about', title: 'About me', category: 'Navigation', icon: Terminal, action: () => scrollToSection('about') },
    { id: 'nav-skills', title: 'Skills & tools', category: 'Navigation', icon: Cpu, action: () => scrollToSection('skills') },
    { id: 'nav-projects', title: 'My projects', category: 'Navigation', icon: FolderGit2, action: () => scrollToSection('projects') },
    { id: 'nav-testbench', title: 'API response demo', category: 'Navigation', icon: Code2, action: () => scrollToSection('testbench') },
    { id: 'nav-experience', title: 'Professional Work Experience', category: 'Navigation', icon: Sparkles, action: () => scrollToSection('experience') },
    { id: 'nav-contact', title: 'Get in touch', category: 'Navigation', icon: Mail, action: () => scrollToSection('contact') },

    // 2. Direct Projects
    ...projectsData.map((p) => ({
      id: `proj-${p.id}`,
      title: `${p.title} (${p.category})`,
      category: 'Projects',
      icon: FolderGit2,
      action: () => {
        closePalette();
        navigate(`/project/${p.id}`);
      }
    })),

    // 3. Quick System Actions
    { id: 'act-resume', title: 'View my resume (PDF)', category: 'Actions', icon: FileText, action: () => { closePalette(); onOpenResume(); } },
    { id: 'act-email', title: 'Copy Direct Email (hanipathak8104@gmail.com)', category: 'Actions', icon: Mail, action: () => copyEmail() },
    { id: 'act-whatsapp', title: 'Chat on WhatsApp', category: 'Actions', icon: Phone, action: () => window.open('https://wa.me/917568498022', '_blank') },
    { id: 'act-github', title: 'Open GitHub Profile (hani8104)', category: 'Actions', icon: ExternalLink, action: () => window.open('https://github.com/hani8104', '_blank') },
    { id: 'act-sound', title: 'Toggle sound effects', category: 'Actions', icon: Volume2, action: () => sounds.toggleMute() },
  ];

  const scrollToSection = (sectionId) => {
    closePalette();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        scroller.scrollTo(sectionId, { smooth: true, duration: 800, offset: -80 });
      }, 100);
    } else {
      scroller.scrollTo(sectionId, { smooth: true, duration: 800, offset: -80 });
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('hanipathak8104@gmail.com');
    sounds.play('activate');
    closePalette();
  };

  // Filtered items
  const filtered = allItems.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard navigation
  const handleInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < filtered.length - 1 ? prev + 1 : 0));
      sounds.play('hover');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filtered.length - 1));
      sounds.play('hover');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        sounds.play('click');
        filtered[selectedIndex].action();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999999] flex items-start justify-center pt-24 sm:pt-32 px-4 pointer-events-auto">
          {/* Backdrop Blur */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePalette}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Floating Command Center Modal */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-neutral-950 border border-cyan-500/40 rounded-3xl shadow-[0_0_60px_rgba(6,182,212,0.3)] overflow-hidden z-10 flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 bg-black/50">
              <Search size={18} className="text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search projects, skills, commands, or resume... (Type or use ↑↓)"
                className="w-full bg-transparent font-mono text-sm text-white placeholder:text-slate-500 outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-md text-slate-400 hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400">
                ESC to close
              </span>
            </div>

            {/* Results List */}
            <div className="max-h-96 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-slate-500 font-mono text-xs">
                  No results for "{query}". Try searching "Flutter", "MERN", or "Projects".
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        sounds.play('click');
                        item.action();
                      }}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/40 text-white'
                          : 'hover:bg-white/5 text-slate-300 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isSelected ? 'bg-cyan-500/20 text-cyan-300' : 'bg-white/5 text-slate-400'}`}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-mono font-semibold">{item.title}</div>
                          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{item.category}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {isSelected && (
                          <span className="text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                            <span>Execute</span>
                            <ArrowRight size={12} />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Telemetry Strip */}
            <div className="px-6 py-2.5 bg-black border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>Navigate: <kbd className="text-cyan-400 font-bold">↑</kbd> <kbd className="text-cyan-400 font-bold">↓</kbd></span>
                <span>Select: <kbd className="text-cyan-400 font-bold">↵ Enter</kbd></span>
              </div>
              <span>Quick search</span>
            </div>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
