"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nameRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const targetName = "RAVI";
  const [revealedCount, setRevealedCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const startTyping = (intervalMs: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRevealedCount(0);
    let count = 0;

    timerRef.current = setInterval(() => {
      count += 1;
      setRevealedCount(count);
      if (count >= targetName.length && timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, intervalMs);
  };

  useEffect(() => {
    const el = nameRef.current;
    if (!el || hasTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasTriggered(true);
          startTyping(220);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasTriggered]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const replayWriting = () => startTyping(140);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const profileLinks = [
    { name: "GitHub", href: "https://github.com/Ravi024tiwari" },
    { name: "LeetCode", href: "https://leetcode.com/u/Ravi_Tiwari2005" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ravi-tiwari-coder/" },
    { name: "GeeksforGeeks", href: "https://www.geeksforgeeks.org/profile/raviashoktkrsk" },
  ];

  return (
    <footer className="border-t border-line bg-bg text-ink transition-colors duration-300">
      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Col 1: Identity, Bio & Status */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-accent text-white font-extrabold flex items-center justify-center text-sm shadow-xs tracking-tight">
                RT
              </div>
              <div>
                <div className="font-extrabold text-base tracking-tight text-ink">Ravi Tiwari</div>
                <div className="text-xs text-muted font-mono tracking-wider">
                  Full-Stack Developer · Systems &amp; AI
                </div>
              </div>
            </div>

            <p className="text-sm text-muted leading-relaxed max-w-sm font-sans pt-1">
              Engineering high-concurrency distributed web systems, atomic lock architectures, and low-latency AI integrations with uncompromising algorithmic discipline.
            </p>

            <div className="pt-2 flex flex-col gap-2 font-mono text-xs text-muted">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span className="text-ink/80 font-medium">800+ LeetCode Solved · 1700+ Rating · Top 8%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-ink/90 font-semibold">Available for SDE Roles · Bilaspur, CG, India</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (Index & Profiles) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Index Links */}
            <div>
              <div className="font-mono text-xs font-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Index
              </div>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 font-bold text-sm sm:text-base text-ink/75 hover:text-accent transition-all duration-200 hover:translate-x-1"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Profiles Links */}
            <div>
              <div className="font-mono text-xs font-bold text-accent uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Profiles
              </div>
              <ul className="space-y-3">
                {profileLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 font-bold text-sm sm:text-base text-ink/75 hover:text-accent transition-all duration-200 hover:translate-x-1"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Back to top CTA & Meta */}
          <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between self-stretch gap-6 pt-6 md:pt-0 border-t md:border-t-0 border-line">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-line bg-card-bg hover:border-accent hover:text-accent active:bg-accent active:text-white text-xs font-mono font-bold transition-all duration-200 shadow-xs cursor-pointer group hover:shadow-md active:scale-95"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-1 text-accent group-hover:text-accent active:text-white" />
            </button>

            <div className="text-xs font-mono text-muted text-left md:text-right space-y-1">
              <div className="font-bold text-ink">Designed with Technical Precision</div>
              <div className="text-[11px] text-muted">
                Bilaspur, Chhattisgarh, India
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monumental Interactive Name Signature: Smooth Sequential Write-in from Left to Right */}
      <div
        ref={nameRef}
        className="w-full border-t border-line overflow-hidden py-10 sm:py-14 select-none group/name relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            onClick={scrollToTop}
            onMouseEnter={() => {
              setIsHovered(true);
              replayWriting();
            }}
            onMouseLeave={() => setIsHovered(false)}
            className={`group/signature inline-flex items-center justify-center font-black uppercase tracking-tighter leading-none font-sans text-[22vw] sm:text-[19vw] lg:text-[17vw] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer ${
              isHovered ? "text-accent" : "text-ink"
            }`}
          >
            {targetName.split("").map((char, idx) => {
              const isRevealed = idx < revealedCount;
              return (
                <span
                  key={idx}
                  className={`inline-block transition-all duration-300 ease-out transform ${
                    isRevealed
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-0 translate-y-8 scale-75 blur-xs"
                  } ${
                    isHovered
                      ? "text-accent"
                      : "text-ink group-hover/signature:text-accent"
                  }`}
                  style={{
                    textShadow: isHovered && isRevealed
                      ? "0 0 50px rgba(250, 91, 1, 0.55)"
                      : "none",
                  }}
                >
                  {char}
                </span>
              );
            })}

            {/* Luminous Animated Typewriter Caret */}
            {revealedCount < targetName.length && (
              <span className="inline-block w-[2.5vw] sm:w-[2vw] h-[16vw] sm:h-[13vw] bg-accent ml-1.5 sm:ml-2.5 rounded-xs shadow-[0_0_24px_#fa5b01] animate-pulse align-middle" />
            )}
          </div>

          {/* Sub-headline: Slides up gracefully as writing completes */}
          <div
            className={`flex items-center justify-center gap-3 mt-3 sm:mt-5 transition-all duration-700 ${
              revealedCount >= targetName.length
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          >
            <span className="h-px w-6 sm:w-16 bg-accent/40" />
            <span className="font-mono text-[10px] sm:text-xs text-muted tracking-widest uppercase font-semibold">
              Full-Stack Developer · Distributed Systems &amp; AI
            </span>
            <span className="h-px w-6 sm:w-16 bg-accent/40" />
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Colophon */}
      <div className="border-t border-line py-6 pb-24 sm:pb-8 text-xs text-muted font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Ravi Tiwari. All rights reserved.
          </div>
          <div>
            Built with Next.js 14, TypeScript &amp; Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
