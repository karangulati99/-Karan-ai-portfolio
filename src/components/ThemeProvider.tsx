"use client";

import { useEffect, useState } from "react";
import { ReactNode } from "react";

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    const isDarkMode = savedTheme === "dark";
    setIsDark(isDarkMode);

    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    setMounted(true);
  }, []);

  if (!mounted) return <>{children}</>;

  return (
    <div
      style={{
        backgroundColor: isDark ? "#09090b" : "#ffffff",
        color: isDark ? "#fafafa" : "#000000",
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      {children}
    </div>
  );
}
