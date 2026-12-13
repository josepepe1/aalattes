export function clean(text) {
  if (typeof text !== "string") return "";
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function firstOr(list, fallback = "") {
  return Array.isArray(list) && list.length ? list[0] : fallback;
}

export function crossrefYear(msg) {
  const node =
    msg["published-print"] ||
    msg["published-online"] ||
    msg.issued ||
    msg.published;
  const parts = node && node["date-parts"] && node["date-parts"][0];
  return parts && parts[0] ? String(parts[0]) : "";
}
