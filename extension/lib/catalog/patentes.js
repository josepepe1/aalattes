export const patentes = [
  {
    id: "patente",
    secao: "Patentes e registros",
    nome: "Patente",
    fonte: "guiado",
    campos: [
      { key: "categoria", label: "Categoria", tipo: "select", opcoes: ["Produto", "Processo", "Produto e Processo", "Outra"] },
      { key: "numero", label: "Número do registro", tipo: "texto", obrigatorio: true },
      { key: "instituicao", label: "Instituição onde foi depositada", tipo: "texto" },
      { key: "pais", label: "País", tipo: "texto" },
      { key: "natureza", label: "Natureza", tipo: "select", opcoes: ["Patente de Invenção", "Patente de Modelo de Utilidade"] },
      { key: "titulo", label: "Título", tipo: "texto", obrigatorio: true },
      { key: "numeroPct", label: "Número do depósito PCT (caso exista)", tipo: "texto" },
      { key: "situacao", label: "Situação do Depósito/Patente (descrição/data)", tipo: "area" },
      { key: "potencialInovacao", label: "Possui potencial de inovação?", tipo: "select", opcoes: ["Sim", "Não"] },
      { key: "depositantesPessoas", label: "Depositante/Titular (Pessoas)", tipo: "texto" },
      { key: "depositantesInstituicoes", label: "Depositante/Titular (Instituições)", tipo: "texto" },
      { key: "inventores", label: "Nome dos inventores", tipo: "texto" },
      { key: "resumo", label: "Resumo", tipo: "area" },
      { key: "url", label: "Home page (URL)", tipo: "texto" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "financiadoras", label: "Instituição(ões) financiadora(s)", tipo: "texto" },
      { key: "palavrasChave", label: "Palavras-chave", tipo: "texto" }
    ],
    copiar: ["categoria", "numero", "instituicao", "pais", "natureza", "titulo", "numeroPct", "situacao", "potencialInovacao", "depositantesPessoas", "depositantesInstituicoes", "inventores", "resumo", "url", "finalidade", "financiadoras", "palavrasChave"]
  },
  {
    id: "registro-software",
    secao: "Patentes e registros",
    nome: "Registro de software",
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome do software", tipo: "texto", obrigatorio: true },
      { key: "titulares", label: "Titulares", tipo: "texto" },
      { key: "numero", label: "N\u00famero do registro", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" }
    ],
    copiar: ["nome", "titulares", "numero", "data", "pais"]
  },
  {
    id: "marca",
    secao: "Patentes e registros",
    nome: "Marca",
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome da marca", tipo: "texto", obrigatorio: true },
      { key: "titulares", label: "Titulares", tipo: "texto" },
      { key: "numero", label: "N\u00famero", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" }
    ],
    copiar: ["nome", "titulares", "numero", "data", "pais"]
  },
  {
    id: "desenho-industrial",
    secao: "Patentes e registros",
    nome: "Desenho industrial",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "numero", label: "N\u00famero", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "numero", "data", "pais"]
  },
  {
    id: "cultivar",
    secao: "Patentes e registros",
    nome: "Cultivar",
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome da cultivar", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "numero", label: "N\u00famero do registro", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" }
    ],
    copiar: ["nome", "autores", "numero", "data", "instituicao"]
  },
  {
    id: "topografia",
    secao: "Patentes e registros",
    nome: "Topografia de circuito integrado",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "numero", label: "N\u00famero", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "numero", "data", "pais"]
  }
];
