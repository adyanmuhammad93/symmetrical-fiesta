"use client";
import { useEffect } from "react";

export default function ThemeInit() {
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
      const isDark = saved ? saved === "dark" : prefersDark;
      document.documentElement.classList.toggle("dark", !!isDark);
    } catch {
      // ignore – safe no-op when storage is blocked
    }
  }, []);

  return null;
}

