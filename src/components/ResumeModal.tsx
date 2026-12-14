"use client";

import React, { useState } from "react";
import { X, Download, FileText, ExternalLink, Printer, Eye, Code } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<"pdf" | "html">("pdf");

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const resumePdfUrl = "/Ravi_Tiwari_Resume.pdf";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#121212]/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[94vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl border border-[#E2DFD7] text-[#121212] font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[#E2DFD7] bg-[#F6F5F0]">
          {/* File Name & View Mode Switcher */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 font-mono text-xs truncate">
              <FileText className="w-4 h-4 text-[#fa5b01] shrink-0" />
              <span className="font-bold text-[#121212] truncate">Ravi_Tiwari_Resume.pdf</span>
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:inline-flex p-0.5 rounded-lg bg-[#EAE7DF] text-xs font-mono">
              <button
                onClick={() => setViewMode("pdf")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold transition-all ${
                  viewMode === "pdf"
                    ? "bg-white text-[#121212] shadow-xs"
                    : "text-[#5C5A55] hover:text-[#121212]"
                }`}
              >
                <Eye className="w-3 h-3 text-[#fa5b01]" />
                <span>Original PDF</span>
              </button>
              <button
                onClick={() => setViewMode("html")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-bold transition-all ${
                  viewMode === "html"
                    ? "bg-white text-[#121212] shadow-xs"
                    : "text-[#5C5A55] hover:text-[#121212]"
                }`}
              >
                <Code className="w-3 h-3 text-[#fa5b01]" />
                <span>Text View</span>
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 shrink-0">
            {/* 1-Click Direct Download */}
            <a
              href={resumePdfUrl}
              download="Ravi_Tiwari_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fa5b01] hover:bg-[#d44d00] text-white font-mono text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            {/* Open in New Window/Tab */}
            <a
              href={resumePdfUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E2DFD7] hover:border-[#121212] bg-white text-[#121212] font-mono text-xs font-semibold transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#5C5A55]" />
              <span>Open Tab</span>
            </a>

            {viewMode === "html" && (
              <button
                onClick={handlePrint}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#121212] text-white font-mono text-xs font-bold hover:bg-[#fa5b01] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#5C5A55] hover:text-[#121212] hover:bg-[#EAE7DF] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Body: Either PDF Viewer or Structured HTML View */}
        {viewMode === "pdf" ? (
          <div className="relative w-full h-[76vh] sm:h-[80vh] bg-[#2d3032] flex flex-col">
            <iframe
              src={`${resumePdfUrl}#view=FitH`}
              className="w-full h-full border-0"
              title="Ravi Tiwari Official Resume PDF"
            />
            {/* Mobile Fallback Overlay Bar */}
            <div className="sm:hidden p-3 bg-[#181818] border-t border-white/10 flex items-center justify-between text-xs font-mono text-stone-300">
              <span>Having trouble viewing?</span>
              <a
                href={resumePdfUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#fa5b01] font-bold underline"
              >
                Open PDF Directly ↗
              </a>
            </div>
          </div>
        ) : (
          <div className="p-4 sm:p-8 md:p-12 overflow-y-auto space-y-6 sm:space-y-8 bg-white text-[#121212] leading-relaxed text-sm max-h-[80vh]">
            {/* Header with Photo */}
            <div className="flex flex-col-reverse sm:flex-row items-start justify-between gap-4 sm:gap-6 border-b border-[#E2DFD7] pb-6">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight font-sans text-[#121212]">
                  Ravi Tiwari
                </h1>
                <div className="text-[#fa5b01] font-mono text-xs font-bold tracking-wider mt-1">
                  Full-Stack Developer · Distributed Systems &amp; AI
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5C5A55] font-mono mt-3">
                  <span>+91-8957181088</span>
                  <span>•</span>
                  <span>raviashoktiwari9559@gmail.com</span>
                  <span>•</span>
                  <span>Bilaspur, CG, India</span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs font-mono text-[#fa5b01] mt-2 font-medium">
                  <a href="https://github.com/Ravi024tiwari" target="_blank" rel="noreferrer" className="hover:underline">GitHub ↗</a>
                  <a href="https://www.linkedin.com/in/ravi-tiwari-coder/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn ↗</a>
                  <a href="https://leetcode.com/u/Ravi_Tiwari2005" target="_blank" rel="noreferrer" className="hover:underline">LeetCode (800+) ↗</a>
                  <a href="https://www.geeksforgeeks.org/profile/raviashoktkrsk" target="_blank" rel="noreferrer" className="hover:underline">GeeksforGeeks ↗</a>
                </div>
              </div>

              {/* Official Photo Avatar */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-[#fa5b01] shadow-xs shrink-0 bg-[#F6F5F0]">
                <img
                  src="/portfolioImage.jpeg"
                  alt="Ravi Tiwari"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-2">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-[#2A2926] leading-relaxed">
                Full-Stack Developer specializing in Next.js, TypeScript, React.js, Node.js, PostgreSQL, MongoDB, Prisma, and Redis, with hands-on experience shipping multi-tenant platforms, event-driven systems, and AI-powered web applications. Grounded in Data Structures and Algorithms with 800+ LeetCode problems solved and a 1700+ contest rating.
              </p>
            </div>

            {/* Technical Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-4">
                Technical Projects
              </h2>
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#121212]">
                      Campus Hire – Campus Recruitment &amp; Placement Platform
                    </span>
                    <span className="font-mono text-xs text-[#5C5A55]">Sep 2026 – Present</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#fa5b01] mb-1.5">
                    Next.js, TypeScript, PostgreSQL, Prisma, LangChain, Groq Llama 3.3 70B
                  </div>
                  <ul className="list-disc list-inside text-xs text-[#3D3B36] space-y-1">
                    <li>Architected full-stack placement portal with 4 user tiers, supporting 80+ concurrent student profiles and 15+ active hiring drives.</li>
                    <li>Streamlined recruitment with Kanban boards, eligibility filtering across 3 criteria, cutting shortlisting effort by ~60%.</li>
                    <li>Integrated AI resume-matching using LangChain &amp; Groq Llama 3.3 70B for skill scorecards in under 3 seconds.</li>
                    <li>Optimized LLM calls with PostgreSQL caching and Zod validation, eliminating ~70% of redundant inference calls.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#121212]">
                      Bus Booking Management Service
                    </span>
                    <span className="font-mono text-xs text-[#5C5A55]">Aug 2026</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#fa5b01] mb-1.5">
                    Next.js, TypeScript, Node.js, Redis, MongoDB, Socket.io
                  </div>
                  <ul className="list-disc list-inside text-xs text-[#3D3B36] space-y-1">
                    <li>Engineered concurrency-safe ticket reservations using Redis 5-min TTL locks, handling 60+ simultaneous checkouts with zero double-bookings.</li>
                    <li>Synchronized live seat availability over WebSockets across 40+ seat layouts in under 150ms.</li>
                    <li>Designed dedicated Admin and Passenger SSR interfaces across 12+ REST endpoints.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#121212]">
                      Local Service Management System
                    </span>
                    <span className="font-mono text-xs text-[#5C5A55]">May 2026 – Jun 2026</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#fa5b01] mb-1.5">
                    Next.js, TypeScript, Express.js, MongoDB 2dsphere, Razorpay
                  </div>
                  <ul className="list-disc list-inside text-xs text-[#3D3B36] space-y-1">
                    <li>Developed 3-tier service marketplace supporting 75+ concurrent users with end-to-end booking lifecycles.</li>
                    <li>Accelerated location-based discovery with MongoDB 2dsphere indexing (&lt;120ms queries across 5–50km radii).</li>
                    <li>Secured checkout with server-side HMAC webhook signature verification ensuring 100% transaction integrity.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#121212]">
                      Real-Time Chat Application (AURA)
                    </span>
                    <span className="font-mono text-xs text-[#5C5A55]">Feb 2026 – Mar 2026</span>
                  </div>
                  <div className="font-mono text-[11px] text-[#fa5b01] mb-1.5">
                    React.js, Node.js, Express.js, Socket.io, MongoDB, JWT
                  </div>
                  <ul className="list-disc list-inside text-xs text-[#3D3B36] space-y-1">
                    <li>Built event-driven messaging sustaining 50+ simultaneous socket connections with sub-100ms message delivery.</li>
                    <li>Hardened 10+ protected API routes with JWT authentication in HTTP-only cookies.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-3">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#2A2926]">
                <div><strong className="text-[#121212]">Languages:</strong> C, C++, JavaScript, TypeScript, SQL</div>
                <div><strong className="text-[#121212]">Frontend:</strong> Next.js, React.js, Tailwind CSS, Redux, TanStack Query</div>
                <div><strong className="text-[#121212]">Backend:</strong> Node.js, Express.js, REST APIs, Socket.io, WebSockets</div>
                <div><strong className="text-[#121212]">Databases:</strong> PostgreSQL, Prisma ORM, MongoDB, Redis, 2dsphere</div>
                <div><strong className="text-[#121212]">Cloud &amp; DevOps:</strong> Docker, AWS, Kubernetes, CI/CD, Git, GitHub</div>
                <div><strong className="text-[#121212]">AI Integration:</strong> LangChain, Groq LLM, Llama 3.3 70B, Zod</div>
              </div>
            </div>

            {/* Problem Solving & Achievements */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-2">
                Problem Solving &amp; Achievements
              </h2>
              <ul className="list-disc list-inside text-xs text-[#3D3B36] space-y-1">
                <li>Solved 800+ DSA problems on LeetCode with 1700+ contest rating (Top 8% globally).</li>
                <li>Earned LeetCode 500-Day Streak Badge through consistent daily algorithmic practice.</li>
                <li>Core strengths in Graphs, Dynamic Programming, and Space-Time Complexity Optimization.</li>
              </ul>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-2">
                Education
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <div>
                    <strong className="text-[#121212]">Guru Ghasidas Central University</strong> — Bilaspur, India
                    <div className="text-[#5C5A55]">B.Tech in Computer Science and Engineering · CGPA: 8.64</div>
                  </div>
                  <div className="font-mono text-[#5C5A55]">2023 – Expected 2027</div>
                </div>
                <div className="flex justify-between">
                  <div>
                    <strong className="text-[#121212]">Maharishi Vidya Mandir</strong> — Sultanpur, UP, India
                    <div className="text-[#5C5A55]">Senior Secondary (12th): 93.0% — Secondary (10th): 89.0%</div>
                  </div>
                  <div className="font-mono text-[#5C5A55]">2020 – 2022</div>
                </div>
              </div>
            </div>

            {/* Leadership */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#fa5b01] mb-2">
                Leadership &amp; Extracurricular
              </h2>
              <div className="text-xs text-[#3D3B36]">
                <div className="flex justify-between font-bold text-[#121212]">
                  <span>CP/DSA Team Lead – GeeksforGeeks Student Chapter, GGU (Bilaspur)</span>
                  <span className="font-mono font-normal text-[#5C5A55]">Aug 2025 – May 2026</span>
                </div>
                <p className="mt-1">
                  Conducted weekly algorithmic problem-solving sessions and code reviews for 100+ university students.
                </p>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
