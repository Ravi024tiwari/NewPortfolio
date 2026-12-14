"use client";

import React, { memo, useMemo, useState } from "react";

interface TechItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  color: string;
  icon: React.ReactNode;
}

export const TECH_ITEMS: TechItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    category: "Framework",
    desc: "Full-Stack App Router, Server Actions, SSR & Route Handlers",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 180 180" className="w-full h-full" fill="none">
        <mask id="mask-next" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: "alpha" }}>
          <circle cx="90" cy="90" r="90" fill="black" />
        </mask>
        <g mask="url(#mask-next)">
          <circle cx="90" cy="90" r="90" fill="#000000" stroke="#333333" strokeWidth="6" />
          <path d="M149.508 157.438L69.1555 54H54V125.968H66.2941V69.4795L139.638 164.526C143.109 162.339 146.417 159.965 149.508 157.438Z" fill="white" />
          <path d="M114.654 54H126.949V125.968H114.654V54Z" fill="white" />
        </g>
      </svg>
    ),
  },
  {
    id: "react",
    name: "React.js",
    category: "Library",
    desc: "Component Lifecycle, Custom Hooks & State Reconciliation",
    color: "#61dafb",
    icon: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className="w-full h-full">
        <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
        <g stroke="#61dafb" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language",
    desc: "Strict Static Typing, Generic Invariants & Zod Schemas",
    color: "#3178c6",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <rect width="128" height="128" rx="16" fill="#3178c6" />
        <path d="M72.5 86.8c1.8 3.1 4.5 5.5 8.1 7.2 3.6 1.7 7.7 2.6 12.3 2.6 4.3 0 8.1-.8 11.3-2.3 3.2-1.5 5.6-3.7 7.3-6.4 1.7-2.7 2.5-5.9 2.5-9.4 0-3.3-.7-6.1-2.2-8.5-1.5-2.4-3.5-4.4-6.1-5.9-2.6-1.5-6-3-10.2-4.4-4.8-1.7-8.4-3.4-10.8-5.1-2.4-1.7-4.1-3.6-5.1-5.8-1-2.2-1.5-4.7-1.5-7.6 0-3.6.9-6.8 2.8-9.5 1.9-2.7 4.5-4.9 7.9-6.4 3.4-1.5 7.4-2.3 12-2.3 4.8 0 9.1.9 12.8 2.6 3.7 1.7 6.6 4.2 8.7 7.4l-9.8 6.4c-1.3-2.1-3.1-3.7-5.3-4.8-2.2-1.1-4.8-1.7-7.7-1.7-3.7 0-6.6.7-8.7 2.2-2.1 1.5-3.2 3.5-3.2 6.1 0 2.2.6 4 1.8 5.4 1.2 1.4 3 2.7 5.2 3.8 2.2 1.1 5.3 2.3 9.3 3.8 5.1 1.8 9.1 3.7 12 5.5 2.9 1.9 4.9 4.1 6.2 6.7 1.3 2.6 1.9 5.6 1.9 9.1 0 4.1-1.1 7.7-3.2 10.7-2.1 3-5.2 5.3-9.1 7-3.9 1.7-8.6 2.5-14.1 2.5-6.7 0-12.4-1.2-17.1-3.7-4.7-2.5-8.3-6.2-10.8-11.1l10.9-6.2zM21.5 40.5h48.3v10.9H47.1v56.8H34.4V51.4H21.5V40.5z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Language",
    desc: "ES6+, Event Loop Mechanics & Asynchronous I/O",
    color: "#f7df1e",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <rect width="128" height="128" rx="16" fill="#f7df1e" />
        <path d="M75.3 44.5h14.7v50.3c0 4.2-.8 7.7-2.5 10.5-1.7 2.8-4.1 5-7.2 6.5-3.1 1.5-6.8 2.3-11.2 2.3-4.4 0-8.2-.8-11.4-2.3-3.2-1.5-5.6-3.8-7.2-6.8l10.6-6.4c1 1.9 2.4 3.4 4.2 4.3 1.8.9 3.9 1.4 6.3 1.4 2.8 0 5-.7 6.4-2.1 1.4-1.4 2.1-3.6 2.1-6.5V44.5h-4.8zm-41 54.3c2.2 3.8 5.2 6.8 9 8.9 3.8 2.1 8.3 3.2 13.5 3.2 5.1 0 9.5-1 13.1-3 3.6-2 6.4-4.7 8.3-8.2 1.9-3.5 2.9-7.5 2.9-12.1 0-4.6-.9-8.5-2.7-11.8-1.8-3.3-4.3-6.1-7.5-8.3-3.2-2.2-7.3-4.3-12.3-6.2-4.9-1.9-8.5-3.7-10.9-5.4-2.4-1.7-3.6-4-3.6-6.9 0-2.8 1.1-5.1 3.4-6.9 2.3-1.8 5.4-2.7 9.3-2.7 3.7 0 6.8.9 9.3 2.7 2.5 1.8 4.3 4.4 5.4 7.8l11.4-6.8c-2.3-5-6-8.8-11-11.4-5-2.6-10.9-3.9-17.7-3.9-6.3 0-11.7 1.2-16.2 3.6-4.5 2.4-7.9 5.8-10.2 10.2-2.3 4.4-3.5 9.4-3.5 15 0 5.4 1.1 10 3.3 13.8 2.2 3.8 5.2 6.9 9 9.3 3.8 2.4 8.4 4.7 13.8 6.9 4.7 1.9 8.2 3.8 10.5 5.7 2.3 1.9 3.4 4.4 3.4 7.5 0 3.2-1.2 5.8-3.6 7.8-2.4 2-5.8 3-10.2 3-4.4 0-8-.9-10.8-2.7-2.8-1.8-5-4.5-6.6-8.1L34.3 98.8z" fill="#000000" />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Styling",
    desc: "Design Token Systems, Responsive Breakpoints & Dark Mode",
    color: "#38bdf8",
    icon: (
      <svg viewBox="0 0 54 33" className="w-full h-full" fill="#38bdf8">
        <path fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" />
      </svg>
    ),
  },
  {
    id: "html5",
    name: "HTML5",
    category: "Markup",
    desc: "Semantic Structure, Web Accessibility & SEO Architecture",
    color: "#e34f26",
    icon: (
      <svg viewBox="0 0 512 512" className="w-full h-full">
        <path fill="#e34f26" d="M71 460L30 0h452l-41 460-185 52z" />
        <path fill="#ef652a" d="M256 472l149-41 35-394H256z" />
        <path fill="#ebebeb" d="M256 208H180l-5-59h81V94H114l16 171h126zm0 147l-63-17-4-47h-56l7 89 116 32z" />
        <path fill="#ffffff" d="M256 208h76l-7 81-69 19v56l117-32 1-13 13-149 2-23H256zm0-114v55h142l5-55z" />
      </svg>
    ),
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Styling",
    desc: "CSS Grid, Flexbox, Keyframe Animations & GPU Transitions",
    color: "#1572b6",
    icon: (
      <svg viewBox="0 0 512 512" className="w-full h-full">
        <path fill="#1572b6" d="M71 460L30 0h452l-41 460-185 52z" />
        <path fill="#33a9dc" d="M256 472l149-41 35-394H256z" />
        <path fill="#ebebeb" d="M256 208H180l-5-59h81V94H114l16 171h126zm0 147l-63-17-4-47h-56l7 89 116 32z" />
        <path fill="#ffffff" d="M256 208h76l-7 81-69 19v56l117-32 1-13 13-149 2-23H256zm0-114v55h142l5-55z" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Runtime",
    desc: "Event-Driven Microservices & High-Throughput REST Backends",
    color: "#339933",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path fill="#339933" d="M64 4.5l54.8 31.6v63.8L64 123.5 9.2 99.9V36.1L64 4.5z" />
        <path fill="#ffffff" d="M64 14.5L18.4 40.8v46.4L64 113.5l45.6-26.3V40.8L64 14.5zm0 17.6l31.2 18v35.8L64 103.9 32.8 85.9V50.1l31.2-18z" />
      </svg>
    ),
  },
  {
    id: "express",
    name: "Express.js",
    category: "Backend",
    desc: "REST APIs, Custom Middleware & Robust Error Pipelines",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full" fill="currentColor">
        <text x="64" y="78" textAnchor="middle" fill="white" fontFamily="sans-serif" fontSize="32" fontWeight="bold">ex</text>
        <circle cx="64" cy="64" r="54" fill="none" stroke="white" strokeWidth="6" strokeDasharray="6 4" />
      </svg>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Database",
    desc: "ACID Relational Modeling, Foreign Keys & Query Optimization",
    color: "#336791",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <circle cx="64" cy="64" r="58" fill="#336791" />
        <path d="M64 24c-20 0-36 14-36 34 0 16 10 28 24 32v14l12-6v-8c0-2 2-3 4-3s4 1 4 3v8l12 6V90c14-4 24-16 24-32 0-20-16-34-36-34zm-8 42c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6zm16 0c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    desc: "2dsphere Geospatial Indexing & Multi-Stage Aggregations",
    color: "#47a248",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path d="M64 12c-2 2-26 28-26 58 0 24 16 42 26 46 10-4 26-22 26-46 0-30-24-56-26-58z" fill="#47a248" />
        <path d="M64 12v104c10-4 26-22 26-46 0-30-24-56-26-58z" fill="#499d4a" />
        <path d="M64 116c-1-1-3-12-3-16 0-3 2-6 3-6s3 3 3 6c0 4-2 15-3 16z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: "redis",
    name: "Redis",
    category: "Cache & Mutex",
    desc: "Distributed 5-Min TTL Mutex Locks (SET NX EX) & In-Memory Store",
    color: "#dc382d",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path d="M14 46l50-26 50 26-50 26-50-26z" fill="#dc382d" />
        <path d="M14 62l50 26 50-26-10 6-40 20-40-20-10-6z" fill="#a41e11" />
        <path d="M14 78l50 26 50-26-10 6-40 20-40-20-10-6z" fill="#a41e11" />
        <path d="M14 94l50 26 50-26-10 6-40 20-40-20-10-6z" fill="#a41e11" />
        <circle cx="64" cy="46" r="6" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    desc: "Containerized Microservices, Dockerfiles & Multi-Stage Builds",
    color: "#2496ed",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full" fill="#2496ed">
        <path d="M118 64c-2-1-6-2-10-1-1-6-6-10-12-10-2 0-4 .5-6 1.3C86 46 76 46 70 50v-6H46v16H10c-3 8 0 18 6 24 8 8 20 12 36 12 34 0 58-16 68-32h-2zM48 46h8v8h-8zm10 0h8v8h-8zm-20 8h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8zm-20 8h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8z" />
      </svg>
    ),
  },
  {
    id: "prisma",
    name: "Prisma ORM",
    category: "ORM",
    desc: "Type-Safe Client Generation & Declarative Schema Migrations",
    color: "#38bdf8",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full" fill="none">
        <path d="M60 16L18 96l36 18L106 28 60 16z" fill="#16a34a" opacity="0.3" />
        <path d="M60 16L24 96l40 18 42-86-46-12z" fill="#38bdf8" />
        <path d="M64 114L24 96l36-80 4 98z" fill="#0284c7" />
      </svg>
    ),
  },
  {
    id: "git",
    name: "Git",
    category: "Version Control",
    desc: "Trunk-Based Development, Interactive Rebasing & Commit Discipline",
    color: "#f05032",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path d="M123.6 57.5L70.5 4.4c-3.2-3.2-8.4-3.2-11.6 0L46.8 16.5l14.7 14.7c3.4-1.2 7.4-.4 10.1 2.3 2.7 2.7 3.5 6.7 2.3 10.1l14.2 14.2c3.4-1.2 7.4-.4 10.1 2.3 3.8 3.8 3.8 10 0 13.8s-10 3.8-13.8 0c-2.8-2.8-3.6-7-2.1-10.5L68.8 59.8v31.9c1.9 1 3.5 2.6 4.5 4.6 2.7 5.4.5 12-4.9 14.7s-12 .5-14.7-4.9c-2.7-5.4-.5-12 4.9-14.7 2.1-1 4.4-1.3 6.6-.8V58.7c-2.2.4-4.5.1-6.6-.8-3.5-1.5-5.9-4.7-6.5-8.4L37.7 35.1 4.4 68.4c-3.2 3.2-3.2 8.4 0 11.6l53.1 53.1c3.2 3.2 8.4 3.2 11.6 0l54.5-54.5c3.2-3.2 3.2-8.3 0-11.5z" fill="#f05032" />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    category: "Platform",
    desc: "CI/CD Actions Pipelines & Open-Source Pull Requests",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full" fill="white">
        <path fillRule="evenodd" clipRule="evenodd" d="M64 5.3C29.6 5.3 1.7 33.2 1.7 67.6c0 27.5 17.8 50.8 42.6 59.1 3.1.6 4.3-1.4 4.3-3 0-1.5-.1-6.6-.1-11.9-17.3 3.8-21-7.4-21-7.4-2.8-7.2-6.9-9.1-6.9-9.1-5.7-3.9.4-3.8.4-3.8 6.3.4 9.6 6.5 9.6 6.5 5.6 9.5 14.6 6.8 18.2 5.2.6-4 2.2-6.8 4-8.4-13.8-1.6-28.4-6.9-28.4-30.8 0-6.8 2.4-12.4 6.4-16.7-.6-1.6-2.8-7.9.6-16.5 0 0 5.3-1.7 17.2 6.4 5-1.4 10.4-2.1 15.7-2.1s10.7.7 15.7 2.1c12-8.1 17.2-6.4 17.2-6.4 3.4 8.6 1.3 14.9.6 16.5 4 4.3 6.4 9.9 6.4 16.7 0 24-14.6 29.2-28.5 30.7 2.3 1.9 4.3 5.8 4.3 11.8 0 8.5-.1 15.4-.1 17.5 0 1.7 1.1 3.6 4.3 3 24.7-8.3 42.5-31.6 42.5-59.1C126.3 33.2 98.4 5.3 64 5.3z" />
      </svg>
    ),
  },
  {
    id: "cpp",
    name: "C++",
    category: "Systems & DSA",
    desc: "800+ LeetCode DSA Solutions & Standard Template Library (STL)",
    color: "#659ad2",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path d="M64 12L18 38v52l46 26 46-26V38L64 12z" fill="#00599c" />
        <path d="M64 24L28 44v40l36 20 36-20V44L64 24z" fill="#004482" />
        <text x="50" y="74" fill="white" fontFamily="sans-serif" fontSize="36" fontWeight="bold">C</text>
        <text x="74" y="66" fill="#659ad2" fontFamily="sans-serif" fontSize="22" fontWeight="bold">++</text>
      </svg>
    ),
  },
  {
    id: "c",
    name: "C Language",
    category: "Systems",
    desc: "Direct Pointer Manipulation, Memory Allocation & Low-Level I/O",
    color: "#a8b9cc",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <path d="M64 12L18 38v52l46 26 46-26V38L64 12z" fill="#283593" />
        <path d="M64 24L28 44v40l36 20 36-20V44L64 24z" fill="#1a237e" />
        <text x="64" y="76" textAnchor="middle" fill="white" fontFamily="sans-serif" fontSize="42" fontWeight="bold">C</text>
      </svg>
    ),
  },
  {
    id: "socketio",
    name: "Socket.io",
    category: "Real-Time",
    desc: "Sub-100ms Bidirectional Event Streams & Fallback Transports",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <circle cx="64" cy="64" r="54" fill="#010101" stroke="#ffffff" strokeWidth="4" />
        <path d="M50 36L78 64l-28 28V36z" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: "postman",
    name: "Postman",
    category: "API Testing",
    desc: "Automated REST API Test Suites, Mock Endpoints & Environments",
    color: "#ff6c37",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <circle cx="64" cy="64" r="58" fill="#ff6c37" />
        <path d="M38 78l26-44 26 44H38z" fill="#ffffff" />
        <circle cx="64" cy="46" r="6" fill="#ff6c37" />
      </svg>
    ),
  },
  {
    id: "aws",
    name: "AWS",
    category: "Cloud",
    desc: "Cloud Hosting, S3 Object Storage & EC2 Virtual Infrastructure",
    color: "#ff9900",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full" fill="none">
        <rect width="128" height="128" rx="16" fill="#232f3e" />
        <path d="M36 50h10v28H36zm16-8h10v36H52zm16 12h10v24H68zm16-16h10v40H84z" fill="#ff9900" opacity="0.3" />
        <path d="M36 78c18 10 38 10 56 0" stroke="#ff9900" strokeWidth="6" strokeLinecap="round" />
        <path d="M90 75l5 6-7 2" fill="#ff9900" />
      </svg>
    ),
  },
  {
    id: "linux",
    name: "Linux",
    category: "OS",
    desc: "Bash Shell Scripting, File Permissions & Production System Daemons",
    color: "#fcc624",
    icon: (
      <svg viewBox="0 0 128 128" className="w-full h-full">
        <rect width="128" height="128" rx="16" fill="#1e1e1e" />
        <text x="64" y="74" textAnchor="middle" fill="#fcc624" fontFamily="monospace" fontSize="32" fontWeight="bold">&gt;_OS</text>
      </svg>
    ),
  },
];

interface TechCardProps {
  item: TechItem;
  isSelected: boolean;
  onSelect: (item: TechItem) => void;
}

const TechCard = memo(function TechCard({ item, isSelected, onSelect }: TechCardProps) {
  return (
    <div
      onMouseEnter={() => onSelect(item)}
      onClick={() => onSelect(item)}
      className="group flex flex-col items-center mx-2 sm:mx-3 lg:mx-4 shrink-0 cursor-pointer transition-transform duration-200"
    >
      {/* The Card Frame */}
      <div
        className={`relative w-24 h-22 sm:w-28 sm:h-26 lg:w-32 lg:h-28 rounded-xl sm:rounded-2xl bg-[#161514] border flex items-center justify-center p-3 sm:p-4 transition-all duration-300 group-hover:-translate-y-2.5 group-hover:scale-105 ${
          isSelected ? "-translate-y-2 scale-105 border-accent" : "border-white/10 group-hover:border-white/30"
        }`}
        style={{
          boxShadow: isSelected
            ? `0 0 24px ${item.color}40, 0 8px 16px rgba(0,0,0,0.6)`
            : "0 4px 12px rgba(0,0,0,0.5)",
          borderColor: isSelected ? item.color : undefined,
          background: isSelected
            ? `radial-gradient(circle at center, ${item.color}15 0%, #161514 100%)`
            : undefined,
        }}
      >
        {/* Floating Category Pill on Hover / Selected */}
        <div
          className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider transition-all duration-200 pointer-events-none whitespace-nowrap shadow-md z-20 ${
            isSelected ? "opacity-100 scale-100" : "opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100"
          }`}
          style={{
            color: item.color,
            backgroundColor: "#1c1b19",
            border: `1px solid ${item.color}60`,
          }}
        >
          {item.category}
        </div>

        {/* Layered Card Edge Behind */}
        <div className="absolute -inset-1 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 rotate-1 -z-10 group-hover:rotate-2 transition-transform duration-300" />
        <div className="absolute -inset-0.5 rounded-xl sm:rounded-2xl bg-white/10 border border-white/15 -rotate-1 -z-10 group-hover:-rotate-2 transition-transform duration-300" />

        {/* Tech Logo */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {item.icon}
        </div>
      </div>

      {/* The Name Underneath */}
      <span
        className="font-sans font-bold text-[11px] sm:text-xs text-stone-300 transition-colors mt-2 tracking-tight text-center"
        style={{ color: isSelected ? item.color : undefined }}
      >
        {item.name}
      </span>
    </div>
  );
});

export default function Skills() {
  const [selectedTech, setSelectedTech] = useState<TechItem>(TECH_ITEMS[0]);

  const marqueeTracks = useMemo(() => {
    const track1 = TECH_ITEMS.slice(0, 11);
    const track2 = TECH_ITEMS.slice(11, 22);
    return [
      { key: "t1", items: [...track1, ...track1, ...track1], animClass: "animate-marquee", marginClass: "mb-4 sm:mb-6" },
      { key: "t2", items: [...track2, ...track2, ...track2], animClass: "animate-marquee-reverse", marginClass: "" },
    ];
  }, []);

  return (
    <section id="skills" className="py-10 sm:py-14 lg:py-16 border-b border-line bg-inv-bg text-inv-ink overflow-hidden relative">
      {/* Live Interactive Selected Tech Inspector Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8">
        <div className="p-3 sm:p-4 rounded-2xl bg-[#141312] border border-white/10 flex items-center justify-between gap-3 shadow-xl transition-all duration-300">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center p-2 shrink-0 transition-all duration-300"
              style={{
                backgroundColor: `${selectedTech.color}18`,
                border: `1.5px solid ${selectedTech.color}50`,
                boxShadow: `0 0 16px ${selectedTech.color}25`,
              }}
            >
              <div className="w-full h-full flex items-center justify-center">
                {selectedTech.icon}
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-sans font-extrabold text-sm sm:text-base text-white truncate">
                  {selectedTech.name}
                </span>
                <span
                  className="font-mono text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0"
                  style={{
                    color: selectedTech.color,
                    backgroundColor: `${selectedTech.color}20`,
                    border: `1px solid ${selectedTech.color}40`,
                  }}
                >
                  {selectedTech.category}
                </span>
              </div>
              <p className="font-mono text-[11px] sm:text-xs text-stone-400 truncate mt-0.5">
                {selectedTech.desc}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-stone-400 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span>Interactive Stack</span>
          </div>
        </div>
      </div>

      {/* Dual Infinite Marquee Tracks */}
      {marqueeTracks.map((track) => (
        <div key={track.key} className={`relative w-full overflow-hidden ${track.marginClass}`}>
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-inv-bg via-inv-bg/80 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-inv-bg via-inv-bg/80 to-transparent z-10" />

          <div className={`${track.animClass} py-3 hover:[animation-play-state:paused] active:[animation-play-state:paused]`}>
            {track.items.map((item, idx) => (
              <TechCard
                key={`${item.id}-${track.key}-${idx}`}
                item={item}
                isSelected={selectedTech.id === item.id}
                onSelect={setSelectedTech}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
