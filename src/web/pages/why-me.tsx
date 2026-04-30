import { motion } from "framer-motion";
import { Link } from "wouter";
import { Shield, Zap, MessageSquare, Clock, TrendingUp, Heart, ArrowRight, CheckCircle2, X } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const differentiators = [
  { icon: Shield, title: "Confidentiality First", desc: "Your business information is treated with absolute discretion. I sign NDAs and maintain strict privacy standards on every engagement." },
  { icon: Zap, title: "Fast, No-Nonsense Execution", desc: "No lengthy onboarding, no hand-holding. I understand what's needed, execute efficiently, and deliver on time — every time." },
  { icon: MessageSquare, title: "Proactive Communication", desc: "I don't wait to be asked for updates. You'll always know where things stand, what's been done, and what's coming next." },
  { icon: Clock, title: "Flexible Availability", desc: "I work around your schedule and time zone requirements — not the other way around. Deadlines are non-negotiable for me." },
  { icon: TrendingUp, title: "Quality Over Quantity", desc: "I take on a curated number of clients to ensure every single one gets my full attention and best work." },
  { icon: Heart, title: "Genuine Investment", desc: "This isn't just a job. I treat your goals as my own and bring genuine care to everything I do." },
];

const comparisonRows = [
  { point: "Personal, responsive communication", me: true, generic: false },
  { point: "Curated client roster — full attention guaranteed", me: true, generic: false },
  { point: "Proactive updates & flag raising", me: true, generic: false },
  { point: "Flexible hours & time zone adaptability", me: true, generic: false },
  { point: "Expertise across 8 service areas", me: true, generic: true },
  { point: "Confidentiality & NDA compliance", me: true, generic: false },
  { point: "Cookie-cutter service packages", me: false, generic: true },
  { point: "Slow onboarding processes", me: false, generic: true },
];

export default function WhyMe() {
  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.06), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <SectionHeader eyebrow="Why Alton Assists" headline={"Why choose me\nover the alternatives?"} subtext="There are plenty of VAs out there. Here's what makes working with me different." center />
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ border: "1px solid var(--border)", borderRadius: "var(--radius)", overflow: "hidden" }}>
            {[
              { value: "Personal", label: "Not a faceless agency — you work directly with me" },
              { value: "Reliable", label: "Consistent quality, on time, every time" },
              { value: "Invested", label: "I care about outcomes, not just task completion" },
            ].map((s, i) => (
              <motion.div key={s.value} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
                className="p-10 text-center" style={{ background: "var(--card)", borderRight: i < 2 ? "1px solid var(--border)" : "none" }}>
                <p className="font-display text-4xl mb-2 gradient-text">{s.value}</p>
                <p className="text-xs font-light" style={{ color: "var(--muted-fg)" }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8" style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="What Sets Me Apart" headline="6 reasons clients choose Alton Assists" center />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-14">
            {differentiators.map((d, i) => (
              <motion.div key={d.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="card-luxe p-7 relative grain" style={{ background: "var(--muted)" }}>
                <div className="w-10 h-10 rounded flex items-center justify-center mb-5" style={{ background: "oklch(0.82 0.13 82 / 0.08)" }}>
                  <d.icon size={16} style={{ color: "var(--gold)" }} />
                </div>
                <h3 className="font-display text-xl mb-2" style={{ color: "var(--fg)" }}>{d.title}</h3>
                <p className="text-xs font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-8">
        <div className="max-w-4xl mx-auto">
          <SectionHeader eyebrow="The Comparison" headline="Alton Assists vs. generic VA services" center />
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="mt-14 rounded-[var(--radius)] overflow-hidden" style={{ border: "1px solid var(--border)" }}>
            <div className="grid grid-cols-3 px-6 py-4" style={{ background: "var(--muted)" }}>
              <span className="text-xs font-light" style={{ color: "var(--muted-fg)" }}>Feature</span>
              <span className="eyebrow text-center" style={{ fontSize: "0.6rem", color: "var(--gold)" }}>Alton Assists</span>
              <span className="text-xs font-light text-center" style={{ color: "var(--muted-fg)" }}>Generic VA</span>
            </div>
            {comparisonRows.map((row, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="grid grid-cols-3 px-6 py-4 items-center" style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}>
                <span className="text-xs font-light pr-4" style={{ color: "var(--muted-fg)" }}>{row.point}</span>
                <div className="flex justify-center">{row.me ? <CheckCircle2 size={16} style={{ color: "var(--gold)" }} /> : <X size={16} style={{ color: "oklch(0.62 0.22 25)" }} />}</div>
                <div className="flex justify-center">{row.generic ? <CheckCircle2 size={16} style={{ color: "var(--muted-fg)" }} /> : <X size={16} style={{ color: "oklch(0.62 0.22 25)" }} />}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="pb-24 px-8" style={{ background: "var(--card)", borderTop: "1px solid var(--border)" }}>
        <div className="max-w-4xl mx-auto py-20">
          <SectionHeader eyebrow="Client Voices" headline="What clients say" center />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14">
            {[
              { quote: "Alton transformed the way I handle my inbox. I reclaimed hours every week and haven't looked back.", name: "Client A", role: "E-commerce Founder" },
              { quote: "Reliable, professional, and genuinely invested in my business. Exactly what I needed in a VA.", name: "Client B", role: "Business Coach" },
            ].map((t, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}
                className="p-8 rounded-[var(--radius)]" style={{ background: "var(--muted)", border: "1px solid var(--border)" }}>
                <p className="font-display text-4xl mb-4 leading-none" style={{ color: "var(--gold)", opacity: 0.5 }}>"</p>
                <p className="text-sm font-light leading-relaxed italic mb-6" style={{ color: "var(--fg)" }}>{t.quote}</p>
                <p className="font-display text-base" style={{ color: "var(--fg)" }}>{t.name}</p>
                <p className="eyebrow mt-1" style={{ fontSize: "0.6rem", color: "var(--gold)", opacity: 0.7 }}>{t.role}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs font-light mt-6" style={{ color: "var(--muted-fg)", opacity: 0.5 }}>* Names withheld for confidentiality</p>
        </div>
      </section>

      <section className="py-32 px-8 text-center relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.82 0.13 82 / 0.06), transparent 70%)" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display text-5xl md:text-6xl" style={{ color: "var(--fg)" }}>
            Convinced? Let's get{" "}<span className="gradient-text">to work.</span>
          </h2>
          <p className="mt-5 text-sm font-light" style={{ color: "var(--muted-fg)" }}>One conversation is all it takes to find out if we're the right fit.</p>
          <Link href="/contact">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-10 px-10 py-3.5 text-sm font-medium cursor-pointer inline-flex items-center gap-2"
              style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
              Start the Conversation <ArrowRight size={14} />
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
