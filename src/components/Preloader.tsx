"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Terminal } from "lucide-react";

type LoaderPhase = "loading" | "dissolving" | "done";

const STATUS_MESSAGES = [
  { max: 24, text: "downloading: core runtime & stylesheets..." },
  { max: 49, text: "loading: editorial typography & layout grid..." },
  { max: 79, text: "hydrating: distributed systems & 3d modules..." },
  { max: 99, text: "verifying: interactive ui & responsive viewport..." },
  { max: 100, text: "ready: first screen → production systems" },
];

const BOOT_STAGES = [
  { label: "Runtime", threshold: 25 },
  { label: "Typography", threshold: 50 },
  { label: "Systems", threshold: 75 },
  { label: "UI Ready", threshold: 100 },
];

function getStatusLine(pct: number): string {
  return (
    STATUS_MESSAGES.find((item) => pct <= item.max)?.text ??
    STATUS_MESSAGES[STATUS_MESSAGES.length - 1].text
  );
}

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<LoaderPhase>("loading");
  const [progress, setProgress] = useState(0);
  const [gridDims, setGridDims] = useState({ cols: 12, rows: 8 });
  const [pointer, setPointer] = useState({ x: 50, y: 50, tiltX: 0, tiltY: 0, active: false });

  const skipRequestedRef = useRef(false);
  const boostUntilRef = useRef(0);
  const prevOverflowRef = useRef("");
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Deterministic pseudo-random shuffle of tile reveal delays (SSR-safe)
  const tileDelays = useMemo(() => {
    const total = gridDims.cols * gridDims.rows;
    const indices = Array.from({ length: total }, (_, i) => i);
    let seed = 1337;
    for (let i = indices.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      const j = seed % (i + 1);
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const maxStaggerMs = 460;
    return indices.map((rank) => Math.round((rank / Math.max(1, total - 1)) * maxStaggerMs));
  }, [gridDims.cols, gridDims.rows]);

  const triggerDissolve = useCallback((reducedMotion: boolean) => {
    setPhase((prev) => {
      if (prev !== "loading") return prev;
      document.body.style.overflow = prevOverflowRef.current;
      return "dissolving";
    });
    const finishDelay = reducedMotion ? 80 : 620;
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    finishTimerRef.current = setTimeout(() => {
      setPhase("done");
      onCompleteRef.current?.();
    }, finishDelay);
  }, []);

  const handleSkip = useCallback(() => {
    if (skipRequestedRef.current) return;
    skipRequestedRef.current = true;
    setProgress(100);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => triggerDissolve(reduced), 90);
  }, [triggerDissolve]);

  useEffect(() => {
    const updateGrid = () => {
      const cols = window.innerWidth < 700 ? 8 : 14;
      const rows = Math.max(
        6,
        Math.ceil((cols * window.innerHeight) / Math.max(1, window.innerWidth))
      );
      setGridDims({ cols, rows });
    };

    updateGrid();
    window.addEventListener("resize", updateGrid, { passive: true });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    let rafId = 0;
    let dissolveTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;
    let fontsReady = false;

    const fontPromise =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

    Promise.race([fontPromise, new Promise((resolve) => setTimeout(resolve, 2200))]).then(() => {
      fontsReady = true;
    });

    const durationMs = prefersReducedMotion ? 160 : 1550;
    let virtualElapsed = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (cancelled || skipRequestedRef.current) return;

      const delta = now - lastTime;
      lastTime = now;
      // Clicking/tapping the backdrop gives a tactile 2.4x acceleration boost
      const speedMultiplier = now < boostUntilRef.current ? 2.4 : 1;
      virtualElapsed += delta * speedMultiplier;

      const rawRatio = Math.min(1, virtualElapsed / durationMs);
      const steppedRatio = prefersReducedMotion
        ? rawRatio
        : Math.floor(rawRatio * 25) / 25;

      let pct = Math.round(steppedRatio * 100);
      if (!fontsReady && pct > 96) {
        pct = 96;
      }

      setProgress(pct);

      if (rawRatio < 1 || !fontsReady) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        dissolveTimer = setTimeout(() => {
          if (!cancelled) triggerDissolve(prefersReducedMotion);
        }, prefersReducedMotion ? 40 : 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (dissolveTimer) clearTimeout(dissolveTimer);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      window.removeEventListener("resize", updateGrid);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflowRef.current;
    };
  }, [handleSkip, triggerDissolve]);

  if (phase === "done") return null;

  const isDissolving = phase === "dissolving";
  const formattedCount = String(progress).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const xPct = (e.clientX / Math.max(1, window.innerWidth)) * 100;
    const yPct = (e.clientY / Math.max(1, window.innerHeight)) * 100;
    const tiltY = ((xPct - 50) / 50) * 4;
    const tiltX = -((yPct - 50) / 50) * 4;
    setPointer({ x: xPct, y: yPct, tiltX, tiltY, active: true });
  };

  const handleBackdropTap = () => {
    boostUntilRef.current = performance.now() + 500;
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress}%`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer((prev) => ({ ...prev, tiltX: 0, tiltY: 0, active: false }))}
      onClick={handleBackdropTap}
      className={`fixed inset-0 z-[9990] flex flex-col justify-between select-none overflow-hidden ${
        isDissolving ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* 1. Mosaic Tile Grid Backdrop (#0d0d0c matching portfolio inv-bg) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${gridDims.cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridDims.rows}, minmax(0, 1fr))`,
        }}
      >
        {tileDelays.map((delayMs, idx) => (
          <span
            key={idx}
            className="block w-full h-full bg-[#0d0d0c] transition-opacity duration-150 ease-out"
            style={{
              opacity: isDissolving ? 0 : 1,
              transitionDelay: isDissolving ? `${delayMs}ms` : "0ms",
            }}
          />
        ))}
      </div>

      {/* 2. Subtle Architectural Dot Grid + Interactive Pointer/Touch Spotlight */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-200 ${
          isDissolving ? "opacity-0" : "opacity-100"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(rgba(239, 238, 235, 0.08) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
          isDissolving ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(250, 91, 1, ${
            pointer.active ? 0.14 : 0.07
          }), transparent 65%)`,
        }}
      />

      {/* 3. Top Viewport HUD Bar (Skip CTA) */}
      <header
        className={`relative z-10 w-full px-4 py-4 sm:px-8 sm:py-6 flex items-center justify-end gap-3 font-mono transition-all duration-200 ${
          isDissolving ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-[#141312]/90 hover:border-accent hover:text-accent active:scale-95 text-[11px] sm:text-xs font-mono font-bold text-[#efeeeb] transition-all cursor-pointer min-h-[36px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>Skip Intro</span>
          <ArrowRight className="w-3.5 h-3.5 text-accent" />
        </button>
      </header>

      {/* 4. Centerpiece Interactive Boot Terminal Card */}
      <div className="relative z-10 flex items-center justify-center px-4">
        <div
          style={{
            transform: isDissolving
              ? "perspective(1000px) scale(0.95)"
              : `perspective(1000px) rotateX(${pointer.tiltX}deg) rotateY(${pointer.tiltY}deg)`,
          }}
          className={`relative w-[min(520px,92vw)] rounded-2xl border border-white/15 bg-[#141312]/90 backdrop-blur-md p-5 sm:p-7 lg:p-8 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] transition-all duration-200 ease-out ${
            isDissolving ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* Ambient Progress Aura Behind Counter */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 w-44 h-44 rounded-full bg-accent/15 blur-3xl transition-opacity duration-300"
            style={{ opacity: 0.35 + (progress / 100) * 0.65 }}
          />

          {/* Subtle Corner Brackets */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t-2 border-l-2 border-accent/60 rounded-tl-[2px]" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t-2 border-r-2 border-accent/60 rounded-tr-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b-2 border-l-2 border-accent/60 rounded-bl-[2px]" />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b-2 border-r-2 border-accent/60 rounded-br-[2px]" />

          {/* Card Header: RT Monogram + Title */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10 font-mono text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-accent text-white font-sans font-extrabold text-xs tracking-tight shrink-0 shadow-xs">
                RT
              </span>
              <div className="min-w-0">
                <div className="font-sans font-bold text-sm text-[#efeeeb] truncate">
                  Ravi Tiwari
                </div>
                <div className="text-[10px] text-[#8f8e8a] uppercase tracking-wider truncate">
                  / portfolio · production build
                </div>
              </div>
            </div>

            <span className="px-2.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-[10px] font-bold text-accent uppercase tracking-wider shrink-0">
              {progress < 100 ? "Loading" : "Ready"}
            </span>
          </div>

          {/* Giant Numeric Counter + Live Stage Chips */}
          <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div
              className="flex items-baseline font-sans font-black tracking-tighter text-accent leading-[0.85] text-[clamp(64px,16vw,120px)] tabular-nums"
              style={{
                textShadow: `0 0 ${16 + Math.round(progress * 0.25)}px rgba(250, 91, 1, 0.35)`,
              }}
            >
              <span>{formattedCount}</span>
              <small className="ml-1.5 text-[0.32em] font-mono font-bold text-[#efeeeb]">
                %
              </small>
            </div>

            {/* 4 Interactive Stage Status Pills */}
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 w-full sm:w-auto font-mono">
              {BOOT_STAGES.map((stage) => {
                const active = progress >= stage.threshold;
                return (
                  <div
                    key={stage.label}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[10px] sm:text-[11px] transition-all duration-200 ${
                      active
                        ? "border-accent/50 bg-accent/10 text-[#efeeeb] font-bold"
                        : "border-white/10 bg-[#0d0d0c]/70 text-[#8f8e8a]"
                    }`}
                  >
                    {active ? (
                      <Check className="w-3 h-3 text-accent shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-white/25 shrink-0 ml-0.5 mr-0.5" />
                    )}
                    <span className="truncate">{stage.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Segmented Progress Bar */}
          <div className="w-full h-3.5 sm:h-4 border-2 border-accent p-[2px] bg-[#0d0d0c] relative overflow-hidden">
            <div
              className="h-full transition-[width] duration-75 ease-linear relative"
              style={{
                width: `${progress}%`,
                backgroundImage:
                  "repeating-linear-gradient(90deg, #fa5b01 0 10px, transparent 10px 12px)",
              }}
            />
          </div>

          {/* Bottom Downloading Log & Interactive Boost Hint */}
          <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 font-mono text-[10px] sm:text-[11px] text-[#8f8e8a]">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-3.5 h-3.5 text-accent shrink-0" />
              <span className="truncate text-[#efeeeb]/80">{getStatusLine(progress)}</span>
            </div>
            <span className="text-[10px] text-[#8f8e8a]/80 shrink-0">
              {progress < 100 ? "Tap anywhere to boost" : "Launching UI..."}
            </span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Viewport HUD Bar */}
      <footer
        className={`relative z-10 w-full px-4 py-4 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10px] sm:text-xs text-[#8f8e8a] transition-all duration-200 ${
          isDissolving ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="text-center sm:text-left tracking-wider uppercase">
          Full-Stack Developer · Distributed Systems &amp; AI
        </div>
        <div className="text-center sm:text-right text-[#efeeeb]/60 tracking-wider uppercase">
          Next.js 14 · TypeScript · 800+ LeetCode
        </div>
      </footer>
    </div>
  );
}
