function banca(id, nome) {
  return {
    id,
    secao: "Bancas",
    nome,
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo do trabalho", tipo: "texto", obrigatorio: true },
      { key: "candidato", label: "Candidato(a)", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "curso", label: "Curso", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "papel", label: "Participa\u00e7\u00e3o", tipo: "texto" },
      { key: "membros", label: "Membros da banca", tipo: "area" }
    ],
    copiar: ["titulo", "candidato", "instituicao", "curso", "ano", "papel", "membros"]
  };
}

export const bancas = [
  banca("banca-doutorado", "Banca de doutorado"),
  banca("banca-mestrado", "Banca de mestrado"),
  banca("banca-graduacao", "Banca de gradua\u00e7\u00e3o"),
  banca("banca-especializacao", "Banca de especializa\u00e7\u00e3o"),
  banca("banca-titular", "Banca de professor titular"),
  banca("banca-livre-docencia", "Banca de livre doc\u00eancia"),
  banca("banca-concurso", "Banca de concurso p\u00fablico")
];
