import { fetchByDoi as fetchCrossref } from "./crossref.js";
import { fetchByDoi as fetchDatacite } from "./datacite.js";

export async function lookupDoi(doi) {
  try {
    return { ...(await fetchCrossref(doi)), fonte: "Crossref" };
  } catch (e) {}

  try {
    return { ...(await fetchDatacite(doi)), fonte: "DataCite" };
  } catch (e) {}

  throw new Error(
    "N\u00e3o encontrei este DOI no Crossref nem no DataCite. Confira o DOI ou use o BibTeX."
  );
}
