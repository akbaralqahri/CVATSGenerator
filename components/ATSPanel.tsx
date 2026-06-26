"use client";

import React, { useMemo, useState } from "react";
import { Check, X, Lightbulb, Target } from "lucide-react";
import clsx from "clsx";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import { useDebounced } from "@/lib/useDebounced";
import { scoreResume } from "@/lib/atsScore";

function tone(score: number) {
  if (score >= 75) return { ring: "#059669", text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500" };
  if (score >= 50) return { ring: "#d97706", text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500" };
  return { ring: "#e11d48", text: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500" };
}

function ScoreRing({ score }: { score: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const c = tone(score);
  return (
    <svg width={130} height={130} viewBox="0 0 130 130" className="shrink-0">
      <circle
        cx={65}
        cy={65}
        r={r}
        fill="none"
        className="stroke-slate-200 dark:stroke-slate-700"
        strokeWidth={11}
      />
      <circle
        cx={65}
        cy={65}
        r={r}
        fill="none"
        stroke={c.ring}
        strokeWidth={11}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${circ}`}
        transform="rotate(-90 65 65)"
        style={{ transition: "stroke-dasharray 0.5s ease" }}
      />
      <text
        x={65}
        y={61}
        textAnchor="middle"
        className={clsx("fill-current font-bold", c.text)}
        style={{ fontSize: 30 }}
      >
        {score}
      </text>
      <text x={65} y={82} textAnchor="middle" fill="#94a3b8" style={{ fontSize: 11 }}>
        / 100
      </text>
    </svg>
  );
}

function Bar({ label, value }: { label: string; value: number }) {
  const c = tone(value);
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
        <span>{label}</span>
        <span className={c.text}>{value}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={clsx("h-2 rounded-full transition-all", c.bg)}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function ATSPanel() {
  const t = useT();
  const resume = useResumeStore((s) => s.resume);
  const lang = useResumeStore((s) => s.settings.lang);
  const [job, setJob] = useState("");

  const debJob = useDebounced(job, 400);
  const debResume = useDebounced(resume, 400);

  const result = useMemo(
    () => scoreResume(debResume, debJob, lang),
    [debResume, debJob, lang]
  );

  return (
    <div className="space-y-5">
      <div className="card p-4">
        <h3 className="section-title">
          <Target size={18} className="text-brand-600 dark:text-brand-400" />
          {t("atsTitle")}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {t("atsIntro")}
        </p>
        <label className="mt-3 block">
          <span className="label">{t("jobDescription")}</span>
          <textarea
            className="textarea min-h-[120px]"
            value={job}
            onChange={(e) => setJob(e.target.value)}
            placeholder={t("jobPlaceholder")}
          />
        </label>
      </div>

      {/* Score summary */}
      <div className="card p-4">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <div className="text-center">
            <ScoreRing score={result.overall} />
            <div className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
              {t("overallScore")}
            </div>
          </div>
          <div className="w-full flex-1 space-y-4">
            {result.hasJob ? (
              <Bar label={t("keywordMatch")} value={result.keywordScore} />
            ) : (
              <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                {t("noJob")}
              </p>
            )}
            <Bar label={t("formatHealth")} value={result.formatScore} />
          </div>
        </div>
      </div>

      {/* Keywords */}
      {result.hasJob ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="card p-4">
            <h4 className="mb-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {t("matchedKeywords")} ({result.matched.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.length ? (
                result.matched.map((k) => (
                  <span
                    key={k}
                    className="chip bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    <Check size={11} /> {k}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
              )}
            </div>
          </div>
          <div className="card p-4">
            <h4 className="mb-2 text-sm font-semibold text-rose-700 dark:text-rose-300">
              {t("missingKeywords")} ({result.missing.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.length ? (
                result.missing.map((k) => (
                  <span
                    key={k}
                    className="chip bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                  >
                    {k}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* Checklist */}
      <div className="card p-4">
        <h4 className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
          {t("checklist")}
        </h4>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {result.checks.map((c) => (
            <li key={c.id} className="flex items-start gap-2 text-sm">
              <span
                className={clsx(
                  "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                  c.passed
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300"
                    : "bg-rose-100 text-rose-500 dark:bg-rose-900/40 dark:text-rose-300"
                )}
              >
                {c.passed ? <Check size={11} /> : <X size={11} />}
              </span>
              <span className="text-slate-600 dark:text-slate-300">{c.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tips */}
      <div className="card p-4">
        <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
          <Lightbulb size={15} className="text-amber-500" />
          {t("tips")}
        </h4>
        <ul className="space-y-1.5">
          {result.tips.map((tip, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="text-amber-500">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
