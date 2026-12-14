"use client";

import React, { useState, useEffect } from "react";
import { ExternalLink, Github, ArrowUpRight, Sparkles, Layers, Shield, Cpu, Globe, CheckCircle2, Play } from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  kind: string;
  year: string;
  badge: string;
  description: string;
  bullets: string[];
  tags: string[];
  metrics: string[];
  demo: string;
  github: string;
  accent: string;
  image: string;
}

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "campus-hire",
    title: "Campus Hire",
    tagline: "Automated Campus Recruitment & AI Placement Portal",
    kind: "Distributed Systems · AI & Automation",
    year: "Sep 2026 – Present",
    badge: "80+ Concurrent Profiles · <3s AI Inference",
    description: "Architected a full-stack placement portal with 4 user tiers (Students, Recruiters, Placement Officers, Admins), supporting 80+ concurrent student profiles and 15+ active hiring drives. Integrated Groq Llama 3.3 70B via LangChain to evaluate student résumés against dynamic job descriptions in under 3 seconds with in-memory PDF parsing, cutting manual shortlisting effort by ~60% and caching scores in PostgreSQL to eliminate ~70% of redundant LLM calls.",
    bullets: [
      "Architected 4-tier placement portal supporting 80+ concurrent student profiles and 15+ active hiring drives with interactive Kanban boards.",
      "Integrated Groq Llama 3.3 70B & LangChain to evaluate uploaded PDFs against job descriptions in <3 seconds with PostgreSQL score caching.",
    ],
    tags: ["Next.js 14", "TypeScript", "PostgreSQL", "Prisma ORM", "Groq AI", "Llama 3.3 70B", "LangChain", "Zod"],
    metrics: ["80+ Profiles", "<3s LLM Latency", "~60% Less Effort", "70% Cache Hit"],
    demo: "https://campushire-06v8.onrender.com",
    github: "https://github.com/Ravi024tiwari/CampusHire",
    accent: "#fa5b01",
    image: "/projects/campus-hire.jpg",
  },
  {
    id: "bus-booking",
    title: "Bus Booking Management Service",
    tagline: "High-Concurrency Ticket Reservation & Distributed Lock Engine",
    kind: "High Concurrency · Distributed Locks",
    year: "Aug 2026",
    badge: "0 Double-Bookings · 60+ Simultaneous Checkouts",
    description: "Engineered a concurrency-safe ticket reservation system using Redis 5-minute TTL locks (SET key val NX EX 300), handling 60+ simultaneous checkout sessions with zero double-bookings or race conditions. Synchronized live seat availability and lock states over WebSockets across 40+ seat layouts in under 150ms, with dedicated Admin and Passenger SSR interfaces across 12+ REST endpoints.",
    bullets: [
      "Engineered concurrency-safe reservations with Redis 5-min TTL mutex locks, eliminating double-bookings across 60+ simultaneous checkouts.",
      "Synchronized live seat layouts over WebSockets in <150ms with automated cleanup sweeps releasing expired seat holds.",
    ],
    tags: ["Next.js", "TypeScript", "Node.js", "Redis", "MongoDB", "Socket.io", "REST APIs"],
    metrics: ["60+ Checkouts", "0 Race Conditions", "<150ms WebSocket Sync", "12+ REST APIs"],
    demo: "https://busbookingservice-latest.onrender.com/",
    github: "https://github.com/Ravi024tiwari/Bus-Booking",
    accent: "#2563eb",
    image: "/projects/bus-booking.svg",
  },
  {
    id: "curehub",
    title: "CureHub (CureHealth)",
    tagline: "Multi-Role Healthcare & Clinical Appointment Platform",
    kind: "Healthcare Systems · Real-Time & Cloud",
    year: "Oct 2026 – Nov 2026",
    badge: "4 Role Portals · Real-Time OPD & Razorpay HMAC",
    description: "Built a multi-role healthcare and clinical appointment platform across 4 dedicated portals (Patient, Doctor, Hospital Admin, Super Admin) using React 19, TypeScript, Node.js, Express, and MongoDB Atlas. Engineered real-time OPD queue tracking, leave-triggered ₹0 priority rescheduling over JWT-authenticated Socket.IO rooms, Razorpay checkout with server-side HMAC SHA-256 verification, AWS S3 document storage, PDFKit e-prescriptions, and automated Docker CI/CD pipelines.",
    bullets: [
      "Architected 4 role-based portals (Patient, Doctor, Hospital Admin, Super Admin) with real-time OPD queues, Socket.IO notifications, and PDFKit e-prescriptions stored on AWS S3.",
      "Integrated Razorpay Checkout with server-side HMAC SHA-256 verification, real-time slot locking, and multi-stage Docker CI/CD workflows via GitHub Actions.",
    ],
    tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io", "Razorpay", "AWS S3", "Docker"],
    metrics: ["4 Role Portals", "Socket.IO OPD", "HMAC Verified", "Docker CI/CD"],
    demo: "https://curehealth-frontend-latest.onrender.com/",
    github: "https://github.com/Ravi024tiwari/CureHub",
    accent: "#10b981",
    image: "/projects/curehub.jpg",
  },
  {
    id: "aura-chat",
    title: "Real-Time Chat Application (AURA)",
    tagline: "Event-Driven Bidirectional Messaging & Presence Engine",
    kind: "Real-Time Sockets · Security & Auth",
    year: "Feb 2026 – Mar 2026",
    badge: "Sub-100ms Delivery · 50+ Live Sockets",
    description: "Built an event-driven messaging app with direct chats, typing indicators, and live presence tracking, sustaining 50+ simultaneous socket connections with sub-100ms message delivery. Hardened 10+ protected API routes with JWT authentication in HTTP-only cookies, mitigating XSS and CSRF vulnerabilities.",
    bullets: [
      "Built an event-driven messaging app with direct chats and presence tracking, sustaining 50+ simultaneous socket connections with <100ms delivery.",
      "Hardened 10+ protected API routes with JWT authentication in HTTP-only SameSite cookies, mitigating XSS and CSRF vulnerabilities.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "Socket.io", "MongoDB", "JWT Auth", "HTTP-Only"],
    metrics: ["50+ Sockets", "<100ms Delivery", "10+ Protected APIs", "HTTP-only JWTs"],
    demo: "https://github.com/Ravi024tiwari/Chat-Application",
    github: "https://github.com/Ravi024tiwari/Chat-Application",
    accent: "#8b5cf6",
    image: "/projects/aura.svg",
  },
];

export default function Projects({ onSelectProject }: ProjectsProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI & Automation" },
    { id: "concurrency", label: "High Concurrency" },
    { id: "sockets", label: "Real-Time Sockets" },
  ];

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "ai") return p.tags.includes("Groq AI") || p.kind.includes("AI");
    if (activeTab === "concurrency") return p.tags.includes("Redis") || p.kind.includes("Concurrency");
    if (activeTab === "sockets") return p.tags.includes("Socket.io") || p.kind.includes("Sockets");
    return true;
  });

  // Dynamic Card Stacking Blur & Background Tint calculation
  // As the next card glides up, the previous card underneath smoothly blurs,
  // scales down slightly, and gets an overlay tinted with the project background color.
  useEffect(() => {
    let ticking = false;

    const updateOverlap = () => {
      const cards = cardRefs.current;
      for (let i = 0; i < cards.length; i++) {
        const cur = cards[i];
        if (!cur) continue;

        if (i < cards.length - 1) {
          const next = cards[i + 1];
          if (next) {
            const curRect = cur.getBoundingClientRect();
            const nextRect = next.getBoundingClientRect();

            // Total distance the next card moves while covering current card
            const totalTravel = Math.max(1, curRect.height - 20);
            const currentOverlap = curRect.bottom - nextRect.top;
            const progress = Math.max(0, Math.min(1, currentOverlap / totalTravel));

            const blurVal = (progress * 8).toFixed(1);
            const scaleVal = (1 - progress * 0.04).toFixed(3);
            const overlayVal = (progress * 0.8).toFixed(2);
            const contentOpacityVal = (1 - progress * 0.35).toFixed(2);

            cur.style.setProperty("--card-blur", `${blurVal}px`);
            cur.style.setProperty("--card-scale", scaleVal);
            cur.style.setProperty("--card-overlay", overlayVal);
            cur.style.setProperty("--card-content-opacity", contentOpacityVal);
          }
        } else {
          // Topmost / last card always stays 100% crisp and clear
          cur.style.setProperty("--card-blur", "0px");
          cur.style.setProperty("--card-scale", "1");
          cur.style.setProperty("--card-overlay", "0");
          cur.style.setProperty("--card-content-opacity", "1");
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateOverlap();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateOverlap();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [filteredProjects]);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 border-b border-line bg-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Tag */}
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <div className="font-mono text-xs text-accent font-bold tracking-widest uppercase">
            SELECTED WORK &amp; PRODUCTION SYSTEMS
          </div>
          <div className="hidden sm:inline-block font-mono text-xs text-muted">
            4 Verified Production Systems
          </div>
        </div>

        {/* Section Title & Category Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink font-sans leading-tight">
              Systems Engineered for Reliability.
            </h2>
            <p className="text-xs sm:text-base text-muted mt-2 max-w-2xl font-sans">
              Production web systems engineered for high concurrency, zero race conditions, sub-3s AI inference, and sub-100ms real-time event streaming.
            </p>
          </div>

          {/* Category Filter Pills (Scrollable on small mobile screens) */}
          <div className="flex items-center gap-1.5 p-1 rounded-full border border-line bg-card-bg shadow-xs shrink-0 overflow-x-auto max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeTab === cat.id
                    ? "bg-accent text-white font-bold shadow-xs"
                    : "text-muted hover:text-ink hover:bg-bg"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Showcase Container:
            - Universal Smooth Sticky Stacking: Each project scrolls smoothly over the previous one across all devices.
            - Fluid CSS variable-driven top offsets & negative drop shadows for seamless 3D card layering.
        */}
        <div className="relative space-y-8 sm:space-y-12 lg:space-y-16 pb-20 sm:pb-28 lg:pb-36 [--stack-top:4.25rem] [--stack-step:10px] sm:[--stack-top:5rem] sm:[--stack-step:12px] lg:[--stack-top:5.5rem] lg:[--stack-step:16px]">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                top: `calc(var(--stack-top) + ${idx} * var(--stack-step))`,
                zIndex: idx + 10,
                transform: "scale(var(--card-scale, 1))",
                transformOrigin: "center top",
              }}
              className="sticky rounded-2xl sm:rounded-3xl border border-[#2b2a28] bg-[#141312] text-white shadow-[0_-8px_30px_rgba(0,0,0,0.7)] sm:shadow-[0_-12px_40px_rgba(0,0,0,0.8)] transition-all duration-300 ease-out group hover:border-accent/80 overflow-hidden"
            >
              {/* Top Accent Strip with Glow */}
              <div
                className="h-1.5 w-full transition-all duration-300 relative z-30"
                style={{ backgroundColor: project.accent }}
              />

              {/* Blurry Depth Overlay: Tinted with portfolio background that blurs & fades card as next card slides on top */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl sm:rounded-3xl z-20 transition-all duration-150"
                style={{
                  opacity: "var(--card-overlay, 0)",
                  backgroundColor: "rgba(20, 19, 18, 0.78)",
                  backdropFilter: "blur(var(--card-blur, 0px))",
                  WebkitBackdropFilter: "blur(var(--card-blur, 0px))",
                }}
              />

              {/* Card Interior Layout: Responsive 2-Column Split */}
              <div
                className="p-4 sm:p-6 lg:p-8 xl:p-10 relative z-10 transition-all duration-150"
                style={{
                  filter: "blur(var(--card-blur, 0px))",
                  opacity: "var(--card-content-opacity, 1)",
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
                  
                  {/* Left Column (Information & Actions) */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5 sm:space-y-4">
                    <div>
                      {/* Category & Year Header */}
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                        <span
                          className="font-mono text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md"
                          style={{ color: project.accent, backgroundColor: `${project.accent}18` }}
                        >
                          PRODUCTION SYSTEM
                        </span>
                        <span className="text-white/30">·</span>
                        <span className="font-mono text-[10px] sm:text-[11px] text-white/70 uppercase tracking-wider">
                          {project.kind}
                        </span>
                        <span className="text-white/30 hidden sm:inline">·</span>
                        <span className="font-mono text-[10px] sm:text-[11px] text-white/50 hidden sm:inline">
                          {project.year}
                        </span>
                      </div>

                      {/* Project Title */}
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white font-sans group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      
                      {/* Tagline */}
                      <p className="text-xs sm:text-sm font-serif italic text-accent font-medium mt-0.5 mb-2.5">
                        {project.tagline}
                      </p>

                      {/* Visual Mockup for Mobile (< lg): Shown right below title on small screens */}
                      <div className="block lg:hidden my-3">
                        <div
                          data-cursor="project"
                          className="rounded-xl border border-white/10 bg-[#0d0d0c] overflow-hidden shadow-md cursor-pointer"
                          onClick={() => onSelectProject(project)}
                        >
                          <div className="px-3 py-1.5 border-b border-white/10 bg-[#1a1918] flex items-center justify-between text-[10px] font-mono text-white/60">
                            <div className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full bg-[#ef4444]" />
                              <span className="w-2 h-2 rounded-full bg-[#eab308]" />
                              <span className="w-2 h-2 rounded-full bg-[#22c55e]" />
                            </div>
                            <span className="truncate max-w-[180px]">{project.demo ? project.demo.replace(/^https?:\/\//, "") : project.id}</span>
                            <span className="text-accent font-bold">LIVE</span>
                          </div>
                          <div className="h-40 sm:h-52 w-full overflow-hidden bg-[#181716] relative">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Executive Description */}
                      <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans line-clamp-3 sm:line-clamp-none mb-3">
                        {project.description}
                      </p>

                      {/* Key Architectural Solutions (Desktop / Tablet view) */}
                      <div className="hidden sm:block space-y-1.5 mb-4">
                        {project.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2 text-xs text-stone-300 font-sans leading-relaxed">
                            <span className="text-accent font-bold mt-0.5 shrink-0">▸</span>
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>

                      {/* Verified Production KPI Badges */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 mb-3.5 sm:mb-4">
                        {project.metrics.map((m, mIdx) => (
                          <div
                            key={mIdx}
                            className="p-1.5 sm:p-2 rounded-lg bg-[#1d1c1a] border border-white/10 text-center"
                          >
                            <div className="font-sans font-extrabold text-[11px] sm:text-xs text-white truncate">
                              {m}
                            </div>
                            <div className="font-mono text-[8px] sm:text-[9px] text-white/50 uppercase mt-0.5">
                              KPI
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2">
                        {project.tags.slice(0, 5).map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono bg-[#1c1b19] border border-white/10 text-stone-300"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tags.length > 5 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-mono text-white/40">
                            +{project.tags.length - 5}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Direct Action Links (Live URL, GitHub Source, Architecture Drawer) */}
                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2.5 sm:gap-3">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 shadow-md active:scale-95 cursor-pointer min-h-[40px]"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Launch Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full border border-white/20 bg-[#1d1c1a] hover:border-white text-white text-xs font-mono font-semibold transition-colors cursor-pointer min-h-[40px]"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                          <ExternalLink className="w-3 h-3 text-white/70" />
                        </a>
                      )}

                      <button
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-mono font-bold text-accent hover:underline cursor-pointer min-h-[40px] ml-auto sm:ml-0"
                      >
                        <span>Architecture Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Sleek Browser Window Preview (Shown on Desktop lg:) */}
                  <div className="hidden lg:flex lg:col-span-5 flex-col justify-center">
                    <div className="rounded-2xl border border-white/10 bg-[#0d0d0c] overflow-hidden shadow-2xl group/preview relative">
                      
                      {/* Browser Window Header Chrome */}
                      <div className="px-4 py-2.5 border-b border-white/10 bg-[#1a1918] flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
                        </div>

                        {/* Domain / Protocol Bar */}
                        <div className="px-3 py-0.5 rounded-md bg-[#0f0e0d] border border-white/10 text-[10px] font-mono text-white/60 max-w-[200px] truncate">
                          {project.demo ? project.demo.replace(/^https?:\/\//, "") : `github.com/Ravi024tiwari/${project.id}`}
                        </div>

                        <div className="flex items-center gap-1 text-[10px] font-mono font-bold text-accent">
                          <span>LIVE</span>
                        </div>
                      </div>

                      {/* Preview Image with Hover Interaction */}
                      <div
                        data-cursor="project"
                        className="relative w-full h-56 lg:h-64 overflow-hidden cursor-pointer bg-[#181716]"
                        onClick={() => onSelectProject(project)}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/preview:scale-105"
                        />

                        {/* Interactive Hover Overlay with Launch / Inspect CTA */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                          <div className="px-4 py-2 rounded-full bg-[#141312]/95 backdrop-blur-md border border-accent text-white font-mono text-xs font-bold shadow-xl inline-flex items-center gap-2">
                            <span>Inspect Architecture Blueprint</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom Indicator Bar */}
                      <div className="px-4 py-2 border-t border-white/10 bg-[#161514] flex items-center justify-between text-[10px] font-mono text-stone-400">
                        <span>Click preview to inspect details</span>
                        <span className="text-accent font-semibold">{project.badge}</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
