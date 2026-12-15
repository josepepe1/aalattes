export const premios = [
  {
    id: "premio-titulo",
    secao: "Prêmios e títulos",
    nome: "Prêmio ou título",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "Nome do prêmio ou título", tipo: "texto", obrigatorio: true },
      { key: "entidade", label: "Entidade promotora", tipo: "texto" },
      { key: "ano", label: "Ano da premiação ou do título", tipo: "ano" }
    ],
    copiar: ["titulo", "entidade", "ano"]
  }
];
