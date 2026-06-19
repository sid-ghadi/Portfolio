'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const [profileImageError, setProfileImageError] = useState(false);

  const scrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = aboutSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden animate-fade-in"
    >
      {/* Background Video with Fallback Grid */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-[#0a0a0a]">
        <video
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none opacity-45"
          autoPlay
          muted
          loop
          playsInline
          src="/assets/hero-bg.mp4"
          onError={(e) => {
            const videoEl = e.currentTarget;
            videoEl.style.display = 'none';
          }}
        />
        
        {/* Futuristic grid mesh overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* Dynamic Glowing Accents */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-green-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-green-500/5 blur-[120px] pointer-events-none" />

        {/* Pure Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a] pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-[140px] h-[140px] rounded-full p-[3px] bg-green-400/40 shadow-[0_0_20px_rgba(74,222,128,0.2)] mb-8 group"
        >
          {/* Ring ripples */}
          <div className="absolute inset-0 rounded-full border border-green-400/30 scale-105 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 rounded-full border border-green-400/15 scale-110 group-hover:scale-125 transition-transform duration-500" />
          
          <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 flex items-center justify-center border border-green-400">
            {profileImageError ? (
              <div className="text-3xl font-display font-black text-green-400 tracking-wider">
                SG
              </div>
            ) : (
              <img
                className="w-full h-full object-cover"
                src="/assets/siddhesh.jpg"
                alt="Siddhesh Ghadi"
                onError={() => setProfileImageError(true)}
              />
            )}
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-display font-black text-white tracking-tight uppercase mb-4"
        >
          Siddhesh <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 drop-shadow-[0_0_20px_rgba(74,222,128,0.3)]">Ghadi</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-2xl font-sans text-gray-300 font-light tracking-wide mb-3"
        >
          Electronics Engineer <span className="text-green-400 mx-2">·</span> VLSI Designer <span className="text-green-400 mx-2">·</span> UAV Systems Developer
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm sm:text-base font-sans text-gray-400 font-light max-w-xl mb-8 leading-relaxed px-4"
        >
          Building VLSI architectures, embedded systems and autonomous UAV solutions.
        </motion.p>

        {/* Location & Availability */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-xs sm:text-sm font-sans tracking-[0.25em] text-gray-500 uppercase flex items-center gap-1.5 justify-center"
        >
          <span>Mumbai, India</span>
          <span className="text-green-400/60 font-black">•</span>
          <span>Open to Opportunities</span>
        </motion.div>
      </div>

      {/* Scroll Down Chevron */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        onClick={scrollDown}
        className="absolute bottom-10 z-10 text-gray-500 hover:text-green-400 transition-colors p-2 animate-float cursor-pointer"
        aria-label="Scroll down to About section"
      >
        <ArrowDown size={24} />
      </motion.button>
    </section>
  );
}
