import test from "node:test";
import assert from "node:assert/strict";

import { deriveBinPalette, normalizeHex } from "../src/colors.js";
import { matchEventSummary, resolveWasteTypes } from "../src/defaults.js";
import {
  getNextPickup,
  getNextPickupPerType,
  groupEventsByDate,
  isPastEveningCutoff
} from "../src/calendar-service.js";
import type { CalendarEvent } from "../src/types.js";

test("normalizeHex supports named colors, 3-digit hex, and invalid fallback", () => {
  assert.equal(normalizeHex("blue"), "#2563EB");
  assert.equal(normalizeHex("#0af"), "#00AAFF");
  assert.equal(normalizeHex("#16a34a"), "#16A34A");
  assert.equal(normalizeHex("not-a-color", "#111111"), "#111111");
});

test("deriveBinPalette computes darker lid and lighter highlight", () => {
  const darkPal = deriveBinPalette("#2563EB", true);
  assert.equal(darkPal.color, "#2563EB");
  assert.notEqual(darkPal.lid, darkPal.color);
  assert.notEqual(darkPal.highlight, darkPal.color);
  assert.ok(darkPal.badgeBg.startsWith("rgba(37, 99, 235"));
});

test("resolveWasteTypes merges partial color override with default rules", () => {
  const types = resolveWasteTypes({
    waste_types: [{ match: "Carta", label: "Carta", color: "#0EA5E9" }]
  });
  const carta = types.find((t) => t.id === "carta");
  assert.ok(carta);
  assert.equal(carta.color, "#0EA5E9");
  assert.equal(carta.emblem, "paper");
  assert.ok(carta.rules && carta.rules.length > 10);
  assert.equal(types.length, 7);
});

test("matchEventSummary matches Italian ABC Latina events and deduplicates per day", () => {
  const types = resolveWasteTypes({});
  const events: CalendarEvent[] = [
    { start: { date: "2026-12-28" }, summary: "Vetro" },
    { start: { date: "2026-12-28" }, summary: "Plastica" },
    { start: { date: "2026-12-28" }, summary: "Plastica" },
    { start: { date: "2027-01-08" }, summary: "Sfalcio" },
    { start: { date: "2027-01-08" }, summary: "Organico" }
  ];

  const grouped = groupEventsByDate(events, types, true);
  assert.equal(grouped.get("2026-12-28")?.length, 2);
  assert.deepEqual(
    grouped.get("2026-12-28")?.map((i) => i.label),
    ["Vetro", "Plastica"]
  );
  assert.deepEqual(
    grouped.get("2027-01-08")?.map((i) => i.label),
    ["Sfalcio", "Organico"]
  );

  const customUnmatched = matchEventSummary("Ingombranti", types, true);
  assert.equal(customUnmatched?.label, "Ingombranti");
  assert.equal(matchEventSummary("Ingombranti", types, false), null);
});

test("evening cutoff advances next pickup from today to tomorrow evening view", () => {
  const types = resolveWasteTypes({});
  const events: CalendarEvent[] = [
    { start: { date: "2026-12-24" }, summary: "Carta" },
    { start: { date: "2026-12-25" }, summary: "Organico" }
  ];
  const grouped = groupEventsByDate(events, types);

  const afternoon = new Date(2026, 11, 24, 15, 30);
  assert.equal(isPastEveningCutoff(afternoon, "18:00"), false);
  const nextAfternoon = getNextPickup(grouped, afternoon, "18:00");
  assert.equal(nextAfternoon?.date, "2026-12-24");
  assert.equal(nextAfternoon?.badge, "OGGI");

  const evening = new Date(2026, 11, 24, 20, 30);
  assert.equal(isPastEveningCutoff(evening, "18:00"), true);
  const nextEvening = getNextPickup(grouped, evening, "18:00", "entro le 06:00");
  assert.equal(nextEvening?.date, "2026-12-25");
  assert.equal(nextEvening?.badge, "STASERA FUORI");
  assert.match(nextEvening?.sub || "", /entro le 06:00/);
});

test("getNextPickupPerType sorts waste types by days remaining", () => {
  const types = resolveWasteTypes({});
  const events: CalendarEvent[] = [
    { start: { date: "2026-12-28" }, summary: "Vetro" },
    { start: { date: "2026-12-26" }, summary: "Organico" }
  ];
  const grouped = groupEventsByDate(events, types);
  const now = new Date(2026, 11, 24, 15, 0);
  const perType = getNextPickupPerType(grouped, types, now, "18:00");

  assert.equal(perType[0].wasteType.id, "organico");
  assert.equal(perType[0].daysLeft, 2);
  assert.equal(perType[1].wasteType.id, "vetro");
  assert.equal(perType[1].daysLeft, 4);
});
