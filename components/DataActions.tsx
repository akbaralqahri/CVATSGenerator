"use client";

import React, { useRef } from "react";
import { Sparkles, Trash2, Upload, Download } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import { saveText, fileBase } from "@/lib/download";
import type { ResumeExport } from "@/lib/types";

export default function DataActions() {
  const t = useT();
  const resume = useResumeStore((s) => s.resume);
  const settings = useResumeStore((s) => s.settings);
  const loadSample = useResumeStore((s) => s.loadSample);
  const resetAll = useResumeStore((s) => s.resetAll);
  const importData = useResumeStore((s) => s.importData);
  const fileRef = useRef<HTMLInputElement>(null);

  function onExport() {
    const payload: ResumeExport = {
      version: 2,
      exportedAt: new Date().toISOString(),
      resume,
      settings,
    };
    saveText(
      JSON.stringify(payload, null, 2),
      `${fileBase(resume)}.json`,
      "application/json"
    );
  }

  function onImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const data = parsed.resume ?? parsed;
        if (!data || !data.contact) throw new Error("bad shape");
        importData(data, parsed.settings);
      } catch {
        alert(t("importError"));
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn-secondary" onClick={loadSample}>
        <Sparkles size={15} /> {t("sample")}
      </button>
      <button
        type="button"
        className="btn-ghost"
        onClick={() => {
          if (confirm(t("confirmReset"))) resetAll();
        }}
      >
        <Trash2 size={15} /> {t("reset")}
      </button>
      <button
        type="button"
        className="btn-ghost"
        onClick={() => fileRef.current?.click()}
      >
        <Upload size={15} /> {t("importJson")}
      </button>
      <button type="button" className="btn-ghost" onClick={onExport}>
        <Download size={15} /> {t("exportJson")}
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={onImportFile}
      />
    </div>
  );
}
