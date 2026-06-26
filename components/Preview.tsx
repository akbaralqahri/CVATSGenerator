"use client";

import React, { useEffect } from "react";
import { usePDF } from "@react-pdf/renderer";
import { Loader2, AlertTriangle } from "lucide-react";
import { ResumeDocument } from "./pdf/ResumeDocument";
import { useResumeStore } from "@/lib/store";
import { useDebounced } from "@/lib/useDebounced";
import { useT } from "@/lib/useT";

export default function Preview() {
  const t = useT();
  const resume = useResumeStore((s) => s.resume);
  const settings = useResumeStore((s) => s.settings);

  const debResume = useDebounced(resume, 550);
  const debSettings = useDebounced(settings, 200);

  const [instance, update] = usePDF({
    document: <ResumeDocument data={debResume} settings={debSettings} />,
  });

  useEffect(() => {
    update(<ResumeDocument data={debResume} settings={debSettings} />);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debResume, debSettings]);

  return (
    <div className="relative h-full w-full bg-slate-200/60 dark:bg-slate-800/60">
      {instance.error ? (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          <AlertTriangle className="text-amber-500" size={28} />
          <p>Preview error. Your data is safe — try editing a field.</p>
        </div>
      ) : instance.url ? (
        <iframe
          title="CV preview"
          src={`${instance.url}#toolbar=0&navpanes=0&view=FitH`}
          className="h-full w-full border-0"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500">
          <Loader2 className="animate-spin" size={26} />
          <span className="text-sm">{t("rendering")}</span>
        </div>
      )}

      {instance.loading && instance.url ? (
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-500 shadow-sm backdrop-blur dark:bg-slate-800/90 dark:text-slate-300">
          <Loader2 className="animate-spin" size={13} />
          {t("rendering")}
        </div>
      ) : null}
    </div>
  );
}
