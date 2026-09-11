import type { Language } from "@/context/LanguageContext";

/** Turkish writes the sign first (%25), English attaches it (25%), German spaces it with a no-break space (25 %). */
export const formatPercent = (value: number, language: Language) => {
  if (language === "tr") return `%${value}`;
  if (language === "de") return `${value}\u00A0%`;
  return `${value}%`;
};

/** 810 -> "13:30"; 1440 -> "24:00" */
export const formatClock = (minutes: number) => {
  const hh = Math.floor(minutes / 60);
  const mm = minutes % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

const istanbulClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Istanbul",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Minutes after midnight in Antalya (Europe/Istanbul), regardless of the visitor's timezone. */
export const getIstanbulMinutes = (date = new Date()) => {
  const parts = istanbulClock.formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return hour * 60 + minute;
};
