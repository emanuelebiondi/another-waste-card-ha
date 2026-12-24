export const CARD_STYLES = `
  :host {
    display: block;
    --awc-card-bg: var(--ha-card-background, var(--card-background-color, #1c1f26));
    --awc-surface-alt: var(--secondary-background-color, rgba(255, 255, 255, 0.04));
    --awc-border: var(--ha-card-border-color, var(--divider-color, rgba(255, 255, 255, 0.1)));
    --awc-text: var(--primary-text-color, #eef1f6);
    --awc-muted: var(--secondary-text-color, #9aa3b2);
    --awc-primary: var(--primary-color, #3b82f6);
    --awc-radius: var(--ha-card-border-radius, 20px);
    --awc-pill: rgba(128, 128, 128, 0.12);
    font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
    color: var(--awc-text);
  }

  * {
    box-sizing: border-box;
  }

  ha-card, .awc-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: var(--awc-radius);
    color: var(--awc-text);
    padding: 18px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow: hidden;
  }

  .awc-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .awc-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .awc-logo {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: var(--awc-pill);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .awc-title {
    font-size: 15px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
  }

  .awc-subtitle {
    font-size: 12px;
    color: var(--awc-muted);
    margin: 2px 0 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .awc-refresh-btn {
    background: var(--awc-pill);
    border: 1px solid var(--awc-border);
    color: var(--awc-muted);
    border-radius: 10px;
    padding: 6px 10px;
    font-size: 12px;
    cursor: pointer;
    transition: opacity 0.15s ease, color 0.15s ease;
  }

  .awc-refresh-btn:hover {
    color: var(--awc-text);
  }

  .awc-section {
    background: var(--awc-surface-alt);
    border: 1px solid var(--awc-border);
    border-radius: 16px;
    padding: 14px;
    position: relative;
    overflow: hidden;
  }

  .awc-section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .awc-section-title {
    font-size: 14px;
    font-weight: 600;
    margin: 0;
  }

  .awc-section-sub {
    font-size: 12px;
    color: var(--awc-muted);
    margin: 2px 0 0;
  }

  /* HERO */
  .awc-hero-glow {
    position: absolute;
    top: -64px;
    right: -64px;
    width: 210px;
    height: 210px;
    border-radius: 999px;
    filter: blur(55px);
    opacity: 0.18;
    pointer-events: none;
  }

  .awc-hero-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    position: relative;
  }

  .awc-badge-row {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .awc-status-badge {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--awc-pill);
    color: var(--awc-muted);
  }

  .awc-status-badge.urgent {
    background: rgba(245, 158, 11, 0.18);
    color: #fbbf24;
  }

  .awc-date-text {
    font-size: 12px;
    color: var(--awc-muted);
    font-weight: 500;
  }

  .awc-hero-heading {
    font-size: 20px;
    font-weight: 700;
    margin: 8px 0 2px;
    letter-spacing: -0.01em;
  }

  .awc-upcoming-pills {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }

  .awc-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--awc-pill);
    padding: 5px 10px;
    border-radius: 10px;
    font-size: 12px;
  }

  .awc-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    display: inline-block;
    flex-shrink: 0;
  }

  .awc-hero-bins {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 10px;
    margin-top: 14px;
    position: relative;
  }

  .awc-hero-bin-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .awc-bin-float {
    animation: awcFloat 3s ease-in-out infinite;
    display: flex;
    flex-shrink: 0;
  }

  @keyframes awcFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-3px); }
  }

  .awc-bin-svg {
    display: block;
    user-select: none;
    flex-shrink: 0;
  }

  .awc-link-btn {
    background: none;
    border: none;
    padding: 0;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    text-decoration: underline;
    text-decoration-style: dotted;
    font-family: inherit;
  }

  .awc-rules-box {
    margin-top: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--awc-pill);
    font-size: 12px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
    line-height: 1.4;
  }

  .awc-close-btn {
    background: none;
    border: none;
    color: var(--awc-muted);
    cursor: pointer;
    font-size: 13px;
    font-weight: 700;
    padding: 0 4px;
  }

  /* WEEK STRIP */
  .awc-week-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 8px;
  }

  @media (max-width: 680px) {
    .awc-week-grid {
      grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
    }
  }

  .awc-day-card {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 10px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 144px;
    gap: 6px;
    text-align: center;
  }

  .awc-day-card.today {
    border-color: var(--awc-primary);
    box-shadow: 0 0 0 1px var(--awc-primary);
  }

  .awc-day-card.tomorrow {
    border-color: rgba(245, 158, 11, 0.55);
  }

  .awc-day-name {
    font-size: 12px;
    font-weight: 600;
    color: var(--awc-muted);
  }

  .awc-day-card.today .awc-day-name {
    color: var(--awc-primary);
  }

  .awc-day-card.tomorrow .awc-day-name {
    color: #f59e0b;
  }

  .awc-day-num {
    font-size: 13px;
    font-weight: 700;
  }

  .awc-day-bins {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .awc-day-bins > svg + svg {
    margin-left: -12px;
  }

  .awc-empty-dot {
    width: 38px;
    height: 38px;
    border-radius: 999px;
    background: var(--awc-pill);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--awc-muted);
    font-size: 12px;
  }

  .awc-day-tags {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .awc-tag {
    font-size: 11px;
    font-weight: 600;
    padding: 3px 6px;
    border-radius: 7px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* BINS GRID */
  .awc-bins-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
    gap: 10px;
  }

  .awc-tile {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 14px;
    padding: 11px;
    cursor: pointer;
    transition: transform 0.15s ease;
    text-align: left;
  }

  .awc-tile:hover {
    transform: translateY(-1px);
  }

  .awc-tile-main {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .awc-tile-info {
    min-width: 0;
    flex: 1;
  }

  .awc-tile-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .awc-tile-name {
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .awc-countdown-pill {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
    flex-shrink: 0;
  }

  .awc-tile-rules {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid var(--awc-border);
    font-size: 12px;
    color: var(--awc-muted);
    line-height: 1.4;
  }

  /* MONTHLY CALENDAR */
  .awc-cal-nav {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .awc-icon-btn {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    color: var(--awc-text);
    width: 28px;
    height: 28px;
    border-radius: 8px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 600;
  }

  .awc-legend {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .awc-legend-item {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    color: var(--awc-muted);
  }

  .awc-cal-weekdays,
  .awc-cal-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 6px;
  }

  .awc-cal-weekdays {
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    color: var(--awc-muted);
    margin-bottom: 6px;
  }

  .awc-cal-cell {
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    border-radius: 11px;
    min-height: 52px;
    padding: 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
    transition: border-color 0.15s ease;
  }

  .awc-cal-cell.empty {
    background: transparent;
    border-color: transparent;
    cursor: default;
  }

  .awc-cal-cell.today {
    border-color: var(--awc-primary);
    box-shadow: 0 0 0 1px var(--awc-primary);
  }

  .awc-cal-cell.selected {
    border-color: var(--awc-text);
  }

  .awc-cal-num {
    font-size: 12px;
    font-weight: 600;
  }

  .awc-cal-cell.today .awc-cal-num {
    color: var(--awc-primary);
  }

  .awc-cal-dots {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-wrap: wrap;
  }

  .awc-cal-detail {
    margin-top: 10px;
    padding: 10px 12px;
    border-radius: 12px;
    background: var(--awc-card-bg);
    border: 1px solid var(--awc-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    font-size: 12px;
  }

  .awc-empty-state {
    padding: 20px;
    text-align: center;
    font-size: 13px;
    color: var(--awc-muted);
  }

  .awc-error-state {
    padding: 12px;
    border-radius: 12px;
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(239, 68, 68, 0.35);
    color: #f87171;
    font-size: 12px;
  }
`;
