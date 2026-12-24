import { normalizeHex } from "./colors.js";
import type { MatchedWaste, SectionKey, WasteCardConfig, WasteTypeConfig } from "./types.js";

export const DEFAULT_SECTIONS: SectionKey[] = ["hero", "week", "grid", "calendar"];

export const DEFAULT_WASTE_TYPES: WasteTypeConfig[] = [
  {
    id: "organico",
    match: "organico|umido|organic|bio|food",
    label: "Organico",
    subtitle: "Umido alimentare",
    color: "#A16227",
    emblem: "leaf",
    rules:
      "Scarti di cucina, fondi di caffè, filtri, gusci d'uovo, tovaglioli di carta unti, fiori recisi. Usa solo sacchetti compostabili."
  },
  {
    id: "plastica",
    match: "plastica|multimateriale|plastic|packaging",
    label: "Plastica",
    subtitle: "Imballaggi in plastica",
    color: "#EAB308",
    emblem: "recycle",
    rules:
      "Bottiglie, flaconi, vaschette, pellicole, buste, piatti e bicchieri di plastica puliti, polistirolo da imballaggio."
  },
  {
    id: "carta",
    match: "carta|cartone|paper|cardboard",
    label: "Carta",
    subtitle: "Carta e cartone",
    color: "#2563EB",
    emblem: "paper",
    rules:
      "Giornali, riviste, libri, quaderni, scatole e cartoni appiattiti, sacchetti di carta, cartoni della pizza puliti."
  },
  {
    id: "vetro",
    match: "vetro|glass",
    label: "Vetro",
    subtitle: "Bottiglie e vasetti",
    color: "#16A34A",
    emblem: "bottle",
    rules:
      "Bottiglie, barattoli e vasetti in vetro senza tappo. No cristallo, specchi, lampadine, ceramica o pyrex."
  },
  {
    id: "secco",
    match: "secco|indifferenziato|residuo|general|residual|rest",
    label: "Secco",
    subtitle: "Indifferenziato",
    color: "#64748B",
    emblem: "trash",
    rules:
      "Tutto ciò che non è riciclabile: scontrini, spugne, lettiere sintetiche, mozziconi, oggetti in gomma o plastica dura."
  },
  {
    id: "pannolini",
    match: "pannolini|pannoloni|diaper|sanitari",
    label: "Pannolini",
    subtitle: "Tessili sanitari",
    color: "#8B5CF6",
    emblem: "baby",
    rules: "Pannolini, pannoloni e traversine igieniche in sacchetto dedicato ben chiuso."
  },
  {
    id: "sfalcio",
    match: "sfalcio|sfalci|verde|potature|garden|green",
    label: "Sfalcio",
    subtitle: "Verde e potature",
    color: "#65A30D",
    emblem: "sprout",
    rules: "Erba tagliata, foglie, piccole potature di siepi e rami fascicolati. No terra, sassi o vasi."
  }
];

function cloneType(wt: WasteTypeConfig): WasteTypeConfig {
  return {
    ...wt,
    color: normalizeHex(wt.color),
    emblem: wt.emblem ?? "trash"
  };
}

/**
 * Merges user-configured waste_types with defaults so overriding just a color
 * (e.g. `{ match: "Carta", color: "#0EA5E9" }`) preserves label, emblem, and rules.
 */
export function resolveWasteTypes(config: Partial<WasteCardConfig>): WasteTypeConfig[] {
  const custom = Array.isArray(config.waste_types) ? config.waste_types : [];
  if (config.override_defaults) {
    return custom.map(cloneType);
  }

  const merged = DEFAULT_WASTE_TYPES.map(cloneType);

  for (const userRule of custom) {
    const idx = merged.findIndex((def) => {
      if (userRule.id && def.id && userRule.id.toLowerCase() === def.id.toLowerCase()) {
        return true;
      }
      if (userRule.label && def.label.toLowerCase() === userRule.label.toLowerCase()) {
        return true;
      }
      if (userRule.match && matchesPattern(userRule.match, def.match)) {
        return true;
      }
      if (userRule.match && matchesPattern(def.label, userRule.match)) {
        return true;
      }
      return false;
    });

    if (idx >= 0) {
      const base = merged[idx];
      merged[idx] = {
        ...base,
        ...userRule,
        match: userRule.match && customLooksLikeRegexOrMulti(userRule.match) ? userRule.match : base.match,
        label: userRule.label || base.label,
        subtitle: userRule.subtitle ?? base.subtitle,
        color: normalizeHex(userRule.color, base.color),
        emblem: userRule.emblem ?? base.emblem,
        rules: userRule.rules ?? base.rules
      };
    } else {
      merged.push(cloneType(userRule));
    }
  }

  return merged;
}

function customLooksLikeRegexOrMulti(pattern: string): boolean {
  return pattern.includes("|") || (pattern.startsWith("/") && pattern.lastIndexOf("/") > 0);
}

export function matchesPattern(text: string, pattern: string): boolean {
  if (!text || !pattern) return false;
  const trimmed = pattern.trim();

  // Regex literal form: /pattern/flags
  if (trimmed.startsWith("/") && trimmed.lastIndexOf("/") > 0) {
    const lastSlash = trimmed.lastIndexOf("/");
    const body = trimmed.slice(1, lastSlash);
    const flags = trimmed.slice(lastSlash + 1) || "i";
    try {
      return new RegExp(body, flags.includes("i") ? flags : `${flags}i`).test(text);
    } catch {
      // Fallback to substring
    }
  }

  const lower = text.toLowerCase();
  const tokens = trimmed
    .split("|")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);

  return tokens.some((tok) => lower.includes(tok));
}

export function matchEventSummary(
  summary: string,
  wasteTypes: WasteTypeConfig[],
  showUnmatched = true
): MatchedWaste | null {
  const clean = (summary || "").trim();
  if (!clean) return null;

  for (const wt of wasteTypes) {
    if (matchesPattern(clean, wt.match) || matchesPattern(clean, wt.label)) {
      return {
        key: (wt.id || wt.label).toLowerCase(),
        label: wt.label || clean,
        subtitle: wt.subtitle || "",
        color: normalizeHex(wt.color),
        emblem: wt.emblem || "trash",
        rules: wt.rules || "",
        rawSummary: clean
      };
    }
  }

  if (!showUnmatched) return null;

  return {
    key: clean.toLowerCase().replace(/\s+/g, "_"),
    label: clean,
    subtitle: "Raccolta",
    color: "#64748B",
    emblem: "trash",
    rules: "",
    rawSummary: clean
  };
}
