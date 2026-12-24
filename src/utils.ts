export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function getEntitiesFromConfig(config: {
  entity?: string;
  entities?: string[];
}): string[] {
  const list: string[] = [];
  if (config.entity) list.push(config.entity);
  if (Array.isArray(config.entities)) {
    for (const e of config.entities) {
      if (e && !list.includes(e)) list.push(e);
    }
  }
  return list;
}
