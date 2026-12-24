import type { BadgeVariant, HomeAssistant, WasteBadgeConfig } from "./types.js";
import { escapeHtml } from "./utils.js";

const BADGE_EDITOR_STYLES = `
  :host {
    display: block;
    color: var(--primary-text-color, #eef1f6);
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
  }
  * { box-sizing: border-box; }
  .be-wrap { display: flex; flex-direction: column; gap: 12px; padding: 4px 0; }
  .be-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
  .be-field { display: flex; flex-direction: column; gap: 4px; }
  .be-label { font-size: 12px; color: var(--secondary-text-color, #9aa3b2); font-weight: 500; }
  input[type="text"], input[type="number"], select {
    width: 100%;
    padding: 7px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(255,255,255,0.16));
    background: var(--secondary-background-color, rgba(255,255,255,0.05));
    color: var(--primary-text-color, #eef1f6);
    font-size: 13px;
    font-family: inherit;
  }
`;

export class AnotherWasteBadgeEditor extends HTMLElement {
  private _config: WasteBadgeConfig = { type: "custom:another-waste-badge" };
  private _hass?: HomeAssistant;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  setConfig(config: WasteBadgeConfig): void {
    this._config = { ...config };
    this._render();
  }

  set hass(hass: HomeAssistant) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._render();
  }

  private _emit(next: WasteBadgeConfig): void {
    this._config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: next },
        bubbles: true,
        composed: true
      })
    );
  }

  private _render(): void {
    if (!this.shadowRoot) return;
    const calendars = this._hass
      ? Object.keys(this._hass.states)
          .filter((id) => id.startsWith("calendar."))
          .sort()
      : [];
    const variant: BadgeVariant = this._config.variant || "capsule";

    this.shadowRoot.innerHTML = `
      <style>${BADGE_EDITOR_STYLES}</style>
      <div class="be-wrap">
        <div class="be-row">
          <div class="be-field">
            <label class="be-label">Entità Calendario</label>
            ${
              calendars.length > 0
                ? `<select data-field="entity">
                    ${calendars
                      .map(
                        (id) =>
                          `<option value="${escapeHtml(id)}" ${this._config.entity === id ? "selected" : ""}>${escapeHtml(id)}</option>`
                      )
                      .join("")}
                  </select>`
                : `<input type="text" data-field="entity" value="${escapeHtml(this._config.entity || "")}" />`
            }
          </div>

          <div class="be-field">
            <label class="be-label">Stile Design Badge</label>
            <select data-field="variant">
              <option value="capsule" ${variant === "capsule" ? "selected" : ""}>Capsula Bicolore (Design)</option>
              <option value="minimal" ${variant === "minimal" ? "selected" : ""}>Minimale Compatta</option>
              <option value="timeline" ${variant === "timeline" ? "selected" : ""}>Multi-giorno (Prossimi 2-3)</option>
            </select>
          </div>
        </div>

        <div class="be-row">
          <div class="be-field">
            <label class="be-label">Cambio serata ("Stasera")</label>
            <input type="text" data-field="evening_cutoff" value="${escapeHtml(this._config.evening_cutoff ?? "18:00")}" />
          </div>
          <div class="be-field">
            <label class="be-label">Percorso al click (opzionale)</label>
            <input type="text" data-field="navigation_path" value="${escapeHtml(this._config.navigation_path || "")}" placeholder="/lovelace/1" />
          </div>
          ${
            variant === "timeline"
              ? `<div class="be-field">
                  <label class="be-label">Giorni mostrati</label>
                  <input type="number" min="1" max="4" data-field="max_items" value="${this._config.max_items ?? 2}" />
                </div>`
              : ""
          }
        </div>
      </div>
    `;

    this.shadowRoot.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-field]").forEach((el) => {
      el.addEventListener("change", () => {
        const field = el.dataset.field as keyof WasteBadgeConfig;
        const next: WasteBadgeConfig = { ...this._config };
        if (el instanceof HTMLInputElement && el.type === "number") {
          (next as unknown as Record<string, unknown>)[field] = Number(el.value) || 2;
        } else {
          (next as unknown as Record<string, unknown>)[field] = el.value;
        }
        this._emit(next);
        if (field === "variant") this._render();
      });
    });
  }
}
