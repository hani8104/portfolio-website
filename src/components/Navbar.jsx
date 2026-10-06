import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Rocket, Zap, Globe, ArrowRight, Volume2, VolumeX, Search, Sparkles, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { sounds } from '../utils/SoundManager';

const navLinks = [
  { name: 'Home', to: 'home', icon: <Rocket size={14} /> },
  { name: 'About', to: 'about', icon: <Zap size={14} /> },
  { name: 'Skills', to: 'skills', icon: <Globe size={14} /> },
  { name: 'Projects', to: 'projects', icon: <Zap size={14} /> },
  { name: 'Sandbox', to: 'testbench', icon: <Terminal size={14} /> },
  { name: 'Experience', to: 'experience', icon: <Globe size={14} /> },
  { name: 'Contact', to: 'contact', icon: <Rocket size={14} /> },
];

const Navbar = ({ onOpenCommandPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isMuted, setIsMuted] = useState(sounds.isMuted());

  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const unsubscribe = sounds.subscribe((muted) => setIsMuted(muted));
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const handleNavClick = (to) => {
    sounds.play('click');
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(to);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setIsOpen(false);
  };

  const handleToggleSound = () => {
    const newMuted = sounds.toggleMute();
    setIsMuted(newMuted);
  };

  const NavItem = ({ link, mobile = false }) => {
    const baseStyles = mobile
      ? `group flex items-center justify-between py-3.5 px-5 rounded-2xl border transition-all duration-300 ${
          activeTab === link.to
          ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border-cyan-400/40 text-cyan-300 font-bold'
          : 'bg-white/5 border-transparent text-slate-400 hover:text-white'
        }`
      : `cursor-pointer px-3.5 py-2 text-xs uppercase tracking-[0.14em] font-mono font-bold transition-all duration-300 relative rounded-xl hover:text-white ${
          activeTab === link.to ? 'text-cyan-300' : 'text-slate-400'
        }`;

    if (isHomePage) {
      return (
        <ScrollLink
          to={link.to}
          spy={true}
          smooth={true}
          offset={-80}
          duration={500}
          onSetActive={() => setActiveTab(link.to)}
          onClick={() => {
            sounds.play('click');
            setIsOpen(false);
          }}
          onMouseEnter={() => sounds.play('hover')}
          className={baseStyles}
        >
          {mobile ? (
            <div className="flex items-center gap-3">
              <span className={`p-2 rounded-lg bg-white/5 transition-colors ${activeTab === link.to ? 'text-cyan-300' : 'text-slate-400 group-hover:text-white'}`}>
                {link.icon}
              </span>
              <span className="text-sm font-mono font-bold">{link.name}</span>
            </div>
          ) : (
            <span className="relative z-10">{link.name}</span>
          )}
          {mobile && <ArrowRight size={16} className={`transition-transform duration-300 ${activeTab === link.to ? 'translate-x-0' : '-translate-x-4 opacity-0'}`} />}
        </ScrollLink>
      );
    }

    return (
      <button
        onClick={() => handleNavClick(link.to)}
        className={baseStyles}
      >
        {mobile ? (
          <div className="flex items-center gap-3">
            <span className={`p-2 rounded-lg bg-white/5 transition-colors ${activeTab === link.to ? 'text-cyan-300' : 'text-slate-400 group-hover:text-white'}`}>
              {link.icon}
            </span>
            <span className="text-sm font-mono font-bold">{link.name}</span>
          </div>
        ) : (
          <span className="relative z-10">{link.name}</span>
        )}
      </button>
    );
  };

  return (
    <header className="fixed top-0 w-full z-[100] transition-all duration-500">
      {/* High-Intensity Laser Scroll Progress Beam */}
      <Motion.div
        className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-rose-500 z-[110] origin-left shadow-[0_0_15px_#06B6D4]"
        style={{ scaleX }}
      />

      <Motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full transition-all duration-500 ${
          isScrolled
          ? 'bg-black/90 backdrop-blur-2xl py-3 border-b border-white/10 shadow-2xl'
          : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">

          {/* Brand Logo */}
          <RouterLink
            to="/"
            onClick={() => sounds.play('click')}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <Motion.div
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.8 }}
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-rose-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]"
            >
              <span className="brand-monogram" aria-hidden="true">h.</span>
            </Motion.div>
            <div className="flex flex-col -gap-0.5">
              <span className="text-xl font-black tracking-tight text-white flex items-center gap-1 leading-none font-mono">
                HANI<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-rose-400">.DEV</span>
              </span>
              <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-cyan-400 font-bold leading-none mt-1">
                MERN • FLUTTER
              </span>
            </div>
          </RouterLink>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex gap-1 items-center bg-black/60 border border-white/10 p-1.5 rounded-2xl backdrop-blur-xl shadow-inner">
            {navLinks.map((link) => (
              <NavItem key={link.to} link={link} />
            ))}
          </nav>

          {/* Controls & CTA */}
          <div className="nav-controls hidden lg:flex items-center gap-3">

            {/* Spotlight Command Palette Trigger */}
            <button
              onClick={() => {
                sounds.play('click');
                if (onOpenCommandPalette) onOpenCommandPalette();
              }}
              title="Command Palette (Ctrl + K / ⌘K)"
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 transition-all flex items-center gap-2 font-mono text-xs cursor-pointer shadow-sm"
            >
              <Search size={14} className="text-cyan-400" />
              <span className="hidden xl:inline text-[11px] text-slate-400">Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-black/60 border border-white/15 text-[10px] text-cyan-300 font-bold">
                ⌘K
              </kbd>
            </button>

            {/* Sci-Fi Sound FX Toggle */}
            <button
              onClick={handleToggleSound}
              title={isMuted ? 'Unmute 3D Audio FX' : 'Mute 3D Audio FX'}
              className={`p-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                !isMuted
                  ? 'bg-cyan-500/10 border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {!isMuted ? <Volume2 size={15} /> : <VolumeX size={15} />}
              <span className="text-[10px] font-mono font-bold uppercase">
                {isMuted ? 'Sound off' : 'Sound on'}
              </span>
            </button>

            {/* Hire Me Action Button */}
            {isHomePage ? (
              <ScrollLink
                to="contact"
                smooth={true}
                offset={-80}
                duration={800}
                onClick={() => sounds.play('activate')}
                onMouseEnter={() => sounds.play('hover')}
                className="group relative px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer"
              >
                <span>Let's talk</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </ScrollLink>
            ) : (
              <button
                onClick={() => handleNavClick('contact')}
                className="group relative px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] cursor-pointer"
              >
                <span>Let's talk</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}

          </div>

          {/* Mobile Menu Trigger & Search */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => {
                sounds.play('click');
                if (onOpenCommandPalette) onOpenCommandPalette();
              }}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-400"
              title="Search"
            >
              <Search size={18} />
            </button>

            <button
              onClick={() => {
                sounds.play('click');
                setIsOpen(!isOpen);
              }}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </Motion.div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-black/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6 space-y-3"
          >
            {navLinks.map((link) => (
              <NavItem key={link.to} link={link} mobile={true} />
            ))}
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
