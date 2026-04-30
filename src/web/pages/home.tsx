import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { Mail, Share2, FileSearch, FolderKanban, Headphones, PenLine, Plane, Mic, ArrowRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const services = [
  { icon: Mail, label: "Email & Calendar Management" },
  { icon: Share2, label: "Social Media Management" },
  { icon: FileSearch, label: "Data Entry & Research" },
  { icon: FolderKanban, label: "Project Management" },
  { icon: Headphones, label: "Customer Support" },
  { icon: PenLine, label: "Content Writing" },
  { icon: Plane, label: "Travel Planning" },
  { icon: Mic, label: "Transcription" },
];

const stats = [
  { value: "100%", label: "Client Satisfaction" },
  { value: "8+", label: "Services Offered" },
  { value: "6+", label: "Tools Mastered" },
  { value: "Fast", label: "Turnaround Time" },
];

const tools = ["Notion", "Google Workspace", "Slack", "Zoom", "Canva", "Microsoft 365", "Teams"];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Grain overlay */}
        <div className="grain absolute inset-0 pointer-events-none z-0" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 max-w-7xl mx-auto px-8 pt-28 pb-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <div>
              <p className="eyebrow reveal-up reveal-up-1" style={{ color: "var(--gold)" }}>
                ● Available for new clients
              </p>

              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl leading-[1.0] mt-5 reveal-up reveal-up-2" style={{ color: "var(--fg)" }}>
                Your business,{" "}
                <em className="gradient-text not-italic">supported</em>{" "}
                at every step.
              </h1>

              <p className="mt-7 text-base font-light leading-relaxed max-w-md reveal-up reveal-up-3" style={{ color: "var(--muted-fg)" }}>
                I'm Alton Stephen — a Virtual Assistant delivering reliable, personal support so you can focus on what actually grows your business.
              </p>

              <div className="mt-10 flex flex-wrap gap-4 reveal-up reveal-up-4">
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3.5 text-sm font-medium tracking-wide cursor-pointer transition-all duration-300"
                    style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}
                  >
                    Let's Work Together
                  </motion.button>
                </Link>
                <Link href="/services">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3.5 text-sm font-light tracking-wide cursor-pointer flex items-center gap-2 transition-all duration-300"
                    style={{ border: "1px solid oklch(0.82 0.13 82 / 0.35)", color: "var(--gold)", borderRadius: "var(--radius)" }}
                  >
                    View Services <ArrowRight size={14} />
                  </motion.button>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-6 reveal-up reveal-up-5">
                {["Responsive & Reliable", "Detail-Oriented", "Confidential & Trustworthy"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-xs font-light" style={{ color: "var(--muted-fg)" }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--gold)" }} />
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Photo */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
              className="relative hidden lg:flex justify-center"
            >
              {/* Gold ambient */}
              <div className="absolute -inset-8 rounded-3xl pointer-events-none" style={{
                background: "radial-gradient(ellipse at top, oklch(0.82 0.13 82 / 0.10), transparent 65%)"
              }} />

              <div className="relative w-[390px] rounded-[var(--radius)] overflow-hidden"
                style={{ border: "1px solid oklch(0.82 0.13 82 / 0.22)", boxShadow: "0 40px 100px -20px oklch(0 0 0 / 0.6), 0 30px 80px -30px oklch(0.82 0.13 82 / 0.25)" }}>
                <img src="/alton-hero.png" alt="Alton Stephen" className="w-full object-cover object-top" />
                <div className="absolute bottom-0 left-0 right-0 h-36" style={{ background: "linear-gradient(to top, var(--bg), transparent)" }} />

                {/* Name badge */}
                <div className="absolute bottom-5 left-5 right-5 px-4 py-3 rounded flex items-center justify-between"
                  style={{ background: "oklch(0.16 0.01 60 / 0.85)", backdropFilter: "blur(12px)", border: "1px solid oklch(0.82 0.13 82 / 0.2)" }}>
                  <div>
                    <p className="font-display text-sm tracking-[-0.01em]" style={{ color: "var(--fg)" }}>Alton Stephen</p>
                    <p className="eyebrow mt-0.5" style={{ fontSize: "0.6rem", color: "var(--gold)" }}>Virtual Assistant</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-light" style={{ color: "var(--muted-fg)" }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--gold)" }} />
                    Available
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute -top-3 -right-3 w-20 h-20 rounded-full pointer-events-none" style={{ border: "1px solid oklch(0.82 0.13 82 / 0.15)" }} />
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="absolute bottom-10 left-8 flex flex-col items-center gap-2">
            <span className="eyebrow" style={{ fontSize: "0.55rem", color: "var(--muted-fg)" }}>Scroll</span>
            <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-px h-10" style={{ background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS ── */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--card)" }}>
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.7, ease: [0.65, 0, 0.35, 1] }} className="text-center">
                <p className="font-display text-4xl md:text-5xl" style={{ background: "linear-gradient(135deg, oklch(0.86 0.14 85), oklch(0.72 0.12 75))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</p>
                <p className="mt-1.5 text-xs font-light tracking-wide" style={{ color: "var(--muted-fg)" }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-28 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <SectionHeader eyebrow="What I Do" headline={"Services built\naround your needs"} subtext="From inbox zero to project delivery — I handle the details so you don't have to." />
            <Link href="/services">
              <span className="gold-link flex items-center gap-2 text-xs font-light tracking-wide cursor-pointer whitespace-nowrap" style={{ color: "var(--gold)" }}>
                All Services <ArrowRight size={12} />
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {services.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                className="card-luxe p-6 flex flex-col gap-4"
              >
                <div className="w-9 h-9 rounded flex items-center justify-center" style={{ background: "oklch(0.82 0.13 82 / 0.08)" }}>
                  <s.icon size={16} style={{ color: "var(--gold)" }} />
                </div>
                <span className="text-sm font-light leading-snug" style={{ color: "var(--fg)" }}>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="py-28 px-8" style={{ background: "var(--card)" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader eyebrow="About Alton" headline={"Not just support.\nA real partner."} />
            <p className="mt-6 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>
              I'm Alton Stephen — a dedicated Virtual Assistant who believes every business deserves reliable, high-quality support. I bring attention to detail, proactive communication, and a genuine commitment to helping you succeed.
            </p>
            <Link href="/about">
              <span className="gold-link mt-8 inline-flex items-center gap-2 text-xs font-light tracking-wide cursor-pointer" style={{ color: "var(--gold)" }}>
                My full story <ArrowRight size={12} />
              </span>
            </Link>
          </div>
          <div className="relative rounded-[var(--radius)] p-8 grain" style={{ background: "var(--muted)", border: "1px solid var(--border)" }}>
            {[
              "Clear, timely communication — always",
              "Confidentiality treated as non-negotiable",
              "Solutions-first approach to every task",
              "Flexible availability across time zones",
            ].map((point, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6, ease: [0.65, 0, 0.35, 1] }} className="flex items-start gap-3 mb-5 last:mb-0">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                <span className="text-sm font-light leading-relaxed" style={{ color: "var(--fg)" }}>{point}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS MARQUEE ── */}
      <section className="py-20 px-8" style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto mb-8">
          <p className="eyebrow text-center" style={{ color: "var(--muted-fg)" }}>Tools I work with</p>
        </div>
        <div className="overflow-hidden">
          <div className="marquee-track gap-4">
            {[...tools, ...tools].map((tool, i) => (
              <span key={i} className="px-6 py-2.5 rounded-full text-xs font-light flex-shrink-0 mx-2"
                style={{ border: "1px solid var(--border)", color: "var(--muted-fg)" }}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-36 px-8 text-center relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.82 0.13 82 / 0.06), transparent 70%)" }} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }} className="relative z-10 max-w-2xl mx-auto">
          <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Ready to start?</p>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.08]" style={{ color: "var(--fg)" }}>
            Let's take things off{" "}
            <em className="gradient-text not-italic">your plate.</em>
          </h2>
          <p className="mt-6 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>
            Reach out today and let's discuss how I can support your business goals.
          </p>
          <Link href="/contact">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="mt-10 px-10 py-3.5 text-sm font-medium tracking-wide cursor-pointer"
              style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
