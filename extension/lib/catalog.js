const types = {
  "artigo-periodico": {
    nome: "Artigo em peri\u00f3dico",
    campos: [
      { key: "titulo", label: "T\u00edtulo" },
      { key: "autores", label: "Autores" },
      { key: "periodico", label: "Peri\u00f3dico" },
      { key: "issn", label: "ISSN" },
      { key: "ano", label: "Ano" },
      { key: "volume", label: "Volume" },
      { key: "fasciculo", label: "Fasc\u00edculo" },
      { key: "paginas", label: "P\u00e1ginas" },
      { key: "doi", label: "DOI" },
      { key: "idioma", label: "Idioma" }
    ],
    copiar: ["titulo", "autores", "periodico", "issn", "ano", "volume", "fasciculo", "paginas", "doi", "idioma"]
  },
  livro: {
    nome: "Livro",
    campos: [
      { key: "titulo", label: "T\u00edtulo" },
      { key: "autores", label: "Autores" },
      { key: "editora", label: "Editora" },
      { key: "ano", label: "Ano" },
      { key: "isbn", label: "ISBN" },
      { key: "paginas", label: "P\u00e1ginas" },
      { key: "doi", label: "DOI" },
      { key: "idioma", label: "Idioma" }
    ],
    copiar: ["titulo", "autores", "editora", "ano", "isbn", "paginas", "doi", "idioma"]
  },
  capitulo: {
    nome: "Cap\u00edtulo de livro",
    campos: [
      { key: "titulo", label: "T\u00edtulo do cap\u00edtulo" },
      { key: "autores", label: "Autores" },
      { key: "livro", label: "Livro" },
      { key: "editora", label: "Editora" },
      { key: "ano", label: "Ano" },
      { key: "paginas", label: "P\u00e1ginas" },
      { key: "isbn", label: "ISBN" },
      { key: "doi", label: "DOI" },
      { key: "idioma", label: "Idioma" }
    ],
    copiar: ["titulo", "autores", "livro", "editora", "ano", "paginas", "isbn", "doi", "idioma"]
  },
  "trabalho-anais": {
    nome: "Trabalho em anais de evento",
    campos: [
      { key: "titulo", label: "T\u00edtulo" },
      { key: "autores", label: "Autores" },
      { key: "evento", label: "Evento / Anais" },
      { key: "ano", label: "Ano" },
      { key: "local", label: "Local" },
      { key: "paginas", label: "P\u00e1ginas" },
      { key: "doi", label: "DOI" },
      { key: "idioma", label: "Idioma" }
    ],
    copiar: ["titulo", "autores", "evento", "ano", "local", "paginas", "doi", "idioma"]
  },
  software: {
    nome: "Software",
    campos: [
      { key: "nome", label: "Nome do software" },
      { key: "autores", label: "Autores" },
      { key: "natureza", label: "Natureza" },
      { key: "finalidade", label: "Finalidade / Tipo" },
      { key: "ano", label: "Ano" },
      { key: "pais", label: "Pa\u00eds" },
      { key: "idioma", label: "Idioma" },
      { key: "plataforma", label: "Plataforma / Ambiente" },
      { key: "disponibilidade", label: "Disponibilidade" },
      { key: "url", label: "URL" },
      { key: "descricao", label: "Descri\u00e7\u00e3o" }
    ],
    copiar: ["nome", "autores", "natureza", "finalidade", "ano", "pais", "idioma", "plataforma", "disponibilidade", "url", "descricao"]
  },
  dataset: {
    nome: "Dataset",
    campos: [
      { key: "titulo", label: "T\u00edtulo" },
      { key: "autores", label: "Autores" },
      { key: "versao", label: "Vers\u00e3o" },
      { key: "ano", label: "Ano" },
      { key: "editora", label: "Reposit\u00f3rio / Institui\u00e7\u00e3o" },
      { key: "url", label: "URL" },
      { key: "doi", label: "DOI" },
      { key: "descricao", label: "Descri\u00e7\u00e3o" }
    ],
    copiar: ["titulo", "autores", "versao", "ano", "editora", "url", "doi", "descricao"]
  }
};

export function getType(id) {
  const t = types[id];
  if (!t) return null;
  return { id, ...t };
}
