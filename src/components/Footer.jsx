import { ArrowUp, Rocket } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/70 bg-[#03050a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <Rocket className="h-4 w-4 text-[#2c67ed]" />
          <span>
            &copy; {new Date().getFullYear()} <strong className="text-slate-200">{PROFILE.name}</strong>. Crafted with React, Tailwind &amp; Framer Motion.
          </span>
        </div>

        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/40 bg-[#2c67ed]/10 px-4 py-1.5 text-xs font-medium text-[#7aa7ff] transition hover:bg-[#2c67ed] hover:text-white cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Kembali ke Atas</span>
        </button>
      </div>
    </footer>
  );
}
