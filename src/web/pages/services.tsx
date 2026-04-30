import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Mail, Share2, FileSearch, FolderKanban, Headphones, PenLine, Plane, Mic, ChevronDown, ArrowRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const services = [
  { icon: Mail, title: "Email & Calendar Management", short: "Keep your inbox clean and your schedule optimized.", details: ["Inbox organization and zero-inbox strategies","Email drafting, responding, and filtering","Calendar scheduling and appointment management","Meeting coordination and reminders","Follow-up sequences and email templates"] },
  { icon: Share2, title: "Social Media Management", short: "Consistent, engaging social presence handled for you.", details: ["Content calendar planning and scheduling","Post creation and caption writing","Community engagement and comment management","Platform management (Instagram, LinkedIn, Twitter/X, Facebook)","Analytics reporting and performance insights"] },
  { icon: FileSearch, title: "Data Entry & Research", short: "Accurate data and actionable insights, delivered fast.", details: ["Web research and competitor analysis","Data collection, entry, and organization","Spreadsheet management and cleanup","Market research and summarized reports","Lead list building and CRM data entry"] },
  { icon: FolderKanban, title: "Project Management", short: "Keep projects on track, on time, and on budget.", details: ["Task breakdown and timeline creation","Progress tracking and status updates","Team coordination and follow-ups","Notion, Asana, Trello, and ClickUp management","Meeting notes and action item tracking"] },
  { icon: Headphones, title: "Customer Support", short: "Responsive, professional support for your clients.", details: ["Ticket management and response handling","Live chat and email support","FAQ documentation creation","Customer follow-up and feedback collection","Issue escalation management"] },
  { icon: PenLine, title: "Content Writing / Copywriting", short: "Words that work — clear, compelling, on-brand.", details: ["Blog posts and articles","Social media captions and scripts","Email newsletters and campaigns","Website copy and landing pages","Proofreading and editing"] },
  { icon: Plane, title: "Travel Planning", short: "Seamless travel logistics so you arrive ready.", details: ["Flight and accommodation research and booking","Itinerary creation and management","Visa and travel document checklist","Transportation arrangements","Travel expense tracking"] },
  { icon: Mic, title: "Transcription", short: "Accurate, clean transcripts from audio or video.", details: ["Meeting and interview transcription","Podcast and video content transcription","Verbatim or clean transcription formats","Timestamps and speaker identification","Quick turnaround on urgent projects"] },
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.04), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Services" headline={"Everything you need,\nnone of the overhead."} subtext="Professional Virtual Assistance across 8 service areas. Pick what you need, or let's build a custom package." />
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
              className="cursor-pointer transition-all duration-500"
              style={{
                background: "var(--card)",
                border: `1px solid ${openIndex === i ? "oklch(0.82 0.13 82 / 0.35)" : "var(--border)"}`,
                borderRadius: "var(--radius)",
                boxShadow: openIndex === i ? "0 20px 60px -20px oklch(0.82 0.13 82 / 0.12)" : "none",
              }}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <div className="p-6 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded flex items-center justify-center shrink-0" style={{ background: "oklch(0.82 0.13 82 / 0.07)" }}>
                    <s.icon size={17} style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl leading-tight" style={{ color: "var(--fg)" }}>{s.title}</h3>
                    <p className="mt-1 text-xs font-light" style={{ color: "var(--muted-fg)" }}>{s.short}</p>
                  </div>
                </div>
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }} className="shrink-0 mt-1">
                  <ChevronDown size={16} style={{ color: "var(--gold)" }} />
                </motion.div>
              </div>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }} className="overflow-hidden">
                    <div className="px-6 pb-6 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                      <ul className="space-y-2.5">
                        {s.details.map((d, di) => (
                          <motion.li key={di} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: di * 0.04 }} className="flex items-start gap-2.5 text-sm font-light" style={{ color: "var(--muted-fg)" }}>
                            <span className="w-1 h-1 rounded-full mt-2 shrink-0" style={{ background: "var(--gold)" }} />
                            {d}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative p-12 rounded-[var(--radius)] grain"
            style={{ background: "var(--card)", border: "1px solid oklch(0.82 0.13 82 / 0.25)", boxShadow: "0 30px 80px -30px oklch(0.82 0.13 82 / 0.2)" }}>
            <div className="absolute inset-0 rounded-[var(--radius)] pointer-events-none" style={{ background: "radial-gradient(ellipse at top, oklch(0.82 0.13 82 / 0.06), transparent 65%)" }} />
            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl" style={{ color: "var(--fg)" }}>Custom pricing for your needs</h3>
              <p className="mt-4 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>Every business is different. Let's talk through what you need, and I'll put together a package that fits.</p>
              <Link href="/contact">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-8 px-8 py-3.5 text-sm font-medium cursor-pointer inline-flex items-center gap-2"
                  style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
                  Get a Quote <ArrowRight size={14} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
