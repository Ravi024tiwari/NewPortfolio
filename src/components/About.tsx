"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, Zap, Compass, Cpu, Code2, Award, BookOpen, MapPin, Terminal } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
      title: "Zero Race Conditions",
      subtitle: "Redis Distributed Mutex Locks",
      desc: "Engineered ticket reservations preventing double-bookings on 40-seat buses via Redis 5-minute TTL locks (SET NX EX 300) paired with atomic PostgreSQL Prisma transactions.",
    },
    {
      icon: <Zap className="w-5 h-5 text-accent" />,
      title: "Sub-3s AI Inference",
      subtitle: "Groq LPU Acceleration & Zod Typing",
      desc: "Engineered resume-to-job matching pipelines using Groq Llama 3.3 70B Versatile and LangChain with in-memory PDF stream parsing, cutting manual hiring review by ~60%.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-accent" />,
      title: "Sub-100ms Real-Time Sockets",
      subtitle: "Event-Driven Bidirectional Streams",
      desc: "Architected messaging and live seat availability sync over Socket.io sustaining 50+ concurrent socket connections with HTTP-only SameSite JWT cookie protection.",
    },
    {
      icon: <Compass className="w-5 h-5 text-accent" />,
      title: "Geospatial Proximity Search",
      subtitle: "MongoDB 2dsphere Indexing (<120ms)",
      desc: "Built a 3-tier service marketplace querying location-based providers across 5–50km radii in under 120ms, secured with Razorpay HMAC webhook verification.",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 border-b border-line bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Tag */}
        <div className="flex items-center gap-2 mb-3 sm:mb-4 font-mono text-xs text-accent font-bold tracking-widest uppercase">
          <span>ABOUT &amp; PHILOSOPHY</span>
        </div>

        {/* Grid: Left Bio & Portrait + Right 4 Architecture Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14">
          
          {/* Left Column: Portrait Card, Story, Education, and DSA Leadership */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink font-sans leading-tight mb-5 sm:mb-6">
                Engineering Systems with Algorithmic Rigor.
              </h2>

              {/* Editorial Developer Portrait Card */}
              <div className="editorial-card rounded-2xl p-5 mb-7 flex items-center gap-5 group hover:border-accent transition-all duration-300">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-line shrink-0 shadow-sm relative group-hover:scale-105 transition-transform duration-300 bg-bg">
                  <img
                    src="/portfolioImage.jpeg"
                    alt="Ravi Tiwari"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-[#10b981] border-2 border-white ring-1 ring-emerald-500/20" />
                </div>
                
                <div className="space-y-1">
                  <div className="font-mono text-[11px] text-accent font-bold uppercase tracking-wider">
                    Full-Stack Engineer
                  </div>
                  <div className="font-sans font-extrabold text-lg text-ink">
                    Ravi Tiwari
                  </div>
                  <div className="text-xs text-muted leading-relaxed font-sans">
                    B.Tech CSE @ Central University · 800+ LeetCode DSA · CP/DSA Chapter Lead
                  </div>
                  <div className="font-mono text-[10px] text-muted flex items-center gap-1 pt-0.5">
                    <MapPin className="w-3 h-3 text-accent" />
                    <span>Bilaspur, CG, India</span>
                  </div>
                </div>
              </div>

              <p className="text-base text-muted leading-relaxed mb-5 font-sans">
                I am a full-stack engineer pursuing my B.Tech in Computer Science and Engineering at <strong className="text-ink font-semibold">Guru Ghasidas Central University</strong>, Bilaspur (CGPA 8.64). My work centers at the intersection of high-concurrency backend architectures, typed frontend state, and low-latency distributed integrations.
              </p>

              <p className="text-base text-muted leading-relaxed mb-6 font-sans">
                As the <strong className="text-ink font-semibold">CP/DSA Team Lead</strong> at GeeksforGeeks Student Chapter GGU, I mentor 100+ students in algorithmic problem-solving. Having solved <strong className="text-ink font-semibold">800+ LeetCode problems</strong> with a <strong className="text-ink font-semibold">1700+ contest rating</strong> and a 500-day streak, I write code engineered for optimal time complexity, memory layout, and operational reliability.
              </p>
            </div>

            {/* Quick Education & Standings Callout */}
            <div className="p-5 rounded-2xl bg-card-bg border border-line space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-bg border border-line flex items-center justify-center text-accent">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
                    Academic Standing
                  </div>
                  <div className="font-sans font-bold text-sm text-ink">
                    B.Tech CSE · CGPA 8.64 / 10.0
                  </div>
                </div>
              </div>
              <div className="font-mono text-xs text-muted pl-13">
                Guru Ghasidas Central University, Bilaspur · 2023–2027
              </div>
            </div>
          </div>

          {/* Right Column: 4 Key Production Engineering Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between group hover:border-accent transition-all duration-300"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    {p.icon}
                  </div>
                  <div className="font-sans font-extrabold text-lg text-ink mb-1">
                    {p.title}
                  </div>
                  <div className="font-mono text-xs text-accent font-semibold mb-3">
                    {p.subtitle}
                  </div>
                  <p className="text-sm text-muted leading-relaxed font-sans">
                    {p.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between text-xs font-mono text-muted">
                  <span>Core Pillar</span>
                  <span className="text-accent group-hover:translate-x-1 transition-transform">
                    Active Architecture →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
