import { AnotherWasteBadge } from "./badge.js";
import { AnotherWasteBadgeEditor } from "./badge-editor.js";
import { AnotherWasteCard } from "./card.js";
import { AnotherWasteCardEditor } from "./editor.js";

if (!customElements.get("another-waste-card")) {
  customElements.define("another-waste-card", AnotherWasteCard);
}

if (!customElements.get("another-waste-card-editor")) {
  customElements.define("another-waste-card-editor", AnotherWasteCardEditor);
}

if (!customElements.get("another-waste-badge")) {
  customElements.define("another-waste-badge", AnotherWasteBadge);
}

if (!customElements.get("another-waste-badge-editor")) {
  customElements.define("another-waste-badge-editor", AnotherWasteBadgeEditor);
}

interface CustomUiEntry {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
}

interface WindowWithCustomCards extends Window {
  customCards?: CustomUiEntry[];
  customBadges?: CustomUiEntry[];
}

const win = window as WindowWithCustomCards;
win.customCards = win.customCards || [];
if (!win.customCards.some((c) => c.type === "another-waste-card")) {
  win.customCards.push({
    type: "another-waste-card",
    name: "Another Waste Card",
    description:
      "Card modulare per la raccolta differenziata basata su calendar.* (Waste Collection Schedule) con cassonetti SVG, colori personalizzabili e 4 viste.",
    preview: true
  });
}

win.customBadges = win.customBadges || [];
if (!win.customBadges.some((b) => b.type === "another-waste-badge")) {
  win.customBadges.push({
    type: "another-waste-badge",
    name: "Another Waste Badge",
    description:
      "Badge di design per la barra superiore con cassonetti SVG e countdown automatico.",
    preview: true
  });
}

console.info(
  "%c ANOTHER-WASTE-CARD %c v0.1.0 ",
  "color: white; background: #16A34A; font-weight: 700; border-radius: 4px 0 0 4px; padding: 2px 6px;",
  "color: #eef1f6; background: #1c1f26; font-weight: 600; border-radius: 0 4px 4px 0; padding: 2px 6px;"
);
