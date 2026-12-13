export function extractOrcid(input) {
  const m = String(input).match(/\b\d{4}-\d{4}-\d{4}-\d{3}[\dXx]\b/);
  return m ? m[0].toUpperCase() : null;
}

function findDoi(idNodes) {
  for (const node of idNodes) {
    if (!node || !node["external-id"]) continue;
    for (const id of node["external-id"]) {
      if (String(id["external-id-type"] || "").toLowerCase() === "doi") {
        return id["external-id-value"] || "";
      }
    }
  }
  return "";
}

export function normalizeWorks(data) {
  const out = [];
  const seen = new Set();
  for (const group of data.group || []) {
    const summary = group["work-summary"] && group["work-summary"][0];
    if (!summary) continue;
    const titulo =
      (summary.title && summary.title.title && summary.title.title.value) || "";
    const doi = findDoi([group["external-ids"], summary["external-ids"]]);
    const ano =
      (summary["publication-date"] &&
        summary["publication-date"].year &&
        summary["publication-date"].year.value) ||
      "";
    const journal =
      (summary["journal-title"] && summary["journal-title"].value) || "";
    const tipo = summary.type || "";
    const key = doi ? "doi:" + doi.toLowerCase() : "t:" + titulo.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ titulo, doi, ano, journal, tipo });
  }
  return out.sort((a, b) => String(b.ano || "").localeCompare(String(a.ano || "")));
}

export async function fetchWorks(orcid) {
  const url = `https://pub.orcid.org/v3.0/${encodeURIComponent(orcid)}/works`;
  let res;
  try {
    res = await fetch(url, { headers: { Accept: "application/json" } });
  } catch (e) {
    throw new Error("Falha de rede ao consultar o ORCID.");
  }
  if (res.status === 404) throw new Error("ORCID n\u00e3o encontrado.");
  if (!res.ok) throw new Error(`ORCID respondeu ${res.status}.`);
  const data = await res.json();
  return normalizeWorks(data);
}
