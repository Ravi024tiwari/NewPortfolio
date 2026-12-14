"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, FileText, Send } from "lucide-react";
import HeroPortrait from "./HeroPortrait";

interface HeroProps {
  onOpenResume: () => void;
  theme: "light" | "dark";
  ready?: boolean;
}

const ROLE_TEXT = "Full-Stack Developer & Problem Solver";

export default function Hero({ onOpenResume, ready = true }: HeroProps) {
  const [revealedCount, setRevealedCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastReplayRef = useRef(0);

  // Precompute global character indices per word so line wrapping never jumps mid-word on small screens
  const roleWords = useMemo(() => {
    const tokens = ROLE_TEXT.split(" ");
    let cursor = 0;
    return tokens.map((word) => {
      const startIndex = cursor;
      cursor += word.length + 1;
      return { word, startIndex };
    });
  }, []);

  const startWriteAnimation = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealedCount(ROLE_TEXT.length);
      return;
    }

    setRevealedCount(0);
    let count = 0;

    timerRef.current = setInterval(() => {
      count += 1;
      setRevealedCount(count);
      if (count >= ROLE_TEXT.length && timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }, 34);
  }, []);

  useEffect(() => {
    if (!ready) return;
    startWriteAnimation();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [ready, startWriteAnimation]);

  const handleReplay = () => {
    if (!ready) return;
    const now = Date.now();
    if (now - lastReplayRef.current < 350) return;
    lastReplayRef.current = now;
    startWriteAnimation();
  };

  const isTyping = ready && revealedCount < ROLE_TEXT.length;
  const stats = [
    { value: "800+", label: "LeetCode Solved", sub: "Graphs, DP, Space-Time" },
    { value: "1700+", label: "Contest Rating", sub: "Top 8% Globally" },
    { value: "500-Day", label: "Streak Badge", sub: "Daily Engineering Rigor" },
    { value: "8.64", label: "CGPA (B.Tech CSE)", sub: "GGU Central University" },
  ];

  return (
    <section className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 lg:pt-36 lg:pb-24 border-b border-line bg-dot-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Left Typography & Identity + Right Portrait Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headline, Tagline, Resume Pitch, Metrics & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-card-bg border border-line text-xs font-mono shadow-xs mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
              <span className="w-2 h-2 rounded-full bg-[#10b981] -ml-4" />
              <span className="font-semibold text-ink uppercase tracking-wider text-[10px] sm:text-[11px]">
                Available for SDE / Full-Stack Roles
              </span>
            </div>

            {/* Giant Editorial Display Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink font-sans leading-[1.06] mb-2 sm:mb-3">
              Ravi Tiwari
            </h1>

            {/* Role & Tagline: Smooth Character-by-Character Sliding Write-In */}
            <div
              onMouseEnter={handleReplay}
              onClick={handleReplay}
              aria-label={ROLE_TEXT}
              className="font-serif italic text-xl sm:text-2xl lg:text-3xl text-accent font-semibold tracking-wide mb-3 sm:mb-4 cursor-pointer select-none flex flex-wrap items-baseline gap-x-[0.28em]"
            >
              {roleWords.map(({ word, startIndex }, wIdx) => (
                <span key={wIdx} aria-hidden="true" className="inline-flex whitespace-nowrap">
                  {word.split("").map((char, cIdx) => {
                    const globalIdx = startIndex + cIdx;
                    const isRevealed = globalIdx < revealedCount;
                    const isLastChar = globalIdx === ROLE_TEXT.length - 1;
                    const isLeading = isTyping && globalIdx === revealedCount - 1;
                    const isInitialCaret = isTyping && revealedCount === 0 && globalIdx === 0;
                    const isFadingOutCaret = isLastChar && ready && !isTyping;

                    return (
                      <span
                        key={cIdx}
                        className={`relative inline-block transition-all duration-300 ease-out ${
                          isRevealed
                            ? "opacity-100 translate-x-0 translate-y-0 scale-100"
                            : "opacity-0 translate-x-2 translate-y-0.5 scale-90"
                        }`}
                      >
                        {char}
                        {(isLeading || isInitialCaret || isFadingOutCaret) && (
                          <span
                            className={`pointer-events-none absolute top-[12%] h-[78%] w-[2.5px] rounded-full bg-accent shadow-[0_0_10px_#fa5b01] transition-opacity duration-500 ${
                              isInitialCaret ? "-left-[3px]" : "-right-[3px]"
                            } ${isFadingOutCaret ? "opacity-0" : "opacity-100"}`}
                          />
                        )}
                      </span>
                    );
                  })}
                </span>
              ))}
            </div>

            {/* Resume Summary Pitch */}
            <p className="text-sm sm:text-base lg:text-lg text-muted max-w-2xl leading-relaxed mb-6 sm:mb-8 font-sans">
              Specializing in <strong className="text-ink font-semibold">Next.js 14, TypeScript, React.js, Node.js, PostgreSQL, MongoDB, Prisma</strong>, and <strong className="text-ink font-semibold">Redis</strong>, with hands-on experience shipping multi-tenant platforms, event-driven systems, and AI-powered web applications. Grounded in Data Structures and Algorithms with <strong className="text-ink font-semibold">800+ LeetCode problems solved</strong> and a <strong className="text-ink font-semibold">1700+ contest rating</strong>.
            </p>

            {/* Key Stat Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 w-full mb-6 sm:mb-8">
              {stats.map((s, idx) => (
                <div
                  key={idx}
                  className="editorial-card rounded-xl p-2.5 sm:p-3.5 flex flex-col justify-between hover:border-accent transition-colors"
                >
                  <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-ink font-sans tracking-tight">
                    {s.value}
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-accent font-sans mt-0.5">
                    {s.label}
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-muted font-mono mt-0.5 sm:mt-1">
                    {s.sub}
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-200 shadow-md cursor-pointer hover:shadow-lg min-h-[44px]"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-line bg-card-bg hover:border-ink text-ink font-mono text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer min-h-[44px]"
              >
                <Send className="w-3.5 h-3.5 text-accent" />
                <span>Get In Touch</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-line bg-card-bg hover:border-accent hover:text-accent text-muted font-mono text-xs font-semibold transition-colors cursor-pointer min-h-[44px]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Verified Résumé ↗</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Developer Portrait Showcase (Replacing 3D globe) */}
          <div data-cursor="explore" className="lg:col-span-5 flex justify-center lg:justify-end cursor-pointer">
            <HeroPortrait onOpenResume={onOpenResume} />
          </div>
        </div>
      </div>
    </section>
  );
}
