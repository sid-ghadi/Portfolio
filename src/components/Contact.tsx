'use client';

import { useState } from 'react';
import { Mail, Phone, Copy, Check } from 'lucide-react';

const Linkedin = ({ size = 16 }: { size?: number }) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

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

export default function Contact() {
  const [copiedText, setCopiedText] = useState<'email' | 'phone' | null>(null);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-[#0a0a0a]">
      {/* Decorative ambient background lights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-green-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Header & Main message */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-400" />
              <span className="font-sans text-xs tracking-[0.3em] text-green-400 uppercase font-semibold">
                Get In Touch
              </span>
            </div>
            
            <h2 className="text-4xl sm:text-6xl font-display font-black text-white tracking-tight uppercase leading-none">
              Let&apos;s Build<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 drop-shadow-[0_0_15px_rgba(74,222,128,0.25)]">
                Something.
              </span>
            </h2>

            <p className="text-gray-400 font-sans text-base sm:text-lg font-light leading-relaxed max-w-xl">
              I am open to discussions regarding robotics, embedded firmware design, VLSI architecture, or drone automation. Drop a message or connect through social channels.
            </p>
          </div>

          {/* Contact Details & Links */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email Card */}
            <div className="glass p-6 rounded-2xl border border-white/5 flex items-center justify-between gap-4 group hover:border-green-400/20 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-white/5 text-green-400">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-[10px] tracking-widest text-gray-500 uppercase block font-sans">
                    Email
                  </span>
                  <a
                    href="mailto:ghadisiddhesh469@gmail.com"
                    className="clickable font-sans text-sm sm:text-base text-white hover:text-green-400 transition-colors cursor-pointer"
                  >
                    ghadisiddhesh469@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard('ghadisiddhesh469@gmail.com', 'email')}
                className="clickable p-2.5 rounded-lg text-gray-500 hover:text-green-400 hover:bg-zinc-950 transition-all cursor-pointer"
                aria-label="Copy email to clipboard"
              >
                {copiedText === 'email' ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass p-6 rounded-2xl border border-white/5 flex items-center justify-between gap-4 group hover:border-green-400/20 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-white/5 text-green-400">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-[10px] tracking-widest text-gray-500 uppercase block font-sans">
                    Call
                  </span>
                  <a
                    href="tel:+917666785250"
                    className="clickable font-sans text-sm sm:text-base text-white hover:text-green-400 transition-colors cursor-pointer"
                  >
                    +91 7666785250
                  </a>
                </div>
              </div>
              <button
                onClick={() => copyToClipboard('+917666785250', 'phone')}
                className="clickable p-2.5 rounded-lg text-gray-500 hover:text-green-400 hover:bg-zinc-950 transition-all cursor-pointer"
                aria-label="Copy phone number to clipboard"
              >
                {copiedText === 'phone' ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Social Buttons Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://linkedin.com/in/siddhesh-ghadi-a59a562b2"
                target="_blank"
                rel="noopener noreferrer"
                className="clickable flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-zinc-950 border border-white/5 hover:border-green-400 hover:text-green-400 hover:shadow-[0_0_15px_rgba(74,222,128,0.15)] text-gray-300 font-sans text-sm tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/siddhesh-ghadi"
                target="_blank"
                rel="noopener noreferrer"
                className="clickable flex items-center justify-center gap-2.5 py-4 rounded-2xl bg-zinc-950 border border-white/5 hover:border-green-400 hover:text-green-400 hover:shadow-[0_0_15px_rgba(74,222,128,0.15)] text-gray-300 font-sans text-sm tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer"
              >
                <Github size={16} />
                <span>GitHub Profile</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
