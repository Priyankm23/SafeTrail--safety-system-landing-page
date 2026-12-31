import Link from "next/link";
import {
  ArrowUpRight,
  Cpu,
  Database,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import { ECOSYSTEM_PILLARS } from "@/data/safetrail";

const ICONS = [Smartphone, LayoutDashboard, Database, Cpu];

function GitHubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
    </svg>
  );
}

export default function Components() {
  return (
    <section
      id="components"
      className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 scroll-mt-16"
    >
      <div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Repositories &amp;{" "}
          <span className="ml-1 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
            live access
          </span>
        </h2>
        <p className="mt-1.5 max-w-xl text-[14px] text-zinc-400">
          Explore all four source repositories or launch the deployed authority dashboard and Android APK.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-9">
        {ECOSYSTEM_PILLARS.map((item, idx) => {
          const Icon = ICONS[idx] ?? Database;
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

              <p className="mt-2.5 text-[12.5px] text-zinc-500">
                {item.tech.join(" / ")}
              </p>

              <div className="mt-3 flex items-center gap-5">
                <Link
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Source Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                {item.live && (
                  <Link
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#74ad91] hover:underline underline-offset-4"
                  >
                    <span>{item.liveLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
