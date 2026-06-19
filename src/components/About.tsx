'use client';

import { motion } from 'framer-motion';

const STATS = [
  { value: 'Sem 7', label: 'Current Semester' },
  { value: 'VCET', label: "Vidyavardhini's College of Engineering and Technology" },
  { value: 'VLSI', label: 'Design & Technology' },
  { value: '3+', label: 'Projects Built' },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Decorative background gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-green-500/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-150px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-400" />
              <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
                About Me
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase leading-none"
            >
              Designing <span className="text-green-400">VLSI Systems</span><br />
              & Autonomous Solutions.
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed font-light space-y-4"
            >
              <p>
                Electronics Engineering student specializing in VLSI Design &amp; Technology at Vidyavardhini&apos;s College of Engineering and Technology (VCET), University of Mumbai.
              </p>
              <p>
                Passionate about digital system design, RTL synthesis, FPGA prototyping, embedded firmware development, and integrating hardware with autonomous UAV software.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4 flex flex-wrap gap-4 items-center">
              <a
                href="#contact"
                className="clickable inline-flex items-center gap-2 text-sm text-green-400 hover:text-white transition-colors group font-sans tracking-widest uppercase font-semibold cursor-pointer"
              >
                <span>Let&apos;s connect</span>
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
              
              <a
                href="http://www.vcet.edu.in"
                target="_blank"
                rel="noopener noreferrer"
                className="clickable inline-flex items-center gap-2 text-xs text-gray-400 hover:text-green-400 transition-colors group font-sans tracking-wider uppercase font-semibold cursor-pointer border border-white/5 bg-zinc-950 px-4 py-2.5 rounded-xl hover:border-green-400/20"
              >
                <span>VCET College Website</span>
                <span className="transform group-hover:translate-x-0.5 transition-transform duration-300">
                  ↗
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right Stats Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {STATS.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass-green p-6 rounded-2xl flex flex-col justify-between min-h-[140px] glow-green-hover transition-all duration-500 border border-white/5"
              >
                <span className="font-display text-2xl sm:text-3xl font-black text-green-400 tracking-tight">
                  {stat.value}
                </span>
                <span className="font-sans text-[10px] tracking-wider text-gray-500 uppercase mt-4 block leading-normal">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
