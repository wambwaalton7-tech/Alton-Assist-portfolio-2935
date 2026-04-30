import { Link } from "wouter";
import { Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--ink)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          <div>
            <span className="font-display text-2xl tracking-[-0.02em]" style={{ color: "var(--fg)" }}>
              Alton<span style={{ color: "var(--gold)" }}>Assists</span>
            </span>
            <p className="mt-4 text-sm font-light leading-relaxed max-w-xs" style={{ color: "var(--muted-fg)" }}>
              Reliable support, personally delivered. Professional Virtual Assistance for businesses that want to grow without the overhead.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Navigation</p>
            <ul className="space-y-2.5">
              {["/","About","/about","Services","/services","Portfolio","/portfolio","Tools","/tools","Why Me","/why-me","Contact","/contact"].reduce<{label:string;href:string}[]>((acc,_,i,arr) => {
                if (i % 2 === 0) acc.push({ label: arr[i] as string, href: arr[i+1] as string });
                return acc;
              }, [
                {label:"Home",href:"/"},
                {label:"About",href:"/about"},
                {label:"Services",href:"/services"},
                {label:"Portfolio",href:"/portfolio"},
                {label:"Tools",href:"/tools"},
                {label:"Why Me",href:"/why-me"},
                {label:"Contact",href:"/contact"},
              ]).map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>
                    <span className="gold-link text-sm font-light cursor-pointer" style={{ color: "var(--muted-fg)" }}>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5" style={{ color: "var(--gold)" }}>Get In Touch</p>
            <a href="mailto:wambwaalton7@gmail.com" className="gold-link flex items-center gap-2 text-sm font-light" style={{ color: "var(--muted-fg)" }}>
              <Mail size={13} style={{ color: "var(--gold)" }} />
              wambwaalton7@gmail.com
            </a>
            <div className="flex items-center gap-3 mt-6">
              <a href="https://www.linkedin.com/in/alton-stephen-a58871406/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="p-2 rounded transition-all duration-300 hover:opacity-100"
                style={{ border: "1px solid oklch(0.30 0.01 60 / 0.5)", color: "var(--muted-fg)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.30 0.01 60 / 0.5)"; (e.currentTarget as HTMLElement).style.color = "var(--muted-fg)"; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://wa.me/254799780566" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="p-2 rounded transition-all duration-300"
                style={{ border: "1px solid oklch(0.30 0.01 60 / 0.5)", color: "var(--muted-fg)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.30 0.01 60 / 0.5)"; (e.currentTarget as HTMLElement).style.color = "var(--muted-fg)"; }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hairline mt-14 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>
          <span>© {year} Alton Assists. All rights reserved.</span>
          <span style={{ fontFamily: "'JetBrains Mono'" }}>Reliable support, personally delivered.</span>
        </div>
      </div>
    </footer>
  );
}
