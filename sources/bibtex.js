import { normalizeAuthorString, splitBibtexAuthors } from "../format/autores.js";

export function looksLikeBibtex(text) {
  return /@\w+\s*\{/.test(text);
}

export function parseBibtex(text) {
  const at = text.indexOf("@");
  if (at === -1) return null;
  const header = text.slice(at).match(/^@(\w+)\s*\{\s*([^,]*),/);
  if (!header) return null;
  const type = header[1].toLowerCase();
  const body = text.slice(at + header[0].length);
  const fields = {};
  let i = 0;

  while (i < body.length) {
    const keyMatch = body.slice(i).match(/^\s*(\w+)\s*=\s*/);
    if (!keyMatch) break;
    const key = keyMatch[1].toLowerCase();
    i += keyMatch[0].length;
    const ch = body[i];
    let value = "";

    if (ch === "{") {
      let depth = 0;
      const start = i;
      for (; i < body.length; i++) {
        if (body[i] === "{") depth++;
        else if (body[i] === "}") {
          depth--;
          if (depth === 0) { i++; break; }
        }
      }
      value = body.slice(start + 1, i - 1);
    } else if (ch === '"') {
      const start = ++i;
      for (; i < body.length && body[i] !== '"'; i++) {}
      value = body.slice(start, i);
      i++;
    } else {
      const start = i;
      while (i < body.length && body[i] !== "," && body[i] !== "\n") i++;
      value = body.slice(start, i);
    }

    fields[key] = value.replace(/[{}]/g, "").replace(/\s+/g, " ").trim();

    const comma = body.slice(i).match(/^\s*,\s*/);
    if (comma) i += comma[0].length;
    else {
      const close = body.slice(i).match(/^\s*\}/);
      if (close) break;
    }
  }

  return { type, fields };
}

export function mapBibtex(entry) {
  const f = entry.fields;
  const autores = f.author
    ? splitBibtexAuthors(f.author).map(normalizeAuthorString).join("; ")
    : "";
  const base = {
    titulo: f.title || "",
    autores,
    ano: f.year || "",
    doi: f.doi || ""
  };

  if (entry.type === "book") {
    return {
      tipo: "livro",
      valores: { ...base, editora: f.publisher || "", isbn: f.isbn || "" }
    };
  }
  if (entry.type === "incollection" || entry.type === "inbook") {
    return {
      tipo: "capitulo",
      valores: {
        ...base,
        livro: f.booktitle || "",
        editora: f.publisher || "",
        paginas: f.pages || "",
        isbn: f.isbn || ""
      }
    };
  }
  if (entry.type === "inproceedings" || entry.type === "conference") {
    return {
      tipo: "trabalho-anais",
      valores: { ...base, evento: f.booktitle || "", paginas: f.pages || "" }
    };
  }
  return {
    tipo: "artigo-periodico",
    valores: {
      ...base,
      periodico: f.journal || "",
      volume: f.volume || "",
      fasciculo: f.number || "",
      paginas: f.pages || "",
      issn: f.issn || ""
    }
  };
}
