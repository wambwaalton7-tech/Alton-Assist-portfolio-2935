import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  subtext?: string;
  center?: boolean;
}

export default function SectionHeader({ eyebrow, headline, subtext, center = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      className={center ? "text-center" : ""}
    >
      <p className="eyebrow mb-4" style={{ color: "var(--gold)" }}>{eyebrow}</p>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.08]" style={{ color: "var(--fg)" }}>
        {headline}
      </h2>
      {subtext && (
        <p className="mt-5 text-base font-light leading-relaxed max-w-2xl" style={{ color: "var(--muted-fg)" }}>
          {subtext}
        </p>
      )}
    </motion.div>
  );
}
