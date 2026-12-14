import { formatAuthorsFromCrossref } from "../format/autores.js";
import { crossrefYear, firstOr, clean } from "../format/datas.js";

const MAP = {
  "journal-article": "artigo-periodico",
  book: "livro",
  monograph: "livro",
  "book-chapter": "capitulo",
  "book-section": "capitulo",
  "proceedings-article": "trabalho-anais"
};

const LANG = {
  en: "Ingl\u00eas",
  pt: "Portugu\u00eas",
  es: "Espanhol",
  fr: "Franc\u00eas",
  de: "Alem\u00e3o",
  it: "Italiano"
};

function langLabel(code) {
  const c = clean(code).toLowerCase().slice(0, 2);
  return LANG[c] || "";
}

function splitPages(page) {
  const p = clean(page);
  if (!p) return ["", ""];
  const m = p.match(/^(.+?)\s*(?:--|\u2013|-)\s*(.+)$/);
  if (m) return [m[1].trim(), m[2].trim()];
  return [p, ""];
}

export function extractDoi(input) {
  const m = String(input).match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/);
  if (!m) return null;
  return m[0].replace(/[.,;]+$/, "");
}

export async function fetchByDoi(doi) {
  const url = `https://api.crossref.org/works/${encodeURIComponent(doi)}`;
  let res;
  try {
    res = await fetch(url, { headers: { Accept: "application/json" } });
  } catch (e) {
    throw new Error(
      "Falha de rede ao consultar o Crossref. Se abriu o arquivo direto (file://), rode por um servidor local."
    );
  }
  if (res.status === 404) {
    throw new Error("DOI n\u00e3o encontrado no Crossref. Confira o DOI ou use o BibTeX.");
  }
  if (!res.ok) throw new Error(`Crossref respondeu ${res.status}.`);
  const data = await res.json();
  return mapCrossref(data.message);
}

export function mapCrossref(msg) {
  const tipo = MAP[msg.type] || "artigo-periodico";
  const base = {
    titulo: clean(firstOr(msg.title)),
    autores: formatAuthorsFromCrossref(msg.author),
    ano: crossrefYear(msg),
    doi: clean(msg.DOI),
    idioma: langLabel(msg.language)
  };
  const container = clean(firstOr(msg["container-title"]));

  if (tipo === "artigo-periodico") {
    return {
      tipo,
      valores: {
        ...base,
        periodico: container,
        volume: clean(msg.volume),
        fasciculo: clean(msg.issue),
        paginas: clean(msg.page || msg["article-number"]),
        issn: clean(firstOr(msg.ISSN))
      }
    };
  }
  if (tipo === "livro") {
    return {
      tipo,
      valores: {
        ...base,
        editora: clean(msg.publisher),
        isbn: clean(firstOr(msg.ISBN)),
        paginas: clean(msg.page)
      }
    };
  }
  if (tipo === "capitulo") {
    return {
      tipo,
      valores: {
        ...base,
        livro: container,
        editora: clean(msg.publisher),
        paginas: clean(msg.page),
        isbn: clean(firstOr(msg.ISBN))
      }
    };
  }
  const ev = msg.event || {};
  const [pi, pf] = splitPages(msg.page);
  return {
    tipo,
    valores: {
      ...base,
      natureza: "Completo",
      tituloAnais: container,
      evento: clean(ev.name) || container,
      cidadeEvento: clean(ev.location),
      paginaInicial: pi,
      paginaFinal: pf,
      isbnIssn: clean(firstOr(msg.ISBN) || firstOr(msg.ISSN)),
      nomeEditora: clean(msg.publisher),
      anoEvento: base.ano
    }
  };
}
