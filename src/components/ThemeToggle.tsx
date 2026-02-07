"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Get saved theme on mount
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    applyTheme(savedTheme);
    setMounted(true);

    // Listen for storage changes (theme changed in another tab)
    const handleStorageChange = () => {
      const newTheme = localStorage.getItem("theme") || "dark";
      setTheme(newTheme);
      applyTheme(newTheme);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const applyTheme = (newTheme: string) => {
    const html = document.documentElement;
    const body = document.body;
    const mainDiv = document.querySelector("div[class*='min-h-screen']");
    const nav = document.querySelector("nav");
    
    if (newTheme === "dark") {
      html.classList.add("dark");
      html.style.backgroundColor = "#09090b";
      html.style.color = "#fafafa";
      body.style.backgroundColor = "#09090b";
      body.style.color = "#fafafa";
      if (mainDiv) {
        mainDiv.style.backgroundColor = "#09090b";
        mainDiv.style.color = "#fafafa";
      }
      if (nav) {
        nav.style.backgroundColor = "#09090b";
        nav.style.color = "#fafafa";
        nav.style.borderBottomColor = "#27272a";
      }
      // Force all text to light in dark mode
      document.querySelectorAll("*").forEach((el) => {
        if (el.tagName.match(/^(P|SPAN|DIV|A|H1|H2|H3|H4|H5|LI|BUTTON)$/i)) {
          el.style.color = "#fafafa";
        }
      });
    } else {
      html.classList.remove("dark");
      html.style.backgroundColor = "#ffffff";
      html.style.color = "#000000";
      body.style.backgroundColor = "#ffffff";
      body.style.color = "#000000";
      if (mainDiv) {
        mainDiv.style.backgroundColor = "#ffffff";
        mainDiv.style.color = "#000000";
      }
      if (nav) {
        nav.style.backgroundColor = "#ffffff";
        nav.style.color = "#000000";
        nav.style.borderBottomColor = "#e5e5e5";
      }
      // Force all text to dark in light mode
      document.querySelectorAll("*").forEach((el) => {
        if (el.tagName.match(/^(P|SPAN|DIV|A|H1|H2|H3|H4|H5|LI|BUTTON)$/i)) {
          el.style.color = "#000000";
        }
      });
      // Special styling for nav links in light mode
      document.querySelectorAll("nav a").forEach((el) => {
        el.style.color = "#666666";
      });
    }
  };

  const toggleTheme = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  };

  if (!mounted) return null;

  return (
    <div className="relative group">
      <button className="rounded-full dark:border-white/20 border-gray-300 dark:text-white text-black px-3 py-2 text-xs font-semibold transition dark:hover:border-white/60 hover:border-gray-400 flex items-center gap-2 border">
        {theme === "dark" ? "🌙" : "☀️"}
        <span className="hidden sm:inline">{theme === "dark" ? "Dark" : "Light"}</span>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>

      {/* Dropdown Menu - stays visible on group hover */}
      <div className={`absolute right-0 mt-1 w-40 rounded-lg border py-2 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 ${
        theme === "light" 
          ? "bg-white border-gray-200" 
          : "bg-zinc-900 border-white/10"
      }`}>
        <button
          onClick={() => toggleTheme("dark")}
          className={`w-full px-4 py-3 text-left text-sm transition flex items-center gap-2 ${
            theme === "light"
              ? theme === "dark" 
                ? "bg-blue-100 font-semibold text-black"
                : "text-black hover:bg-gray-50"
              : theme === "dark"
                ? "bg-white/20 font-semibold text-white"
                : "text-gray-300 hover:bg-white/10"
          }`}
        >
          🌙 <span>Dark Mode</span>
        </button>
        <button
          onClick={() => toggleTheme("light")}
          className={`w-full px-4 py-3 text-left text-sm transition flex items-center gap-2 ${
            theme === "light"
              ? theme === "light"
                ? "bg-blue-100 font-semibold text-black"
                : "text-black hover:bg-gray-50"
              : theme === "light"
                ? "bg-white/20 font-semibold text-white"
                : "text-gray-300 hover:bg-white/10"
          }`}
        >
          ☀️ <span>Light Mode</span>
        </button>
      </div>
    </div>
  );
}
