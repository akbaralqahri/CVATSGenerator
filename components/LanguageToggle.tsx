"use client";

import React from "react";
import clsx from "clsx";
import { useResumeStore } from "@/lib/store";
import type { Lang } from "@/lib/types";

export default function LanguageToggle() {
  const lang = useResumeStore((s) => s.settings.lang);
  const setSettings = useResumeStore((s) => s.setSettings);

  const opts: { id: Lang; label: string }[] = [
    { id: "id", label: "ID" },
    { id: "en", label: "EN" },
  ];

  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => setSettings({ lang: o.id })}
          className={clsx(
            "rounded-md px-2.5 py-1 text-xs font-semibold transition",
            lang === o.id
              ? "bg-brand-600 text-white"
              : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
