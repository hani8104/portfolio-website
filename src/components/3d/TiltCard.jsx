import React, { useRef, useState } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { sounds } from '../../utils/SoundManager';

const TiltCard = ({
  children,
  className = '',
  maxTilt = 10,
  perspective = 1000,
  glare = true,
  neonBorder = true,
  onClick = null,
}) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse normalized coords (-0.5 to 0.5)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Pixel coordinates inside element for glare
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 260 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  // UNCONDITIONAL hook call at top level (Fixes React Hook Order Error)
  const glareBackground = useTransform(
    [glareX, glareY],
    ([latestX, latestY]) =>
      `radial-gradient(400px circle at ${latestX}px ${latestY}px, rgba(255,255,255,0.12), transparent 70%)`
  );

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);

    glareX.set(mouseX);
    glareY.set(mouseY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    sounds.play('hover');
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{ perspective: `${perspective}px` }}
      className={`relative ${className}`}
    >
      <Motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.2 }}
        className="relative h-full w-full rounded-3xl will-change-transform"
      >
        {/* Animated Neon Cyber Border on Hover */}
        {neonBorder && (
          <div
            className={`pointer-events-none absolute -inset-[1.5px] rounded-3xl bg-gradient-to-r from-indigo-500 via-cyan-400 to-rose-500 transition-opacity duration-500 -z-10 blur-[2px] ${
              isHovered ? 'opacity-70' : 'opacity-0'
            }`}
          />
        )}

        {/* Ambient Glow behind card */}
        <div
          className={`pointer-events-none absolute inset-0 rounded-3xl bg-cyan-500/10 transition-opacity duration-500 -z-10 blur-xl ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Card Body with Glassmorphism */}
        <div className="relative h-full w-full rounded-3xl overflow-hidden backdrop-blur-2xl border border-white/10 bg-black/85 shadow-2xl">
          {/* Specular Radial Glare (Opacity toggled, hook called unconditionally at top) */}
          {glare && (
            <Motion.div
              className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
              style={{
                background: glareBackground,
                opacity: isHovered ? 1 : 0,
              }}
            />
          )}

          {/* Card Content with 3D Depth support */}
          <div style={{ transform: 'translateZ(15px)', transformStyle: 'preserve-3d' }}>
            {children}
          </div>
        </div>
      </Motion.div>
    </div>
  );
};

export default TiltCard;
