import type { Lang } from "./i18n";

const currencyMap: Record<Lang, { locale: string; currency: string }> = {
  pt: { locale: "pt-BR", currency: "BRL" },
  en: { locale: "en-US", currency: "USD" },
  es: { locale: "es-ES", currency: "EUR" },
};

export const fmtCurrency = (n: number, lang: Lang = "pt") => {
  const { locale, currency } = currencyMap[lang];
  return n.toLocaleString(locale, { style: "currency", currency });
};

export const fmtShort = (n: number, lang: Lang = "pt") => {
  const { locale, currency } = currencyMap[lang];
  const symbol = currency === "BRL" ? "R$" : currency === "USD" ? "$" : "€";
  if (Math.abs(n) >= 1_000_000) return `${symbol} ${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000) return `${symbol} ${(n / 1_000).toFixed(1)}k`;
  return n.toLocaleString(locale, { style: "currency", currency });
};

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const formatDate = (iso: string, lang: Lang = "pt") => {
  const localeMap: Record<Lang, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
  return new Date(iso).toLocaleDateString(localeMap[lang], { day: "2-digit", month: "short", year: "numeric" });
};

export const formatDateShort = (iso: string, lang: Lang = "pt") => {
  const localeMap: Record<Lang, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
  return new Date(iso).toLocaleDateString(localeMap[lang], { day: "2-digit", month: "short" });
};

export const monthKey = (monthsAgo = 0) => {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo);
  return d.toISOString().slice(0, 7);
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const monthLabel = (ym: string, lang: Lang = "pt") => {
  const localeMap: Record<Lang, string> = { pt: "pt-BR", en: "en-US", es: "es-ES" };
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(localeMap[lang], { month: "short" });
};

export const daysUntil = (iso: string) => Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000);

export const greeting = (lang: Lang): "goodMorning" | "goodAfternoon" | "goodEvening" => {
  const h = new Date().getHours();
  if (h < 12) return "goodMorning";
  if (h < 18) return "goodAfternoon";
  return "goodEvening";
};
