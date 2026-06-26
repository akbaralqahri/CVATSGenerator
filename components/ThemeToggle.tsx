"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";

export default function ThemeToggle() {
  const theme = useResumeStore((s) => s.settings.theme);
  const setSettings = useResumeStore((s) => s.setSettings);
  const t = useT();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={() => setSettings({ theme: isDark ? "light" : "dark" })}
      title={t("toggleTheme")}
      aria-label={t("toggleTheme")}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
