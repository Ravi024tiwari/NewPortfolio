"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "pointer" | "project" | "text" | "clicking";

export default function CustomCursor() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [cursorText, setCursorText] = useState("");
  const [isClicking, setIsClicking] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  // Exact coordinates for instant dot
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring physics for fluid trailing follower ring
  const springConfig = { damping: 28, stiffness: 420, mass: 0.5 };
  const followerX = useSpring(mouseX, springConfig);
  const followerY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable custom cursor for precise pointer devices (desktop/mouse)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isFinePointer || prefersReducedMotion) {
      setIsTouch(true);
      return;
    }

    setIsTouch(false);
    setIsMounted(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);

      if (!isVisible) setIsVisible(true);

      // Check target element for custom cursor triggers
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectEl = target.closest('[data-cursor="project"], [data-cursor="view"]');
      const exploreEl = target.closest('[data-cursor="explore"]');
      const interactiveEl = target.closest(
        'button, a, [role="button"], input, textarea, select, [data-cursor="pointer"], .cursor-pointer'
      );
      const textEl = target.closest('h1, h2, [data-cursor="text"]');

      if (projectEl) {
        setVariant("project");
        setCursorText("VIEW ↗");
      } else if (exploreEl) {
        setVariant("project");
        setCursorText("EXPLORE");
      } else if (interactiveEl) {
        setVariant("pointer");
        setCursorText("");
      } else if (textEl) {
        setVariant("text");
        setCursorText("");
      } else {
        setVariant("default");
        setCursorText("");
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isMounted || isTouch) return null;

  // Variants styling for the follower ring
  const getFollowerStyles = () => {
    if (isClicking) {
      return {
        width: 32,
        height: 32,
        scale: 0.85,
        backgroundColor: "rgba(250, 91, 1, 0.25)",
        borderColor: "#fa5b01",
        borderWidth: 2,
      };
    }

    switch (variant) {
      case "project":
        return {
          width: 84,
          height: 84,
          scale: 1,
          backgroundColor: "#fa5b01",
          borderColor: "#ffffff",
          borderWidth: 2,
          boxShadow: "0 0 35px rgba(250, 91, 1, 0.6)",
        };
      case "pointer":
        return {
          width: 54,
          height: 54,
          scale: 1.15,
          backgroundColor: "rgba(250, 91, 1, 0.18)",
          borderColor: "#fa5b01",
          borderWidth: 1.5,
          boxShadow: "0 0 24px rgba(250, 91, 1, 0.35)",
        };
      case "text":
        return {
          width: 44,
          height: 44,
          scale: 0.9,
          backgroundColor: "rgba(250, 91, 1, 0.12)",
          borderColor: "rgba(250, 91, 1, 0.4)",
          borderWidth: 1,
        };
      case "default":
      default:
        return {
          width: 38,
          height: 38,
          scale: 1,
          backgroundColor: "rgba(250, 91, 1, 0.08)",
          borderColor: "rgba(250, 91, 1, 0.5)",
          borderWidth: 1.5,
          boxShadow: "0 0 16px rgba(250, 91, 1, 0.2)",
        };
    }
  };

  const followerStyles = getFollowerStyles();

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* 1. Fluid Trailing Follower Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center pointer-events-none backdrop-blur-[1px] transition-colors duration-200"
        style={{
          x: followerX,
          y: followerY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? 1 : 0,
        }}
        animate={followerStyles}
        transition={{
          type: "spring",
          stiffness: 450,
          damping: 28,
          mass: 0.5,
        }}
      >
        {/* Optional text inside the follower (e.g. VIEW ↗ over project cards) */}
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="text-[11px] font-mono font-black text-white tracking-wider uppercase select-none pointer-events-none"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* 2. Instant Precision Core Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-10 transition-transform duration-100"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: isVisible ? (variant === "project" ? 0 : 1) : 0,
          backgroundColor: variant === "pointer" ? "#ffffff" : "#fa5b01",
          boxShadow: "0 0 8px rgba(250, 91, 1, 0.8)",
          scale: isClicking ? 0.6 : variant === "pointer" ? 1.4 : 1,
        }}
      />
    </div>
  );
}
