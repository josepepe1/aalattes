function makeAtuacao(id, nome) {
  const campos = [
    { key: "instituicao", label: "Nome da Instituição", tipo: "texto", obrigatorio: true },
    { key: "tipoVinculo", label: "Tipo do vínculo", tipo: "texto" },
    { key: "vinculoEmpregaticio", label: "Possui vínculo empregatício", tipo: "select", opcoes: ["Sim", "Não"] },
    { key: "enquadramento", label: "Enquadramento funcional", tipo: "texto" },
    { key: "cargaHoraria", label: "Carga horária semanal", tipo: "texto" },
    { key: "dedicacaoExclusiva", label: "Dedicação exclusiva", tipo: "select", opcoes: ["Sim", "Não"] },
    { key: "inicioMes", label: "Início (mês)", tipo: "texto" },
    { key: "inicioAno", label: "Início (ano)", tipo: "ano" },
    { key: "atualAnterior", label: "Situação do período", tipo: "select", opcoes: ["Atual (não finalizado)", "Anterior (finalizado)"] },
    { key: "outrasInformacoes", label: "Outras informações", tipo: "area" }
  ];
  return {
    id,
    secao: "Atuação",
    nome,
    fonte: "guiado",
    campos,
    copiar: campos.map((c) => c.key)
  };
}

const PERIODO = [
  { key: "inicioMes", label: "Início (mês)", tipo: "texto" },
  { key: "inicioAno", label: "Início (ano)", tipo: "ano" },
  { key: "atualAnterior", label: "Situação do período", tipo: "select", opcoes: ["Atual (não finalizado)", "Anterior (finalizado)"] },
  { key: "outrasInformacoes", label: "Outras informações", tipo: "area" }
];

function makePeriodo(id, nome, head) {
  const campos = [...head, ...PERIODO];
  return {
    id,
    secao: "Atuação",
    nome,
    fonte: "guiado",
    campos,
    copiar: campos.map((c) => c.key)
  };
}

export const atuacao = [
  makeAtuacao("vinculo-empregaticio", "Vínculo empregatício"),
  makeAtuacao("professor-visitante", "Professor/pesquisador visitante"),
  {
    id: "linha-pesquisa",
    secao: "Atuação",
    nome: "Linha de pesquisa",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "Título da linha de pesquisa", tipo: "texto", obrigatorio: true },
      { key: "objetivo", label: "Objetivo", tipo: "area" },
      { key: "instituicao", label: "Instituição", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "participantes", label: "Participantes", tipo: "texto" }
    ],
    copiar: ["titulo", "objetivo", "instituicao", "ano", "participantes"]
  },
  makePeriodo("membro-corpo-editorial", "Membro de corpo editorial", [
    { key: "periodico", label: "Periódico", tipo: "texto", obrigatorio: true }
  ]),
  makePeriodo("membro-comite-assessoramento", "Membro de comitê de assessoramento", [
    { key: "agenciaFomento", label: "Agência de fomento", tipo: "texto", obrigatorio: true },
    { key: "comite", label: "Comitê", tipo: "texto" }
  ]),
  makePeriodo("revisor-periodico", "Revisor de periódico", [
    { key: "periodico", label: "Periódico", tipo: "texto", obrigatorio: true }
  ]),
  makePeriodo("revisor-projeto", "Revisor de projeto de agência de fomento", [
    { key: "agenciaFomento", label: "Agência de fomento", tipo: "texto", obrigatorio: true }
  ]),
  {
    id: "areas-atuacao",
    secao: "Atuação",
    nome: "Áreas de atuação",
    fonte: "guiado",
    campos: [
      { key: "area", label: "Área do conhecimento", tipo: "texto", obrigatorio: true }
    ],
    copiar: ["area"]
  }
];
