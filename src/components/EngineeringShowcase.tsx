'use client';

import { motion } from 'framer-motion';
import { Cpu, Terminal, Layers } from 'lucide-react';

const SHOWCASE_CATEGORIES = [
  {
    title: 'VLSI & FPGA DESIGN',
    icon: Cpu,
    skills: [
      'VHDL',
      'RTL Design',
      'Spartan-7 FPGA',
      'Xilinx Vivado',
      'ModelSim',
      'Digital Logic Design',
      'FPGA Verification',
    ],
    description: 'Designing digital hardware architectures, RTL systems and FPGA-based implementations.',
    layer: 'VLSI SYSTEMS',
  },
  {
    title: 'EMBEDDED & ROBOTICS',
    icon: Terminal,
    skills: [
      'Embedded C',
      'Arduino',
      'Pixhawk',
      'Raspberry Pi',
      'Sensor Fusion',
      'UAV Systems',
      'Microcontrollers',
      'Motor Control',
    ],
    description: 'Building embedded systems, autonomous robots and UAV-based solutions.',
    layer: 'EMBEDDED SYSTEMS',
  },
  {
    title: 'PCB & SOFTWARE TOOLS',
    icon: Layers,
    skills: [
      'KiCad PCB',
      'Circuit Design',
      'PCB Layout',
      'Python',
      'MATLAB',
      'C Programming',
      'CAD Design',
      'GitHub',
    ],
    description: 'Hardware design, simulation and software development tools for engineering applications.',
    layer: 'ENGINEERING TOOLS',
  },
];

export default function EngineeringShowcase() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-green-500/2 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-green-500/1 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 space-y-4 text-center">
          <div className="inline-flex items-center gap-3 justify-center">
            <span className="w-8 h-[1px] bg-green-400" />
            <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
              Capabilities
            </span>
            <span className="w-8 h-[1px] bg-green-400" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 drop-shadow-[0_0_15px_rgba(74,222,128,0.25)]">Skills</span>
          </h2>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {SHOWCASE_CATEGORIES.map((category, idx) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="glass p-8 rounded-3xl border border-white/5 glow-green-hover transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase group-hover:text-green-400 transition-colors duration-300">
                      {category.title}
                    </h3>
                    <div className="p-3.5 rounded-2xl bg-zinc-900 border border-white/5 text-gray-400 group-hover:text-green-400 group-hover:border-green-500/20 transition-all duration-300">
                      <IconComponent size={20} />
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 font-sans leading-relaxed mb-8">
                    {category.description}
                  </p>

                  {/* Skills / Showcase Tags */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="font-sans text-xs tracking-wider text-gray-300 bg-zinc-950 px-3 py-2 rounded-xl border border-white/5 group-hover:border-green-500/10 transition-colors duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] tracking-widest uppercase text-gray-500 group-hover:text-green-400/70 transition-colors duration-300 font-mono">
                  <span>{category.layer}</span>
                  <span>SYSTEM ONLINE</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
