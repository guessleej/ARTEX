import { Converter } from "opencc-js";

import type { i18n } from "i18next";

// Traditional Chinese queries are folded back to Simplified characters (no
// phrase conversion) so they still match the zh-CN keyword aliases.
const toCN = Converter({ from: "tw", to: "cn" });

export function matchesSettingsQuery(instance: Pick<i18n, "t">, keywordKey: string, query: string): boolean {
  const normalized = toCN(query.trim()).toLowerCase();
  if (!normalized) return true;
  const keywords = [instance.t(keywordKey, { lng: "zh-CN" }), instance.t(keywordKey, { lng: "en" })].join(" ");
  return keywords.toLowerCase().includes(normalized);
}
