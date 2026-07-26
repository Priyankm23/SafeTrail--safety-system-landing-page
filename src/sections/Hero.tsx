"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BarChart2,
  Code2,
  Layers,
  Lock,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const appSlides = [
  {
    img: "/images/_app%20images/homePage_with_notification_app.jpeg",
    label: "Home & Notifications",
    desc: "Live safety alerts",
  },
  {
    img: "/images/_app%20images/sos_trigger_app.jpeg",
    label: "SOS Trigger",
    desc: "3-tier panic system",
  },
  {
    img: "/images/_app%20images/risk_area_shown_on_map_app.jpeg",
    label: "Risk Zone Map",
    desc: "Live geofence overlay",
  },
  {
    img: "/images/_app%20images/mapPage_app.jpeg",
    label: "Risk Grid View",
    desc: "Danger zone reasons",
  },
  {
    img: "/images/_app%20images/groupmanagementPage_app.jpeg",
    label: "Group Management",
    desc: "Tour roster tracking",
  },
  {
    img: "/images/_app%20images/settingsPage_app.jpeg",
    label: "Blockchain ID",
    desc: "Digital identity & QR",
  },
];

const authoritySlides = [
  {
    img: "/images/dashboard_authority.png",
    label: "Command Centre",
    desc: "Live overview & stats",
  },
  {
    img: "/images/map_authority.png",
    label: "Live Map View",
    desc: "All tourists & zones",
  },
  {
    img: "/images/sosManagement_authority.png",
    label: "SOS Management",
    desc: "Alert triage & dispatch",
  },
];

function useSlideshow(count: number, ms = 3400) {
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setCur((p) => (p + 1) % count);
    }, ms);

    return () => clearInterval(t);
  }, [count, ms]);

  const goTo = (i: number) => {
    setDir(i > cur ? 1 : -1);
    setCur(i);
  };

  return { cur, dir, goTo };
}

const slideVariants = {
  enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
};

function Phone() {
  const { cur, dir, goTo } = useSlideshow(appSlides.length, 3400);
  const safeCur = cur >= appSlides.length ? 0 : cur;
  const W = 290;
  const H = 608;

  return (
    <div className="flex select-none flex-col items-center" style={{ width: W }}>
      <div className="relative" style={{ width: W, height: H }}>
        <div
          className="absolute inset-0 rounded-[46px]"
          style={{
            background: "linear-gradient(160deg,#2c2c2e 0%,#1a1a1c 55%,#222224 100%)",
            boxShadow:
              "0 48px 100px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.09), 0 0 0 1px rgba(255,255,255,0.04)",
          }}
        />
        {[
          { side: "right", top: 130, h: 58 },
          { side: "left", top: 100, h: 32 },
          { side: "left", top: 142, h: 32 },
          { side: "left", top: 186, h: 62 },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute rounded-sm"
            style={{
              [b.side]: -3,
              top: b.top,
              width: 4,
              height: b.h,
              background: "#2a2a2c",
              boxShadow:
                b.side === "left"
                  ? "inset 1px 0 0 rgba(255,255,255,0.07)"
                  : "inset -1px 0 0 rgba(255,255,255,0.07)",
            }}
          />
        ))}
        <div className="absolute overflow-hidden rounded-[40px]" style={{ inset: 7, background: "#000" }}>
          <div className="relative h-full overflow-hidden" style={{ background: "#f5ece0" }}>
            <div className="absolute left-0 right-0 top-0 z-20 flex h-11 items-center justify-between bg-black px-5 text-[10px] font-bold text-white">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <span>LTE</span>
                <span>100%</span>
              </div>
            </div>
            <AnimatePresence custom={dir} initial={false}>
              <motion.div
                key={safeCur}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 0.42, ease: "easeInOut" }}
                className="absolute inset-0"
                style={{ top: 44, height: "calc(100% - 44px)" }}
              >
                <Image src={appSlides[safeCur].img} alt={appSlides[safeCur].label} fill className="object-cover object-top" priority />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div
          className="absolute rounded-full"
          style={{
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            width: 58,
            height: 11,
            background: "#111",
            zIndex: 20,
          }}
        />
      </div>

      <div className="mt-4 flex gap-1.5">
        {appSlides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} aria-label={`App slide ${i + 1}`}>
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === safeCur ? 20 : 7,
                height: 7,
                background: i === safeCur ? "#1d6fc4" : "rgba(29,111,196,0.22)",
              }}
            />
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm font-extrabold text-electric-blue">{appSlides[safeCur].label}</p>
      <p className="text-xs font-medium text-beige-500">{appSlides[safeCur].desc}</p>
    </div>
  );
}

function Monitor() {
  const { cur, dir, goTo } = useSlideshow(authoritySlides.length, 3800);
  const W = 620;
  const H = 415;

  return (
    <div className="flex select-none flex-col items-center">
      <div
        className="relative rounded-2xl"
        style={{
          width: W,
          height: H,
          background: "linear-gradient(160deg,#2e2e30 0%,#1a1a1c 100%)",
          boxShadow: "0 32px 72px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.06)",
          padding: "11px 11px 9px",
        }}
      >
        <div className="mb-2 flex items-center gap-1.5 px-1">
          {["#ef4444", "#f59e0b", "#22c55e"].map((c, i) => (
            <div key={i} className="h-3 w-3 flex-shrink-0 rounded-full" style={{ background: c, opacity: 0.85 }} />
          ))}
          <div
            className="mx-3 flex h-5 flex-1 items-center justify-center overflow-hidden rounded px-2"
            style={{
              background: "rgba(255,255,255,0.07)",
              fontSize: 9,
              color: "rgba(255,255,255,0.35)",
              fontFamily: "monospace",
              whiteSpace: "nowrap",
            }}
          >
            authority.safetrail.in - Command Centre
          </div>
          <div
            className="flex flex-shrink-0 items-center gap-1 rounded-full px-2 py-0.5"
            style={{
              background: "rgba(220,38,38,0.85)",
              fontSize: 8,
              fontWeight: 700,
              color: "white",
            }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            LIVE
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg" style={{ height: "calc(100% - 36px)", background: "#fff" }}>
          <AnimatePresence custom={dir} initial={false}>
            <motion.div
              key={cur}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "tween", duration: 0.42, ease: "easeInOut" }}
              className="absolute inset-0 flex items-start justify-center"
              style={{ background: "#fff" }}
            >
              <Image
                src={authoritySlides[cur].img}
                alt={authoritySlides[cur].label}
                fill
                className="object-contain object-top"
                style={{ background: "#fff" }}
                priority
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
          {authoritySlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Dashboard slide ${i + 1}`}>
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === cur ? 18 : 6,
                  height: 6,
                  background: i === cur ? "#1d6fc4" : "rgba(29,111,196,0.22)",
                }}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div style={{ width: 30, height: 32, background: "linear-gradient(180deg,#2a2a2c,#1a1a1c)" }} />
        <div
          style={{
            width: 130,
            height: 10,
            background: "linear-gradient(180deg,#222,#333)",
            borderRadius: "0 0 10px 10px",
          }}
        />
      </div>

      <p className="mt-3 text-sm font-extrabold text-electric-blue">{authoritySlides[cur].label}</p>
      <p className="text-xs font-medium text-beige-500">{authoritySlides[cur].desc}</p>
    </div>
  );
}

function MobileAuthorityPanel() {
  const { cur, dir, goTo } = useSlideshow(authoritySlides.length, 3800);

  return (
    <div className="w-full select-none overflow-hidden rounded-lg border border-beige-200 bg-white shadow-md">
      <div className="flex items-center gap-1.5 bg-[#1e1e20] px-3 py-2">
        {["#ef4444", "#f59e0b", "#22c55e"].map((c, i) => (
          <div key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: c, opacity: 0.85 }} />
        ))}
        <div
          className="mx-2 flex h-4 flex-1 items-center justify-center rounded text-center"
          style={{
            background: "rgba(255,255,255,0.08)",
            fontSize: 8,
            color: "rgba(255,255,255,0.35)",
            fontFamily: "monospace",
          }}
        >
          authority.safetrail.in
        </div>
        <div
          className="flex items-center gap-1 rounded-full px-1.5 py-0.5"
          style={{ background: "rgba(220,38,38,0.85)", fontSize: 7, fontWeight: 700, color: "white" }}
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          LIVE
        </div>
      </div>
      <div className="relative" style={{ height: 200, background: "#fff" }}>
        <AnimatePresence custom={dir} initial={false}>
          <motion.div
            key={cur}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={authoritySlides[cur].img}
              alt={authoritySlides[cur].label}
              fill
              className="object-contain object-top"
              style={{ background: "#fff" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-between border-t border-beige-100 bg-beige-50 px-4 py-2.5">
        <div>
          <p className="text-xs font-extrabold text-electric-blue">{authoritySlides[cur].label}</p>
          <p className="text-[10px] font-medium text-beige-400">{authoritySlides[cur].desc}</p>
        </div>
        <div className="flex gap-1.5">
          {authoritySlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} aria-label={`Dashboard slide ${i + 1}`}>
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === cur ? 16 : 6,
                  height: 6,
                  background: i === cur ? "#1d6fc4" : "rgba(29,111,196,0.22)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Wire() {
  return (
    <div className="flex flex-shrink-0 flex-col items-center gap-2 px-3" style={{ width: 100 }}>
      <div
        className="flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-extrabold text-emerald-safe"
        style={{ background: "rgba(15,155,107,0.10)", border: "1px solid rgba(15,155,107,0.25)" }}
      >
        <Wifi className="h-3 w-3" />
        Socket.IO
      </div>
      <div className="relative flex w-full items-center" style={{ height: 24 }}>
        <div
          className="w-full rounded-full"
          style={{
            height: 2,
            background: "linear-gradient(90deg,rgba(29,111,196,0.1),rgba(29,111,196,0.5),rgba(29,111,196,0.1))",
          }}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 9,
              height: 9,
              background: "radial-gradient(circle,#1d6fc4,rgba(29,111,196,0.05))",
              top: "50%",
              y: "-50%",
            }}
            animate={{ x: ["-10px", "110px"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: i * 0.36 }}
          />
        ))}
      </div>
      <span className="text-center text-[9px] font-semibold leading-tight text-beige-400">
        Real-time
        <br />
        sync
      </span>
    </div>
  );
}

function DevCredit({
  name,
  role,
  stack,
}: {
  name: string;
  role: string;
  stack: string[];
}) {
  return (
    <div className="rounded-lg border border-white/18 bg-black/28 p-3 text-left shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-md">
      <p className="text-sm font-extrabold text-white">{name}</p>
      <p className="mt-1 text-xs leading-relaxed text-white/75">{role}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <span key={s} className="rounded-md border border-white/15 bg-white/10 px-2 py-1 text-[10px] font-bold uppercase text-white/78">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-8 pt-24 text-white sm:px-6 sm:pb-10 lg:pt-20">
        <div className="absolute inset-0 -z-10 bg-black">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover opacity-85"
            aria-hidden="true"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-overlay absolute inset-0" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="mx-auto grid w-full max-w-7xl items-center gap-7 lg:grid-cols-[1.12fr_0.88fr]"
        >
          <div className="max-w-4xl">
            <h1
              className="max-w-5xl text-5xl font-black leading-[1.01] text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-8xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Safety Infrastructure for Indian Tourism
            </h1>

            <p className="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.7)] sm:text-base lg:text-lg">
              Tourists face remote terrain, limited connectivity, and dangerously delayed emergency responses.
              SafeTrail closes the gap with{" "}
              <span className="font-extrabold text-white">real-time geofencing</span>,{" "}
              <span className="font-extrabold text-white">calculation-based risk scoring</span>, and{" "}
              <span className="font-extrabold text-white">blockchain-verified digital IDs</span>.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-extrabold sm:text-sm">
              <span className="flex items-center gap-1.5 text-emerald-safe [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                <Lock className="h-4 w-4 drop-shadow" />
                Blockchain Verified
              </span>
              <span className="flex items-center gap-1.5 text-sky-200 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                <Activity className="h-4 w-4 drop-shadow" />
                Real-time SOS
              </span>
              <span className="flex items-center gap-1.5 text-rose-200 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">
                <BarChart2 className="h-4 w-4 drop-shadow" />
                Dynamic Risk Score
              </span>
            </div>
            <div className="mt-6 inline-flex max-w-xl items-center rounded-lg border border-white/20 bg-black/40 px-4 py-3 text-sm font-semibold text-white/90 shadow-lg backdrop-blur-md">
              Concept prototype only - not live for public usage.
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="w-full"
          >
            <div className="mb-4 flex items-center gap-2 text-white/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
              <Code2 className="h-4 w-4" />
              <span className="text-xs font-extrabold uppercase tracking-[0.18em]">Built by</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <DevCredit
                name="Priyank Moradiya"
                role="Node.js backend: Tourist App API, Authority Dashboard API, Socket.IO real-time layer, and blockchain integration."
                stack={["Node.js", "MongoDB", "Socket.IO", "Ethers.js", "Docker"]}
              />
              <DevCredit
                name="Meet Patel"
                role="Frontend: Tourist Android App, Authority Dashboard UI, Path Deviation Microservice, and its frontend."
                stack={["React Native", "Expo", "React", "FastAPI", "Python"]}
              />
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-white/70 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]">
              <Layers className="h-3.5 w-3.5" />
              <span>4 repositories - 17+ app releases - Open source</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-white px-4 py-16 text-beige-900 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="mb-10 text-center"
          >
            <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.22em] text-emerald-safe">Product Experience</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-beige-900 sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Tourist app and authority command screen
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-relaxed text-beige-600 sm:text-base">
              The concept pairs the tourist-facing mobile flow with a glassy command view for authorities, keeping the same real-time safety language from the hero.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative w-full rounded-lg border border-beige-200 bg-white px-4 py-8 shadow-[0_26px_80px_rgba(30,20,11,0.10)] md:px-6 lg:px-8"
          >
            <div className="hidden items-end justify-center gap-0 md:flex">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
                <Phone />
              </motion.div>
              <Wire />
              <Monitor />
            </div>

            <div className="flex flex-col items-center gap-6 md:hidden">
              <Phone />
              <div className="flex flex-col items-center gap-1">
                <div
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold text-emerald-safe"
                  style={{ background: "rgba(15,155,107,0.10)", border: "1px solid rgba(15,155,107,0.25)" }}
                >
                  <Wifi className="h-3 w-3" />
                  Socket.IO - Real-time sync
                </div>
                <div className="h-4 w-px bg-beige-300" />
              </div>
              <div className="w-full max-w-sm">
                <MobileAuthorityPanel />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
