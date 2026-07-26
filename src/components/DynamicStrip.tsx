"use client";

export default function DynamicStrip() {
  return (
    <div className="w-full relative overflow-hidden py-3 border-y border-white/10 bg-beige-900 text-white isolate select-none">
      {/* Background Video */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-85"
          aria-hidden="true"
        >
          <source src="/abstract2.mp4" type="video/mp4" />
        </video>
        {/* Contrast Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-beige-900/80 via-beige-900/50 to-beige-900/80" />
      </div>

      {/* Top & Bottom Glowing Borders */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-electric-blue to-transparent opacity-80" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent" />

      {/* ── Direct Constant Text ──────────────── */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex items-center justify-center text-center">
        <span
          className="text-xs sm:text-sm font-bold text-white tracking-wider uppercase drop-shadow-xs"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Academic project and not a complete live working system
        </span>
      </div>
    </div>
  );
}
