const CAMPOS_BASE = [
  { key: "nome", label: "Nome do projeto", tipo: "texto", obrigatorio: true },
  { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" },
  { key: "natureza", label: "Natureza", tipo: "texto" },
  { key: "situacao", label: "Situa\u00e7\u00e3o", tipo: "texto" },
  { key: "anoInicio", label: "Ano in\u00edcio", tipo: "ano" },
  { key: "anoFim", label: "Ano fim", tipo: "ano" },
  { key: "instituicaoExecucao", label: "Institui\u00e7\u00e3o de execu\u00e7\u00e3o", tipo: "texto" },
  { key: "orgaoUnidade", label: "\u00d3rg\u00e3o/Unidade", tipo: "texto" },
  { key: "coordenador", label: "Coordenador", tipo: "texto" },
  { key: "pesquisadores", label: "Pesquisadores / Participantes", tipo: "texto" },
  { key: "instituicoesEnvolvidas", label: "Institui\u00e7\u00f5es envolvidas", tipo: "texto" },
  { key: "financiador", label: "Institui\u00e7\u00e3o de financiamento", tipo: "texto" },
  { key: "codigoProjeto", label: "C\u00f3digo do projeto", tipo: "texto" },
  { key: "valorFinanciado", label: "Valor financiado", tipo: "texto" }
];

function projeto(id, nome, extras) {
  const campos = [...CAMPOS_BASE, ...(extras || [])];
  return {
    id,
    secao: "Projetos",
    nome,
    fonte: "guiado",
    campos,
    copiar: campos.map((c) => c.key)
  };
}

export const projetos = [
  projeto("projeto-pesquisa", "Projeto de pesquisa"),
  projeto("projeto-desenvolvimento", "Projeto de desenvolvimento"),
  projeto("projeto-extensao", "Projeto de extens\u00e3o"),
  projeto("projeto-ensino", "Projeto de ensino", [
    { key: "tematica", label: "Tem\u00e1tica", tipo: "texto" },
    { key: "objetivosMetas", label: "Objetivos e metas", tipo: "area" }
  ]),
  projeto("projeto-inovacao", "Projeto de inova\u00e7\u00e3o")
];
