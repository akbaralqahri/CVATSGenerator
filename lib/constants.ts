import type { AccentOption, TemplateMeta } from "./types";

export const MAX_ITEMS = 8;

export const TEMPLATES: TemplateMeta[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Serif, single-column, Overleaf-style. The safest ATS choice.",
    atsSafe: true,
  },
  {
    id: "modern",
    name: "Modern",
    description: "Sans-serif with a colored accent header and clean rules.",
    atsSafe: true,
  },
  {
    id: "compact",
    name: "Compact",
    description: "Tighter spacing to fit more content on a single page.",
    atsSafe: true,
  },
];

export const ACCENT_COLORS: AccentOption[] = [
  { name: "Blue", value: "#1f43f5" },
  { name: "Slate", value: "#334155" },
  { name: "Emerald", value: "#047857" },
  { name: "Violet", value: "#6d28d9" },
  { name: "Rose", value: "#be123c" },
  { name: "Amber", value: "#b45309" },
  { name: "Black", value: "#111111" },
];
