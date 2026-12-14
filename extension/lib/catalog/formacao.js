function makeFormacao(id, nome) {
  return {
    id,
    secao: "Forma\u00e7\u00e3o",
    nome,
    fonte: "guiado",
    campos: [
      { key: "curso", label: "Curso", tipo: "texto", obrigatorio: true },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "anoInicio", label: "Ano de in\u00edcio", tipo: "ano" },
      { key: "anoFim", label: "Ano de conclus\u00e3o", tipo: "ano" },
      { key: "titulo", label: "T\u00edtulo do trabalho", tipo: "texto" },
      { key: "orientador", label: "Orientador(a)", tipo: "texto" }
    ],
    copiar: ["curso", "instituicao", "anoInicio", "anoFim", "titulo", "orientador"]
  };
}

export const formacao = [
  makeFormacao("formacao-graduacao", "Gradua\u00e7\u00e3o"),
  makeFormacao("formacao-especializacao", "Especializa\u00e7\u00e3o"),
  makeFormacao("formacao-mestrado", "Mestrado"),
  makeFormacao("formacao-doutorado", "Doutorado"),
  makeFormacao("formacao-posdoc", "P\u00f3s-doutorado"),
  makeFormacao("formacao-curso", "Curso de curta dura\u00e7\u00e3o")
];
