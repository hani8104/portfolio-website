import { lazy, Suspense, useCallback, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CustomCursor from './components/ui/CustomCursor';
import IntroScreen from './components/ui/IntroScreen';
import CommandPalette from './components/ui/CommandPalette';
import { AnimatePresence, MotionConfig } from 'framer-motion';

const Home = lazy(() => import('./pages/Home'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const ThreeBackground = lazy(() => import('./components/3d/ThreeBackground'));
const INTRO_SESSION_KEY = 'hani-portfolio-intro-seen';

const shouldShowIntro = () => {
  if (window.location.pathname !== '/' || window.location.hash) return false;
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
};

// ScrollToTop component to reset scroll on route change
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(shouldShowIntro);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [focusHero, setFocusHero] = useState(false);

  const completeIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // The portfolio remains accessible when browser storage is unavailable.
    }
    setFocusHero(true);
    setShowIntro(false);
  }, []);

  useEffect(() => {
    const handleToggle = () => setIsCmdOpen((prev) => !prev);
    window.addEventListener('toggle-command-palette', handleToggle);
    return () => window.removeEventListener('toggle-command-palette', handleToggle);
  }, []);

  // Prevent body scroll when modal or intro or command palette is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isResumeOpen || showIntro || isCmdOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isResumeOpen, showIntro, isCmdOpen]);

  return (
    <MotionConfig reducedMotion="user">
    <Router>
      <ScrollToTop />

      {/* 3D Hyperspace Warp Cinematic Intro Screen */}
      <AnimatePresence mode="wait">
        {showIntro && (
          <IntroScreen onComplete={completeIntro} />
        )}
      </AnimatePresence>

      {!showIntro && <>
      {/* Global Spotlight Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Interactive Cyber Neon Cursor */}
      <CustomCursor />

      {/* Global 3D Starfield + Meteors + Full-Screen Looping Code Rain (All Pages) */}
      <Suspense fallback={null}><ThreeBackground /></Suspense>

      <div className="text-white min-h-screen relative font-sans selection:bg-cyan-500/30 selection:text-cyan-300 bg-transparent">
        <Navbar onOpenCommandPalette={() => setIsCmdOpen(true)} />

        <Suspense fallback={<div role="status" className="flex min-h-screen items-center justify-center text-slate-400">Opening portfolio…</div>}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home focusOnMount={focusHero} onOpenResume={() => setIsResumeOpen(true)} />} />
            <Route path="/project/:id" element={<ProjectPage />} />
          </Routes>
        </AnimatePresence>
        </Suspense>

        <Footer />

        {/* Resume Modal */}
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      </div>
      </>}
    </Router>
    </MotionConfig>
  );
}

export default App;
