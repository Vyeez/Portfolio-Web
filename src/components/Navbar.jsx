import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 30;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-5 left-1/2 z-50 -translate-x-1/2 px-3 w-full max-w-fit"
    >
      <nav
        aria-label="Primary Navigation"
        className={`relative flex items-center gap-1 sm:gap-2 rounded-full border px-2.5 py-2 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'border-[#2c67ed]/60 bg-[#060b18]/85 shadow-[0_0_30px_rgba(44,103,237,0.45),0_8px_32px_rgba(0,0,0,0.65)]'
            : 'border-[#2c67ed]/45 bg-[#060b18]/70 shadow-[0_0_22px_rgba(44,103,237,0.32),0_6px_24px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Subtle top highlight line */}
        <span className="pointer-events-none absolute inset-x-6 -top-px h-px bg-gradient-to-r from-transparent via-[#2c67ed] to-transparent opacity-80" />

        {/* Brand icon */}
        <button
          onClick={() => scrollTo('home')}
          className="mr-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#2c67ed]/20 text-[#6899ff] ring-1 ring-[#2c67ed]/40 transition hover:bg-[#2c67ed]/35 hover:text-white cursor-pointer"
          title="Back to Top"
        >
          <Rocket className="h-4 w-4" />
        </button>

        {/* Nav items */}
        <ul className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#2c67ed] shadow-[0_0_18px_rgba(44,103,237,0.75)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.header>
  );
}
