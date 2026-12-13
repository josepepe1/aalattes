export const eventos = [
  {
    id: "participacao-evento",
    secao: "Eventos",
    nome: "Participa\u00e7\u00e3o em evento",
    fonte: "guiado",
    campos: [
      { key: "evento", label: "Nome do evento", tipo: "texto", obrigatorio: true },
      { key: "tipo", label: "Tipo (congresso, semin\u00e1rio...)", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "papel", label: "Participa\u00e7\u00e3o", tipo: "texto" }
    ],
    copiar: ["evento", "tipo", "local", "ano", "papel"]
  },
  {
    id: "organizacao-evento",
    secao: "Eventos",
    nome: "Organiza\u00e7\u00e3o de evento",
    fonte: "guiado",
    campos: [
      { key: "evento", label: "Nome do evento", tipo: "texto", obrigatorio: true },
      { key: "tipo", label: "Tipo", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "papel", label: "Fun\u00e7\u00e3o", tipo: "texto" }
    ],
    copiar: ["evento", "tipo", "local", "ano", "instituicao", "papel"]
  }
];
