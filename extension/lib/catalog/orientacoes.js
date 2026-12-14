function orientacao(id, nome) {
  return {
    id,
    secao: "Orienta\u00e7\u00f5es e supervis\u00f5es",
    nome,
    fonte: "guiado",
    padroes: { pais: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "tipo", label: "Tipo", tipo: "texto" },
      { key: "titulo", label: "T\u00edtulo do trabalho orientado", tipo: "texto", obrigatorio: true },
      { key: "anoTermino", label: "Ano de t\u00e9rmino da orienta\u00e7\u00e3o", tipo: "ano" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "tipoOrientacao", label: "Tipo de orienta\u00e7\u00e3o", tipo: "texto" },
      { key: "orientado", label: "Nome do orientando", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "curso", label: "Curso", tipo: "texto" },
      { key: "bolsa", label: "Bolsa", tipo: "texto" },
      { key: "agenciaFinanciadora", label: "Ag\u00eancia financiadora", tipo: "texto" }
    ],
    copiar: ["tipo", "titulo", "anoTermino", "pais", "idioma", "url", "tipoOrientacao", "orientado", "instituicao", "curso", "bolsa", "agenciaFinanciadora"]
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
