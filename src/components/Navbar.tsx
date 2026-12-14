"use client";

import React, { useState, useEffect } from "react";
import { Moon, Sun, FileText, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function Navbar({ onOpenResume, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["about", "projects", "experience", "skills", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-bg/90 backdrop-blur-md border-b border-line shadow-xs"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Monogram Brand Mark with Profile Photo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Ravi Tiwari Home"
        >
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-line shadow-xs transition-transform duration-200 group-hover:scale-105 bg-accent flex items-center justify-center text-white font-extrabold text-sm relative">
            <img
              src="/portfolioImage.jpeg"
              alt="Ravi Tiwari"
              className="w-full h-full object-cover object-top absolute inset-0"
            />
            <span className="font-extrabold text-xs">RT</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-ink group-hover:text-accent transition-colors">
              Ravi Tiwari
            </span>
            <span className="text-[11px] font-mono text-muted tracking-wider uppercase">
              Full-Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full border border-line bg-card-bg/80 backdrop-blur-md shadow-xs">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-ink text-bg font-bold shadow-xs"
                    : "text-muted hover:text-ink hover:bg-bg"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + Resume CTA */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Light / Dark Mode Switcher */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-line bg-card-bg hover:border-ink flex items-center justify-center text-muted hover:text-ink transition-colors cursor-pointer shadow-xs"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4 text-ink" />
            ) : (
              <Sun className="w-4 h-4 text-accent" />
            )}
          </button>

          {/* Direct Résumé Modal Button */}
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-white text-xs font-mono font-bold tracking-wider uppercase transition-colors shadow-xs cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Résumé</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full border border-line bg-card-bg flex items-center justify-center text-muted hover:text-ink cursor-pointer"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-accent" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="w-9 h-9 rounded-full border border-line bg-card-bg flex items-center justify-center text-ink cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-line bg-bg/95 backdrop-blur-xl px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-mono text-muted hover:text-ink hover:bg-card-bg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-line flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-accent text-white text-xs font-mono font-bold tracking-wider uppercase shadow-xs"
            >
              <FileText className="w-4 h-4" />
              <span>View Verified Résumé PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
