"use client";

import React from "react";
import { Check, ShieldCheck, Minus, Plus } from "lucide-react";
import clsx from "clsx";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import { TEMPLATES, ACCENT_COLORS } from "@/lib/constants";

export default function DesignPanel() {
  const t = useT();
  const settings = useResumeStore((s) => s.settings);
  const setSettings = useResumeStore((s) => s.setSettings);

  return (
    <div className="space-y-6">
      {/* Templates */}
      <div className="card p-4">
        <h3 className="section-title mb-3">{t("chooseTemplate")}</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {TEMPLATES.map((tpl) => {
            const active = settings.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSettings({ template: tpl.id })}
                className={clsx(
                  "relative rounded-xl border p-3 text-left transition",
                  active
                    ? "border-brand-500 bg-brand-50 ring-2 ring-brand-100 dark:bg-brand-950/30 dark:ring-brand-900/40"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600"
                )}
              >
                {active ? (
                  <span className="absolute right-2 top-2 rounded-full bg-brand-600 p-0.5 text-white">
                    <Check size={12} />
                  </span>
                ) : null}
                <TemplateThumb id={tpl.id} accent={settings.accent} />
                <div className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {tpl.name}
                </div>
                <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {tpl.description}
                </p>
                {tpl.atsSafe ? (
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <ShieldCheck size={11} /> {t("atsSafe")}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent */}
      <div className="card p-4">
        <h3 className="section-title mb-3">{t("accentColor")}</h3>
        <div className="flex flex-wrap gap-2.5">
          {ACCENT_COLORS.map((a) => {
            const active = settings.accent.toLowerCase() === a.value.toLowerCase();
            return (
              <button
                key={a.value}
                type="button"
                title={a.name}
                onClick={() => setSettings({ accent: a.value })}
                className={clsx(
                  "h-8 w-8 rounded-full ring-offset-2 transition dark:ring-offset-slate-900",
                  active
                    ? "ring-2 ring-slate-700 dark:ring-slate-200"
                    : "ring-1 ring-slate-200 hover:ring-slate-400 dark:ring-slate-700 dark:hover:ring-slate-500"
                )}
                style={{ backgroundColor: a.value }}
                aria-label={a.name}
              >
                {active ? (
                  <Check className="mx-auto text-white" size={15} />
                ) : null}
              </button>
            );
          })}
          <label
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-dashed border-slate-300 text-slate-400 hover:border-slate-500 dark:border-slate-600 dark:text-slate-500"
            title="Custom"
          >
            <input
              type="color"
              value={settings.accent}
              onChange={(e) => setSettings({ accent: e.target.value })}
              className="h-0 w-0 opacity-0"
            />
            +
          </label>
        </div>
      </div>

      {/* Font size */}
      <div className="card p-4">
        <h3 className="section-title mb-3">{t("fontSize")}</h3>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="btn-secondary h-9 w-9 !p-0"
            onClick={() =>
              setSettings({
                fontScale: Math.max(0.85, +(settings.fontScale - 0.05).toFixed(2)),
              })
            }
            aria-label={t("smaller")}
          >
            <Minus size={16} />
          </button>
          <div className="flex-1 text-center">
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {Math.round(settings.fontScale * 100)}%
            </div>
            <div className="mt-1 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-1.5 rounded-full bg-brand-500"
                style={{
                  width: `${((settings.fontScale - 0.85) / (1.15 - 0.85)) * 100}%`,
                }}
              />
            </div>
          </div>
          <button
            type="button"
            className="btn-secondary h-9 w-9 !p-0"
            onClick={() =>
              setSettings({
                fontScale: Math.min(1.15, +(settings.fontScale + 0.05).toFixed(2)),
              })
            }
            aria-label={t("larger")}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/** Tiny abstract thumbnail hinting at each template's layout (always paper-white). */
function TemplateThumb({ id, accent }: { id: string; accent: string }) {
  const center = id === "classic" || id === "compact";
  const tight = id === "compact";
  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-md border border-slate-200 bg-white p-2">
      <div
        className={clsx("flex flex-col", center ? "items-center" : "items-start")}
      >
        <div
          className="h-1.5 w-2/3 rounded"
          style={{ backgroundColor: id === "modern" ? accent : "#1f2937" }}
        />
        <div className="mt-1 h-1 w-1/2 rounded bg-slate-300" />
      </div>
      <div className="mt-2 space-y-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <div
              className="h-1 w-1/3 rounded"
              style={{ backgroundColor: id === "classic" ? "#374151" : accent }}
            />
            <div className={clsx("mt-1 space-y-0.5", tight && "space-y-[1px]")}>
              <div className="h-0.5 w-full rounded bg-slate-200" />
              <div className="h-0.5 w-11/12 rounded bg-slate-200" />
              {!tight ? <div className="h-0.5 w-10/12 rounded bg-slate-200" /> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
