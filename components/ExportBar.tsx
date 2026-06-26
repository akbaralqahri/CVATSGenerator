"use client";

import React, { useState } from "react";
import { FileDown, FileCode2, Copy, Check, Loader2 } from "lucide-react";
import { useResumeStore } from "@/lib/store";
import { useT } from "@/lib/useT";
import { saveBlob, saveText, fileBase } from "@/lib/download";
import { generateLatex } from "@/lib/latexGenerator";

export default function ExportBar() {
  const t = useT();
  const resume = useResumeStore((s) => s.resume);
  const settings = useResumeStore((s) => s.settings);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  async function onDownloadPdf() {
    setBusy(true);
    try {
      const [{ pdf }, { ResumeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./pdf/ResumeDocument"),
      ]);
      const blob = await pdf(
        <ResumeDocument data={resume} settings={settings} />
      ).toBlob();
      saveBlob(blob, `${fileBase(resume)}.pdf`);
    } finally {
      setBusy(false);
    }
  }

  function onDownloadTex() {
    saveText(generateLatex(resume), `${fileBase(resume)}.tex`, "application/x-tex");
  }

  async function onCopyTex() {
    try {
      await navigator.clipboard.writeText(generateLatex(resume));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      onDownloadTex();
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        className="btn-primary"
        onClick={onDownloadPdf}
        disabled={busy}
      >
        {busy ? (
          <Loader2 className="animate-spin" size={15} />
        ) : (
          <FileDown size={15} />
        )}
        {t("downloadPdf")}
      </button>
      <button type="button" className="btn-secondary" onClick={onDownloadTex}>
        <FileCode2 size={15} /> {t("downloadTex")}
      </button>
      <button type="button" className="btn-secondary" onClick={onCopyTex}>
        {copied ? (
          <>
            <Check size={15} className="text-emerald-600" /> {t("copied")}
          </>
        ) : (
          <>
            <Copy size={15} /> {t("copyTex")}
          </>
        )}
      </button>
    </div>
  );
}
