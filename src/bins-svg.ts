import type { BinEmblem, BinPalette } from "./types.js";

function renderEmblem(emblem: BinEmblem): string {
  switch (emblem) {
    case "leaf":
      return `<path d="M50 51 C42 51 39 58 43 65 C48 66 56 62 58 53 C55 51 52 51 50 51 Z M43 65 L52 56" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>`;
    case "recycle":
      return `<path d="M46 53 L50 48 L54 53 M57 59 L54 64 L49 62 M43 62 L41 57 L45 55" fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>`;
    case "paper":
      return `<rect x="43" y="49" width="14" height="16" rx="2" fill="none" stroke="white" stroke-width="2.2" opacity="0.92"/><line x1="46" y1="54" x2="54" y2="54" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/><line x1="46" y1="59" x2="52" y2="59" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.9"/>`;
    case "bottle":
      return `<path d="M48 47 H52 V51 L55 55 V65 H45 V55 L48 51 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>`;
    case "baby":
      return `<path d="M44 54 C44 50 56 50 56 54 L54 64 C52 65 48 65 46 64 Z" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="round" opacity="0.92"/>`;
    case "sprout":
      return `<path d="M50 65 V51 M50 57 C45 56 44 52 44 52 C44 52 48 51 50 55 M50 59 C55 58 56 54 56 54 C56 54 52 53 50 57" fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>`;
    case "trash":
    default:
      return `<circle cx="50" cy="57" r="6.5" fill="none" stroke="white" stroke-width="2.2" opacity="0.9"/><line x1="45.5" y1="52.5" x2="54.5" y2="61.5" stroke="white" stroke-width="2.2" opacity="0.9"/>`;
  }
}

export function renderBinSvg(
  emblem: BinEmblem,
  palette: BinPalette,
  size = 72,
  uniqueId = "bin"
): string {
  const gradId = `awc-grad-${uniqueId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 100 106" aria-hidden="true" class="awc-bin-svg">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${palette.highlight}" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="${palette.color}"/>
          <stop offset="100%" stop-color="${palette.lid}"/>
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="98" rx="26" ry="4.5" fill="black" opacity="0.22"/>
      <path d="M25 25 H33" stroke="${palette.lid}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="33" cy="91" r="7.5" fill="#1e293b"/>
      <circle cx="33" cy="91" r="3" fill="#94a3b8"/>
      <circle cx="67" cy="91" r="7.5" fill="#1e293b"/>
      <circle cx="67" cy="91" r="3" fill="#94a3b8"/>
      <path d="M27 32 H73 L68 86 C67.7 88.5 65.8 90 63.3 90 H36.7 C34.2 90 32.3 88.5 32 86 Z" fill="url(#${gradId})"/>
      <line x1="37" y1="38" x2="39" y2="83" stroke="black" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
      <line x1="63" y1="38" x2="61" y2="83" stroke="black" stroke-opacity="0.12" stroke-width="2" stroke-linecap="round"/>
      <rect x="24" y="28" width="52" height="6" rx="2.5" fill="${palette.lid}"/>
      <path d="M23 28 C23 22 27 19 33 19 H67 C73 19 77 22 77 28 Z" fill="${palette.color}"/>
      <rect x="43" y="15.5" width="14" height="4.5" rx="2" fill="${palette.lid}"/>
      <path d="M31 35 H35 L33.5 84 H30.5 Z" fill="white" opacity="0.13"/>
      <circle cx="50" cy="57" r="14" fill="black" fill-opacity="0.18"/>
      ${renderEmblem(emblem)}
    </svg>
  `;
}
