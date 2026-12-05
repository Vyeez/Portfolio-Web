import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { CERTIFICATES, PROJECTS, TECH_STACK } from '../data/portfolioData';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'tech', label: 'Tech Stack', icon: Layers },
];

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="portfolio" className="relative z-10 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/35 bg-[#2c67ed]/10 px-3.5 py-1 font-mono text-xs text-[#7aa7ff]">
            <Sparkles className="h-3.5 w-3.5" />
            PORTFOLIO SHOWCASE
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Karya &amp; Eksplorasi
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-400">
            Kumpulan proyek yang telah saya bangun, sertifikat kompetensi, serta teknologi yang saya gunakan sehari-hari.
          </p>
        </motion.div>

        {/* Animated Tabs */}
        <div className="mb-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#2c67ed]/30 bg-[#070b16]/85 p-1.5 backdrop-blur-xl shadow-[0_0_25px_rgba(44,103,237,0.16)]">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#2c67ed] shadow-[0_0_20px_rgba(44,103,237,0.65)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#070b16]/80 backdrop-blur-xl transition-all hover:border-[#2c67ed]/60 hover:shadow-[0_0_32px_rgba(44,103,237,0.22)]"
                >
                  {/* Project Preview Image Banner */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className={`relative h-52 cursor-pointer overflow-hidden bg-gradient-to-br ${project.gradient}`}
                  >
                    {project.image && (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/40 to-black/30" />

                    <div className="relative z-10 flex h-full flex-col justify-between p-5">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="rounded-full bg-[#2c67ed]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-[0_0_12px_#2c67ed]">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="flex items-end justify-between">
                        <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#96bcff] transition-colors drop-shadow">
                          {project.title}
                        </h3>
                        <Code2 className="h-7 w-7 text-white/40 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#6ea0ff]" />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-slate-300">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[#2c67ed]/25 bg-[#2c67ed]/10 px-2.5 py-1 font-mono text-[11px] text-[#8cb4ff]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-semibold text-[#6ea0ff] hover:text-white transition cursor-pointer"
                      >
                        Lihat Detail &rarr;
                      </button>

                      <div className="flex items-center gap-2.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-white/[0.03] text-slate-300 transition hover:border-[#2c67ed]/60 hover:text-white"
                          title="Source Code"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-white/[0.03] text-slate-300 transition hover:border-[#2c67ed]/60 hover:text-white"
                          title="Live Demo"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {CERTIFICATES.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="group relative rounded-2xl border border-slate-800/80 bg-[#070b16]/80 p-6 backdrop-blur-xl transition-all hover:border-[#2c67ed]/60 hover:shadow-[0_0_28px_rgba(44,103,237,0.22)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2c67ed]/15 text-[#6ea0ff] ring-1 ring-[#2c67ed]/40">
                      <Award className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-[#2c67ed]/30 bg-[#2c67ed]/10 px-3 py-1 font-mono text-[11px] text-[#8cb4ff]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-[#8cb4ff] transition-colors">
                    {cert.title}
                  </h3>
                  <div className="mt-1 text-xs font-medium text-slate-400">
                    Diterbitkan oleh <span className="text-slate-200">{cert.issuer}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                    {cert.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs">
                    <span className="font-mono text-slate-400">
                      ID: <span className="text-slate-200">{cert.credentialId}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#6ea0ff] font-medium">
                      Verified
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tech' && (
            <motion.div
              key="tech"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {TECH_STACK.map((tech, idx) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.04 }}
                  whileHover={{ y: -3, borderColor: 'rgba(44,103,237,0.65)' }}
                  className="rounded-2xl border border-slate-800/80 bg-[#070b16]/80 p-5 backdrop-blur-xl transition-shadow hover:shadow-[0_0_24px_rgba(44,103,237,0.2)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2c67ed]/30 to-[#0e1b3d] font-mono text-xs font-bold text-[#8cb4ff] ring-1 ring-[#2c67ed]/40">
                        {tech.symbol}
                      </div>
                      <div>
                        <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                          {tech.name}
                        </h3>
                        <span className="text-[11px] text-slate-400">{tech.category}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#6ea0ff]">
                      {tech.level}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${tech.level}%` }}
                      transition={{ duration: 0.8, delay: 0.1 + idx * 0.04, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#2c67ed] to-[#6ea0ff] shadow-[0_0_10px_#2c67ed]"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#2c67ed]/50 bg-[#070b16] p-6 sm:p-8 shadow-[0_0_50px_rgba(44,103,237,0.35)]"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-800 text-slate-400 hover:border-[#2c67ed] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {selectedProject.image && (
                <div className="mb-5 overflow-hidden rounded-xl border border-slate-800/80">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="h-48 w-full object-cover"
                  />
                </div>
              )}

              <span className="rounded-full border border-[#2c67ed]/35 bg-[#2c67ed]/15 px-3 py-1 font-mono text-xs text-[#8cb4ff]">
                {selectedProject.category}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                {selectedProject.detail || selectedProject.description}
              </p>

              <div className="mt-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Tech Stack
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#2c67ed]/30 bg-[#2c67ed]/10 px-2.5 py-1 font-mono text-xs text-[#8cb4ff]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2c67ed] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(44,103,237,0.5)] hover:bg-[#3b75f5] transition"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-[#2c67ed] hover:text-white transition"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
