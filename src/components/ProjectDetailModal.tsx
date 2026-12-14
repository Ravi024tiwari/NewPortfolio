"use client";

import React, { useEffect } from "react";
import { X, ExternalLink, Github, CheckCircle2, Cpu, Shield, Layers, Calendar, Tag } from "lucide-react";
import { ProjectItem } from "./Projects";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 animate-in fade-in duration-200">
      {/* Frosted Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-card-bg border border-card-border rounded-2xl shadow-2xl overflow-y-auto z-10 text-ink animate-in zoom-in-95 duration-200">
        
        {/* Top Accent Strip */}
        <div
          className="h-1.5 w-full sticky top-0 z-20"
          style={{ backgroundColor: project.accent || "#fa5b01" }}
        />

        {/* Header Section */}
        <div className="p-6 sm:p-8 border-b border-line flex items-start justify-between gap-6 sticky top-1.5 bg-card-bg/95 backdrop-blur-md z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="font-mono text-xs text-accent font-bold uppercase tracking-wider">
                {project.kind}
              </span>
              <span className="text-muted/40">·</span>
              <span className="font-mono text-xs text-muted flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {project.year}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-accent/10 text-accent border border-accent/20">
                {project.badge}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink font-sans">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-muted mt-1">
              {project.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-line bg-bg hover:bg-card-border flex items-center justify-center text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Preview Image */}
        {project.image && (
          <div className="w-full h-56 sm:h-64 border-b border-line bg-bg overflow-hidden relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Executive Overview */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-accent" />
              Executive System Overview
            </h4>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed font-sans bg-bg p-4 rounded-xl border border-line">
              {project.description}
            </p>
          </div>

          {/* Key Architectural Decisions & Engineering Highlights */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-3 font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-accent" />
              Architectural Highlights &amp; Technical Solutions
            </h4>
            <div className="space-y-3">
              {project.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm text-ink/80 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quantifiable Production Metrics */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-3 font-bold flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-accent" />
              Production Metrics &amp; Benchmarks
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="editorial-card rounded-xl p-3 text-center bg-bg border border-line"
                >
                  <div className="font-sans font-extrabold text-base text-accent">
                    {metric}
                  </div>
                  <div className="font-mono text-[10px] text-muted uppercase tracking-wider mt-0.5">
                    Verified KPI
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-2.5 font-bold flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-accent" />
              Engineered With
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-bg border border-line text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer with Direct Links */}
        <div className="p-6 sm:p-8 border-t border-line bg-bg flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-mono font-bold tracking-wider uppercase transition-colors shadow-sm"
              >
                <span>Launch Live System</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line bg-card-bg hover:border-ink text-ink text-xs font-mono font-semibold transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>View Source Code</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full border border-line hover:border-ink text-xs font-mono text-muted hover:text-ink transition-colors cursor-pointer"
          >
            Close Dialog [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
