"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects, { ProjectItem } from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import TabPresence from "@/components/TabPresence";
import ProjectDetailModal from "@/components/ProjectDetailModal";
import ResumeModal from "@/components/ResumeModal";

export default function HomePage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    // Check saved theme or default to light editorial
    const savedTheme = localStorage.getItem("rt-portfolio-theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("rt-portfolio-theme", next);
  };

  return (
    <div className="min-h-screen bg-bg text-ink transition-colors duration-300 selection:bg-accent selection:text-white relative">
      {/* Boot / Downloading Preloader Overlay */}
      <Preloader onComplete={() => setLoaderDone(true)} />
      <TabPresence />

      {/* 0. Dribbble-style Fluid Interactive Custom Cursor */}
      <CustomCursor />

      {/* 1. Fixed Editorial Header with RT Monogram, Nav Links, Theme Switcher & Résumé CTA */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* 2. Hero Section with Interactive 3D Wireframe Globe & Quantifiable Metrics */}
      <Hero
        onOpenResume={() => setResumeOpen(true)}
        theme={theme}
        ready={loaderDone}
      />

      {/* 3. About & Engineering Rigor (Central Univ CSE + 4 Architecture Pillars) */}
      <About />

      {/* 4. Selected Work / Projects Grid with Category Filters & KPI Badges */}
      <Projects
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* 5. Experience & Leadership Timeline (GfG Chapter Lead, LeetCode 800+, Central Univ) */}
      <Experience />

      {/* 6. Technical Skillset & Production Toolkit (7 Modules from Resume) */}
      <Skills />

      {/* 7. Direct Contact, Verified Channels & 1-Click Copy Dispatch Form */}
      <Contact />

      {/* 8. Editorial Footer with Monogram & Back-to-Top CTA */}
      <Footer />

      {/* 9. Interactive Detail Drawer & Résumé Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
