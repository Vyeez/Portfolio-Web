import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Sparkles,
  Twitter,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    handle: '@yogaciptapratama',
    href: 'https://github.com',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    handle: 'in/yogaciptapratama',
    href: 'https://linkedin.com',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    handle: '@yogaciptaa._',
    href: 'https://www.instagram.com/yogaciptaa._/',
    icon: Instagram,
  },
  {
    name: 'X / Twitter',
    handle: '@yogaciptaa',
    href: 'https://x.com',
    icon: Twitter,
  },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative z-10 py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c67ed]/35 bg-[#2c67ed]/10 px-3.5 py-1 font-mono text-xs text-[#7aa7ff]">
            <Sparkles className="h-3.5 w-3.5" />
            GET IN TOUCH
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Mari Terhubung
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-400">
            Punya ide proyek menarik, peluang kolaborasi, atau sekadar ingin menyapa? Kirimkan pesan melalui form di bawah ini.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl border border-slate-800/80 bg-[#070b16]/80 p-6 sm:p-7 backdrop-blur-xl">
              <h3 className="font-display text-xl font-bold text-white">Informasi Kontak</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Saya terbuka untuk proyek freelance, magang, maupun diskusi seputar teknologi web dan pengembangan frontend.
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-5 flex items-center gap-3.5 rounded-xl border border-[#2c67ed]/35 bg-[#2c67ed]/10 p-4 transition hover:bg-[#2c67ed]/20"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2c67ed] text-white shadow-[0_0_16px_rgba(44,103,237,0.6)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Email Langsung</div>
                  <div className="text-sm font-medium text-white">{PROFILE.email}</div>
                </div>
              </a>

              {/* Social Media Grid */}
              <div className="mt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Sosial Media
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, borderColor: 'rgba(44,103,237,0.7)' }}
                        className="flex items-center gap-3 rounded-xl border border-slate-800/90 bg-white/[0.02] p-3.5 transition-shadow hover:shadow-[0_0_20px_rgba(44,103,237,0.22)]"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2c67ed]/15 text-[#7aa7ff]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white">{social.name}</div>
                          <div className="truncate font-mono text-[11px] text-slate-400">
                            {social.handle}
                          </div>
                        </div>
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800/80 bg-[#070b16]/80 p-6 sm:p-8 backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium text-slate-300">
                    Nama Lengkap
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama Anda"
                    className="w-full rounded-xl border border-slate-800 bg-[#03050a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-medium text-slate-300">
                    Alamat Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    className="w-full rounded-xl border border-slate-800 bg-[#03050a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="subject" className="mb-2 block text-xs font-medium text-slate-300">
                  Subjek
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Diskusi proyek / Kolaborasi"
                  className="w-full rounded-xl border border-slate-800 bg-[#03050a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-xs font-medium text-slate-300">
                  Pesan
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tulis pesan Anda di sini..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-[#03050a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#2c67ed] focus:ring-2 focus:ring-[#2c67ed]/30"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 0 28px rgba(44,103,237,0.6)' }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2c67ed] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(44,103,237,0.45)] transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Kirim Pesan</span>
                </motion.button>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Pesan berhasil terkirim! Terima kasih.</span>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
