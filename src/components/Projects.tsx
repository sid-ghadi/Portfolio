'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Cpu } from 'lucide-react';
import MediaSystem from './MediaSystem';

const Github = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Project items structure
interface MediaItem {
  src: string;
  title: string;
  type: 'image' | 'video' | 'youtube';
}

interface ProjectItem {
  num: string;
  title: string;
  category: string;
  description: string;
  techs: string[];
  github?: string;
  media?: MediaItem[];
}

const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    title: 'Autonomous UAV Drone',
    category: 'Robotics | UAV | Embedded Systems',
    description: 'Developing autonomous quadcopter systems with Pixhawk flight controller, Raspberry Pi onboard processing, sensor integration and custom PCB design.',
    techs: ['Pixhawk', 'Raspberry Pi', 'KiCad', 'Sensor Integration', 'Motor Control'],
    github: 'https://github.com/siddhesh-ghadi',
    media: [
      { src: '/projects/uav/demo.mp4', title: 'Flight Test Demo', type: 'video' },
      { src: '/projects/uav/image1.jpg', title: 'Drone Assembly', type: 'image' },
    ],
  },
  {
    num: '02',
    title: '8-Bit ALU FPGA Design',
    category: 'VLSI | FPGA',
    description: 'Designed 8-bit Arithmetic Logic Unit using VHDL on Spartan-7 FPGA with RTL design, synthesis and functional verification.',
    techs: ['VHDL', 'Spartan-7 FPGA', 'Vivado', 'ModelSim'],
    github: 'https://github.com/siddhesh-ghadi',
    media: [
      { src: '/projects/alu/image1.jpg', title: '8-Bit ALU FPGA Design Schematic', type: 'image' },
    ],
  },
  {
    num: '03',
    title: 'Autonomous Obstacle Avoiding Robot',
    category: 'Robotics | Arduino',
    description: 'Arduino based robot using ultrasonic sensors and motor control for real-time obstacle avoidance.',
    techs: ['Arduino C', 'Ultrasonic Sensors', 'H-Bridge Driver', 'Chassis Design'],
    github: 'https://github.com/siddhesh-ghadi',
    media: [
      { src: '/projects/obstacle/image1.jpg', title: 'Autonomous Obstacle Avoiding Robot', type: 'image' },
    ],
  },
  {
    num: '04',
    title: 'Fast Voting Game System',
    category: 'Digital Electronics | PCB',
    description: 'Logic based voting system using custom PCB and IC circuits to detect first button press.',
    techs: ['KiCad PCB', 'Digital IC Logic', 'Multivibrators', 'Soldering'],
    github: 'https://github.com/siddhesh-ghadi',
    media: [
      { src: '/projects/voting/image1.jpg', title: 'Voting Game PCB Assembly', type: 'image' },
    ],
  },
];

function ProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const mediaCount = project.media ? project.media.length : 0;

  const nextMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMediaIdx((prev) => (prev + 1) % mediaCount);
  };

  const prevMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMediaIdx((prev) => (prev - 1 + mediaCount) % mediaCount);
  };

  const currentMedia = project.media ? project.media[activeMediaIdx] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`group relative glass rounded-3xl p-6 sm:p-8 border border-white/5 glow-green-hover transition-all duration-500 overflow-hidden flex flex-col lg:flex-row gap-8 items-stretch ${
        idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Outer ambient glow */}
      <div className="absolute -left-12 -top-12 w-48 h-48 rounded-full bg-green-500/2 group-hover:bg-green-500/5 blur-[40px] pointer-events-none transition-colors duration-500" />

      {/* Media Slideshow Container */}
      <div className="relative w-full lg:w-1/2 min-h-[240px] sm:min-h-[300px] rounded-2xl overflow-hidden bg-zinc-950/60 border border-white/5 flex items-center justify-center shrink-0">
        {currentMedia ? (
          <MediaSystem
            src={currentMedia.src}
            alt={currentMedia.title}
            title={currentMedia.title}
            type={currentMedia.type}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-500 text-sm gap-2">
            <Cpu size={24} className="text-green-400/50" />
            <span>Hardware Diagram Pending</span>
          </div>
        )}

        {/* Gallery Overlay Indicators */}
        {mediaCount > 1 && (
          <>
            {/* Left Button */}
            <button
              onClick={prevMedia}
              className="absolute left-3 w-8 h-8 rounded-full bg-black/60 hover:bg-green-400 hover:text-black border border-white/10 text-white flex items-center justify-center transition-all cursor-pointer z-10 text-xs"
              aria-label="Previous Media"
            >
              ←
            </button>
            {/* Right Button */}
            <button
              onClick={nextMedia}
              className="absolute right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-green-400 hover:text-black border border-white/10 text-white flex items-center justify-center transition-all cursor-pointer z-10 text-xs"
              aria-label="Next Media"
            >
              →
            </button>
            {/* Dots */}
            <div className="absolute bottom-4 flex justify-center gap-1.5 z-10">
              {project.media?.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMediaIdx(dotIdx);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                    activeMediaIdx === dotIdx ? 'bg-green-400 w-3' : 'bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Project Details */}
      <div className="flex flex-col justify-between flex-1 relative z-10">
        <div className="space-y-4">
          {/* Header Tags & Num */}
          <div className="flex items-center justify-between">
            <span className="font-sans text-[10px] tracking-[0.2em] text-green-400 font-semibold uppercase bg-green-400/10 border border-green-500/10 px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="font-display text-3xl font-black text-green-400/20 group-hover:text-green-400/60 transition-colors duration-500 select-none">
              {project.num}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase group-hover:text-green-400 transition-colors duration-500">
            {project.title}
          </h3>

          <p className="font-sans text-sm sm:text-base text-gray-300 font-light leading-relaxed">
            {project.description}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.techs.map((tech, tIdx) => (
              <span
                key={tIdx}
                className="font-sans text-[10px] tracking-wider text-gray-400 bg-zinc-950/80 px-2.5 py-1 rounded-lg border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button Links */}
        <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="clickable flex items-center gap-2 text-xs tracking-widest text-gray-400 hover:text-green-400 uppercase font-semibold transition-colors duration-300 cursor-pointer"
            >
              <Github size={14} />
              <span>Source Code</span>
            </a>
          )}
          <a
            href="#contact"
            className="clickable flex items-center gap-2 text-xs tracking-widest text-gray-400 hover:text-green-400 uppercase font-semibold transition-colors duration-300 cursor-pointer ml-auto"
          >
            <span>Inquire Project</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Decorative gradients */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-green-500/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-green-500/2 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-400" />
            <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
              Portfolio
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 drop-shadow-[0_0_15px_rgba(74,222,128,0.25)]">Creations</span>
          </h2>
        </div>

        {/* Project Cards Stack */}
        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={idx} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
