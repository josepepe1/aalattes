function banca(id, nome, naturezaPadrao) {
  const padroes = { pais: "Brasil", idioma: "Portugu\u00eas" };
  if (naturezaPadrao) padroes.natureza = naturezaPadrao;
  return {
    id,
    secao: "Bancas",
    nome,
    fonte: "guiado",
    padroes,
    campos: [
      { key: "natureza", label: "Natureza", tipo: "texto" },
      { key: "tipo", label: "Tipo", tipo: "texto" },
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "candidato", label: "Nome do candidato", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "curso", label: "Curso", tipo: "texto" },
      { key: "participantes", label: "Participantes da banca", tipo: "texto" }
    ],
    copiar: ["natureza", "tipo", "titulo", "ano", "pais", "idioma", "url", "candidato", "instituicao", "curso", "participantes"]
  };
}

export const bancas = [
  banca("banca-doutorado", "Banca de doutorado", "Doutorado"),
  banca("banca-mestrado", "Banca de mestrado", "Mestrado"),
  banca("banca-graduacao", "Banca de gradua\u00e7\u00e3o", "Gradua\u00e7\u00e3o"),
  banca("banca-especializacao", "Banca de especializa\u00e7\u00e3o", "Curso de aperfei\u00e7oamento/especializa\u00e7\u00e3o"),
  banca("banca-titular", "Banca de professor titular"),
  banca("banca-livre-docencia", "Banca de livre doc\u00eancia"),
  banca("banca-concurso", "Banca de concurso p\u00fablico")
];
