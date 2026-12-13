export const atuacao = [
  {
    id: "vinculo-empregaticio",
    secao: "Atua\u00e7\u00e3o",
    nome: "V\u00ednculo empregat\u00edcio",
    fonte: "guiado",
    campos: [
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto", obrigatorio: true },
      { key: "vinculo", label: "V\u00ednculo", tipo: "texto" },
      { key: "funcao", label: "Fun\u00e7\u00e3o", tipo: "texto" },
      { key: "regime", label: "Regime", tipo: "texto" },
      { key: "inicio", label: "In\u00edcio", tipo: "texto" },
      { key: "fim", label: "Fim", tipo: "texto" }
    ],
    copiar: ["instituicao", "vinculo", "funcao", "regime", "inicio", "fim"]
  },
  {
    id: "professor-visitante",
    secao: "Atua\u00e7\u00e3o",
    nome: "Professor/pesquisador visitante",
    fonte: "guiado",
    campos: [
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto", obrigatorio: true },
      { key: "funcao", label: "Fun\u00e7\u00e3o", tipo: "texto" },
      { key: "inicio", label: "In\u00edcio", tipo: "texto" },
      { key: "fim", label: "Fim", tipo: "texto" }
    ],
    copiar: ["instituicao", "funcao", "inicio", "fim"]
  }
];
