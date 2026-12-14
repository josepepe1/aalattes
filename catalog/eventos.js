export const eventos = [
  {
    id: "participacao-evento",
    secao: "Eventos",
    nome: "Participa\u00e7\u00e3o em evento",
    fonte: "guiado",
    padroes: { pais: "Brasil" },
    campos: [
      { key: "formaParticipacao", label: "Forma de participa\u00e7\u00e3o", tipo: "select", opcoes: ["Convidado", "Participante", "Ouvinte"] },
      { key: "tipoApresentacao", label: "Tipo da apresenta\u00e7\u00e3o/participa\u00e7\u00e3o", tipo: "texto" },
      { key: "evento", label: "Nome do evento", tipo: "texto", obrigatorio: true },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "classificacaoEvento", label: "Classifica\u00e7\u00e3o do evento", tipo: "select", opcoes: ["Internacional", "Nacional", "Regional", "Local"] },
      { key: "natureza", label: "Natureza", tipo: "texto" },
      { key: "cidade", label: "Cidade", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "tituloApresentacao", label: "T\u00edtulo da apresenta\u00e7\u00e3o", tipo: "texto" }
    ],
    copiar: ["formaParticipacao", "tipoApresentacao", "evento", "ano", "classificacaoEvento", "natureza", "cidade", "pais", "url", "tituloApresentacao"]
  },
  {
    id: "organizacao-evento",
    secao: "Eventos",
    nome: "Organiza\u00e7\u00e3o de evento",
    fonte: "guiado",
    padroes: { pais: "Brasil" },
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
