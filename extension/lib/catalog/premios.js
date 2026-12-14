export const premios = [
  {
    id: "premio-titulo",
    secao: "Pr\u00eamios e t\u00edtulos",
    nome: "Pr\u00eamio ou t\u00edtulo",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "Pr\u00eamio / T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "entidade", label: "Entidade", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "tipo", label: "Tipo", tipo: "texto" }
    ],
    copiar: ["titulo", "entidade", "ano", "tipo"]
  }
];
