export type SectionKey = "hero" | "week" | "grid" | "calendar";

export type BinEmblem =
  | "leaf"
  | "recycle"
  | "paper"
  | "bottle"
  | "trash"
  | "baby"
  | "sprout";

export interface WasteTypeConfig {
  id?: string;
  match: string;
  label: string;
  subtitle?: string;
  color: string;
  emblem?: BinEmblem;
  rules?: string;
}

export interface WasteCardConfig {
  type: string;
  entity?: string;
  entities?: string[];
  title?: string;
  subtitle?: string;
  show_header?: boolean;
  sections?: SectionKey[];
  evening_cutoff?: string;
  pickup_deadline?: string;
  days_to_show?: number;
  show_unmatched?: boolean;
  override_defaults?: boolean;
  waste_types?: WasteTypeConfig[];
}

export type BadgeVariant = "capsule" | "minimal" | "timeline";

export interface WasteBadgeConfig {
  type: string;
  entity?: string;
  entities?: string[];
  variant?: BadgeVariant;
  max_items?: number;
  evening_cutoff?: string;
  show_unmatched?: boolean;
  override_defaults?: boolean;
  waste_types?: WasteTypeConfig[];
  navigation_path?: string;
}

export interface CalendarEvent {
  start: {
    date?: string;
    dateTime?: string;
  };
  end?: {
    date?: string;
    dateTime?: string;
  };
  summary?: string;
  description?: string | null;
  location?: string | null;
}

export interface MatchedWaste {
  key: string;
  label: string;
  subtitle: string;
  color: string;
  emblem: BinEmblem;
  rules: string;
  rawSummary: string;
}

export interface BinPalette {
  color: string;
  lid: string;
  highlight: string;
  badgeBg: string;
  badgeText: string;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  themes?: {
    darkMode?: boolean;
  };
  language?: string;
  callApi<T>(
    method: "GET" | "POST" | "PUT" | "DELETE",
    path: string,
    parameters?: Record<string, unknown>
  ): Promise<T>;
}
