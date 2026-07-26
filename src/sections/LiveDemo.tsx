"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  LayoutDashboard,
  GitBranch,
  Download,
  ExternalLink,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function LiveDemo() {
  return (
    <section id="demo" className="py-24 section-white relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px), repeating-linear-gradient(90deg, #8a6642 0px, #8a6642 1px, transparent 1px, transparent 72px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* ── Header ──────────────────────────────────── */}
        <div className="mb-14">
          <p className="eyebrow mb-4">Try the system</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black text-beige-900 leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Explore & experience<br />
              <span className="text-electric-blue">SafeTrail live</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
              className="text-beige-600 md:max-w-xs text-sm leading-relaxed"
            >
              Access the authority command dashboard, install the Android app, or dive into the open-source repositories.
            </motion.p>
          </div>
        </div>

        {/* ── Primary Action Cards ────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Authority Dashboard Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative flex flex-col justify-between gap-8 p-9 sm:p-10 rounded-2xl bg-beige-900 text-white overflow-hidden group shadow-md"
          >
            {/* Background decoration */}
            <LayoutDashboard className="absolute -right-6 -bottom-6 w-44 h-44 text-white/5 pointer-events-none" />
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(29,111,196,0.18) 0%, transparent 70%)" }}
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-bold mb-6 border border-white/12">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-safe animate-pulse" />
                Live Command Environment
              </div>
              <h3
                className="text-2xl sm:text-3xl font-black leading-snug mb-3 text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Authority Command Centre
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                Explore real-time SOS management, live tourist heatmaps, and field unit assignment on our deployed command center.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 relative">
              <Link
                href="https://safetrail-authority-dashboard.vercel.app/"
                target="_blank"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-electric-blue hover:bg-blue-600 font-bold text-sm text-white transition-all active:scale-95 shadow-sm"
              >
                Open dashboard <ExternalLink className="w-4 h-4" />
              </Link>
              <Link
                href="https://github.com/Priyankm23/authority-dashboard"
                target="_blank"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 font-bold text-sm text-white transition-all border border-white/12"
              >
                <GitBranch className="w-4 h-4" /> Code
              </Link>
            </div>
          </motion.div>

          {/* APK Download Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="relative flex flex-col justify-between gap-8 p-9 sm:p-10 rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white overflow-hidden group shadow-md border border-emerald-800/40"
          >
            {/* Decorations */}
            <Smartphone className="absolute -right-4 -bottom-4 w-44 h-44 text-white/5 pointer-events-none" />
            <div
              className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)" }}
            />

            <div className="relative">
              {/* Version badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white/90 text-xs font-bold mb-6 border border-white/20">
                <Shield className="w-3.5 h-3.5 text-emerald-safe" />
                Android APK · v1.4.1 · Latest Release
              </div>
              <h3
                className="text-2xl sm:text-3xl font-black text-white leading-snug mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Tourist Mobile App
              </h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-sm">
                Install the Android release APK to test the 3-tier panic button, dynamic risk map, and blockchain QR digital ID.
              </p>
            </div>

            <div className="relative flex flex-col gap-3">
              <Link
                href="https://github.com/Meetpatel006/smart-safety/releases/download/v1.4.1/SmartSafety-1.4.1-release.apk"
                target="_blank"
                className="flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-white text-emerald-950 font-extrabold text-sm transition-all active:scale-95 shadow-sm hover:bg-beige-50"
              >
                <Download className="w-4 h-4 text-emerald-700" />
                Download APK — Free
              </Link>
              <Link
                href="https://github.com/Meetpatel006/smart-safety"
                target="_blank"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/15"
              >
                <GitBranch className="w-4 h-4" /> Source Code
              </Link>
              <p className="text-[10px] font-medium text-white/50 text-center mt-1">
                Enable &quot;Install from unknown sources&quot; in Android settings before installation
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
