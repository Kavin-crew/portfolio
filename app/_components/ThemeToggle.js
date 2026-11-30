"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setMounted(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Switch to dark theme"
      className="group h-7.5 w-7.5 rounded-full bg-(--icon-bg) flex justify-center items-center cursor-pointer border border-(--icon-border) backdrop-blur-sm transition"
    >
      <SunIcon className="h-4 w-4 transition fill-(--icon-primary) stroke-(--icon-primary) dark:hidden" />
      <MoonIcon className="hidden h-4 w-4 transition fill-(--icon-primary) stroke-transparent dark:block" />
    </button>
  );
}
