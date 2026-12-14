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

export const atuacao = [
  makeAtuacao("vinculo-empregaticio", "Vínculo empregatício"),
  makeAtuacao("professor-visitante", "Professor/pesquisador visitante")
];
