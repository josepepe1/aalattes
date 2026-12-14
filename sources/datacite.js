import { formatAuthorsFromDatacite } from "../format/autores.js";
import { clean } from "../format/datas.js";

const MAP = {
  Software: "software",
  Dataset: "dataset"
};

export async function fetchByDoi(doi) {
  const url = `https://api.datacite.org/dois/${encodeURIComponent(doi)}`;
  let res;
  try {
    res = await fetch(url, { headers: { Accept: "application/vnd.api+json" } });
  } catch (e) {
    throw new Error("Falha de rede ao consultar o DataCite.");
  }
  if (res.status === 404) throw new Error("DOI n\u00e3o encontrado no DataCite.");
  if (!res.ok) throw new Error(`DataCite respondeu ${res.status}.`);
  const body = await res.json();
  return mapDatacite(body.data.attributes);
}

export function mapDatacite(attrs) {
  const general = attrs.types && attrs.types.resourceTypeGeneral;
  const titulo = clean(
    (attrs.titles && attrs.titles[0] && attrs.titles[0].title) || ""
  );
  const descricao = clean(
    (attrs.descriptions &&
      attrs.descriptions[0] &&
      attrs.descriptions[0].description) ||
      ""
  );
  const base = {
    autores: formatAuthorsFromDatacite(attrs.creators),
    ano: attrs.publicationYear ? String(attrs.publicationYear) : "",
    editora: clean(attrs.publisher),
    versao: clean(attrs.version),
    url: clean(attrs.url),
    doi: clean(attrs.doi),
    descricao
  };

  if ((MAP[general] || "software") === "dataset") {
    return { tipo: "dataset", valores: { ...base, titulo } };
  }
  return {
    tipo: "software",
    valores: {
      autores: base.autores,
      ano: base.ano,
      url: base.url,
      titulo,
      natureza: "Software",
      finalidade: base.descricao
    }
  };
}
