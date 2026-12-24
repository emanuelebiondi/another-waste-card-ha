import { normalizeHex } from "./colors.js";
import { DEFAULT_SECTIONS, resolveWasteTypes } from "./defaults.js";
import type {
  BinEmblem,
  HomeAssistant,
  SectionKey,
  WasteCardConfig,
  WasteTypeConfig
} from "./types.js";

const SECTION_LABELS: Array<{ key: SectionKey; label: string }> = [
  { key: "hero", label: "1. Prossimo Ritiro (Hero)" },
  { key: "week", label: "2. Striscia 7 Giorni" },
  { key: "grid", label: "3. Griglia Cassonetti" },
  { key: "calendar", label: "4. Calendario Mensile" }
];

const EMBLEM_OPTIONS: Array<{ value: BinEmblem; label: string }> = [
  { value: "leaf", label: "Foglia (Organico)" },
  { value: "recycle", label: "Riciclo (Plastica)" },
  { value: "paper", label: "Foglio (Carta)" },
  { value: "bottle", label: "Bottiglia (Vetro)" },
  { value: "trash", label: "Generico (Secco)" },
  { value: "baby", label: "Pannolini" },
  { value: "sprout", label: "Germoglio (Sfalcio)" }
];

const EDITOR_STYLES = `
  :host {
    display: block;
    color: var(--primary-text-color, #eef1f6);
    font-family: var(--paper-font-body1_-_font-family, system-ui, sans-serif);
  }
  * { box-sizing: border-box; }
  .ed-wrap { display: flex; flex-direction: column; gap: 16px; padding: 4px 0; }
  .ed-group {
    border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .ed-heading { font-size: 13px; font-weight: 700; margin: 0; }
  .ed-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; }
  .ed-field { display: flex; flex-direction: column; gap: 4px; }
  .ed-label { font-size: 12px; color: var(--secondary-text-color, #9aa3b2); font-weight: 500; }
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
  .ed-checks { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; }
  .ed-check {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 7px 10px;
    border-radius: 8px;
    background: var(--secondary-background-color, rgba(255,255,255,0.04));
    font-size: 12px;
    cursor: pointer;
  }
  .ed-type-card {
    border: 1px solid var(--divider-color, rgba(255,255,255,0.12));
    border-radius: 10px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: var(--secondary-background-color, rgba(255,255,255,0.03));
  }
  .ed-type-top {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  input[type="color"] {
    width: 34px;
    height: 30px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    flex-shrink: 0;
  }
  .ed-btn {
    padding: 6px 12px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(255,255,255,0.18));
    background: var(--secondary-background-color, rgba(255,255,255,0.06));
    color: var(--primary-text-color, #eef1f6);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .ed-btn.primary {
    background: var(--primary-color, #3b82f6);
    border-color: transparent;
    color: #fff;
  }
  .ed-btn.danger { color: #f87171; }
`;

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export class AnotherWasteCardEditor extends HTMLElement {
  private _config: WasteCardConfig = { type: "custom:another-waste-card" };
  private _hass?: HomeAssistant;
  private _ignoreNextRender = false;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  setConfig(config: WasteCardConfig): void {
    const unchanged = JSON.stringify(this._config) === JSON.stringify(config);
    this._config = { ...config };
    if (this._ignoreNextRender || unchanged) {
      this._ignoreNextRender = false;
      return;
    }
    this._render();
  }

  set hass(hass: HomeAssistant) {
    const hadHass = Boolean(this._hass);
    this._hass = hass;
    if (!hadHass) {
      this._render();
    }
  }

  private _emit(nextConfig: WasteCardConfig, preserveDom = false): void {
    this._config = nextConfig;
    this._ignoreNextRender = preserveDom;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: nextConfig },
        bubbles: true,
        composed: true
      })
    );
  }

  private _getCalendarEntities(): string[] {
    const set = new Set<string>();
    if (this._hass) {
      for (const id of Object.keys(this._hass.states)) {
        if (id.startsWith("calendar.")) set.add(id);
      }
    }
    if (this._config.entity) set.add(this._config.entity);
    return Array.from(set).sort();
  }

  private _render(): void {
    if (!this.shadowRoot) return;
    const calendars = this._getCalendarEntities();
    const activeSections = Array.isArray(this._config.sections) && this._config.sections.length > 0
      ? this._config.sections
      : [...DEFAULT_SECTIONS];
    const resolvedTypes = resolveWasteTypes(this._config);

    this.shadowRoot.innerHTML = `
      <style>${EDITOR_STYLES}</style>
      <div class="ed-wrap">
        <div class="ed-group">
          <h4 class="ed-heading">Sorgente Calendario & Testata</h4>
          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Entità Calendario</label>
              ${
                calendars.length > 0
                  ? `<select data-field="entity">
                      ${calendars
                        .map(
                          (id) =>
                            `<option value="${escapeAttr(id)}" ${this._config.entity === id ? "selected" : ""}>${escapeAttr(id)}</option>`
                        )
                        .join("")}
                    </select>`
                  : `<input type="text" data-field="entity" value="${escapeAttr(this._config.entity || "")}" placeholder="calendar.latina_..." />`
              }
            </div>
            <div class="ed-field">
              <label class="ed-label">Titolo</label>
              <input type="text" data-field="title" value="${escapeAttr(this._config.title ?? "Raccolta Differenziata")}" />
            </div>
          </div>

          <div class="ed-row">
            <div class="ed-field">
              <label class="ed-label">Orario cambio serata ("Stasera fuori")</label>
              <input type="text" data-field="evening_cutoff" value="${escapeAttr(this._config.evening_cutoff ?? "18:00")}" placeholder="18:00" />
            </div>
            <div class="ed-field">
              <label class="ed-label">Nota orario esposizione</label>
              <input type="text" data-field="pickup_deadline" value="${escapeAttr(this._config.pickup_deadline ?? "entro le 06:00")}" />
            </div>
            <div class="ed-field">
              <label class="ed-label">Giorni in striscia</label>
              <input type="number" min="3" max="14" data-field="days_to_show" value="${this._config.days_to_show ?? 7}" />
            </div>
          </div>

          <label class="ed-check">
            <input type="checkbox" data-field="show_header" ${this._config.show_header !== false ? "checked" : ""} />
            <span>Mostra intestazione card</span>
          </label>
        </div>

        <div class="ed-group">
          <h4 class="ed-heading">Sezioni visibili</h4>
          <div class="ed-checks">
            ${SECTION_LABELS.map(
              ({ key, label }) => `
              <label class="ed-check">
                <input type="checkbox" data-section="${key}" ${activeSections.includes(key) ? "checked" : ""} />
                <span>${label}</span>
              </label>
            `
            ).join("")}
          </div>
        </div>

        <div class="ed-group">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap">
            <h4 class="ed-heading">Colori e Frazioni Rifiuti</h4>
            <div style="display:flex; gap:6px">
              <button class="ed-btn" data-action="reset-types">Ripristina default</button>
              <button class="ed-btn primary" data-action="add-type">+ Aggiungi frazione</button>
            </div>
          </div>

          ${resolvedTypes
            .map(
              (wt, idx) => `
            <div class="ed-type-card" data-type-idx="${idx}">
              <div class="ed-type-top">
                <input type="color" data-wt-field="color" value="${escapeAttr(normalizeHex(wt.color))}" title="Colore cassonetto" />
                <input type="text" data-wt-field="label" value="${escapeAttr(wt.label)}" placeholder="Etichetta (es. Carta)" />
                <input type="text" data-wt-field="match" value="${escapeAttr(wt.match)}" placeholder="Parole chiave (es. carta|paper)" />
                <select data-wt-field="emblem" style="max-width:155px">
                  ${EMBLEM_OPTIONS.map(
                    (opt) =>
                      `<option value="${opt.value}" ${wt.emblem === opt.value ? "selected" : ""}>${opt.label}</option>`
                  ).join("")}
                </select>
                <button class="ed-btn danger" data-action="remove-type" data-idx="${idx}" title="Rimuovi">✕</button>
              </div>
              <input type="text" data-wt-field="rules" value="${escapeAttr(wt.rules || "")}" placeholder="Cosa ci va? (opzionale)" />
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    this._bindEvents(resolvedTypes, activeSections);
  }

  private _bindEvents(resolvedTypes: WasteTypeConfig[], activeSections: SectionKey[]): void {
    if (!this.shadowRoot) return;

    this.shadowRoot.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-field]").forEach((el) => {
      el.addEventListener("change", () => {
        const field = el.dataset.field as keyof WasteCardConfig;
        const next: WasteCardConfig = { ...this._config };
        if (el instanceof HTMLInputElement && el.type === "checkbox") {
          (next as unknown as Record<string, unknown>)[field] = el.checked;
        } else if (el instanceof HTMLInputElement && el.type === "number") {
          (next as unknown as Record<string, unknown>)[field] = Number(el.value) || 7;
        } else {
          (next as unknown as Record<string, unknown>)[field] = el.value;
        }
        this._emit(next);
      });
    });

    this.shadowRoot.querySelectorAll<HTMLInputElement>("[data-section]").forEach((el) => {
      el.addEventListener("change", () => {
        const key = el.dataset.section as SectionKey;
        const set = new Set<SectionKey>(activeSections);
        if (el.checked) set.add(key);
        else set.delete(key);
        const ordered = SECTION_LABELS.map((s) => s.key).filter((k) => set.has(k));
        this._emit({ ...this._config, sections: ordered });
        this._render();
      });
    });

    const commitTypes = (
      nextList: WasteTypeConfig[],
      overrideDefaults = true,
      preserveDom = false
    ) => {
      this._emit(
        {
          ...this._config,
          override_defaults: overrideDefaults,
          waste_types: nextList
        },
        preserveDom
      );
    };

    this.shadowRoot.querySelectorAll<HTMLElement>("[data-type-idx]").forEach((card) => {
      const idx = Number(card.dataset.typeIdx);
      card.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[data-wt-field]").forEach((input) => {
        const isColor = input instanceof HTMLInputElement && input.type === "color";
        const evt = isColor ? "input" : "change";
        input.addEventListener(evt, () => {
          const field = input.dataset.wtField as keyof WasteTypeConfig;
          const updated = resolvedTypes.map((t, i) =>
            i === idx ? { ...t, [field]: input.value } : { ...t }
          );
          commitTypes(updated, true, isColor);
        });
      });
    });

    this.shadowRoot.querySelector("[data-action='add-type']")?.addEventListener("click", () => {
      const nextList: WasteTypeConfig[] = [
        ...resolvedTypes,
        {
          id: `custom_${Date.now()}`,
          match: "nuovo",
          label: "Nuova frazione",
          color: "#0EA5E9",
          emblem: "trash",
          rules: ""
        }
      ];
      commitTypes(nextList, true);
      this._render();
    });

    this.shadowRoot.querySelector("[data-action='reset-types']")?.addEventListener("click", () => {
      const next = { ...this._config };
      delete next.waste_types;
      delete next.override_defaults;
      this._emit(next);
      this._render();
    });

    this.shadowRoot.querySelectorAll<HTMLElement>("[data-action='remove-type']").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const nextList = resolvedTypes.filter((_, i) => i !== idx);
        commitTypes(nextList, true);
        this._render();
      });
    });
  }
}
