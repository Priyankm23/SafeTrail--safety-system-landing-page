"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Problem", href: "#problems" },
    { name: "Architecture", href: "#architecture" },
    { name: "Features", href: "#features" },
    { name: "Components", href: "#components" },
    { name: "Try It", href: "#demo" },
  ];

  return (
    <nav
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-400",
        isScrolled
          ? "border-b border-beige-200/80 bg-white/92 px-6 py-3 shadow-[0_2px_20px_rgba(30,20,11,0.06)] backdrop-blur-xl"
          : "bg-transparent px-6 py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="group flex select-none items-center gap-3">
          <Image
            src="/safetrail-logo.png"
            alt="SafeTrail Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span
            className={cn(
              "text-xl sm:text-2xl font-medium tracking-tight transition-colors duration-300",
              isScrolled ? "text-beige-900" : "text-white"
            )}
            style={{ fontFamily: "var(--font-display)" }}
          >
            Safe<span className={cn(isScrolled ? "text-electric-blue" : "text-sky-200")}>Trail</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200",
                isScrolled
                  ? "text-beige-700 hover:bg-beige-100/70 hover:text-beige-900"
                  : "text-white/82 hover:bg-white/12 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="https://safetrail-authority-dashboard.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-bold transition-all duration-200",
              isScrolled
                ? "border border-beige-200 text-beige-700 hover:border-beige-300 hover:bg-white hover:shadow-sm"
                : "border border-white/22 bg-white/10 text-white backdrop-blur-md hover:bg-white/16"
            )}
          >
            Dashboard
          </Link>
          <Link
            href="https://github.com/Meetpatel006/smart-safety/releases/download/v1.4.1/SmartSafety-1.4.1-release.apk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-electric-blue px-4 py-2 text-sm font-extrabold text-white shadow-[0_2px_14px_rgba(29,111,196,0.35)] transition-all duration-200 hover:bg-blue-600 hover:shadow-[0_4px_20px_rgba(29,111,196,0.50)] active:scale-95"
          >
            <Download className="h-3.5 w-3.5" />
            Download APK
          </Link>
        </div>

        <button
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden",
            isScrolled ? "text-beige-800 hover:bg-beige-100" : "text-white hover:bg-white/12"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-beige-200 bg-white/97 shadow-xl backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-xl px-4 py-3 text-base font-medium text-beige-800 transition-all hover:bg-beige-100 hover:text-electric-blue"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-beige-100 pt-3">
              <Link
                href="https://safetrail-authority-dashboard.vercel.app/"
                target="_blank"
                className="rounded-xl px-4 py-3 text-base font-medium text-beige-800 transition-all hover:bg-beige-100"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Authority Dashboard
              </Link>
              <Link
                href="https://github.com/Meetpatel006/smart-safety/releases/download/v1.4.1/SmartSafety-1.4.1-release.apk"
                target="_blank"
                className="flex items-center justify-center gap-2 rounded-xl bg-electric-blue px-4 py-3.5 text-sm font-bold text-white shadow-[0_2px_14px_rgba(29,111,196,0.3)] transition-all active:scale-95"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Download className="h-4 w-4" />
                Download APK
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
