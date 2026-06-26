import type { ResumeData } from "./types";

export function slugifyName(name: string): string {
  const base = name.trim() || "resume";
  return (
    base
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "_")
      .slice(0, 60) || "resume"
  );
}

export function fileBase(resume: ResumeData): string {
  return `${slugifyName(resume.contact.name)}_CV`;
}

export function saveBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Revoke a tick later so the download has time to start.
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function saveText(text: string, filename: string, mime = "text/plain"): void {
  saveBlob(new Blob([text], { type: `${mime};charset=utf-8` }), filename);
}
