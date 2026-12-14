function projeto(id, nome) {
  return {
    id,
    secao: "Projetos",
    nome,
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome do projeto", tipo: "texto", obrigatorio: true },
      { key: "coordenador", label: "Coordenador(a)", tipo: "texto" },
      { key: "integrantes", label: "Integrantes", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "financiador", label: "Financiador", tipo: "texto" },
      { key: "inicio", label: "In\u00edcio", tipo: "texto" },
      { key: "fim", label: "Fim", tipo: "texto" },
      { key: "situacao", label: "Situa\u00e7\u00e3o", tipo: "texto" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" }
    ],
    copiar: ["nome", "coordenador", "integrantes", "instituicao", "financiador", "inicio", "fim", "situacao", "descricao"]
  };
}

export const projetos = [
  projeto("projeto-pesquisa", "Projeto de pesquisa"),
  projeto("projeto-desenvolvimento", "Projeto de desenvolvimento"),
  projeto("projeto-extensao", "Projeto de extens\u00e3o"),
  projeto("projeto-ensino", "Projeto de ensino"),
  projeto("projeto-inovacao", "Projeto de inova\u00e7\u00e3o")
];
