import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, User, Briefcase, Heart, Star } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const credentials = [
  { icon: Briefcase, label: "Professional VA", desc: "Skilled across 8+ service areas" },
  { icon: Star, label: "Detail-Oriented", desc: "Nothing slips through the cracks" },
  { icon: Heart, label: "Client-First", desc: "Your goals are my priority" },
  { icon: User, label: "Proactive", desc: "I anticipate needs before they arise" },
];

const timeline = [
  { year: "Today", title: "Alton Assists — Founder & VA", desc: "Running a full-service Virtual Assistance practice, helping businesses streamline operations and reclaim valuable time." },
  { year: "Prior", title: "Operations & Admin Experience", desc: "Built a strong foundation in administrative operations, communication management, and digital tools across multiple professional environments." },
  { year: "Foundation", title: "Skills & Certifications", desc: "Developed expertise in project management, content creation, and business communication tools through hands-on work and continuous learning." },
];

export default function About() {
  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.05), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}>
            <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>About Me</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05]" style={{ color: "var(--fg)" }}>
              Hi, I'm{" "}<span className="gradient-text">Alton Stephen</span>
            </h1>
            <p className="mt-6 text-base font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>
              I'm a Virtual Assistant with a passion for helping businesses operate more smoothly. My approach is simple: treat every client's work as if it were my own, show up consistently, and deliver results that matter.
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>
              I specialize in the tasks that eat up your time — email management, scheduling, research, social media, content, and more. Whether you're a solo entrepreneur or a growing team, I plug in seamlessly and start making an impact from day one.
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>
              I'm not just ticking boxes. I genuinely care about your success — I communicate proactively, flag issues before they become problems, and always bring a solutions-first mindset.
            </p>
            <Link href="/contact">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="mt-10 flex items-center gap-2 px-7 py-3.5 text-sm font-medium cursor-pointer"
                style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
                Work With Me <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.65, 0, 0.35, 1] }} className="relative flex justify-center">
            <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse at top, oklch(0.82 0.13 82 / 0.07), transparent 65%)" }} />
            <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full pointer-events-none" style={{ border: "1px solid oklch(0.82 0.13 82 / 0.2)" }} />

            <div className="relative w-full max-w-sm rounded-[var(--radius)] overflow-hidden"
              style={{ border: "1px solid oklch(0.82 0.13 82 / 0.2)", boxShadow: "0 40px 100px -20px oklch(0 0 0 / 0.6)" }}>
              <img src="/alton.png" alt="Alton Stephen" className="w-full object-cover object-top" />
              <div className="absolute bottom-0 left-0 right-0 h-28" style={{ background: "linear-gradient(to top, var(--bg), transparent)" }} />
            </div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
              className="absolute bottom-5 left-1/2 -translate-x-1/2 w-max px-5 py-3 rounded"
              style={{ background: "oklch(0.16 0.01 60 / 0.9)", backdropFilter: "blur(14px)", border: "1px solid oklch(0.82 0.13 82 / 0.2)" }}>
              <p className="text-xs font-light italic" style={{ color: "var(--fg)", whiteSpace: "nowrap" }}>"Reliable support, personally delivered."</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-8" style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Core Strengths" headline="What I bring to the table" center />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
            {credentials.map((c, i) => (
              <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="card-luxe p-7 text-center relative grain">
                <div className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "oklch(0.82 0.13 82 / 0.08)" }}>
                  <c.icon size={18} style={{ color: "var(--gold)" }} />
                </div>
                <h3 className="font-display text-xl mb-2" style={{ color: "var(--fg)" }}>{c.label}</h3>
                <p className="text-xs font-light" style={{ color: "var(--muted-fg)" }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <SectionHeader eyebrow="Background" headline="My professional journey" />
          <div className="mt-14 relative">
            <div className="absolute left-5 top-0 bottom-0 w-px" style={{ background: "oklch(0.82 0.13 82 / 0.2)" }} />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7, ease: [0.65, 0, 0.35, 1] }} className="relative pl-14">
                  <div className="absolute left-[15px] top-2 w-2.5 h-2.5 rounded-full" style={{ background: "var(--gold)", boxShadow: "0 0 8px oklch(0.82 0.13 82 / 0.5)" }} />
                  <p className="eyebrow mb-2" style={{ fontSize: "0.6rem", color: "var(--gold)" }}>{t.year}</p>
                  <h3 className="font-display text-xl mb-2" style={{ color: "var(--fg)" }}>{t.title}</h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>{t.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-8 text-center" style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="font-display text-4xl md:text-5xl" style={{ color: "var(--fg)" }}>Ready to work together?</h2>
          <p className="mt-4 text-sm font-light" style={{ color: "var(--muted-fg)" }}>Let's have a conversation about how I can support your business.</p>
          <Link href="/contact">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8 px-8 py-3.5 text-sm font-medium cursor-pointer"
              style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
              Let's Talk
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
