'use client';

export default function Footer() {
  return (
    <footer className="w-full py-8 border-t border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-xs tracking-wider text-gray-500 text-center sm:text-left">
          &copy; 2025 Siddhesh Ghadi <span className="text-green-400/50 mx-1.5">•</span> Designed with precision
        </p>
        <div className="text-[10px] font-sans tracking-[0.2em] text-gray-600 uppercase select-none">
          SYSTEM STATUS: OPTIMAL
        </div>
      </div>
    </footer>
  );
}
