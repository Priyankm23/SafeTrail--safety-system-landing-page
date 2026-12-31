import { METRICS } from "@/data/safetrail";

export default function Architecture() {
  return (
    <section
      id="architecture"
      className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 scroll-mt-16"
    >
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Performance{" "}
          <span className="ml-1 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
            benchmarks
          </span>
        </h2>
        <p className="mt-1.5 max-w-xl text-[14px] text-zinc-400">
          Measured across real-time Socket.IO dispatch rooms and spatial grid scoring workers.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-7">
        {METRICS.map((m) => (
          <div key={m.value}>
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {m.value}
            </p>
            <p className="mt-1.5 text-[13.5px] leading-[1.55] text-zinc-300 max-w-[26ch]">
              {m.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
