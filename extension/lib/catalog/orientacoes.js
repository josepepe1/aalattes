function orientacao(id, nome) {
  return {
    id,
    secao: "Orienta\u00e7\u00f5es e supervis\u00f5es",
    nome,
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo do trabalho", tipo: "texto", obrigatorio: true },
      { key: "orientado", label: "Orientado(a)", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "curso", label: "Curso", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "situacao", label: "Situa\u00e7\u00e3o", tipo: "texto" },
      { key: "financiador", label: "Financiador / Bolsa", tipo: "texto" }
    ],
    copiar: ["titulo", "orientado", "instituicao", "curso", "ano", "situacao", "financiador"]
  };
}

export const orientacoes = [
  orientacao("supervisao-posdoc", "Supervis\u00e3o de p\u00f3s-doutorado"),
  orientacao("orientacao-doutorado", "Orienta\u00e7\u00e3o de doutorado"),
  orientacao("orientacao-mestrado", "Orienta\u00e7\u00e3o de mestrado"),
  orientacao("orientacao-mestrado-prof", "Orienta\u00e7\u00e3o de mestrado profissional"),
  orientacao("orientacao-especializacao", "Orienta\u00e7\u00e3o de especializa\u00e7\u00e3o"),
  orientacao("orientacao-graduacao", "Orienta\u00e7\u00e3o de gradua\u00e7\u00e3o / TCC"),
  orientacao("orientacao-ic", "Orienta\u00e7\u00e3o de inicia\u00e7\u00e3o cient\u00edfica"),
  orientacao("orientacao-outra", "Orienta\u00e7\u00e3o de outra natureza")
];
