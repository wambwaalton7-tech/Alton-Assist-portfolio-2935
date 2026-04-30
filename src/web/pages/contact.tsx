import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle, Clock, MessageSquare, Zap } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const faqs = [
  { q: "How quickly will you respond to my inquiry?", a: "Within 24 hours on business days. Usually much sooner." },
  { q: "Do you work with clients in different time zones?", a: "Absolutely. I'm flexible and adapt to your working hours." },
  { q: "What information should I include in my message?", a: "A brief description of your business, the tasks you need help with, and any timeline or availability requirements." },
];

const inputStyle = {
  background: "var(--muted)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  color: "var(--fg)",
  fontSize: "0.875rem",
  fontWeight: 300,
  outline: "none",
  transition: "border-color 0.3s ease",
  width: "100%",
  padding: "0.75rem 1rem",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) { setStatus("success"); setForm({ name: "", email: "", subject: "", message: "" }); }
      else throw new Error(data.error || "Something went wrong");
    } catch (err: any) { setStatus("error"); setErrorMsg(err.message || "Could not send message. Please try again."); }
  };

  const field = (name: string) => ({
    ...inputStyle,
    borderColor: focused === name ? "var(--gold)" : "oklch(0.30 0.01 60 / 0.5)",
  });

  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg)" }}>
      <section className="py-24 px-8 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, oklch(0.82 0.13 82 / 0.04), transparent 70%)" }} />
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader eyebrow="Contact" headline={"Let's start a\nconversation."} subtext="Ready to delegate and grow? Fill out the form or email me directly. I'll respond within 24 hours." />
        </div>
      </section>

      <section className="pb-28 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left */}
          <div className="lg:col-span-2 space-y-5">
            {[
              { icon: Mail, label: "Email Directly", value: "wambwaalton7@gmail.com", href: "mailto:wambwaalton7@gmail.com" },
            ].map((item) => (
              <motion.div key={item.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="p-6 rounded-[var(--radius)]" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
                <div className="w-9 h-9 rounded flex items-center justify-center mb-4" style={{ background: "oklch(0.82 0.13 82 / 0.07)" }}>
                  <item.icon size={15} style={{ color: "var(--gold)" }} />
                </div>
                <p className="eyebrow mb-2" style={{ fontSize: "0.6rem", color: "var(--muted-fg)" }}>{item.label}</p>
                <a href={item.href} className="gold-link text-sm font-light" style={{ color: "var(--gold)" }}>{item.value}</a>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.65, 0, 0.35, 1] }}
              className="p-6 rounded-[var(--radius)] space-y-5" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              {[
                { icon: Clock, label: "Response Time", value: "< 24 hours" },
                { icon: MessageSquare, label: "Preferred Contact", value: "Email or form" },
                { icon: Zap, label: "Availability", value: "Open to new clients" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded flex items-center justify-center shrink-0" style={{ background: "oklch(0.82 0.13 82 / 0.07)" }}>
                    <item.icon size={13} style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <p className="eyebrow" style={{ fontSize: "0.55rem", color: "var(--muted-fg)" }}>{item.label}</p>
                    <p className="text-sm font-light mt-0.5" style={{ color: "var(--fg)" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.16, ease: [0.65, 0, 0.35, 1] }}
              className="p-6 rounded-[var(--radius)]" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <p className="eyebrow mb-5" style={{ fontSize: "0.6rem", color: "var(--gold)" }}>Quick Answers</p>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="pb-3 last:pb-0" style={{ borderBottom: i < faqs.length - 1 ? "1px solid var(--border)" : "none" }}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left text-xs font-light cursor-pointer transition-colors duration-300" style={{ color: openFaq === i ? "var(--gold)" : "var(--fg)" }}>{faq.q}</button>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="text-xs font-light mt-2 leading-relaxed overflow-hidden" style={{ color: "var(--muted-fg)" }}>{faq.a}</motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }} className="lg:col-span-3">
            <div className="p-10 rounded-[var(--radius)] grain relative" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-20 text-center gap-4">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "oklch(0.82 0.13 82 / 0.08)" }}>
                      <CheckCircle size={28} style={{ color: "var(--gold)" }} />
                    </div>
                    <h3 className="font-display text-3xl" style={{ color: "var(--fg)" }}>Message sent.</h3>
                    <p className="text-sm font-light" style={{ color: "var(--muted-fg)" }}>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                    <button onClick={() => setStatus("idle")} className="mt-4 text-xs font-light cursor-pointer gold-link" style={{ color: "var(--gold)" }}>Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="eyebrow block mb-2" style={{ fontSize: "0.6rem", color: "var(--muted-fg)" }}>Full Name *</label>
                        <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" style={field("name")} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} />
                      </div>
                      <div>
                        <label className="eyebrow block mb-2" style={{ fontSize: "0.6rem", color: "var(--muted-fg)" }}>Email Address *</label>
                        <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" style={field("email")} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} />
                      </div>
                    </div>
                    <div>
                      <label className="eyebrow block mb-2" style={{ fontSize: "0.6rem", color: "var(--muted-fg)" }}>Subject *</label>
                      <select name="subject" required value={form.subject} onChange={handleChange} style={field("subject")} onFocus={() => setFocused("subject")} onBlur={() => setFocused(null)}>
                        <option value="" disabled>Select a subject...</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Service Quote Request">Service Quote Request</option>
                        <option value="Email & Calendar Management">Email & Calendar Management</option>
                        <option value="Social Media Management">Social Media Management</option>
                        <option value="Project Management">Project Management</option>
                        <option value="Content Writing">Content Writing</option>
                        <option value="Other Service">Other Service</option>
                      </select>
                    </div>
                    <div>
                      <label className="eyebrow block mb-2" style={{ fontSize: "0.6rem", color: "var(--muted-fg)" }}>Message *</label>
                      <textarea name="message" required value={form.message} onChange={handleChange} rows={6} placeholder="Tell me about your business and what you need help with..." style={{ ...field("message"), resize: "none" }} onFocus={() => setFocused("message")} onBlur={() => setFocused(null)} />
                    </div>
                    {status === "error" && (
                      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-xs font-light px-4 py-3 rounded" style={{ color: "oklch(0.80 0.15 25)", background: "oklch(0.62 0.22 25 / 0.08)", border: "1px solid oklch(0.62 0.22 25 / 0.25)" }}>
                        <AlertCircle size={13} />{errorMsg}
                      </motion.div>
                    )}
                    <motion.button type="submit" disabled={status === "loading"} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                      className="w-full py-3.5 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      style={{ background: "var(--gold)", color: "var(--ink)", borderRadius: "var(--radius)" }}>
                      {status === "loading" ? (
                        <><div className="w-4 h-4 border-2 border-[var(--ink)]/30 border-t-[var(--ink)] rounded-full animate-spin" />Sending...</>
                      ) : (
                        <><Send size={13} />Send Message</>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
