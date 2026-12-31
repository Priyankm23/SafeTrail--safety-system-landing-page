import {
  AlertCircle,
  Cpu,
  Layers,
  LayoutDashboard,
  Map,
  ShieldCheck,
} from "lucide-react";
import { CAPABILITIES } from "@/data/safetrail";

const ICONS = [
  AlertCircle,
  Map,
  Layers,
  ShieldCheck,
  LayoutDashboard,
  Cpu,
];

export default function Features() {
  return (
    <section
      id="capabilities"
      className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 scroll-mt-16"
    >
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Core{" "}
          <span className="ml-1 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
            capabilities
          </span>
        </h2>
        <p className="mt-1.5 max-w-xl text-[14px] text-zinc-400">
          Built around reliable SOS routing, dynamic risk awareness, and verifiable incident logs.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
        {CAPABILITIES.map((item, idx) => {
          const Icon = ICONS[idx] ?? ShieldCheck;
          return (
            <div key={item.title}>
              <div className="flex items-center gap-2.5">
                <Icon className="w-4.5 h-4.5 text-[#74ad91] shrink-0" />
                <h3 className="text-[15.5px] font-semibold text-white">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-zinc-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
