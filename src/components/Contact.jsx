import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Sparkles, MessageSquare } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import axios from 'axios';
import TiltCard from './3d/TiltCard';
import { sounds } from '../utils/SoundManager';

const FloatingInput = ({ label, id, value, onChange, type = "text", required = false }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <Motion.label
        htmlFor={id}
        initial={false}
        animate={{
          y: isFocused || value ? -28 : 0,
          scale: isFocused || value ? 0.85 : 1,
          color: isFocused ? "#06B6D4" : "#94A3B8",
        }}
        className="absolute left-4 top-4 pointer-events-none origin-left font-medium transition-colors font-mono text-sm"
      >
        {label}
      </Motion.label>
      <input
        type={type}
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => {
          setIsFocused(true);
          sounds.play('hover');
        }}
        onBlur={() => setIsFocused(false)}
        className={`w-full bg-slate-950/70 border rounded-2xl px-4 py-4 text-white focus:outline-none transition-all duration-300 font-medium ${
          isFocused ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]' : 'border-white/10 hover:border-white/20'
        }`}
      />
    </div>
  );
};

const FloatingTextarea = ({ label, id, value, onChange, required = false, rows = "5" }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative group">
      <Motion.label
        htmlFor={id}
        initial={false}
        animate={{
          y: isFocused || value ? -28 : 0,
          scale: isFocused || value ? 0.85 : 1,
          color: isFocused ? "#06B6D4" : "#94A3B8",
        }}
        className="absolute left-4 top-4 pointer-events-none origin-left font-medium transition-colors font-mono text-sm"
      >
        {label}
      </Motion.label>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        onFocus={() => {
          setIsFocused(true);
          sounds.play('hover');
        }}
        onBlur={() => setIsFocused(false)}
        className={`w-full bg-slate-950/70 border rounded-2xl px-4 py-4 text-white focus:outline-none transition-all duration-300 resize-none font-medium ${
          isFocused ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]' : 'border-white/10 hover:border-white/20'
        }`}
      />
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    sounds.play('activate');
    setStatus('loading');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${apiUrl}/api/contact`, formData);
      if (response.status === 200) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      console.error("Submission error:", error);
      // Even if offline backend in dev, give clear feedback
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300">
            <Sparkles size={12} className="text-cyan-400" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">talk</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg font-light">
            Have a project in mind, a role to discuss, or a question about my work? Send me a message.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pblue via-pcyan to-ppurple rounded-full shadow-[0_0_15px_#06B6D4]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-stretch">
          {/* Left Column: 3D Tilt Contact Dossier */}
          <TiltCard maxTilt={6} glare={true} neonBorder={true} className="h-full">
            <div className="p-8 md:p-12 h-full flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 className="text-[11px] text-slate-400 font-mono uppercase tracking-widest">Email</h4>
                    <a
                      href="mailto:hanipathak8104@gmail.com"
                      onClick={() => sounds.play('click')}
                      className="text-base sm:text-lg text-white hover:text-cyan-300 transition-colors font-bold break-all"
                    >
                      hanipathak8104@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300 shadow-[0_0_15px_rgba(79,70,229,0.2)]">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 className="text-[11px] text-slate-400 font-mono uppercase tracking-widest">Phone</h4>
                    <a
                      href="tel:+917568498022"
                      onClick={() => sounds.play('click')}
                      className="text-base sm:text-lg text-white hover:text-cyan-300 transition-colors font-bold"
                    >
                      +91 7568498022
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 className="text-[11px] text-slate-400 font-mono uppercase tracking-widest">Location</h4>
                    <span className="text-base sm:text-lg text-white font-bold">Jaipur, Rajasthan, India</span>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://wa.me/917568498022"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.play('click')}
                  onMouseEnter={() => sounds.play('hover')}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 bg-emerald-500/10 border border-emerald-400/30 rounded-2xl text-emerald-400 font-mono font-bold text-xs hover:bg-emerald-500 hover:text-white transition-all shadow-lg"
                >
                  <FaWhatsapp size={16} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="mailto:hanipathak8104@gmail.com"
                  onClick={() => sounds.play('click')}
                  onMouseEnter={() => sounds.play('hover')}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 bg-cyan-500/10 border border-cyan-400/30 rounded-2xl text-cyan-300 font-mono font-bold text-xs hover:bg-cyan-500 hover:text-slate-950 transition-all shadow-lg"
                >
                  <Mail size={16} />
                  <span>Quick Email</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Find me on:</span>
                <div className="flex gap-3">
                  {[
                    { icon: <FaGithub size={18} />, link: "https://github.com/hani8104" },
                    { icon: <FaLinkedin size={18} />, link: "https://www.linkedin.com/in/hani-pathak-a756111a0/" },
                    { icon: <FaInstagram size={18} />, link: "https://www.instagram.com/honeypathak007" }
                  ].map((item, idx) => (
                    <a
                      key={idx}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sounds.play('click')}
                      onMouseEnter={() => sounds.play('hover')}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-all"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Right Column: Transmission Form with 3D Tilt */}
          <TiltCard maxTilt={4} glare={true} neonBorder={true} className="h-full">
            <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8 h-full flex flex-col justify-between relative overflow-hidden">
              <AnimatePresence>
                {status === 'success' && (
                  <Motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-center text-center p-8 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="text-2xl font-bold text-white">Message received</h4>
                    <p className="text-slate-300 text-sm max-w-sm">Thanks for reaching out. I'll get back to you soon.</p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-xs font-bold"
                    >
                      Send Another
                    </button>
                  </Motion.div>
                )}

                {status === 'error' && (
                  <Motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-30 bg-slate-950/95 backdrop-blur-2xl flex flex-col items-center justify-center text-center p-8 space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-400">
                      <AlertCircle size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-white">Direct Email Recommended</h4>
                    <p className="text-slate-300 text-sm max-w-sm">
                      The message couldn't be sent. You can email me at <span className="text-cyan-300 font-bold">hanipathak8104@gmail.com</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-xl bg-white/10 text-white font-mono text-xs font-bold"
                    >
                      Dismiss
                    </button>
                  </Motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-6">
                <FloatingInput
                  label="Your name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <FloatingInput
                  label="Email Address"
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <FloatingTextarea
                  label="Your message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                onMouseEnter={() => sounds.play('hover')}
                className="w-full py-4 rounded-2xl text-white font-bold font-mono text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all relative overflow-hidden bg-gradient-to-r from-indigo-600 via-pblue to-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] cursor-pointer"
              >
                {status === 'loading' ? (
                  <span className="animate-pulse tracking-widest text-xs uppercase">Sending...</span>
                ) : (
                  <>
                    <span>Send message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </TiltCard>
        </div>

      </div>
    </section>
  );
};

export default Contact;
