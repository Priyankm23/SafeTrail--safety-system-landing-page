"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import {
  APP_SCREENS,
  AUTHORITY_SCREENS,
  SAFETRAIL_LINKS,
} from "@/data/safetrail";

type PreviewMode = "mobile" | "authority";

export default function ProductPreview() {
  const [mode, setMode] = useState<PreviewMode>("mobile");
  const [mobileIdx, setMobileIdx] = useState(0);
  const [authIdx, setAuthIdx] = useState(0);

  const activeMobile = APP_SCREENS[mobileIdx];
  const activeAuth = AUTHORITY_SCREENS[authIdx];

  const stepMobile = (delta: number) => {
    setMobileIdx(
      (prev) => (prev + delta + APP_SCREENS.length) % APP_SCREENS.length
    );
  };

  const stepAuth = (delta: number) => {
    setAuthIdx(
      (prev) =>
        (prev + delta + AUTHORITY_SCREENS.length) % AUTHORITY_SCREENS.length
    );
  };

  return (
    <section
      id="preview"
      className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16 scroll-mt-16"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Traveler &amp; authority{" "}
            <span className="ml-1 font-accent font-semibold tracking-[-0.02em] text-[#74ad91]">
              interfaces
            </span>
          </h2>
          <p className="mt-1.5 max-w-xl text-[14px] text-zinc-400">
            Explore actual screens from the Android traveler app and the hosted responder dashboard.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-[#111114] p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode("mobile")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
              mode === "mobile"
                ? "bg-white text-[#09090b]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile App</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("authority")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors cursor-pointer ${
              mode === "authority"
                ? "bg-white text-[#09090b]"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Authority Console</span>
          </button>
        </div>
      </div>

      {mode === "mobile" ? (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 items-start">
          {/* Black Phone Frame */}
          <div className="mx-auto w-full max-w-[275px] rounded-2xl border border-white/15 bg-black p-2.5">
            <div className="relative aspect-[9/20] w-full overflow-hidden rounded-xl border border-zinc-800 bg-black">
              <Image
                src={activeMobile.img}
                alt={activeMobile.label}
                fill
                sizes="260px"
                className="object-contain"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1">
              <span className="text-[12px] text-zinc-400">
                {mobileIdx + 1} of {APP_SCREENS.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepMobile(-1)}
                  aria-label="Previous app screen"
                  className="w-7 h-7 rounded-md border border-white/25 bg-black text-white hover:bg-zinc-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => stepMobile(1)}
                  aria-label="Next app screen"
                  className="w-7 h-7 rounded-md border border-white/25 bg-black text-white hover:bg-zinc-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 divide-y divide-white/10 overflow-hidden bg-[#111114]">
            {APP_SCREENS.map((screen, idx) => {
              const selected = idx === mobileIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setMobileIdx(idx)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    selected ? "bg-[#74ad91]/12" : "hover:bg-[#17171c]"
                  }`}
                >
                  <p
                    className={`text-[14px] font-medium ${
                      selected ? "text-white" : "text-zinc-200"
                    }`}
                  >
                    {screen.label}
                  </p>
                  <p className="mt-0.5 text-[13px] text-zinc-400">
                    {screen.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 md:grid-cols-[minmax(0,540px)_1fr] gap-6 items-start">
          {/* Medium-Small Black Console Frame (matching mobile layout, zero pixel stretch) */}
          <div className="mx-auto w-full max-w-[540px] rounded-2xl border border-white/15 bg-black p-2.5">
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
              <Image
                src={activeAuth.img}
                alt={activeAuth.label}
                width={activeAuth.width}
                height={activeAuth.height}
                className="w-full h-auto block"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between px-1">
              <div className="flex items-center gap-3">
                <span className="text-[12px] text-zinc-400">
                  {authIdx + 1} of {AUTHORITY_SCREENS.length}
                </span>
                <Link
                  href={SAFETRAIL_LINKS.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#74ad91] hover:underline underline-offset-4"
                >
                  <span>Open live</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepAuth(-1)}
                  aria-label="Previous authority screen"
                  className="w-7 h-7 rounded-md border border-white/25 bg-black text-white hover:bg-zinc-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => stepAuth(1)}
                  aria-label="Next authority screen"
                  className="w-7 h-7 rounded-md border border-white/25 bg-black text-white hover:bg-zinc-900 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 divide-y divide-white/10 overflow-hidden bg-[#111114]">
            {AUTHORITY_SCREENS.map((screen, idx) => {
              const selected = idx === authIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setAuthIdx(idx)}
                  className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                    selected ? "bg-[#74ad91]/12" : "hover:bg-[#17171c]"
                  }`}
                >
                  <p
                    className={`text-[14px] font-medium ${
                      selected ? "text-white" : "text-zinc-200"
                    }`}
                  >
                    {screen.label}
                  </p>
                  <p className="mt-0.5 text-[13px] text-zinc-400">
                    {screen.caption}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
