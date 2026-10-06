import { useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, Download } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const { pathname } = useLocation();
  const sectionHref = (section) => pathname === '/' ? '#' + section : '/#' + section;

  return (
    <footer id="footer" className="portfolio-footer relative isolate overflow-hidden border-t border-white/10 bg-[#060a10] text-slate-400">
      <div aria-hidden="true" className="footer-ambient pointer-events-none absolute inset-0" />
      <div className="footer-signature-wrap pointer-events-none absolute inset-0 select-none overflow-hidden" aria-hidden="true">
        <svg className="footer-signature hidden h-full w-full sm:block" viewBox="0 0 1440 440" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="footer-name-desktop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b6e2e9" stopOpacity="0.06" />
              <stop offset="55%" stopColor="#8bbbc7" stopOpacity="0.13" />
              <stop offset="100%" stopColor="#8bbbc7" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <text x="-4" y="438" fontSize="595" textLength="1448" lengthAdjust="spacingAndGlyphs" fill="url(#footer-name-desktop)">HANI PATHAK</text>
        </svg>
        <svg className="footer-signature h-full w-full sm:hidden" viewBox="0 0 375 800" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="footer-name-mobile" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b6e2e9" stopOpacity="0.055" />
              <stop offset="60%" stopColor="#8bbbc7" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#8bbbc7" stopOpacity="0.24" />
            </linearGradient>
          </defs>
          <g fill="url(#footer-name-mobile)">
            <text x="-2" y="386" fontSize="510" textLength="379" lengthAdjust="spacingAndGlyphs">HANI</text>
            <text x="-2" y="797" fontSize="540" textLength="379" lengthAdjust="spacingAndGlyphs">PATHAK</text>
          </g>
        </svg>
      </div>
      <div className="container relative z-10 mx-auto px-6 pt-12 md:px-12 md:pt-16">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">Hani Pathak<span className="text-cyan-300">.</span></span>
          <span className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open for projects
          </span>
        </div>

        <div className="grid gap-10 pb-8 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_1fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href={sectionHref('contact')} className="group inline-flex items-center gap-6">
              <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
                Have an idea?<br /><span className="text-slate-500">Let's talk.</span>
              </h2>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cyan-200/30 bg-cyan-200/5 text-cyan-200 transition-all duration-300 group-hover:rotate-45 group-hover:bg-cyan-200 group-hover:text-[#060a10]">
                <ArrowUpRight size={26} aria-hidden="true" />
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">Web, mobile, and the code behind them.<br />Based in Jaipur, India.</p>
            <div className="mt-6 flex flex-wrap gap-5">
              {[
                { icon: FaGithub, label: 'GitHub', url: 'https://github.com/hani8104' },
                { icon: FaLinkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/hani-pathak-a756111a0/' },
                { icon: FaInstagram, label: 'Instagram', url: 'https://www.instagram.com/honeypathak007' },
              ].map(({ icon: Icon, label, url }) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs transition-colors hover:text-cyan-200">
                  <Icon size={15} aria-hidden="true" />{label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Explore</p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1 lg:grid-cols-2">
              {['About', 'Skills', 'Projects', 'Education', 'Experience', 'Contact'].map((section) => (
                <a key={section} href={sectionHref(section.toLowerCase())} className="text-slate-300 transition-colors hover:text-cyan-200">{section}</a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Say hello</p>
            <a href="mailto:hanipathak8104@gmail.com" className="group inline-flex max-w-full items-start gap-2 text-sm text-slate-200 transition-colors hover:text-cyan-200">
              <span className="break-all">hanipathak8104@gmail.com</span>
              <ArrowUpRight size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-slate-500">Jaipur, Rajasthan · India</p>
            <a href="/Hani_Pathak_Resume.pdf" download className="mt-6 inline-flex items-center gap-2 border-b border-white/15 pb-2 text-xs text-slate-300 transition-colors hover:border-cyan-200/50 hover:text-cyan-200">
              <Download size={14} aria-hidden="true" />Download my resume
            </a>
          </div>
        </div>
      </div>

      <div className="container relative z-10 mx-auto mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 pb-7 pt-5 text-[11px] md:px-12 md:mt-16">
        <p>© {new Date().getFullYear()} Hani Pathak</p>
        <a href={sectionHref('home')} className="flex items-center gap-2 text-slate-400 transition-colors hover:text-cyan-200">Back to top<ArrowUp size={13} aria-hidden="true" /></a>
      </div>
    </footer>
  );
};

export default Footer;
