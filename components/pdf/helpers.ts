import type { ContactInfo } from "@/lib/types";

/** Split a textarea string into clean bullet lines (strips leading -, •). */
export function toBullets(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.replace(/^[-•\s]+/, "").trim())
    .filter(Boolean);
}

export interface ContactPiece {
  label: string;
  href?: string;
}

/** Build the ordered list of contact pieces to render in the header. */
export function contactPieces(c: ContactInfo): ContactPiece[] {
  const out: ContactPiece[] = [];
  if (c.phone) out.push({ label: c.phone });
  if (c.email) out.push({ label: c.email, href: `mailto:${c.email}` });
  if (c.location) out.push({ label: c.location });
  if (c.linkedin)
    out.push({ label: cleanUrl(c.linkedin), href: ensureHttp(c.linkedin) });
  if (c.github)
    out.push({ label: cleanUrl(c.github), href: ensureHttp(c.github) });
  if (c.portfolio)
    out.push({ label: cleanUrl(c.portfolio), href: ensureHttp(c.portfolio) });
  return out;
}

export function cleanUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/$/, "");
}

export function ensureHttp(url: string): string {
  if (/^https?:\/\//.test(url)) return url;
  if (/^mailto:/.test(url)) return url;
  return `https://${url}`;
}

/** Has the user entered anything worth rendering? */
export function isResumeEmpty(text: string): boolean {
  return text.trim().length === 0;
}
