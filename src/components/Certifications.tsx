'use client';

import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import MediaSystem from './MediaSystem';

interface Certificate {
  title: string;
  organization: string;
  image: string;
  link: string;
}

const CERTIFICATIONS: Certificate[] = [
  {
    title: 'Oracle Database Foundations',
    organization: 'Oracle',
    image: '/certificates/oracle.png',
    link: 'https://credentials.oracle.com',
  },
  {
    title: 'Siemens Mobility Job Simulation',
    organization: 'Siemens',
    image: '/certificates/siemens.png',
    link: 'https://www.theforage.com',
  },
  {
    title: 'Deloitte Technology Job Simulation',
    organization: 'Deloitte',
    image: '/certificates/deloitte.png',
    link: 'https://www.theforage.com',
  },
  {
    title: 'Hackathon Achievement Certificate',
    organization: 'VCET Hackathon',
    image: '/certificates/hackathon.png',
    link: 'https://github.com/siddhesh-ghadi',
  },
  {
    title: 'Internship Excellence Certificate',
    organization: 'Phoenix AI Tech',
    image: '/certificates/internship.png',
    link: 'https://github.com/siddhesh-ghadi',
  },
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="certifications" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Decorative ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-green-500/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-400" />
            <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
              Credentials
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight uppercase">
            Certifications <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 drop-shadow-[0_0_15px_rgba(74,222,128,0.25)]">& Achievements</span>
          </h2>
        </div>

        {/* Credentials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="group glass rounded-3xl border border-white/5 glow-green-hover transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              {/* Media Frame */}
              <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden border-b border-white/5 flex items-center justify-center">
                <MediaSystem
                  src={cert.image}
                  alt={cert.title}
                  title={cert.title}
                  type="image"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Badge Overlay */}
                <div className="absolute top-4 left-4 p-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 text-green-400">
                  <Award size={16} />
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="font-mono text-[9px] tracking-widest text-green-400 uppercase block">
                    {cert.organization}
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-white uppercase tracking-wider leading-snug group-hover:text-green-400 transition-colors duration-300">
                    {cert.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="font-mono text-[8px] text-gray-500 tracking-wider">
                    VERIFICATION SECURE
                  </span>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="clickable flex items-center gap-1.5 text-xs text-gray-400 hover:text-green-400 font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                  >
                    <span>Verify</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
