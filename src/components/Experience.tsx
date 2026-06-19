'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X } from 'lucide-react';
import MediaSystem from './MediaSystem';

// Type definitions
interface MediaItem {
  src: string;
  title: string;
  type: 'image' | 'video' | 'youtube';
}

interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  location?: string;
  description: string;
  points: string[];
  media?: MediaItem[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Phoenix AI Tech',
    role: 'UAV Robotics Intern',
    date: 'Dec 2025 – Jan 2026',
    location: 'Mumbai, India',
    description: 'Worked on UAV robotics development including autonomous quadcopter systems, flight controller integration and hardware-software system testing.',
    points: [
      'Developed and tested autonomous quadcopter systems',
      'Worked with Pixhawk flight controller and Raspberry Pi integration',
      'Designed and optimized PCB layouts using KiCad',
      'Performed hardware testing, calibration and system integration',
    ],
    media: [
      { src: '/experience/phoenix-ai/drone.jpg', title: 'Drone Development', type: 'image' },
      { src: '/experience/phoenix-ai/pcb.jpg', title: 'PCB Design', type: 'image' },
      { src: '/experience/phoenix-ai/flight-test.jpg', title: 'Flight Testing', type: 'image' },
      { src: '/experience/phoenix-ai/hardware.jpg', title: 'Hardware Assembly', type: 'image' },
      { src: '/experience/phoenix-ai/demo.mp4', title: 'Flight Test Demo', type: 'video' },
    ],
  },
  {
    company: 'Texas Instruments Student Committee, VCET',
    role: 'Technical Team Member',
    date: 'Dec 2023 – Dec 2025',
    description: 'Active technical team member involved in electronics, hardware design activities and engineering projects through the Texas Instruments Student Committee at VCET.',
    points: [
      'Participated in hardware design discussions and system-level architecture activities',
      'Worked on circuit analysis, debugging and embedded electronics concepts',
      'Collaborated with team members on technical workshops and engineering activities',
      'Gained practical exposure to Texas Instruments technologies and electronic system development',
    ],
    media: [
      { src: '/experience/ti-student-chapter/technical.jpg', title: 'Technical Activities', type: 'image' },
      { src: '/experience/ti-student-chapter/hardware.jpg', title: 'Hardware Projects', type: 'image' },
      { src: '/experience/ti-student-chapter/learning.jpg', title: 'Learning Achievements', type: 'image' },
    ],
  },
];

export default function Experience() {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-green-500/1.5 blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-400" />
            <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
              Journey
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase">
            Work <span className="text-green-400">History</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 pl-6 sm:pl-8 ml-3 space-y-12 sm:space-y-16">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: 'easeOut' }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex items-center justify-center">
                <span className="w-4 h-4 rounded-full bg-[#0a0a0a] border-2 border-green-400 z-10 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                <span className="absolute w-8 h-8 rounded-full border border-green-400/20 scale-75 animate-ping opacity-60" />
              </div>

              {/* Experience Card */}
              <div className="glass p-6 sm:p-8 rounded-3xl border border-white/5 glow-green-hover transition-all duration-500">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase leading-snug">
                      {exp.role}
                    </h3>
                    <p className="font-sans text-sm text-green-400 mt-1">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="font-sans text-xs text-gray-500 mt-0.5">
                        {exp.location}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 font-sans tracking-wider bg-zinc-950 px-3.5 py-1.5 rounded-xl border border-white/5 self-start shrink-0">
                    <Calendar size={12} className="text-green-400/60" />
                    <span>{exp.date}</span>
                  </div>
                </div>

                {/* Role Description Overview */}
                <p className="font-sans text-sm text-gray-300 font-normal leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Bullet Points */}
                <ul className="space-y-2.5 font-sans text-sm text-gray-400 font-light mb-6">
                  {exp.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 bg-green-400 rounded-full shadow-[0_0_5px_#4ade80] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Media Showcase Grid */}
                {exp.media && exp.media.length > 0 && (
                  <div className="pt-4 border-t border-white/5">
                    <span className="font-mono text-[9px] tracking-widest text-gray-500 uppercase block mb-3">
                      SYSTEM DATA & LOGS
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {exp.media.map((item, mIdx) => (
                        <div
                          key={mIdx}
                          onClick={() => setSelectedMedia(item)}
                          className="relative group aspect-square rounded-xl overflow-hidden border border-white/5 bg-zinc-950/40 cursor-pointer hover:border-green-400/50 transition-colors duration-300"
                        >
                          <MediaSystem
                            src={item.src}
                            alt={item.title}
                            title={item.title}
                            type={item.type}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Hover view overlay */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="font-mono text-[9px] tracking-wider text-green-400 font-semibold uppercase">
                              INSPECT
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedMedia(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center glass p-3 sm:p-4 rounded-3xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute -top-10 right-0 text-gray-400 hover:text-green-400 transition-colors py-1 flex items-center gap-1.5 text-xs tracking-wider uppercase font-mono cursor-pointer"
              >
                <X size={14} />
                <span>Close</span>
              </button>

              {/* Media Frame */}
              <div className="w-full flex-1 flex items-center justify-center overflow-hidden rounded-2xl bg-zinc-950 min-h-[300px] max-h-[65vh]">
                <MediaSystem
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  title={selectedMedia.title}
                  type={selectedMedia.type}
                  className="max-h-[60vh] w-auto h-auto max-w-full object-contain"
                />
              </div>

              {/* Caption */}
              <div className="mt-4 text-center w-full">
                <span className="font-mono text-[9px] text-green-400 uppercase tracking-widest block mb-1">
                  Telemetry Inspector
                </span>
                <h4 className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wider">
                  {selectedMedia.title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
