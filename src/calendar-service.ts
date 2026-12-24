import { matchEventSummary } from "./defaults.js";
import type {
  CalendarEvent,
  HomeAssistant,
  MatchedWaste,
  WasteTypeConfig
} from "./types.js";

export const DAYS_IT = [
  "Domenica",
  "Lunedì",
  "Martedì",
  "Mercoledì",
  "Giovedì",
  "Venerdì",
  "Sabato"
];
export const DAYS_SHORT_IT = ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"];
export const MONTHS_IT = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre"
];
export const MONTHS_SHORT_IT = [
  "Gen",
  "Feb",
  "Mar",
  "Apr",
  "Mag",
  "Giu",
  "Lug",
  "Ago",
  "Set",
  "Ott",
  "Nov",
  "Dic"
];

export function toIsoDate(dt: Date): string {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDaysIso(iso: string, delta: number): string {
  const dt = parseIsoDate(iso);
  dt.setDate(dt.getDate() + delta);
  return toIsoDate(dt);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDayFull(iso: string): string {
  const dt = parseIsoDate(iso);
  return `${DAYS_IT[dt.getDay()]} ${dt.getDate()} ${MONTHS_SHORT_IT[dt.getMonth()]}`;
}

export function extractEventDate(ev: CalendarEvent): string | null {
  if (ev.start?.date) {
    return ev.start.date.slice(0, 10);
  }
  if (ev.start?.dateTime) {
    const parsed = new Date(ev.start.dateTime);
    if (!Number.isNaN(parsed.getTime())) {
      return toIsoDate(parsed);
    }
    return ev.start.dateTime.slice(0, 10);
  }
  return null;
}

export function groupEventsByDate(
  events: CalendarEvent[],
  wasteTypes: WasteTypeConfig[],
  showUnmatched = true
): Map<string, MatchedWaste[]> {
  const map = new Map<string, MatchedWaste[]>();

  for (const ev of events) {
    const dateIso = extractEventDate(ev);
    if (!dateIso) continue;
    const matched = matchEventSummary(ev.summary ?? "", wasteTypes, showUnmatched);
    if (!matched) continue;

    const existing = map.get(dateIso) ?? [];
    if (!existing.some((item) => item.key === matched.key)) {
      existing.push(matched);
      map.set(dateIso, existing);
    }
  }

  return map;
}

export function isPastEveningCutoff(now: Date, cutoff = "18:00"): boolean {
  const [hStr, mStr] = (cutoff || "18:00").split(":");
  const h = Number(hStr);
  const m = Number(mStr || "0");
  if (Number.isNaN(h) || Number.isNaN(m)) return false;
  return now.getHours() * 60 + now.getMinutes() >= h * 60 + m;
}

export interface NextPickupResult {
  date: string;
  daysLeft: number;
  items: MatchedWaste[];
  badge: string;
  sub: string;
  urgent: boolean;
}

export function getNextPickup(
  eventsByDate: Map<string, MatchedWaste[]>,
  now: Date,
  eveningCutoff = "18:00",
  pickupDeadline = "entro le 06:00"
): NextPickupResult | null {
  const todayIso = toIsoDate(now);
  const evening = isPastEveningCutoff(now, eveningCutoff);
  const startIso = evening ? addDaysIso(todayIso, 1) : todayIso;

  const sortedDates = Array.from(eventsByDate.keys())
    .filter((d) => d >= startIso && (eventsByDate.get(d)?.length ?? 0) > 0)
    .sort();

  if (sortedDates.length === 0) return null;

  const targetDate = sortedDates[0];
  const items = eventsByDate.get(targetDate) ?? [];
  const daysLeft = diffDaysIso(todayIso, targetDate);

  let badge = `TRA ${daysLeft} GIORNI`;
  let sub = formatDayFull(targetDate);
  let urgent = false;

  if (daysLeft === 0) {
    badge = "OGGI";
    sub = "Ritiro previsto oggi";
    urgent = true;
  } else if (daysLeft === 1) {
    badge = evening ? "STASERA FUORI" : "DOMANI";
    sub = evening
      ? `Ritiro domani mattina${pickupDeadline ? ` · ${pickupDeadline}` : ""}`
      : "Da esporre questa sera";
    urgent = true;
  }

  return { date: targetDate, daysLeft, items, badge, sub, urgent };
}

export interface TypeNextPickup {
  wasteType: WasteTypeConfig;
  nextDate: string | null;
  daysLeft: number;
}

export function getNextPickupPerType(
  eventsByDate: Map<string, MatchedWaste[]>,
  wasteTypes: WasteTypeConfig[],
  now: Date,
  eveningCutoff = "18:00"
): TypeNextPickup[] {
  const todayIso = toIsoDate(now);
  const startIso = isPastEveningCutoff(now, eveningCutoff)
    ? addDaysIso(todayIso, 1)
    : todayIso;

  const sortedDates = Array.from(eventsByDate.keys())
    .filter((d) => d >= startIso)
    .sort();

  return wasteTypes
    .map((wt) => {
      const key = (wt.id || wt.label).toLowerCase();
      let foundDate: string | null = null;
      for (const d of sortedDates) {
        const list = eventsByDate.get(d) ?? [];
        if (list.some((item) => item.key === key)) {
          foundDate = d;
          break;
        }
      }
      return {
        wasteType: wt,
        nextDate: foundDate,
        daysLeft: foundDate ? diffDaysIso(todayIso, foundDate) : 999
      };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

interface CacheEntry {
  fetchedAt: number;
  events: CalendarEvent[];
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const calendarCache = new Map<string, CacheEntry>();

export function clearCalendarCache(): void {
  calendarCache.clear();
}

export async function fetchCalendarRange(
  hass: HomeAssistant,
  entities: string[],
  startIso: string,
  endIso: string,
  force = false
): Promise<CalendarEvent[]> {
  if (!entities.length) return [];
  const cacheKey = `${entities.slice().sort().join(",")}|${startIso}|${endIso}`;
  const cached = calendarCache.get(cacheKey);
  if (!force && cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.events;
  }

  const startParam = encodeURIComponent(`${startIso}T00:00:00`);
  const endParam = encodeURIComponent(`${endIso}T23:59:59`);

  const results = await Promise.all(
    entities.map((entityId) =>
      hass.callApi<CalendarEvent[]>(
        "GET",
        `calendars/${entityId}?start=${startParam}&end=${endParam}`
      )
    )
  );

  const merged = results.flat().filter(Boolean);
  calendarCache.set(cacheKey, { fetchedAt: Date.now(), events: merged });
  return merged;
}
