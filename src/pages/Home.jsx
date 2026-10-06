import { useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import ApiTestBench from '../components/ApiTestBench';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Contact from '../components/Contact';

const Home = ({ onOpenResume, focusOnMount }) => {
  useEffect(() => {
    const section = window.location.hash.slice(1);
    if (section) document.getElementById(section)?.scrollIntoView();
  }, []);

  return (
    <main className="portfolio-content">
      <Hero focusOnMount={focusOnMount} onOpenResume={onOpenResume} />
      <About onOpenResume={onOpenResume} />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <ApiTestBench />
      <Contact />
    </main>
  );
};

export default Home;
