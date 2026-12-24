import { renderBinSvg } from "./bins-svg.js";
import {
  DAYS_SHORT_IT,
  MONTHS_IT,
  MONTHS_SHORT_IT,
  addDaysIso,
  fetchCalendarRange,
  formatDayFull,
  getNextPickup,
  getNextPickupPerType,
  groupEventsByDate,
  parseIsoDate,
  toIsoDate
} from "./calendar-service.js";
import { deriveBinPalette } from "./colors.js";
import { DEFAULT_SECTIONS, resolveWasteTypes } from "./defaults.js";
import { CARD_STYLES } from "./styles.js";
import type {
  CalendarEvent,
  HomeAssistant,
  MatchedWaste,
  SectionKey,
  WasteCardConfig,
  WasteTypeConfig
} from "./types.js";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getEntitiesFromConfig(config: WasteCardConfig): string[] {
  const list: string[] = [];
  if (config.entity) list.push(config.entity);
  if (Array.isArray(config.entities)) {
    for (const e of config.entities) {
      if (e && !list.includes(e)) list.push(e);
    }
  }
  return list;
}

export class AnotherWasteCard extends HTMLElement {
  private _config!: WasteCardConfig;
  private _hass?: HomeAssistant;
  private _events: CalendarEvent[] = [];
  private _loading = false;
  private _error: string | null = null;
  private _lastFetchKey = "";
  private _lastFetchTs = 0;

  private _expandedInfoKey: string | null = null;
  private _selectedCalDate: string | null = null;
  private _calYear: number;
  private _calMonth: number; // 0-11

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    const now = new Date();
    this._calYear = now.getFullYear();
    this._calMonth = now.getMonth();
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("another-waste-card-editor");
  }

  static getStubConfig(hass?: HomeAssistant): Partial<WasteCardConfig> {
    const calendars = hass
      ? Object.keys(hass.states).filter((id) => id.startsWith("calendar."))
      : [];
    return {
      entity: calendars[0] || "calendar.raccolta_differenziata",
      title: "Raccolta Differenziata",
      sections: [...DEFAULT_SECTIONS],
      evening_cutoff: "18:00",
      pickup_deadline: "entro le 06:00"
    };
  }

  setConfig(config: WasteCardConfig): void {
    if (!config.entity && (!config.entities || config.entities.length === 0)) {
      throw new Error("Specifica 'entity' (es. calendar.latina_...) nella configurazione della card.");
    }
    this._config = {
      title: "Raccolta Differenziata",
      show_header: true,
      sections: [...DEFAULT_SECTIONS],
      evening_cutoff: "18:00",
      pickup_deadline: "entro le 06:00",
      days_to_show: 7,
      show_unmatched: true,
      ...config
    };
    this._lastFetchKey = "";
    this._maybeFetch();
    this._render();
  }

  set hass(hass: HomeAssistant) {
    const firstAttach = !this._hass;
    const prevDark = this._hass?.themes?.darkMode;
    this._hass = hass;
    this._maybeFetch();
    if (firstAttach || prevDark !== hass.themes?.darkMode) {
      this._render();
    }
  }

  getCardSize(): number {
    const sections = this._getActiveSections();
    return Math.max(2, sections.length * 3);
  }

  getGridOptions(): { columns: number; min_columns: number; rows: string } {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto"
    };
  }

  private _getNow(): Date {
    return new Date();
  }

  private _isDark(): boolean {
    return this._hass?.themes?.darkMode ?? true;
  }

  private _getActiveSections(): SectionKey[] {
    const raw = this._config?.sections;
    if (!Array.isArray(raw) || raw.length === 0) {
      return [...DEFAULT_SECTIONS];
    }
    return raw.filter((s): s is SectionKey =>
      s === "hero" || s === "week" || s === "grid" || s === "calendar"
    );
  }

  private _getFetchRange(): { startIso: string; endIso: string } {
    const now = this._getNow();
    const todayIso = toIsoDate(now);
    const futureLimit = addDaysIso(todayIso, 65);

    const monthStart = new Date(this._calYear, this._calMonth, 1);
    const monthEnd = new Date(this._calYear, this._calMonth + 1, 0);
    const monthStartIso = toIsoDate(monthStart);
    const monthEndIso = toIsoDate(monthEnd);

    const startIso = monthStartIso < todayIso ? monthStartIso : todayIso;
    const endIso = monthEndIso > futureLimit ? monthEndIso : futureLimit;
    return { startIso, endIso };
  }

  private async _maybeFetch(force = false): Promise<void> {
    if (!this._hass || !this._config) return;
    const entities = getEntitiesFromConfig(this._config);
    if (!entities.length) return;

    const { startIso, endIso } = this._getFetchRange();
    const key = `${entities.join(",")}|${startIso}|${endIso}`;
    const stale = Date.now() - this._lastFetchTs > 5 * 60 * 1000;

    if (!force && this._lastFetchKey === key && !stale) {
      return;
    }

    this._lastFetchKey = key;
    this._loading = true;
    this._error = null;
    this._render();

    try {
      this._events = await fetchCalendarRange(this._hass, entities, startIso, endIso, force);
      this._lastFetchTs = Date.now();
    } catch (err) {
      this._error = err instanceof Error ? err.message : String(err);
    } finally {
      this._loading = false;
      this._render();
    }
  }

  private _render(): void {
    if (!this.shadowRoot || !this._config) return;

    const now = this._getNow();
    const isDark = this._isDark();
    const wasteTypes = resolveWasteTypes(this._config);
    const eventsByDate = groupEventsByDate(
      this._events,
      wasteTypes,
      this._config.show_unmatched !== false
    );
    const sections = this._getActiveSections();
    const entities = getEntitiesFromConfig(this._config);
    const entityFriendly =
      this._config.subtitle ||
      (this._hass?.states[entities[0]]?.attributes?.friendly_name as string | undefined) ||
      entities[0] ||
      "";

    const sectionHtml = sections
      .map((sec) => {
        switch (sec) {
          case "hero":
            return this._renderHero(eventsByDate, now, isDark);
          case "week":
            return this._renderWeek(eventsByDate, now, isDark);
          case "grid":
            return this._renderGrid(eventsByDate, wasteTypes, now, isDark);
          case "calendar":
            return this._renderCalendar(eventsByDate, wasteTypes, now, isDark);
        }
      })
      .join("");

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>
      <ha-card class="awc-card">
        ${
          this._config.show_header !== false
            ? `
          <div class="awc-header">
            <div class="awc-header-left">
              <div class="awc-logo">♻️</div>
              <div style="min-width:0">
                <h2 class="awc-title">${escapeHtml(this._config.title || "Raccolta Differenziata")}</h2>
                ${entityFriendly ? `<p class="awc-subtitle">${escapeHtml(entityFriendly)}</p>` : ""}
              </div>
            </div>
            <button class="awc-refresh-btn" data-action="refresh" title="Aggiorna calendario">
              ${this._loading ? "Aggiorno…" : "↻ Aggiorna"}
            </button>
          </div>
        `
            : ""
        }
        ${this._error ? `<div class="awc-error-state">Errore caricamento calendario: ${escapeHtml(this._error)}</div>` : ""}
        ${sectionHtml}
      </ha-card>
    `;

    this._bindEvents();
  }

  private _renderHero(
    eventsByDate: Map<string, MatchedWaste[]>,
    now: Date,
    isDark: boolean
  ): string {
    const next = getNextPickup(
      eventsByDate,
      now,
      this._config.evening_cutoff || "18:00",
      this._config.pickup_deadline || ""
    );

    if (!next) {
      return `
        <section class="awc-section">
          <div class="awc-empty-state">
            ${this._loading ? "Caricamento prossimi ritiri…" : "Nessun ritiro trovato nei prossimi giorni."}
          </div>
        </section>
      `;
    }

    const upcomingAfter = Array.from(eventsByDate.keys())
      .filter((d) => d > next.date)
      .sort()
      .slice(0, 2);

    const firstPal = deriveBinPalette(next.items[0].color, isDark);
    const activeInfoItem = next.items.find((i) => i.key === this._expandedInfoKey && i.rules);

    return `
      <section class="awc-section">
        <div class="awc-hero-glow" style="background:${firstPal.color}"></div>
        <div class="awc-hero-top">
          <div>
            <div class="awc-badge-row">
              <span class="awc-status-badge ${next.urgent ? "urgent" : ""}">${escapeHtml(next.badge)}</span>
              <span class="awc-date-text">${escapeHtml(formatDayFull(next.date))}</span>
            </div>
            <h3 class="awc-hero-heading">${escapeHtml(next.items.map((i) => i.label).join(" + "))}</h3>
            <p class="awc-section-sub">${escapeHtml(next.sub)}</p>
          </div>

          ${
            upcomingAfter.length > 0
              ? `
            <div class="awc-upcoming-pills">
              ${upcomingAfter
                .map((d) => {
                  const dt = parseIsoDate(d);
                  const list = eventsByDate.get(d) ?? [];
                  return `
                    <div class="awc-pill">
                      <strong>${DAYS_SHORT_IT[dt.getDay()]} ${dt.getDate()}</strong>
                      ${list
                        .map(
                          (item) =>
                            `<span class="awc-dot" style="background:${deriveBinPalette(item.color, isDark).color}"></span>`
                        )
                        .join("")}
                      <span style="color:var(--awc-muted)">${escapeHtml(list.map((i) => i.label).join(" · "))}</span>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `
              : ""
          }
        </div>

        <div class="awc-hero-bins">
          ${next.items
            .map((item, idx) => {
              const pal = deriveBinPalette(item.color, isDark);
              const svg = renderBinSvg(item.emblem, pal, 72, `hero-${idx}-${item.key}`);
              return `
                <div class="awc-hero-bin-card">
                  <div class="${next.urgent ? "awc-bin-float" : ""}">${svg}</div>
                  <div style="min-width:0; flex:1">
                    <div style="display:flex; align-items:center; gap:7px">
                      <span class="awc-dot" style="background:${pal.color}"></span>
                      <span style="font-weight:700; font-size:14px">${escapeHtml(item.label)}</span>
                    </div>
                    ${item.subtitle ? `<div class="awc-section-sub">${escapeHtml(item.subtitle)}</div>` : ""}
                    ${
                      item.rules
                        ? `<button class="awc-link-btn" style="color:${pal.badgeText}" data-action="toggle-info" data-key="${escapeHtml(item.key)}">Cosa ci va?</button>`
                        : ""
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        ${
          activeInfoItem
            ? `
          <div class="awc-rules-box">
            <div>
              <strong>${escapeHtml(activeInfoItem.label)}:</strong>
              <span style="color:var(--awc-muted); margin-left:4px">${escapeHtml(activeInfoItem.rules)}</span>
            </div>
            <button class="awc-close-btn" data-action="toggle-info" data-key="${escapeHtml(activeInfoItem.key)}">✕</button>
          </div>
        `
            : ""
        }
      </section>
    `;
  }

  private _renderWeek(
    eventsByDate: Map<string, MatchedWaste[]>,
    now: Date,
    isDark: boolean
  ): string {
    const count = Math.max(3, Math.min(14, this._config.days_to_show ?? 7));
    const todayIso = toIsoDate(now);
    const days = Array.from({ length: count }, (_, i) => addDaysIso(todayIso, i));

    return `
      <section class="awc-section">
        <div class="awc-section-head">
          <div>
            <h3 class="awc-section-title">Prossimi ${count} giorni</h3>
            <p class="awc-section-sub">Panoramica settimanale con cassonetti</p>
          </div>
        </div>

        <div class="awc-week-grid">
          ${days
            .map((dIso, idx) => {
              const dt = parseIsoDate(dIso);
              const items = eventsByDate.get(dIso) ?? [];
              const isToday = idx === 0;
              const isTomorrow = idx === 1 && items.length > 0;
              const dayLabel = isToday
                ? "Oggi"
                : idx === 1
                ? "Domani"
                : DAYS_SHORT_IT[dt.getDay()];

              return `
                <div class="awc-day-card ${isToday ? "today" : isTomorrow ? "tomorrow" : ""}">
                  <div>
                    <div class="awc-day-name">${dayLabel}</div>
                    <div class="awc-day-num">${dt.getDate()} ${MONTHS_SHORT_IT[dt.getMonth()]}</div>
                  </div>

                  <div class="awc-day-bins">
                    ${
                      items.length > 0
                        ? items
                            .map((item, bIdx) =>
                              renderBinSvg(
                                item.emblem,
                                deriveBinPalette(item.color, isDark),
                                items.length > 1 ? 46 : 54,
                                `wk-${idx}-${bIdx}-${item.key}`
                              )
                            )
                            .join("")
                        : `<div class="awc-empty-dot">—</div>`
                    }
                  </div>

                  <div class="awc-day-tags">
                    ${
                      items.length > 0
                        ? items
                            .map((item) => {
                              const pal = deriveBinPalette(item.color, isDark);
                              return `<div class="awc-tag" style="background:${pal.badgeBg}; color:${pal.badgeText}">${escapeHtml(item.label)}</div>`;
                            })
                            .join("")
                        : `<div class="awc-tag" style="color:var(--awc-muted)">Nessun ritiro</div>`
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  private _renderGrid(
    eventsByDate: Map<string, MatchedWaste[]>,
    wasteTypes: WasteTypeConfig[],
    now: Date,
    isDark: boolean
  ): string {
    const entries = getNextPickupPerType(
      eventsByDate,
      wasteTypes,
      now,
      this._config.evening_cutoff || "18:00"
    );

    return `
      <section class="awc-section">
        <div class="awc-section-head">
          <div>
            <h3 class="awc-section-title">Tutti i cassonetti</h3>
            <p class="awc-section-sub">Ordinati per prossimo ritiro · tocca una frazione per le regole</p>
          </div>
        </div>

        <div class="awc-bins-grid">
          ${entries
            .map(({ wasteType, nextDate, daysLeft }, idx) => {
              const key = (wasteType.id || wasteType.label).toLowerCase();
              const pal = deriveBinPalette(wasteType.color, isDark);
              const urgent = daysLeft <= 1;
              const expanded = this._expandedInfoKey === `grid:${key}` && Boolean(wasteType.rules);
              const dayText =
                daysLeft === 0
                  ? "Oggi"
                  : daysLeft === 1
                  ? "Domani"
                  : nextDate
                  ? `Tra ${daysLeft} gg`
                  : "—";

              return `
                <div class="awc-tile" data-action="toggle-info" data-key="grid:${escapeHtml(key)}"
                  style="${urgent ? `border-color:${pal.color}; box-shadow:0 0 0 1px ${pal.color}44;` : ""}">
                  <div class="awc-tile-main">
                    ${renderBinSvg(wasteType.emblem || "trash", pal, 52, `grid-${idx}-${key}`)}
                    <div class="awc-tile-info">
                      <div class="awc-tile-top">
                        <span class="awc-tile-name">${escapeHtml(wasteType.label)}</span>
                        <span class="awc-countdown-pill" style="background:${urgent ? pal.color : pal.badgeBg}; color:${urgent ? "#ffffff" : pal.badgeText}">
                          ${dayText}
                        </span>
                      </div>
                      <div class="awc-section-sub">${nextDate ? escapeHtml(formatDayFull(nextDate)) : "Non programmato"}</div>
                      ${wasteType.subtitle ? `<div class="awc-section-sub" style="opacity:0.75">${escapeHtml(wasteType.subtitle)}</div>` : ""}
                    </div>
                  </div>
                  ${
                    expanded
                      ? `<div class="awc-tile-rules"><strong>Nel bidone:</strong> ${escapeHtml(wasteType.rules || "")}</div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  private _renderCalendar(
    eventsByDate: Map<string, MatchedWaste[]>,
    wasteTypes: WasteTypeConfig[],
    now: Date,
    isDark: boolean
  ): string {
    const year = this._calYear;
    const monthIdx = this._calMonth;
    const todayIso = toIsoDate(now);
    const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
    const firstDow = (new Date(year, monthIdx, 1).getDay() + 6) % 7;

    const cells: Array<{ day: number; iso: string; items: MatchedWaste[] } | null> = [];
    for (let i = 0; i < firstDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(monthIdx + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      cells.push({ day: d, iso, items: eventsByDate.get(iso) ?? [] });
    }

    const selectedItems = this._selectedCalDate ? eventsByDate.get(this._selectedCalDate) ?? [] : null;

    return `
      <section class="awc-section">
        <div class="awc-section-head">
          <div class="awc-cal-nav">
            <button class="awc-icon-btn" data-action="prev-month" title="Mese precedente">‹</button>
            <div style="padding:0 4px">
              <h3 class="awc-section-title">${MONTHS_IT[monthIdx]} ${year}</h3>
            </div>
            <button class="awc-icon-btn" data-action="next-month" title="Mese successivo">›</button>
          </div>

          <div class="awc-legend">
            ${wasteTypes
              .map((wt) => {
                const pal = deriveBinPalette(wt.color, isDark);
                return `<span class="awc-legend-item"><span class="awc-dot" style="background:${pal.color}"></span>${escapeHtml(wt.label)}</span>`;
              })
              .join("")}
          </div>
        </div>

        <div class="awc-cal-weekdays">
          <div>Lun</div><div>Mar</div><div>Mer</div><div>Gio</div><div>Ven</div><div>Sab</div><div>Dom</div>
        </div>

        <div class="awc-cal-grid">
          ${cells
            .map((cell) => {
              if (!cell) return `<div class="awc-cal-cell empty"></div>`;
              const isToday = cell.iso === todayIso;
              const isSelected = cell.iso === this._selectedCalDate;
              return `
                <div class="awc-cal-cell ${isToday ? "today" : ""} ${isSelected ? "selected" : ""}" data-action="select-day" data-date="${cell.iso}">
                  <div class="awc-cal-num">${cell.day}</div>
                  <div class="awc-cal-dots">
                    ${cell.items
                      .map((item) => {
                        const pal = deriveBinPalette(item.color, isDark);
                        return `<span class="awc-dot" style="background:${pal.color}" title="${escapeHtml(item.label)}"></span>`;
                      })
                      .join("")}
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        ${
          this._selectedCalDate
            ? `
          <div class="awc-cal-detail">
            <div>
              <strong>${escapeHtml(formatDayFull(this._selectedCalDate))}</strong>
              <span style="color:var(--awc-muted); margin-left:6px">
                ${selectedItems && selectedItems.length > 0 ? selectedItems.map((i) => escapeHtml(i.label)).join(" · ") : "Nessun ritiro programmato"}
              </span>
            </div>
            <button class="awc-close-btn" data-action="clear-day">✕</button>
          </div>
        `
            : ""
        }
      </section>
    `;
  }

  private _bindEvents(): void {
    if (!this.shadowRoot) return;

    this.shadowRoot.querySelectorAll<HTMLElement>("[data-action]").forEach((el) => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const action = el.dataset.action;
        if (action === "refresh") {
          this._maybeFetch(true);
        } else if (action === "toggle-info") {
          const key = el.dataset.key || null;
          this._expandedInfoKey = this._expandedInfoKey === key ? null : key;
          this._render();
        } else if (action === "prev-month") {
          if (this._calMonth === 0) {
            this._calMonth = 11;
            this._calYear -= 1;
          } else {
            this._calMonth -= 1;
          }
          this._selectedCalDate = null;
          this._maybeFetch();
          this._render();
        } else if (action === "next-month") {
          if (this._calMonth === 11) {
            this._calMonth = 0;
            this._calYear += 1;
          } else {
            this._calMonth += 1;
          }
          this._selectedCalDate = null;
          this._maybeFetch();
          this._render();
        } else if (action === "select-day") {
          const date = el.dataset.date || null;
          this._selectedCalDate = this._selectedCalDate === date ? null : date;
          this._render();
        } else if (action === "clear-day") {
          this._selectedCalDate = null;
          this._render();
        }
      });
    });
  }
}
