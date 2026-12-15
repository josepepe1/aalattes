export const bibliografica = [
  {
    id: "artigo-periodico",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Artigo em peri\u00f3dico",
    fonte: "auto",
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
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] }
    ],
    copiar: ["titulo", "autores", "periodico", "issn", "ano", "volume", "fasciculo", "paginas", "doi", "idioma"]
  },
  {
    id: "livro",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Livro",
    fonte: "auto",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "editora", label: "Editora", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "isbn", label: "ISBN", tipo: "texto" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" },
      { key: "doi", label: "DOI", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] }
    ],
    copiar: ["titulo", "autores", "editora", "ano", "isbn", "paginas", "doi", "idioma"]
  },
  {
    id: "capitulo",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Cap\u00edtulo de livro",
    fonte: "auto",
    campos: [
      { key: "titulo", label: "T\u00edtulo do cap\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "livro", label: "Livro", tipo: "texto" },
      { key: "editora", label: "Editora", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" },
      { key: "isbn", label: "ISBN", tipo: "texto" },
      { key: "doi", label: "DOI", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] }
    ],
    copiar: ["titulo", "autores", "livro", "editora", "ano", "paginas", "isbn", "doi", "idioma"]
  },
  {
    id: "trabalho-anais",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Trabalho em anais de evento",
    fonte: "auto",
    padroes: { natureza: "Completo", paisPublicacao: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "doi", label: "D.O.I", tipo: "texto" },
      { key: "natureza", label: "Natureza", tipo: "select", opcoes: ["Completo", "Resumo", "Resumo Expandido"] },
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "paisPublicacao", label: "Pa\u00eds de publica\u00e7\u00e3o", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "classificacaoEvento", label: "Classifica\u00e7\u00e3o do evento", tipo: "select", opcoes: ["Internacional", "Nacional", "Regional", "Local"] },
      { key: "evento", label: "Nome do evento", tipo: "texto" },
      { key: "cidadeEvento", label: "Cidade do evento", tipo: "texto" },
      { key: "anoEvento", label: "Ano do evento", tipo: "ano" },
      { key: "tituloAnais", label: "T\u00edtulo dos anais do evento", tipo: "texto" },
      { key: "volume", label: "Volume", tipo: "texto" },
      { key: "fasciculo", label: "Fasc\u00edculo", tipo: "texto" },
      { key: "serie", label: "S\u00e9rie", tipo: "texto" },
      { key: "paginaInicial", label: "P\u00e1gina inicial", tipo: "texto" },
      { key: "paginaFinal", label: "P\u00e1gina final", tipo: "texto" },
      { key: "isbnIssn", label: "ISBN/ISSN", tipo: "texto" },
      { key: "nomeEditora", label: "Nome da editora", tipo: "texto" },
      { key: "cidadeEditora", label: "Cidade da editora", tipo: "texto" },
      { key: "autores", label: "Autores", tipo: "texto" }
    ],
    copiar: ["doi", "natureza", "titulo", "ano", "paisPublicacao", "idioma", "meioDivulgacao", "url", "classificacaoEvento", "evento", "cidadeEvento", "anoEvento", "tituloAnais", "volume", "fasciculo", "serie", "paginaInicial", "paginaFinal", "isbnIssn", "nomeEditora", "cidadeEditora", "autores"]
  },
  {
    id: "resumo-anais",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Resumo em anais de evento",
    fonte: "guiado",
    padroes: { natureza: "Resumo", paisPublicacao: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "doi", label: "D.O.I", tipo: "texto" },
      { key: "natureza", label: "Natureza", tipo: "select", opcoes: ["Completo", "Resumo", "Resumo Expandido"] },
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "paisPublicacao", label: "Pa\u00eds de publica\u00e7\u00e3o", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "Home page do trabalho (URL)", tipo: "texto" },
      { key: "classificacaoEvento", label: "Classifica\u00e7\u00e3o do evento", tipo: "select", opcoes: ["Internacional", "Nacional", "Regional", "Local"] },
      { key: "evento", label: "Nome do evento", tipo: "texto" },
      { key: "cidadeEvento", label: "Cidade do evento", tipo: "texto" },
      { key: "anoEvento", label: "Ano do evento", tipo: "ano" },
      { key: "tituloAnais", label: "T\u00edtulo dos anais do evento", tipo: "texto" },
      { key: "volume", label: "Volume", tipo: "texto" },
      { key: "fasciculo", label: "Fasc\u00edculo", tipo: "texto" },
      { key: "serie", label: "S\u00e9rie", tipo: "texto" },
      { key: "paginaInicial", label: "P\u00e1gina inicial", tipo: "texto" },
      { key: "paginaFinal", label: "P\u00e1gina final", tipo: "texto" },
      { key: "isbnIssn", label: "ISBN/ISSN", tipo: "texto" },
      { key: "nomeEditora", label: "Nome da editora", tipo: "texto" },
      { key: "cidadeEditora", label: "Cidade da editora", tipo: "texto" },
      { key: "autores", label: "Autores", tipo: "texto" }
    ],
    copiar: ["doi", "natureza", "titulo", "ano", "paisPublicacao", "idioma", "meioDivulgacao", "url", "classificacaoEvento", "evento", "cidadeEvento", "anoEvento", "tituloAnais", "volume", "fasciculo", "serie", "paginaInicial", "paginaFinal", "isbnIssn", "nomeEditora", "cidadeEditora", "autores"]
  },
  {
    id: "texto-jornal",
    secao: "Produ\u00e7\u00e3o bibliogr\u00e1fica",
    nome: "Texto em jornal ou revista",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "veiculo", label: "Jornal / Revista", tipo: "texto" },
      { key: "data", label: "Data", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "pagina", label: "P\u00e1gina", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "veiculo", "data", "local", "pagina"]
  }
];
