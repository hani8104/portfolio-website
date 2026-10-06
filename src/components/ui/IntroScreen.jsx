import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, MapPin, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/SoundManager';

const STACKS = [
  { title: 'Web applications', description: 'React · Node.js · Express · MongoDB', color: 'text-cyan-300' },
  { title: 'Mobile apps', description: 'Flutter · Dart · iOS & Android', color: 'text-indigo-300' },
  { title: 'Backend APIs', description: 'Node.js · Express · REST APIs', color: 'text-rose-300' },
];

const IntroScreen = ({ onComplete }) => {
  const dialogRef = useRef(null);
  const enterRef = useRef(null);
  const launchRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const [isLaunching, setIsLaunching] = useState(false);
  const [stackIndex, setStackIndex] = useState(0);

  const handleEnter = useCallback(() => {
    if (launchRef.current) return;
    launchRef.current = true;
    sounds.play('activate');
    setIsLaunching(true);
  }, []);

  useEffect(() => {
    enterRef.current?.focus({ preventScroll: true });
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleEnter();
      }
      if (event.key !== 'Tab') return;
      const buttons = dialogRef.current?.querySelectorAll('button');
      if (!buttons?.length) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleEnter]);

  useEffect(() => {
    if (reduceMotion || isLaunching) return;
    const timer = window.setInterval(() => {
      setStackIndex((previous) => (previous + 1) % STACKS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reduceMotion, isLaunching]);

  const stack = STACKS[stackIndex];

  return (
    <Motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-title"
      aria-describedby="intro-description"
      initial={{ opacity: 1 }}
      animate={isLaunching ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.35 }}
      onAnimationComplete={() => { if (launchRef.current) onComplete(); }}
      className="intro-screen fixed inset-0 z-[99999] overflow-y-auto bg-[#03060d] text-white"
    >
      <div className="intro-ambient pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-full max-w-[1600px] flex-col gap-4 px-5 py-6 sm:gap-8 sm:px-10 sm:py-8 md:px-14">
        <header className="flex shrink-0 items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.16em] text-slate-300">
            <Code2 size={19} className="text-cyan-400" aria-hidden="true" />
            <span>HANI<span className="text-cyan-400">.DEV</span></span>
          </div>
          <button
            type="button"
            onClick={handleEnter}
            className="shrink-0 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-white"
          >
            Skip intro ↗
          </button>
        </header>

        <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-7 py-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-8">
          <div className="order-2 flex min-w-0 flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:gap-6 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
            <Sparkles size={12} aria-hidden="true" />
            A little about me and my work
          </div>

          <div className="space-y-4">
            <h1 id="intro-title" className="text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
              Hani{' '}<span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-400 bg-clip-text text-transparent lg:block">Pathak</span>
            </h1>
            <p className="text-lg font-medium text-slate-200 sm:text-xl">Full Stack & Mobile App Developer</p>
            <p id="intro-description" className="mx-auto max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base lg:mx-0">
              From the first screen to the backend API, here's a look at what I build.
            </p>
          </div>

          <div className="flex min-h-[80px] w-full max-w-sm items-center justify-center rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3 lg:justify-start lg:px-5">
            {reduceMotion ? (
              <p className="font-mono text-sm text-cyan-300">MERN · Flutter</p>
            ) : (
              <AnimatePresence mode="wait">
                <Motion.div
                  key={stackIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-1.5"
                >
                  <p className={'font-mono text-xs font-bold uppercase tracking-widest ' + stack.color}>{stack.title}</p>
                  <p className="text-xs text-slate-400 sm:text-sm">{stack.description}</p>
                </Motion.div>
              </AnimatePresence>
            )}
          </div>

          <button
            ref={enterRef}
            type="button"
            onClick={handleEnter}
            className="group flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl border border-cyan-300/40 bg-gradient-to-r from-cyan-600 to-indigo-600 px-8 py-4 text-sm font-semibold text-white shadow-[0_0_35px_rgba(6,182,212,0.18)] transition-colors hover:from-cyan-500 hover:to-indigo-500"
          >
            Take a look
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </button>
          <p className="font-mono text-[10px] text-slate-500">Projects · Skills · Experience</p>
          </div>

          <figure className="intro-portrait order-1 relative mx-auto w-[min(76vw,300px)] lg:order-2 lg:w-full lg:max-w-[420px]">
            <div className="pointer-events-none absolute -inset-5 rounded-[3rem] bg-cyan-500/10 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-slate-950 p-1.5 shadow-[0_24px_80px_rgba(0,0,0,0.5)] lg:rounded-[2rem] lg:p-2">
              <img
                src="/profile%20(1).png"
                alt="Hani Pathak wearing a grey suit"
                width="1000"
                height="1500"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[1.15rem] object-cover object-[center_35%] lg:aspect-[3/4] lg:rounded-[1.5rem]"
              />
              <div className="pointer-events-none absolute inset-x-1.5 bottom-1.5 h-24 rounded-b-[1.15rem] bg-gradient-to-t from-[#03060d]/75 to-transparent lg:inset-x-2 lg:bottom-2 lg:rounded-b-[1.5rem]" aria-hidden="true" />
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200 lg:bottom-7 lg:left-7">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
                Developer · Jaipur
              </figcaption>
            </div>
          </figure>
        </div>

        <footer className="flex shrink-0 flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-wider text-slate-400 sm:flex-row">
          <span className="flex items-center gap-2"><MapPin size={12} aria-hidden="true" />Jaipur, India</span>
          <span>MERN · Flutter</span>
        </footer>
      </div>
    </Motion.div>
  );
};

export default IntroScreen;
