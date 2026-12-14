"use client";

import { useEffect } from "react";

const DEFAULT_TITLE = "Ravi Tiwari — Full-Stack Developer & Problem Solver";
const AWAY_TITLE = "Ravi Tiwari · Open for SDE Roles";

export default function TabPresence() {
  useEffect(() => {
    const originalTitle = document.title || DEFAULT_TITLE;

    const handleVisibilityChange = () => {
      document.title = document.hidden ? AWAY_TITLE : originalTitle;
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.title = originalTitle;
    };
  }, []);

  return null;
}
