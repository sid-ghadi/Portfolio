'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Disable body scroll when loading
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = '';
    }, 1500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
        >
          <div className="relative flex flex-col items-center">
            {/* Outer spinning green ring with thin border */}
            <motion.div
              initial={{ rotate: 0, scale: 0.8 }}
              animate={{ rotate: 360, scale: 1 }}
              transition={{ duration: 1.5, ease: 'anticipate' }}
              className="w-24 h-24 rounded-full border-t border-r border-green-400 absolute"
            />
            {/* SG text logo scaling and glowing */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: [0.5, 1.1, 1], opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut', times: [0, 0.8, 1] }}
              className="text-3xl font-display font-black tracking-widest text-green-400 z-10 flex items-center justify-center w-24 h-24 select-none drop-shadow-[0_0_15px_rgba(74,222,128,0.6)]"
            >
              SG
            </motion.div>
            
            {/* Subtext indicator */}
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xs text-gray-500 tracking-[0.25em] font-sans uppercase mt-8 block"
            >
              Initializing Systems
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
