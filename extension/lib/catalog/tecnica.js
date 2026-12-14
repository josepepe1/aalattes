export const tecnica = [
  {
    id: "software",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Software",
    fonte: "auto",
    padroes: { natureza: "Software", pais: "Brasil", idioma: "Portugu\u00eas" },
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "natureza", label: "Natureza", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "pais", label: "Pa\u00eds", tipo: "texto" },
      { key: "idioma", label: "Idioma", tipo: "select", opcoes: ["Portugu\u00eas", "Ingl\u00eas", "Espanhol", "Franc\u00eas", "Alem\u00e3o", "Italiano"] },
      { key: "meioDivulgacao", label: "Meio de divulga\u00e7\u00e3o", tipo: "texto" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "instituicaoPromotora", label: "Institui\u00e7\u00e3o promotora", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "url", label: "URL", tipo: "texto" }
    ],
    copiar: ["titulo", "natureza", "ano", "pais", "idioma", "meioDivulgacao", "finalidade", "instituicaoPromotora", "local", "autores", "url"]
  },
  {
    id: "dataset",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Dataset",
    fonte: "auto",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "versao", label: "Vers\u00e3o", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "editora", label: "Reposit\u00f3rio / Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "url", label: "URL", tipo: "texto" },
      { key: "doi", label: "DOI", tipo: "texto" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" }
    ],
    copiar: ["titulo", "autores", "versao", "ano", "editora", "url", "doi", "descricao"]
  },
  {
    id: "produto",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Produto t\u00e9cnico",
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome do produto", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "disponibilidade", label: "Disponibilidade", tipo: "texto" },
      { key: "url", label: "URL", tipo: "texto" }
    ],
    copiar: ["nome", "autores", "ano", "finalidade", "disponibilidade", "url"]
  },
  {
    id: "processo",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Processo / T\u00e9cnica",
    fonte: "guiado",
    campos: [
      { key: "nome", label: "Nome do processo/t\u00e9cnica", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "finalidade", label: "Finalidade", tipo: "area" },
      { key: "disponibilidade", label: "Disponibilidade", tipo: "texto" }
    ],
    copiar: ["nome", "autores", "ano", "finalidade", "disponibilidade"]
  },
  {
    id: "trabalho-tecnico",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Trabalho t\u00e9cnico",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Autores", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "local", label: "Local", tipo: "texto" },
      { key: "paginas", label: "P\u00e1ginas", tipo: "texto" }
    ],
    copiar: ["titulo", "autores", "ano", "instituicao", "local", "paginas"]
  },
  {
    id: "assessoria",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Assessoria e consultoria",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "Descri\u00e7\u00e3o / T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Respons\u00e1veis", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "finalidade", label: "Finalidade", tipo: "area" }
    ],
    copiar: ["titulo", "autores", "ano", "instituicao", "finalidade"]
  },
  {
    id: "extensao-tecnologica",
    secao: "Produ\u00e7\u00e3o t\u00e9cnica",
    nome: "Extens\u00e3o tecnol\u00f3gica",
    fonte: "guiado",
    campos: [
      { key: "titulo", label: "T\u00edtulo", tipo: "texto", obrigatorio: true },
      { key: "autores", label: "Respons\u00e1veis", tipo: "texto" },
      { key: "ano", label: "Ano", tipo: "ano" },
      { key: "instituicao", label: "Institui\u00e7\u00e3o", tipo: "texto" },
      { key: "descricao", label: "Descri\u00e7\u00e3o", tipo: "area" }
    ],
    copiar: ["titulo", "autores", "ano", "instituicao", "descricao"]
  }
];
