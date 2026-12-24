import type { BinPalette } from "./types.js";

const NAMED_COLORS: Record<string, string> = {
  brown: "#A16227",
  marrone: "#A16227",
  yellow: "#EAB308",
  giallo: "#EAB308",
  blue: "#2563EB",
  blu: "#2563EB",
  green: "#16A34A",
  verde: "#16A34A",
  grey: "#64748B",
  gray: "#64748B",
  grigio: "#64748B",
  purple: "#8B5CF6",
  viola: "#8B5CF6",
  lime: "#65A30D",
  orange: "#EA580C",
  arancione: "#EA580C",
  red: "#DC2626",
  rosso: "#DC2626",
  cyan: "#0EA5E9",
  azzurro: "#0EA5E9",
  pink: "#EC4899"
};

export function normalizeHex(input: string | undefined, fallback = "#64748B"): string {
  if (!input) return fallback;
  const trimmed = input.trim().toLowerCase();
  if (NAMED_COLORS[trimmed]) return NAMED_COLORS[trimmed];

  if (/^#[0-9a-f]{6}$/i.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  if (/^#[0-9a-f]{3}$/i.test(trimmed)) {
    const [, r, g, b] = trimmed.split("");
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

export function shadeColor(hex: string, amount: number): string {
  const { r, g, b } = hexToRgb(hex);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const nr = clamp(amount > 0 ? r + (255 - r) * amount : r * (1 + amount));
  const ng = clamp(amount > 0 ? g + (255 - g) * amount : g * (1 + amount));
  const nb = clamp(amount > 0 ? b + (255 - b) * amount : b * (1 + amount));
  return (
    "#" +
    [nr, ng, nb]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export function deriveBinPalette(colorInput: string, isDark = true): BinPalette {
  const color = normalizeHex(colorInput);
  const { r, g, b } = hexToRgb(color);
  return {
    color,
    lid: shadeColor(color, -0.24),
    highlight: shadeColor(color, 0.32),
    badgeBg: `rgba(${r}, ${g}, ${b}, 0.16)`,
    badgeText: isDark ? shadeColor(color, 0.34) : shadeColor(color, -0.22)
  };
}
