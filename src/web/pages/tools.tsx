import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";

const toolGroups = [
  { category: "Productivity & Workspace", tools: [
    { name: "Notion", desc: "Project management, knowledge bases, client wikis, and task tracking.", icon: "N", color: "#ffffff" },
    { name: "Google Workspace", desc: "Gmail, Drive, Docs, Sheets, Calendar — the full productivity suite.", icon: "G", color: "#4285F4" },
    { name: "Microsoft 365", desc: "Word, Excel, PowerPoint, Outlook for enterprise-level deliverables.", icon: "M", color: "#0078D4" },
  ]},
  { category: "Communication & Meetings", tools: [
    { name: "Slack", desc: "Real-time messaging, channel management, and team coordination.", icon: "S", color: "#E01E5A" },
    { name: "Zoom", desc: "Virtual meetings, webinar support, and recorded session management.", icon: "Z", color: "#2D8CFF" },
    { name: "Microsoft Teams", desc: "Enterprise communication, file sharing, and video conferencing.", icon: "T", color: "#5059C9" },
  ]},
  { category: "Creative & Design", tools: [
    { name: "Canva", desc: "Social media graphics, presentations, brand assets, and visual content.", icon: "C", color: "#00C4CC" },
  ]},
];

export default function Tools() {
  const allTools = toolGroups.flatMap((g) => g.tools);
  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.04), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader eyebrow="Tools & Platforms" headline={"The stack I bring\nto every project."} subtext="Proficiency with industry-standard tools means I'm operational from day one — no ramp-up required." />
        </div>
      </section>

      <section className="pb-16 px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {allTools.map((tool, i) => (
            <motion.div key={tool.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
              whileHover={{ scale: 1.06, boxShadow: "0 0 24px oklch(0.82 0.13 82 / 0.12)" }}
              className="flex items-center gap-3 px-5 py-2.5 rounded-full cursor-default transition-all"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-[0.6rem] font-bold text-white shrink-0" style={{ background: tool.color }}>{tool.icon}</div>
              <span className="text-sm font-light" style={{ color: "var(--fg)" }}>{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="hairline max-w-7xl mx-auto mb-20" />

      <section className="pb-28 px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {toolGroups.map((group) => (
            <div key={group.category}>
              <motion.p initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="eyebrow mb-8" style={{ color: "var(--gold)" }}>
                {group.category}
              </motion.p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.tools.map((tool, i) => (
                  <motion.div key={tool.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                    className="card-luxe p-6 flex gap-5 items-start">
                    <div className="w-11 h-11 rounded flex items-center justify-center text-lg font-bold text-white shrink-0" style={{ background: tool.color }}>{tool.icon}</div>
                    <div>
                      <h4 className="font-display text-xl mb-1.5" style={{ color: "var(--fg)" }}>{tool.name}</h4>
                      <p className="text-xs font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>{tool.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-10 rounded-[var(--radius)]"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <h3 className="font-display text-2xl mb-3" style={{ color: "var(--fg)" }}>Using something different?</h3>
            <p className="text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>I adapt quickly to new tools and platforms. If your workflow uses software not listed here, I'll get up to speed without slowing down your operations.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
