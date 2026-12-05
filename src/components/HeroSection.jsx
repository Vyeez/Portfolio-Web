import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function TypewriterText({ words, typingSpeed = 85, deletingSpeed = 45, pauseTime = 1800 }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, text.length + 1);
          setText(next);
          if (next === currentWord) {
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          const next = currentWord.slice(0, text.length - 1);
          setText(next);
          if (next === '') {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className="inline-flex items-center font-mono text-lg sm:text-2xl md:text-3xl font-medium text-[#6ea0ff]">
      <span>{text}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block h-6 sm:h-8 w-[3px] rounded-full bg-[#2c67ed] shadow-[0_0_12px_#2c67ed]"
      />
    </span>
  );
}

export default function HeroSection() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen items-center justify-center px-4 sm:px-6 pt-28 pb-16"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Text & Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2c67ed]/40 bg-[#2c67ed]/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#8ab4ff] backdrop-blur-md shadow-[0_0_20px_rgba(44,103,237,0.2)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2c67ed] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2c67ed]" />
            </span>
            <span>Welcome to my cosmic space</span>
          </motion.div>

          {/* Big Name */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-white via-[#8cb4ff] to-[#2c67ed] bg-clip-text text-transparent blue-glow-text">
              {PROFILE.name}
            </span>
          </h1>

          {/* Typing Role */}
          <div className="mt-5 flex min-h-[44px] items-center justify-center lg:justify-start gap-2.5">
            <span className="text-slate-400 text-lg sm:text-2xl font-light">&gt;</span>
            <TypewriterText words={PROFILE.roles} />
          </div>

          {/* Tagline */}
          <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base md:text-lg leading-relaxed text-slate-300/90">
            {PROFILE.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(44,103,237,0.65)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('portfolio')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#2c67ed] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_22px_rgba(44,103,237,0.45)] transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              <span>Jelajahi Portfolio</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04, borderColor: 'rgba(44,103,237,0.8)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-white/[0.03] px-7 py-3.5 text-sm sm:text-base font-medium text-slate-200 backdrop-blur-md transition hover:bg-[#2c67ed]/10 hover:text-white cursor-pointer"
            >
              <span>Hubungi Saya</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Cosmic Orbital Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative flex h-72 w-72 sm:h-88 sm:w-88 items-center justify-center">
            {/* Outer glowing halo */}
            <div className="absolute inset-4 rounded-full bg-[#2c67ed]/15 blur-3xl" />

            {/* Orbit Ring 1 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[#2c67ed]/35"
            >
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 flex h-4 w-4 items-center justify-center rounded-full bg-[#2c67ed] shadow-[0_0_15px_#2c67ed]">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            </motion.div>

            {/* Orbit Ring 2 */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 rounded-full border border-[#2c67ed]/25"
            >
              <span className="absolute top-1/2 -right-2.5 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-[#09132b] ring-1 ring-[#2c67ed] shadow-[0_0_12px_rgba(44,103,237,0.8)]">
                <Code2 className="h-3 w-3 text-[#6ea0ff]" />
              </span>
            </motion.div>

            {/* Orbit Ring 3 */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-16 rounded-full border border-indigo-400/20"
            >
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            </motion.div>

            {/* Center Planet / Core */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-32 w-32 sm:h-36 sm:w-36 flex-col items-center justify-center rounded-full border border-[#2c67ed]/50 bg-gradient-to-br from-[#0e1b3d] via-[#060c1d] to-[#03050a] shadow-[0_0_45px_rgba(44,103,237,0.45),inset_0_0_24px_rgba(44,103,237,0.3)]"
            >
              <Terminal className="h-10 w-10 text-[#6ea0ff] drop-shadow-[0_0_10px_rgba(44,103,237,0.8)]" />
              <span className="mt-1.5 font-mono text-[11px] tracking-widest text-slate-300 uppercase">
                DEV.OS
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-[#6ea0ff] transition cursor-pointer"
      >
        <span className="font-mono tracking-wider uppercase text-[10px]">Scroll</span>
        <ArrowDown className="h-4 w-4 text-[#2c67ed]" />
      </motion.button>
    </section>
  );
}
