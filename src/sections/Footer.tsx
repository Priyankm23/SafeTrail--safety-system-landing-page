"use client";

import Image from "next/image";
import { GitBranch, Mail, ExternalLink } from "lucide-react";
import Link from "next/link";

const repoLinks = [
  { label: "Tourist App",         href: "https://github.com/Meetpatel006/smart-safety" },
  { label: "Authority Dashboard", href: "https://github.com/Priyankm23/authority-dashboard" },
  { label: "Backend API",         href: "https://github.com/Priyankm23/smart-tourist-safety-app-backend" },
  { label: "Path Deviation",      href: "https://github.com/Meetpatel006/path-deviation" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-12 bg-beige-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ background: "radial-gradient(circle at 20% 80%, rgba(29,111,196,0.10) 0%, transparent 50%)" }} className="absolute inset-0" />
        <div style={{ background: "radial-gradient(circle at 80% 20%, rgba(15,155,107,0.08) 0%, transparent 50%)" }} className="absolute inset-0" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, rgba(255,255,255,0.5) 0px, rgba(255,255,255,0.5) 1px, transparent 1px, transparent 72px)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ── Top: Brand + Links ────────────── */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-16 pb-16 border-b border-white/10 items-start">

          {/* Brand Column */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3.5 group w-fit">
              <Image
                src="/safetrail-logo.png"
                alt="SafeTrail Logo"
                width={52}
                height={52}
                className="w-12 h-12 object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <span className="text-3xl sm:text-4xl font-medium tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                Safe<span className="text-electric-blue">Trail</span>
              </span>
            </Link>

            <p className="text-white/70 text-base leading-relaxed max-w-md">
              Smart Tourist Safety Monitoring &amp; Incident Response System. Built with dynamic geofencing, risk scoring, and Polygon L2 blockchain trust.
            </p>

            <div className="flex gap-3 mt-1">
              <Link
                href="https://github.com/Meetpatel006"
                target="_blank"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-white/70 hover:text-white hover:bg-electric-blue hover:border-electric-blue transition-all"
                title="GitHub"
              >
                <GitBranch className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:priyankm2325@gmail.com"
                className="w-10 h-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center text-white/70 hover:text-white hover:bg-electric-blue hover:border-electric-blue transition-all"
                title="Contact Email"
              >
                <Mail className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Repositories Column */}
          <div className="flex flex-col gap-4 md:items-end">
            <div>
              <h4 className="text-white/60 font-extrabold text-xs uppercase tracking-[0.2em] mb-4" style={{ fontFamily: "var(--font-display)" }}>
                Repositories
              </h4>
              <div className="flex flex-col gap-3">
                {repoLinks.map((r) => (
                  <Link
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    className="flex items-center gap-2.5 text-base font-semibold text-white/75 hover:text-electric-blue transition-colors group/link py-1"
                  >
                    <GitBranch className="w-4 h-4 flex-shrink-0 text-white/40 group-hover/link:text-electric-blue transition-colors" />
                    {r.label}
                    <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* ── Bottom Bar ────────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
          <p className="text-center md:text-left">
            &copy; {currentYear} SafeTrail Project &middot; Open-Source under Academic License
          </p>
          <div className="flex gap-6 text-xs font-extrabold uppercase tracking-widest text-white/60">
            <Link href="https://github.com/Meetpatel006/smart-safety" target="_blank" className="hover:text-white transition-colors">
              Source Code
            </Link>
            <Link href="https://safetrail-authority-dashboard.vercel.app/" target="_blank" className="hover:text-white transition-colors">
              Live Demo
            </Link>
            <Link href="https://github.com/Meetpatel006/smart-safety/releases" target="_blank" className="hover:text-white transition-colors">
              Releases
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
