import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Tools", href: "/tools" },
  { label: "Why Me", href: "/why-me" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <>
      <motion.nav
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-2xl bg-[oklch(0.16_0.01_60/0.88)] border-b border-[oklch(0.30_0.01_60/0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <span className="font-display text-xl tracking-[-0.02em] cursor-pointer select-none" style={{ color: "var(--fg)" }}>
              Alton<span style={{ color: "var(--gold)" }}>Assists</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active = location === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <span className={`relative px-4 py-2 text-[0.8rem] font-light tracking-wide transition-colors duration-300 cursor-pointer ${
                    active ? "text-[oklch(0.82_0.13_82)]" : "text-[oklch(0.70_0.02_80)] hover:text-[oklch(0.96_0.015_80)]"
                  }`}>
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0.5 h-0.5 rounded-full"
                        style={{ background: "var(--gold)" }}
                      />
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden md:flex items-center gap-2 px-5 py-2 text-[0.75rem] font-medium tracking-[0.08em] uppercase cursor-pointer transition-all duration-300"
              style={{
                border: "1px solid oklch(0.82 0.13 82 / 0.5)",
                color: "var(--gold)",
                borderRadius: "var(--radius)",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = "oklch(0.82 0.13 82 / 0.08)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              Let's Talk
            </motion.button>
          </Link>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2" style={{ color: "var(--fg)" }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden"
            style={{ background: "oklch(0.18 0.01 60)", borderBottom: "1px solid var(--border)" }}
          >
            <div className="flex flex-col py-4 px-8 gap-0.5">
              {navLinks.map((link) => {
                const active = location === link.href;
                return (
                  <Link key={link.href} href={link.href}>
                    <span className={`block py-3 text-sm font-light cursor-pointer transition-colors ${
                      active ? "text-[oklch(0.82_0.13_82)]" : "text-[oklch(0.70_0.02_80)]"
                    }`}>{link.label}</span>
                  </Link>
                );
              })}
              <Link href="/contact">
                <span className="block mt-3 py-3 text-center text-xs font-medium uppercase tracking-[0.1em] cursor-pointer rounded"
                  style={{ background: "var(--gold)", color: "var(--ink)" }}>
                  Let's Talk
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
