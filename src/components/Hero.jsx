import { useEffect, useRef } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Download, Eye } from 'lucide-react';
import { Link } from 'react-scroll';
import HeroCodeTerminal from './3d/HeroCodeTerminal';
import { sounds } from '../utils/SoundManager';

const Hero = ({ onOpenResume, focusOnMount }) => {
  const headingRef = useRef(null);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus({ preventScroll: true });
  }, [focusOnMount]);

  return (
    <section id="home" className="hero-clean relative">
      <div className="hero-layout container mx-auto">
        <Motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="hero-copy"
        >
          <p className="hero-eyebrow">Developer · Jaipur, India</p>
          <h1 ref={headingRef} tabIndex={-1} className="hero-name focus:outline-none">
            Hani <span>Pathak</span>
          </h1>
          <h2 className="hero-role">Full Stack & Mobile App Developer</h2>
          <p className="hero-description">
            I build web and mobile apps with MERN and Flutter, and test the flows that people use every day.
          </p>
          <p className="hero-workplace">Currently at <strong>Tech Acentria</strong></p>
          <div className="hero-actions">
            <Link
              to="projects"
              smooth={true}
              offset={-100}
              duration={600}
              onClick={() => sounds.play('click')}
              className="hero-primary cursor-pointer"
            >
              Explore Projects <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => { sounds.play('click'); onOpenResume(); }}
              className="hero-secondary"
            >
              <Eye size={16} aria-hidden="true" /> View Resume
            </button>
            <a
              href="/Hani_Pathak_Resume.pdf"
              download="Hani_Pathak_Resume.pdf"
              title="Download Resume"
              aria-label="Download Resume"
              className="hero-download"
            >
              <Download size={18} aria-hidden="true" />
            </a>
          </div>
        </Motion.div>
        <Motion.figure
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hero-portrait"
        >
          <img
            src="/profile%20(1).png"
            alt="Hani Pathak wearing a grey suit"
            width="1000"
            height="1500"
            fetchPriority="high"
          />
        </Motion.figure>
      </div>
      <div className="hero-code container mx-auto">
        <HeroCodeTerminal />
      </div>
    </section>
  );
};

export default Hero;
