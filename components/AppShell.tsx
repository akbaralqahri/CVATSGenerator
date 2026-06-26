"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import clsx from "clsx";
import {
  FileText,
  PencilLine,
  Palette,
  Target,
  Eye,
  Check,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import Editor from "./Editor";
import DesignPanel from "./DesignPanel";
import ATSPanel from "./ATSPanel";
import DataActions from "./DataActions";
import ExportBar from "./ExportBar";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const Preview = dynamic(() => import("./Preview"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-slate-400 dark:text-slate-500">
      <Loader2 className="animate-spin" size={24} />
    </div>
  ),
});

type Tab = "editor" | "design" | "ats" | "preview";

export default function AppShell() {
  const t = useT();
  const hydrated = useResumeStore((s) => s._hasHydrated);
  const theme = useResumeStore((s) => s.settings.theme);
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<Tab>("editor");

  useEffect(() => setMounted(true), []);

  // Keep the <html> dark class in sync with the persisted theme.
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center text-slate-400 dark:text-slate-500">
        <Loader2 className="animate-spin" size={28} />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode; mobileOnly?: boolean }[] =
    [
      { id: "editor", label: t("tabEditor"), icon: <PencilLine size={16} /> },
      { id: "design", label: t("tabDesign"), icon: <Palette size={16} /> },
      { id: "ats", label: t("tabAts"), icon: <Target size={16} /> },
      { id: "preview", label: t("tabPreview"), icon: <Eye size={16} />, mobileOnly: true },
    ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
              <FileText size={18} />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-slate-800 dark:text-slate-100">
                {t("appTitle")}
              </h1>
              <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                {t("appTagline")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hydrated ? (
              <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 sm:inline-flex">
                <Check size={12} /> {t("saved")}
              </span>
            ) : null}
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="mx-auto max-w-[1500px] px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* LEFT: controls */}
          <div className="min-w-0">
            {/* Tabs */}
            <div className="mb-4 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              {tabs.map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setTab(tb.id)}
                  className={clsx(
                    "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition",
                    tb.mobileOnly && "lg:hidden",
                    tab === tb.id
                      ? "bg-brand-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  )}
                >
                  {tb.icon}
                  <span>{tb.label}</span>
                </button>
              ))}
            </div>

            {/* Data actions (only on editor/design) */}
            {(tab === "editor" || tab === "design") && (
              <div className="mb-4">
                <DataActions />
              </div>
            )}

            {/* Tab content */}
            <div className={tab === "editor" ? "block" : "hidden"}>
              <Editor />
            </div>
            <div className={tab === "design" ? "block" : "hidden"}>
              <DesignPanel />
            </div>
            <div className={tab === "ats" ? "block" : "hidden"}>
              <ATSPanel />
            </div>
            {/* Mobile preview tab */}
            {tab === "preview" && (
              <div className="lg:hidden">
                <div className="mb-3">
                  <ExportBar />
                </div>
                <div className="card h-[70vh] overflow-hidden">
                  <Preview />
                </div>
                <PrivacyNote />
              </div>
            )}
          </div>

          {/* RIGHT: live preview (desktop) */}
          <div className="hidden min-w-0 lg:block">
            <div className="sticky top-[76px]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                  <Eye size={16} className="text-brand-600" />
                  {t("previewTitle")}
                  <span className="font-normal text-slate-400 dark:text-slate-500">
                    · {t("previewHint")}
                  </span>
                </h2>
              </div>
              <div className="mb-3">
                <ExportBar />
              </div>
              <div className="card h-[calc(100vh-210px)] overflow-hidden">
                <Preview />
              </div>
              <PrivacyNote />
            </div>
          </div>
        </div>
      </main>

      <footer className="mx-auto max-w-[1500px] px-4 pb-8 pt-2 text-center text-xs text-slate-400 dark:text-slate-500 sm:px-6">
        ATS CV Builder by @akbaralqahri ·{" "}
        <span className="text-slate-500 dark:text-slate-400">© 2026</span>
      </footer>
    </div>
  );
}

function PrivacyNote() {
  const t = useT();
  return (
    <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-500" />
      <span>
        <span className="font-semibold text-slate-600 dark:text-slate-300">
          {t("privacyTitle")}:
        </span>{" "}
        {t("privacyBody")}
      </span>
    </div>
  );
}
