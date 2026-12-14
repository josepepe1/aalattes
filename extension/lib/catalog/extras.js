const IDIOMAS = ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"];

function arte(id, nome) {
  return {
    id,
    secao: "Produ\u00e7\u00e3o art\u00edstica/cultural",
    nome,
    fonte: "guiado",
    padroes: { pais: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: IDIOMAS },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" }
    ],
    copiar: ["titulo", "autores", "ano", "pais", "idioma", "meioDivulgacao", "url", "descricao"]
  };
}

export const extras = [
  {
    id: "artigo-aceito",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Artigo aceito para publica\u00e7\u00e3o",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "periodico", label: "Peri\u00f3dico", tipo: "texto" },
      { key: "issn", label: "ISSN", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "volume", label: "Volume", tipo: "texto" },
      { key: "fasciculo", label: "Fasc\u00edculo", tipo: "texto" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" },
      { key: "doi", label: "DOI", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: IDIOMAS }
    ],
    copiar: ["titulo", "autores", "periodico", "issn", "ano", "volume", "fasciculo", "paginas", "doi", "idioma"]
  },
  {
    id: "traducao",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Tradu\u00e7\u00e3o",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: IDIOMAS },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "editora", label: "Editora / Publica\u00e7\u00e3o", tipo: "texto" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" },
      { key: "isbn", label: "ISBN", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "idioma", "ano", "editora", "paginas", "isbn"]
  },
  {
    id: "prefacio-posfacio",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Pref\u00e1cio, posf\u00e1cio",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "livro", label: "Livro", tipo: "texto" },
      { key: "editora", label: "Editora", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" },
      { key: "isbn", label: "ISBN", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "livro", "editora", "ano", "paginas", "isbn"]
  },
  {
    id: "apresentacao-trabalho",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Apresenta\u00e7\u00e3o de trabalho e palestra",
    fonte: "guiado",
    padroes: { pais: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "natureza", label: "Natureza", tipo: "texto" },
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "evento", label: "Evento", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: IDIOMAS },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" }
    ],
    copiar: ["natureza", "titulo", "autores", "evento", "local", "ano", "pais", "idioma", "meioDivulgacao", "url"]
  },
  {
    id: "curso-curta-duracao",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Curso de curta dura\u00e7\u00e3o ministrado",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "cargaHoraria", label: "Carga hor\u00e1ria", tipo: "texto" },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "ano", "instituicao", "local", "cargaHoraria", "meioDivulgacao", "url"]
  },
  {
    id: "material-didatico",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Desenvolvimento de material did\u00e1tico ou instrucional",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "ano", "finalidade", "meioDivulgacao", "url"]
  },
  {
    id: "redes-sociais",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Redes sociais, websites e blogs",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "url", label: "URL", tipo: "texto" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" }
    ],
    copiar: ["titulo", "autores", "ano", "url", "descricao"]
  },
  {
    id: "entrevista-midia",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Entrevistas, mesas redondas, programas e coment\u00e1rios na m\u00eddia",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "veiculo", label: "Ve\u00edculo / Emissora", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "url", label: "URL", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "veiculo", "data", "local", "url"]
  },
  {
    id: "relatorio-pesquisa",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Relat\u00f3rio de pesquisa",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "numeroPaginas", label: "N\u00famero de p\u00e1ginas", tipo: "texto" },
      { key: "disponibilidade", label: "Disponibilidade", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "ano", "instituicao", "finalidade", "numeroPaginas", "disponibilidade"]
  },
  {
    id: "demais-trabalhos",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Demais trabalhos",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" },
      { key: "url", label: "URL", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "ano", "descricao", "url"]
  },
  arte("artes-cenicas", "Artes c\u00eanicas"),
  arte("musica", "M\u00fasica"),
  arte("artes-visuais", "Artes visuais"),
  arte("outra-producao-artistica", "Outra produ\u00e7\u00e3o art\u00edstica/cultural")
];
