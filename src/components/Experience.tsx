"use client";

import React, { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Code2,
  GraduationCap,
  ExternalLink,
  Plus,
  ChevronsUpDown,
  ChevronsDownUp,
} from "lucide-react";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  iconType: "briefcase" | "code" | "education";
  points: string[];
  tags: string[];
  link: { label: string; href: string } | null;
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: "gfg-lead",
    role: "CP/DSA Team Lead",
    organization: "GeeksforGeeks Student Chapter, GGU",
    location: "Bilaspur, India",
    period: "Aug 2025 — May 2026",
    badge: "Mentored 100+ Students",
    iconType: "briefcase",
    points: [
      "Conducted weekly problem-solving and code review sessions for 100+ university students covering Graphs, Dynamic Programming, Segment Trees, and Space-Time complexity.",
      "Mentored juniors in C++20 STL (vectors, sets, priority queues, binary search) and structured comprehensive problem sets for university coding contests.",
      "Organized coding competitions and established collaborative peer review workflows to elevate competitive programming culture across the department.",
    ],
    tags: ["C++20", "Data Structures", "Algorithms", "Competitive Programming", "Code Reviews", "Mentorship"],
    link: { label: "GeeksforGeeks Profile ↗", href: "https://www.geeksforgeeks.org/profile/raviashoktkrsk" },
  },
  {
    id: "leetcode-cp",
    role: "Competitive Programmer (800+ Solved)",
    organization: "LeetCode",
    location: "Online / Global Contests",
    period: "1700+ Rating · 500-Day Streak",
    badge: "Top 8% Globally",
    iconType: "code",
    points: [
      "Solved 800+ algorithmic problems across Graphs, Dynamic Programming, Segment Trees, Heaps, and Space-Time optimization.",
      "Maintained a continuous 500-Day Problem-Solving Streak demonstrating relentless daily engineering discipline.",
      "Achieved a contest rating of 1700+ placing in the top 8% of competitive programmers globally.",
    ],
    tags: ["Graphs", "Dynamic Programming", "Trees", "Heaps", "C++", "Space-Time Optimization"],
    link: { label: "LeetCode Profile ↗", href: "https://leetcode.com/u/Ravi_Tiwari2005" },
  },
  {
    id: "ggu-btech",
    role: "B.Tech in Computer Science & Engineering",
    organization: "Guru Ghasidas Central University",
    location: "Bilaspur, CG, India",
    period: "2023 — Expected 2027",
    badge: "CGPA: 8.64 / 10.0",
    iconType: "education",
    points: [
      "Core Computer Science coursework: Operating Systems (threads, scheduling, virtual memory), Database Management Systems (ACID, normal forms, indexing), Computer Networks (TCP/IP, HTTP/3, sockets), and OOP.",
      "Academic Standing: Cumulative Grade Point Average (CGPA) of 8.64 / 10.0.",
    ],
    tags: ["Operating Systems", "DBMS", "Computer Networks", "OOP", "System Architecture", "Algorithms"],
    link: null,
  },
  {
    id: "mvm-school",
    role: "Senior Secondary (12th: 93.0%) & Secondary (10th: 89.0%)",
    organization: "Maharishi Vidya Mandir",
    location: "Sultanpur, UP, India",
    period: "2020 — 2022",
    badge: "Distinction in Science & Math",
    iconType: "education",
    points: [
      "Senior Secondary (12th Grade): 93.0% with distinction in Physics, Chemistry, and Mathematics.",
      "Secondary School (10th Grade): 89.0% with strong foundational problem-solving and quantitative aptitude.",
    ],
    tags: ["Mathematics", "Physics", "Computer Science Foundations", "Academic Excellence"],
    link: null,
  },
];

function renderExperienceIcon(iconType: ExperienceItem["iconType"]) {
  switch (iconType) {
    case "briefcase":
      return <Briefcase className="w-5 h-5" />;
    case "code":
      return <Code2 className="w-5 h-5" />;
    case "education":
      return <GraduationCap className="w-5 h-5" />;
  }
}

interface ExperienceAccordionCardProps {
  exp: ExperienceItem;
  isExpanded: boolean;
  onToggle: () => void;
}

function ExperienceAccordionCard({ exp, isExpanded, onToggle }: ExperienceAccordionCardProps) {
  const uid = useId();
  const headerId = `exp-header-${exp.id}-${uid}`;
  const panelId = `exp-panel-${exp.id}-${uid}`;

  return (
    <div
      className={`rounded-2xl bg-card-bg border transition-all duration-300 ${
        isExpanded
          ? "border-accent shadow-[0_12px_30px_-8px_rgba(250,91,1,0.16)]"
          : "border-neutral-200 dark:border-card-border shadow-[0_4px_20px_-2px_rgba(0,0,0,0.04)] hover:border-accent hover:shadow-[0_10px_26px_-6px_rgba(250,91,1,0.12)]"
      }`}
    >
      {/* Semantic Button Trigger covering entire Header Row */}
      <button
        type="button"
        id={headerId}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={onToggle}
        className="group w-full text-left p-4 sm:p-6 lg:p-7 cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg transition-colors"
      >
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          {/* Left + Middle Responsive Flex:
              - Mobile: Icon + (Title/Subtitle stacked above wrapped pills)
              - Desktop (lg+): Icon + Title/Subtitle on left, Date & Highlight pills aligned right next to toggle */}
          <div className="flex items-start gap-3.5 sm:gap-4 min-w-0 flex-1">
            <div
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-300 ${
                isExpanded
                  ? "bg-accent/10 border-accent/30 text-accent"
                  : "bg-bg border-line text-accent group-hover:border-accent/40"
              }`}
            >
              {renderExperienceIcon(exp.iconType)}
            </div>

            <div className="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 lg:gap-4">
              <div className="min-w-0">
                <h3
                  className={`text-lg sm:text-xl lg:text-2xl font-extrabold font-sans tracking-tight leading-snug transition-colors duration-200 ${
                    isExpanded ? "text-ink" : "text-ink group-hover:text-accent"
                  }`}
                >
                  {exp.role}
                </h3>
                <div className="text-xs sm:text-sm font-mono text-muted mt-0.5 break-words">
                  <strong className="text-ink font-semibold">{exp.organization}</strong> · {exp.location}
                </div>
              </div>

              {/* Date & Highlight Pills */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <span className="font-mono text-[11px] sm:text-xs text-muted px-2.5 sm:px-3 py-1 rounded-full bg-bg border border-line">
                  {exp.period}
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-bold text-accent px-2.5 sm:px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                  {exp.badge}
                </span>
              </div>
            </div>
          </div>

          {/* Circular + / × Toggle Button (pinned top-right on mobile, centered-right on desktop) */}
          <span
            aria-hidden="true"
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shrink-0 mt-0.5 lg:self-center transition-all duration-300 ${
              isExpanded
                ? "border-accent bg-accent/10 text-accent shadow-xs"
                : "border-neutral-200 dark:border-line bg-bg text-muted group-hover:border-accent group-hover:text-accent"
            }`}
          >
            <Plus
              className={`w-4 h-4 transition-transform duration-300 ease-out ${
                isExpanded ? "rotate-45" : "rotate-0"
              }`}
            />
          </span>
        </div>
      </button>

      {/* Smooth Height Expandable Body (Framer Motion height: 0 -> auto) */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 sm:px-6 sm:pb-6 lg:px-7 lg:pb-7 pt-0">
              <div className="pl-0 sm:pl-[3.625rem]">
                {/* Bullet Points */}
                <div className="space-y-2.5 text-sm text-ink/80 leading-relaxed font-sans pt-1">
                  {exp.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5">
                      <span className="text-accent font-bold mt-0.5 shrink-0">▸</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                {/* Subtle Horizontal Divider + Skill Tags & External Profile Link */}
                <div className="mt-5 pt-4 border-t border-line/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-bg border border-line text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {exp.link && (
                    <a
                      href={exp.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs font-bold text-accent hover:underline inline-flex items-center gap-1 shrink-0 py-1"
                    >
                      <span>{exp.link.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export interface ExperienceProps {
  defaultOpen?: boolean;
}

export default function Experience({ defaultOpen = false }: ExperienceProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    defaultOpen && EXPERIENCES_DATA.length > 0 ? new Set([EXPERIENCES_DATA[0].id]) : new Set()
  );

  const allExpanded = expandedIds.size === EXPERIENCES_DATA.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(EXPERIENCES_DATA.map((item) => item.id)));
    }
  };

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 border-b border-line bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading Tag */}
        <div className="font-mono text-xs text-accent font-bold tracking-widest uppercase mb-3 sm:mb-4">
          LEADERSHIP, EDUCATION &amp; PROBLEM SOLVING
        </div>

        {/* Title + Expand All / Collapse All Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12 lg:mb-14">
          <div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink font-sans mb-3 leading-tight">
              Proven Discipline &amp; Academic Foundation.
            </h2>
            <p className="text-xs sm:text-base text-muted max-w-2xl font-sans">
              A track record of department leadership, relentless competitive programming consistency, and strong academic grounding in core computer science.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-200 dark:border-line bg-card-bg hover:border-accent hover:text-accent text-xs font-mono font-bold text-ink transition-all duration-200 shadow-xs cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="w-3.5 h-3.5 text-accent" />
                <span>Collapse All</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="w-3.5 h-3.5 text-accent" />
                <span>Expand All</span>
              </>
            )}
          </button>
        </div>

        {/* Interactive Collapsible Accordion Cards */}
        <div className="space-y-3.5 sm:space-y-4">
          {EXPERIENCES_DATA.map((exp) => (
            <ExperienceAccordionCard
              key={exp.id}
              exp={exp}
              isExpanded={expandedIds.has(exp.id)}
              onToggle={() => toggleItem(exp.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
