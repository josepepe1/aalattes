const NIVEIS = [
  "Aperfei\u00e7oamento",
  "Doutorado",
  "Mestrado",
  "Mestrado Profissional",
  "Especializa\u00e7\u00e3o",
  "Especializa\u00e7\u00e3o - Resid\u00eancia m\u00e9dica",
  "Gradua\u00e7\u00e3o",
  "Ensino Profissional de n\u00edvel t\u00e9cnico",
  "Ensino M\u00e9dio (2\u00ba grau)",
  "Ensino Fundamental (1\u00ba grau)",
  "P\u00f3s-doutorado"
];

function makeFormacao(id, nome, nivelPadrao) {
  return {
    id,
    secao: "Forma\u00e7\u00e3o",
    nome,
    fonte: "guiado",
    padroes: { nivel: nivelPadrao },
    campos: [
      { key: "nivel", label: "N\u00edvel", tipo: "select", opcoes: NIVEIS },
      { key: "tipoCurso", label: "Tipo (normal/sandu\u00edche/co-tutela)", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "curso", label: "Curso", tipo: "texto", obrigatorio: true },
      { key: "statusCurso", label: "Status do curso", tipo: "select", opcoes: ["em andamento", "conclu\u00eddo", "incompleto"] },
      { key: "anoInicio", label: "In\u00edcio (ano)", tipo: "ano" },
      { key: "anoConclusao", label: "Conclus\u00e3o (ano)", tipo: "ano" },
      { key: "obtencaoTitulo", label: "Obten\u00e7\u00e3o do t\u00edtulo (m\u00eas/ano)", tipo: "texto" },
      { key: "bolsa", label: "Com bolsa?", tipo: "select", opcoes: ["Sim", "N\u00e3o"] },
      { key: "agenciaFinanciadora", label: "Ag\u00eancia financiadora", tipo: "texto" },
      { key: "titulo", label: "T\u00edtulo da disserta\u00e7\u00e3o/tese / monografia", tipo: "texto" },
      { key: "orientador", label: "Nome completo do orientador", tipo: "texto" },
      { key: "coorientador", label: "Nome completo do coorientador", tipo: "texto" }
    ],
    copiar: ["nivel", "tipoCurso", "instituicao", "curso", "statusCurso", "anoInicio", "anoConclusao", "obtencaoTitulo", "bolsa", "agenciaFinanciadora", "titulo", "orientador", "coorientador"]
  };
}

export const formacao = [
  makeFormacao("formacao-graduacao", "Gradua\u00e7\u00e3o", "Gradua\u00e7\u00e3o"),
  makeFormacao("formacao-especializacao", "Especializa\u00e7\u00e3o", "Especializa\u00e7\u00e3o"),
  makeFormacao("formacao-residencia", "Especializa\u00e7\u00e3o - Resid\u00eancia m\u00e9dica", "Especializa\u00e7\u00e3o - Resid\u00eancia m\u00e9dica"),
  makeFormacao("formacao-mestrado", "Mestrado", "Mestrado"),
  makeFormacao("formacao-mestrado-prof", "Mestrado Profissional", "Mestrado Profissional"),
  makeFormacao("formacao-doutorado", "Doutorado", "Doutorado"),
  makeFormacao("formacao-posdoc", "P\u00f3s-doutorado", "P\u00f3s-doutorado"),
  makeFormacao("formacao-aperfeicoamento", "Aperfei\u00e7oamento", "Aperfei\u00e7oamento"),
  makeFormacao("formacao-tecnico", "Ensino Profissional de n\u00edvel t\u00e9cnico", "Ensino Profissional de n\u00edvel t\u00e9cnico"),
  makeFormacao("formacao-medio", "Ensino M\u00e9dio (2\u00ba grau)", "Ensino M\u00e9dio (2\u00ba grau)"),
  makeFormacao("formacao-fundamental", "Ensino Fundamental (1\u00ba grau)", "Ensino Fundamental (1\u00ba grau)"),
  {
    id: "formacao-curso",
    secao: "Forma\u00e7\u00e3o",
    nome: "Curso de curta dura\u00e7\u00e3o",
    fonte: "guiado",
    campos: [
      { key: "curso", label: "Curso", tipo: "texto", obrigatorio: true },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "cargaHoraria", label: "Carga hor\u00e1ria", tipo: "texto" }
    ],
    copiar: ["curso", "instituicao", "ano", "cargaHoraria"]
  }
];
