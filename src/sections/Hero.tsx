"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 min-h-[100svh] pt-16 pb-6 sm:pt-18 sm:pb-8 flex items-center">
      <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] px-6 py-10 sm:px-10 sm:py-12">
        {/* Monochrome mountain backdrop strictly inside page margins */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <img
            src="/hero-mountains.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-45 contrast-110"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(9,9,11,0.34) 0%, rgba(9,9,11,0.56) 55%, rgba(9,9,11,0.88) 100%)",
            }}
          />
        </div>

        {/* Centered Headline Block */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 text-[12px] font-medium text-zinc-200 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#74ad91] animate-pulse" />
            <span>Concept prototype — not live for public usage</span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-6xl md:text-7xl leading-[1.06] font-semibold tracking-[-0.035em] text-white">
            Safety infrastructure for{" "}
            <span className="ml-0.5 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
              Indian tourism
            </span>
          </h1>

          <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-[17px] leading-[1.65] text-zinc-200">
            Real-time geofencing, 3-tier SOS dispatch, and tamper-evident digital IDs connecting remote travelers with local responder consoles.
          </p>
        </motion.div>

        {/* Integrated Why We Built SafeTrail Block */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-10 sm:mt-12 pt-7 sm:pt-9 border-t border-white/12"
        >
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Why we built{" "}
            <span className="ml-1 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
              SafeTrail
            </span>
          </h2>

          <div className="mt-3.5 w-full space-y-3.5 text-[14px] sm:text-[15px] leading-[1.7] text-zinc-200">
            <p>
              SafeTrail was built for Smart India Hackathon 2025 under Problem Statement{" "}
              <span className="text-white font-medium">SIH25002</span>, issued by the Ministry of Development of North Eastern Region (DoNER) to strengthen tourist monitoring and emergency response across Northeast India.
            </p>
            <p>
              Travelers moving through remote hills, forest corridors, and monsoon-prone stretches often face patchy cellular coverage, language barriers, and slow rescue dispatch. SafeTrail unifies offline-resilient SOS alerts, dynamic area risk scoring, and verifiable digital IDs so local authorities can respond before a situation escalates.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
