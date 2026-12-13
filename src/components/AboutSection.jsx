import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, STATS } from '../data/portfolioData';

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative z-10 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/35 bg-[#2c67ed]/10 px-3.5 py-1 font-mono text-xs text-[#7aa7ff]">
            <Sparkles className="h-3.5 w-3.5" />
            ABOUT ME
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Mengenal Lebih Dekat
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-transparent via-[#2c67ed] to-transparent shadow-[0_0_12px_#2c67ed]" />
        </motion.div>

        {/* Top Row: Profile Photo + Bio */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Profile Photo with Cosmic Ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer blue glow */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#2c67ed]/50 via-indigo-500/20 to-[#2c67ed]/40 opacity-70 blur-xl transition duration-500 group-hover:opacity-100" />

              <div className="relative h-72 w-72 sm:h-80 sm:w-80 overflow-hidden rounded-3xl border border-[#2c67ed]/45 bg-[#070d1d] p-2 shadow-[0_0_35px_rgba(44,103,237,0.28)]">
                {!imgError ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full rounded-2xl object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#0e1b3d] to-[#040814] font-display text-5xl font-bold text-[#6ea0ff]">
                    RP
                  </div>
                )}

                {/* Location Floating Pill */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-[#2c67ed]/40 bg-[#050a17]/92 px-3.5 py-2">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-[#2c67ed]" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <span className="rounded-full bg-[#2c67ed]/20 px-2 py-0.5 font-mono text-[10px] text-[#7aa7ff]">
                    Open to Work
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio + Project Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-2xl border border-slate-800/80 bg-[#070b16]/90 p-6 sm:p-7">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Halo! Saya <span className="text-[#4f83f5]">{PROFILE.name}</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                {PROFILE.bio}
              </p>
            </div>

            {/* Project Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl border border-slate-800/80 bg-[#070b16]/90 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#2c67ed]/65 hover:shadow-[0_0_24px_rgba(44,103,237,0.22)]"
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                    <span className="text-[#4f83f5]">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-200">{stat.label}</div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{stat.description}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Education & Experience Timelines */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Riwayat Pendidikan */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-slate-800/80 bg-[#070b16]/90 p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2c67ed]/20 text-[#6ea0ff] ring-1 ring-[#2c67ed]/40">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">Riwayat Pendidikan</h3>
                <p className="text-xs text-slate-400">Latar belakang akademis & pelatihan</p>
              </div>
            </div>

            <div className="relative space-y-6 border-l border-[#2c67ed]/30 pl-6">
              {EDUCATION.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-[#2c67ed] ring-4 ring-[#070b16] shadow-[0_0_12px_#2c67ed]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#6ea0ff]">{item.period}</span>
                    {item.badge && (
                      <span className="rounded-full border border-[#2c67ed]/35 bg-[#2c67ed]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#8cb4ff]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1 font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <div className="text-xs font-medium text-slate-400">{item.institution}</div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Pengalaman */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-slate-800/80 bg-[#070b16]/90 p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2c67ed]/20 text-[#6ea0ff] ring-1 ring-[#2c67ed]/40">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">Pengalaman</h3>
                <p className="text-xs text-slate-400">Perjalanan profesional & proyek</p>
              </div>
            </div>

            <div className="relative space-y-6 border-l border-[#2c67ed]/30 pl-6">
              {EXPERIENCE.map((item, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-[#2c67ed] ring-4 ring-[#070b16] shadow-[0_0_12px_#2c67ed]" />
                  <div className="flex flex-col sm:flex-row gap-4">
                    {item.image && (
                      <div className="h-24 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl border border-slate-800/80 bg-black/40">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition duration-300 hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <span className="font-mono text-xs text-[#6ea0ff]">{item.period}</span>
                      <h4 className="mt-1 font-display text-base font-semibold text-white">
                        {item.title}
                      </h4>
                      <div className="text-xs font-medium text-slate-400">{item.company}</div>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300/90">
                        {item.description}
                      </p>
                      {item.highlights && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-slate-300 border border-slate-800"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
