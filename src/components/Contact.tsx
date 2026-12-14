"use client";

import React, { useState, useEffect, useRef } from "react";
import { Mail, Phone, Copy, Check, Send, ExternalLink, Github, Linkedin, Code2 } from "lucide-react";

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [typedCount, setTypedCount] = useState(0);
  const targetText = "Let's Get in Touch";

  useEffect(() => {
    let ticking = false;

    const updateReveal = () => {
      if (!headingRef.current) return;
      const rect = headingRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      const enterPoint = vh * 0.92;
      const completePoint = vh * 0.42;
      const progress = Math.max(0, Math.min(1, (enterPoint - rect.top) / (enterPoint - completePoint)));
      const revealed = Math.min(targetText.length, Math.floor(progress * (targetText.length + 1)));

      setTypedCount((prev) => Math.max(prev, revealed));
    };

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateReveal();
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateReveal();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [targetText.length]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3500);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 border-b border-line bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading Tag */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <div className="font-mono text-xs text-accent font-bold tracking-widest uppercase">
            DIRECT TRANSMISSION &amp; CONNECT
          </div>
        </div>

        {/* Scroll-Driven Smooth Writing Heading: Let's Get in Touch */}
        <h2
          ref={headingRef}
          className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-ink font-sans mb-4 leading-tight select-none flex items-center flex-wrap"
          aria-label="Let's Get in Touch"
        >
          {targetText.split("").map((char, i) => {
            const isRevealed = i < typedCount;
            const isLeading = i === typedCount - 1;
            return (
              <span
                key={i}
                className={`transition-all duration-200 inline-block ${
                  isRevealed
                    ? "text-ink opacity-100 translate-y-0 scale-100"
                    : "text-muted/20 opacity-20 translate-y-1 scale-95"
                } ${char === " " ? "w-2 sm:w-3.5" : ""} ${
                  isLeading ? "text-accent font-black" : ""
                }`}
              >
                {char}
              </span>
            );
          })}
          {/* Luminous Animated Orange Cursor */}
          <span
            className={`inline-block w-1 sm:w-1.5 h-[0.75em] bg-accent ml-1 align-baseline rounded-xs transition-opacity duration-200 shadow-[0_0_14px_#fa5b01] ${
              typedCount >= targetText.length ? "animate-pulse opacity-75" : "opacity-100"
            }`}
          />
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-muted max-w-2xl mb-8 sm:mb-12 font-sans">
          Actively interviewing for Software Development Engineer (SDE) Internships and Full-Time engineering roles. Open to relocation across India and global remote teams.
        </p>

        {/* Grid: Left Verified Cards + Right Dispatch Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Left Column: Direct Communication Channels */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="editorial-card rounded-2xl p-4 sm:p-6 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center text-accent">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Direct Email
                  </div>
                  <div className="font-sans font-bold text-sm text-ink truncate max-w-[210px] sm:max-w-xs">
                    raviashoktiwari9559@gmail.com
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCopy("raviashoktiwari9559@gmail.com", "email")}
                className="px-3 py-1.5 rounded-full border border-line hover:border-accent text-xs font-mono font-bold text-ink transition-colors cursor-pointer shrink-0"
                aria-label="Copy email address"
              >
                {copiedKey === "email" ? (
                  <span className="text-emerald-500 font-bold inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> COPIED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="w-3.5 h-3.5" /> COPY
                  </span>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="editorial-card rounded-2xl p-4 sm:p-6 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center text-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-muted uppercase tracking-wider">
                    Voice &amp; WhatsApp
                  </div>
                  <div className="font-sans font-bold text-sm text-ink">
                    +91-8957181088
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCopy("+91-8957181088", "phone")}
                className="px-3 py-1.5 rounded-full border border-line hover:border-accent text-xs font-mono font-bold text-ink transition-colors cursor-pointer shrink-0"
                aria-label="Copy phone number"
              >
                {copiedKey === "phone" ? (
                  <span className="text-emerald-500 font-bold inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> COPIED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="w-3.5 h-3.5" /> COPY
                  </span>
                )}
              </button>
            </div>

            {/* Profile Registry Links Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="https://github.com/Ravi024tiwari"
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-xl p-3 sm:p-4 flex items-center justify-between group hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <Github className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs font-mono font-bold text-ink truncate">GitHub</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>

              <a
                href="https://leetcode.com/u/Ravi_Tiwari2005"
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-xl p-3 sm:p-4 flex items-center justify-between group hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <Code2 className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs font-mono font-bold text-ink truncate">LeetCode</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>

              <a
                href="https://www.linkedin.com/in/ravi-tiwari-coder/"
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-xl p-3 sm:p-4 flex items-center justify-between group hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <Linkedin className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-xs font-mono font-bold text-ink truncate">LinkedIn</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>

              <a
                href="https://www.geeksforgeeks.org/profile/raviashoktkrsk"
                target="_blank"
                rel="noreferrer"
                className="editorial-card rounded-xl p-3 sm:p-4 flex items-center justify-between group hover:border-accent transition-colors"
              >
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <span className="font-mono text-xs font-bold text-accent shrink-0">GFG</span>
                  <span className="text-xs font-mono font-bold text-ink truncate">GeeksforGeeks</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Dispatch Message Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card rounded-2xl p-5 sm:p-7 lg:p-8">
              <h3 className="text-xl font-extrabold text-ink font-sans tracking-tight mb-2">
                Rapid Recruiter Transmission
              </h3>
              <p className="text-xs font-mono text-muted mb-6">
                Guaranteed response time within 12–24 hours for engineering roles.
              </p>

              {formSent ? (
                <div className="p-8 rounded-xl bg-accent/10 border border-accent/20 text-center animate-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-sans font-extrabold text-lg text-ink">
                    Message Dispatched Successfully!
                  </h4>
                  <p className="text-xs font-mono text-muted mt-1">
                    Thank you. Ravi will review your note and respond promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Hiring Manager"
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-bg text-ink text-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. recruiter@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-bg text-ink text-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-muted uppercase tracking-wider mb-1.5">
                      Opportunity or Inquiry
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Ravi, we'd like to discuss an SDE role on our distributed systems team..."
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-bg text-ink text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-mono font-bold tracking-wider uppercase transition-colors shadow-xs cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Direct Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
