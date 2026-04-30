import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Clock, TrendingUp, CheckCircle } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const caseStudies = [
  {
    tag: "Email Management", title: "Inbox Zero for a Busy E-commerce Founder",
    summary: "A solo e-commerce entrepreneur was drowning in 300+ unread emails daily. Implemented a full inbox management system, reducing response time by 70% and achieving consistent inbox zero within 2 weeks.",
    results: [{ icon: TrendingUp, metric: "70%", label: "Faster response time" }, { icon: CheckCircle, metric: "300+", label: "Emails organized" }, { icon: Clock, metric: "2 wks", label: "To inbox zero" }],
    tags: ["Email Management", "System Setup", "Communication"], screenshot: "/email-management.png",
  },
  {
    tag: "Social Media", title: "Consistent Social Presence for a Coaching Business",
    summary: "Managed end-to-end social media content for a life coach across Instagram and LinkedIn. Delivered 30 pieces of content per month, maintained brand voice, and grew engagement significantly.",
    results: [{ icon: TrendingUp, metric: "30+", label: "Posts/month" }, { icon: CheckCircle, metric: "3x", label: "Engagement growth" }, { icon: Clock, metric: "8 hrs", label: "Saved weekly" }],
    tags: ["Social Media", "Content", "Canva"],
  },
  {
    tag: "Project Management", title: "Notion Personal Project Management Hub",
    summary: "Built a comprehensive Notion workspace for a freelancer — centralising client work, tasks, and finances in one dashboard. Eliminated the need for multiple separate tools by combining project tracking, client CRM, and invoicing in a single lightweight system.",
    results: [{ icon: TrendingUp, metric: "All-in-1", label: "Hub for tasks, clients & invoices" }, { icon: CheckCircle, metric: "6+", label: "Modules built" }, { icon: Clock, metric: "Zero", label: "Context switching" }],
    features: ["Dashboard — high-level overview of active projects and quick actions","Projects — track ongoing initiatives like Notion setups and website redesigns","Tasks — break down project to-dos with clear ownership","Clients — manage contacts, preferences, and history","Invoices — handle billing, payment status, and revenue tracking","Ideas — capture future concepts and feature requests","Analytics — monitor progress, deadlines, and time tracking"],
    purpose: "Reduces context switching by combining task management, client CRM, and invoicing inside Notion. Ideal for solo operators or small teams who want a lightweight, all-in-one solution without paying for multiple separate tools.",
    tags: ["Notion", "Project Management", "CRM", "Invoicing", "Systems"], screenshot: "/notion-dashboard.png",
  },
  {
    tag: "Research", title: "Market Research Report for a SaaS Startup",
    summary: "Conducted comprehensive competitor analysis and market research for a B2B SaaS startup preparing for a funding round. Delivered a 20-page structured report with actionable insights.",
    results: [{ icon: TrendingUp, metric: "20 pg", label: "Detailed report" }, { icon: CheckCircle, metric: "15+", label: "Competitors analyzed" }, { icon: Clock, metric: "5 days", label: "Delivery" }],
    tags: ["Research", "Data", "Reports"],
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.04), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader eyebrow="Portfolio" headline={"Real work.\nReal results."} subtext="A selection of client projects demonstrating the impact of reliable VA support across different industries and needs." />
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
          {caseStudies.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.1, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
              className="rounded-[var(--radius)] overflow-hidden group relative"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              {/* Gold top line */}
              <div className="h-px" style={{ background: "linear-gradient(90deg, var(--gold), transparent)" }} />

              {/* Screenshot */}
              {"screenshot" in c && c.screenshot && (
                <div className="relative overflow-hidden" style={{ borderBottom: "1px solid var(--border)" }}>
                  <img src={c.screenshot} alt={c.title} className="w-full object-cover object-top max-h-52 group-hover:scale-[1.02] transition-transform duration-700" />
                  <div className="absolute bottom-0 left-0 right-0 h-12" style={{ background: "linear-gradient(to top, var(--card), transparent)" }} />
                </div>
              )}

              <div className="p-8">
                <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>{c.tag}</p>
                <h3 className="font-display text-2xl leading-tight mb-4" style={{ color: "var(--fg)" }}>{c.title}</h3>
                <p className="text-sm font-light leading-relaxed mb-5" style={{ color: "var(--muted-fg)" }}>{c.summary}</p>

                {"features" in c && Array.isArray(c.features) && (
                  <div className="mb-5">
                    <p className="eyebrow mb-3" style={{ fontSize: "0.6rem", color: "var(--gold)" }}>Key Features</p>
                    <ul className="space-y-2">
                      {(c.features as string[]).map((f, fi) => (
                        <li key={fi} className="flex items-start gap-2 text-xs font-light" style={{ color: "var(--muted-fg)" }}>
                          <span className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: "var(--gold)" }} />{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {"purpose" in c && typeof c.purpose === "string" && (
                  <div className="mb-6 px-4 py-3 rounded" style={{ background: "oklch(0.82 0.13 82 / 0.04)", borderLeft: "2px solid var(--gold-soft)" }}>
                    <p className="text-xs font-light italic leading-relaxed" style={{ color: "var(--muted-fg)" }}>{c.purpose}</p>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 mb-6">
                  {c.results.map((r, ri) => (
                    <div key={ri} className="text-center p-3 rounded" style={{ background: "var(--muted)", border: "1px solid var(--border)" }}>
                      <r.icon size={12} className="mx-auto mb-1.5" style={{ color: "var(--gold)" }} />
                      <p className="font-display text-lg" style={{ color: "var(--gold)" }}>{r.metric}</p>
                      <p className="text-[0.65rem] font-light mt-0.5 leading-tight" style={{ color: "var(--muted-fg)" }}>{r.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {c.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-[0.65rem] font-light rounded-full" style={{ border: "1px solid var(--border)", color: "var(--muted-fg)" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="p-12 rounded-[var(--radius)]" style={{ background: "var(--card)", border: "1px solid oklch(0.82 0.13 82 / 0.2)" }}>
            <h3 className="font-display text-3xl md:text-4xl" style={{ color: "var(--fg)" }}>Want to see more specific work?</h3>
            <p className="mt-4 text-sm font-light leading-relaxed" style={{ color: "var(--muted-fg)" }}>I'm happy to share detailed samples, references, or do a discovery call to discuss how I can contribute to your projects.</p>
            <Link href="/contact">
              <motion.button whileHover={{ scale: 1.02 }} className="mt-8 px-8 py-3.5 text-sm font-medium cursor-pointer inline-flex items-center gap-2"
                style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
                Request Work Samples <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
