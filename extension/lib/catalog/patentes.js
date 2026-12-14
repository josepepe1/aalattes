export const patentes = [
  {
    id: "patente",
    secao: "Patentes e registros",
    nome: "Patente",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "inventores", label: "Inventores", tipo: "texto" },
      { key: "numero", label: "N\u00famero", tipo: "texto" },
      { key: "dataDeposito", label: "Data de dep\u00f3sito", tipo: "texto" },
      { key: "dataConcessao", label: "Data de concess\u00e3o", tipo: "texto" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "instituicao", label: "Titular / Institui\u00e7\u00e3o", tipo: "texto" }
    ],
    copiar: ["titulo", "inventores", "numero", "dataDeposito", "dataConcessao", "pais", "instituicao"]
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
