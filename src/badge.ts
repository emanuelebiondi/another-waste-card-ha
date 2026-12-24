import { renderBinSvg } from "./bins-svg.js";
import {
  DAYS_SHORT_IT,
  addDaysIso,
  diffDaysIso,
  fetchCalendarRange,
  getNextPickup,
  groupEventsByDate,
  isPastEveningCutoff,
  parseIsoDate,
  toIsoDate
} from "./calendar-service.js";
import { deriveBinPalette } from "./colors.js";
import { resolveWasteTypes } from "./defaults.js";
import { escapeHtml, getEntitiesFromConfig } from "./utils.js";
import type {
  BadgeVariant,
  CalendarEvent,
  HomeAssistant,
  MatchedWaste,
  WasteBadgeConfig
} from "./types.js";

const BADGE_STYLES = `
  :host {
    display: inline-flex;
    vertical-align: middle;
    --awb-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
    --awb-border: var(--ha-card-border-color, var(--divider-color, rgba(0, 0, 0, 0.1)));
    --awb-text: var(--primary-text-color, #141923);
    --awb-muted: var(--secondary-text-color, #5b6577);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  }

  * {
    box-sizing: border-box;
  }

  .awb-row {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .awb-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 40px;
    padding: 4px 12px 4px 6px;
    border-radius: 999px;
    background: var(--awb-bg);
    border: 1px solid var(--awb-border);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    color: var(--awb-text);
    cursor: pointer;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
    user-select: none;
  }

  .awb-pill:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .awb-pill.minimal {
    height: 36px;
    padding: 3px 12px 3px 7px;
    gap: 7px;
  }

  .awb-halo {
    height: 30px;
    min-width: 30px;
    padding: 0 4px;
    border-radius: 999px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .awb-bins {
    display: inline-flex;
    align-items: center;
  }

  .awb-bins > svg + svg {
    margin-left: -8px;
  }

  .awb-bin-svg, svg {
    display: block;
    flex-shrink: 0;
  }

  .awb-info {
    display: flex;
    flex-direction: column;
    line-height: 1.15;
    min-width: 0;
  }

  .awb-title {
    font-size: 12.5px;
    font-weight: 700;
    color: var(--awb-text);
    white-space: nowrap;
  }

  .awb-sub {
    font-size: 10.5px;
    color: var(--awb-muted);
    white-space: nowrap;
  }

  .awb-inline-text {
    font-size: 12.5px;
    font-weight: 600;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .awb-sep {
    opacity: 0.45;
  }

  .awb-tag {
    font-size: 11px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 999px;
    white-space: nowrap;
    letter-spacing: 0.01em;
  }

  .awb-dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    display: inline-block;
    flex-shrink: 0;
  }
`;

function formatShortCountdown(daysLeft: number, evening: boolean): string {
  if (daysLeft === 0) return "Oggi";
  if (daysLeft === 1) return evening ? "Stasera" : "Domani";
  return `Tra ${daysLeft} gg`;
}

export class AnotherWasteBadge extends HTMLElement {
  private _config!: WasteBadgeConfig;
  private _hass?: HomeAssistant;
  private _events: CalendarEvent[] = [];
  private _lastFetchKey = "";
  private _lastFetchTs = 0;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("another-waste-badge-editor");
  }

  static getStubConfig(hass?: HomeAssistant): Partial<WasteBadgeConfig> {
    const calendars = hass
      ? Object.keys(hass.states).filter((id) => id.startsWith("calendar."))
      : [];
    return {
      entity: calendars[0] || "calendar.raccolta_differenziata",
      variant: "capsule",
      evening_cutoff: "18:00",
      max_items: 2
    };
  }

  setConfig(config: WasteBadgeConfig): void {
    if (!config.entity && (!config.entities || config.entities.length === 0)) {
      throw new Error("Specifica 'entity' per il badge raccolta rifiuti.");
    }
    this._config = {
      variant: "capsule",
      evening_cutoff: "18:00",
      max_items: 2,
      show_unmatched: true,
      ...config
    };
    this._lastFetchKey = "";
    this._maybeFetch();
    this._render();
  }

  set hass(hass: HomeAssistant) {
    const first = !this._hass;
    const prevDark = this._hass?.themes?.darkMode;
    this._hass = hass;
    this._maybeFetch();
    if (first || prevDark !== hass.themes?.darkMode) {
      this._render();
    }
  }

  private async _maybeFetch(): Promise<void> {
    if (!this._hass || !this._config) return;
    const entities = getEntitiesFromConfig(this._config);
    if (!entities.length) return;

    const now = new Date();
    const startIso = toIsoDate(now);
    const endIso = addDaysIso(startIso, 30);
    const key = `${entities.join(",")}|${startIso}|${endIso}`;
    const stale = Date.now() - this._lastFetchTs > 5 * 60 * 1000;

    if (this._lastFetchKey === key && !stale) return;
    this._lastFetchKey = key;

    try {
      this._events = await fetchCalendarRange(this._hass, entities, startIso, endIso);
      this._lastFetchTs = Date.now();
      this._render();
    } catch {
      this._render();
    }
  }

  private _render(): void {
    if (!this.shadowRoot || !this._config) return;
    const now = new Date();
    const isDark = this._hass?.themes?.darkMode ?? false;
    const wasteTypes = resolveWasteTypes(this._config);
    const eventsByDate = groupEventsByDate(
      this._events,
      wasteTypes,
      this._config.show_unmatched !== false
    );
    const cutoff = this._config.evening_cutoff || "18:00";
    const evening = isPastEveningCutoff(now, cutoff);
    const variant: BadgeVariant = this._config.variant || "capsule";

    let content = "";

    if (variant === "timeline") {
      const todayIso = toIsoDate(now);
      const startLookup = evening ? addDaysIso(todayIso, 1) : todayIso;
      const maxItems = Math.max(1, Math.min(4, this._config.max_items ?? 2));
      const nextDates = Array.from(eventsByDate.keys())
        .filter((d) => d >= startLookup)
        .sort()
        .slice(0, maxItems);

      content = nextDates.length
        ? `<div class="awb-row">
            ${nextDates
              .map((dIso, idx) =>
                this._renderSingleCapsule(
                  eventsByDate.get(dIso) ?? [],
                  dIso,
                  diffDaysIso(todayIso, dIso),
                  evening,
                  isDark,
                  `tl-${idx}`,
                  false
                )
              )
              .join("")}
          </div>`
        : this._renderPlaceholder();
    } else {
      const next = getNextPickup(eventsByDate, now, cutoff, "");
      if (!next) {
        content = this._renderPlaceholder();
      } else {
        content = this._renderSingleCapsule(
          next.items,
          next.date,
          next.daysLeft,
          evening,
          isDark,
          "main",
          variant === "minimal"
        );
      }
    }

    this.shadowRoot.innerHTML = `
      <style>${BADGE_STYLES}</style>
      ${content}
    `;

    this.shadowRoot.querySelectorAll<HTMLElement>("[data-badge-tap]").forEach((el) => {
      el.addEventListener("click", () => this._handleTap());
    });
  }

  private _renderSingleCapsule(
    items: MatchedWaste[],
    dateIso: string,
    daysLeft: number,
    evening: boolean,
    isDark: boolean,
    uidPrefix: string,
    minimal: boolean
  ): string {
    if (!items.length) return this._renderPlaceholder();

    const primaryPal = deriveBinPalette(items[0].color, isDark);
    const dt = parseIsoDate(dateIso);
    const dayLabel = `${DAYS_SHORT_IT[dt.getDay()]} ${dt.getDate()}`;
    const countdown = formatShortCountdown(daysLeft, evening);
    const urgent = daysLeft <= 1;
    const names = items.map((i) => i.label).join(" + ");
    const binSize = items.length > 1 ? 23 : 27;

    const binsHtml = `
      <span class="awb-bins">
        ${items
          .slice(0, 3)
          .map((item, idx) =>
            renderBinSvg(
              item.emblem,
              deriveBinPalette(item.color, isDark),
              binSize,
              `badge-${uidPrefix}-${idx}-${item.key}`
            )
          )
          .join("")}
      </span>
    `;

    if (minimal) {
      return `
        <div class="awb-pill minimal" data-badge-tap="1" style="border-color:${urgent ? primaryPal.color : "var(--awb-border)"}">
          ${binsHtml}
          <span class="awb-inline-text">
            <span>${escapeHtml(names)}</span>
            <span class="awb-sep">·</span>
            <span style="color:${primaryPal.badgeText}">${escapeHtml(countdown)}</span>
          </span>
          ${urgent ? `<span class="awb-dot" style="background:${primaryPal.color}"></span>` : ""}
        </div>
      `;
    }

    return `
      <div class="awb-pill" data-badge-tap="1" style="border-color:${urgent ? primaryPal.color : "var(--awb-border)"}">
        <span class="awb-halo" style="background:${primaryPal.badgeBg}">
          ${binsHtml}
        </span>
        <span class="awb-info">
          <span class="awb-title">${escapeHtml(names)}</span>
          <span class="awb-sub">${escapeHtml(dayLabel)}</span>
        </span>
        <span class="awb-tag" style="background:${urgent ? primaryPal.color : primaryPal.badgeBg}; color:${urgent ? "#ffffff" : primaryPal.badgeText}">
          ${escapeHtml(countdown)}
        </span>
      </div>
    `;
  }

  private _renderPlaceholder(): string {
    return `
      <div class="awb-pill minimal" data-badge-tap="1">
        <span class="awb-inline-text" style="color:var(--awb-muted)">♻️ Nessun ritiro</span>
      </div>
    `;
  }

  private _handleTap(): void {
    const navPath = this._config.navigation_path;
    if (navPath) {
      window.history.pushState(null, "", navPath);
      window.dispatchEvent(new Event("location-changed"));
      return;
    }

    const entityId = getEntitiesFromConfig(this._config)[0];
    if (entityId) {
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId },
          bubbles: true,
          composed: true
        })
      );
    }
  }
}
