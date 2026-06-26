"use client";

import { useResumeStore } from "./store";
import { translator } from "./i18n";

/** Hook returning a translate function bound to the current language. */
export function useT() {
  const lang = useResumeStore((s) => s.settings.lang);
  return translator(lang);
}
