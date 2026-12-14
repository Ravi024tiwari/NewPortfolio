"use client";

import React from "react";

interface HeroPortraitProps {
  onOpenResume?: () => void;
}

export default function HeroPortrait({ onOpenResume }: HeroPortraitProps) {
  return (
    <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-[420px] group">
      {/* Outer Ambient Glow / Halo Effect */}
      <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-accent/20 via-accent/5 to-transparent blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Main Editorial Card Frame */}
      <div className="relative rounded-3xl border border-line bg-card-bg shadow-xl overflow-hidden transition-all duration-300 group-hover:border-accent group-hover:shadow-2xl">
        {/* Clean Portrait Image Container - No Text Overlays */}
        <div className="relative w-full aspect-[4/5] overflow-hidden bg-bg">
          <img
            src="/portfolioImage.jpeg"
            alt="Ravi Tiwari - Full-Stack Developer"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}
