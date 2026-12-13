export function normalizeAuthorString(raw) {
  const s = String(raw)
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!s) return "";
  if (s.includes(",")) {
    const [family, ...rest] = s.split(",");
    const given = rest.join(",").trim();
    return `${family.trim().toUpperCase()}, ${given}`.trim();
  }
  const parts = s.split(" ");
  if (parts.length === 1) return parts[0].toUpperCase();
  const family = parts.pop();
  return `${family.toUpperCase()}, ${parts.join(" ")}`;
}

export function formatAuthorsFromStrings(list) {
  return list.map(normalizeAuthorString).filter(Boolean).join("; ");
}

export function formatAuthorsFromCrossref(authors) {
  if (!Array.isArray(authors)) return "";
  return authors
    .map((a) => {
      if (a && a.family) return `${a.family.toUpperCase()}, ${a.given || ""}`.trim();
      if (a && a.name) return a.name;
      return "";
    })
    .filter(Boolean)
    .join("; ");
}

export function formatAuthorsFromDatacite(creators) {
  if (!Array.isArray(creators)) return "";
  return creators
    .map((c) => {
      if (c && c.familyName) return `${c.familyName.toUpperCase()}, ${c.givenName || ""}`.trim();
      if (c && c.name) return normalizeAuthorString(c.name);
      return "";
    })
    .filter(Boolean)
    .join("; ");
}

export function splitBibtexAuthors(raw) {
  return String(raw)
    .split(/\s+and\s+/i)
    .map((s) => s.trim())
    .filter(Boolean);
}
