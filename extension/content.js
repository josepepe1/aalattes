(function () {
  const KEYWORDS = {
    titulo: ["titulo"],
    autores: ["autor", "autores", "responsaveis", "responsavel"],
    periodico: ["periodico", "revista"],
    issn: ["issn"],
    isbnIssn: ["isbn/issn", "isbn / issn"],
    ano: ["ano"],
    anoEvento: ["ano do evento"],
    anoInicio: ["ano de inicio", "ano inicio", "inicio"],
    anoFim: ["ano de conclusao", "ano fim", "conclusao"],
    anoTermino: ["ano de termino", "termino"],
    anoConclusao: ["conclusao (ano)", "ano de conclusao", "conclusao"],
    nivel: ["nivel"],
    tipoCurso: ["tipo de doutorado", "tipo de mestrado", "tipo de graduacao", "tipo de especializacao", "tipo"],
    statusCurso: ["status do curso", "status"],
    obtencaoTitulo: ["obtencao do titulo", "obtencao"],
    cargaHoraria: ["carga horaria"],
    volume: ["volume"],
    fasciculo: ["fasciculo", "numero"],
    serie: ["serie"],
    paginas: ["paginas", "pagina"],
    paginaInicial: ["pagina inicial"],
    paginaFinal: ["pagina final"],
    doi: ["doi"],
    idioma: ["idioma"],
    editora: ["editora", "repositorio"],
    nomeEditora: ["nome da editora"],
    cidadeEditora: ["cidade da editora"],
    isbn: ["isbn"],
    livro: ["livro"],
    evento: ["evento", "anais", "congresso"],
    tituloAnais: ["titulo dos anais", "anais do evento"],
    local: ["local"],
    cidade: ["cidade"],
    cidadeEvento: ["cidade do evento"],
    pais: ["pais"],
    paisPublicacao: ["pais de publicacao"],
    classificacaoEvento: ["classificacao do evento", "classificacao"],
    formaParticipacao: ["forma de participacao"],
    tipoApresentacao: ["tipo da apresentacao"],
    tituloApresentacao: ["titulo da apresentacao"],
    nome: ["nome do software", "nome do produto", "nome do processo", "nome da marca", "nome da cultivar", "nome do projeto", "nome"],
    versao: ["versao"],
    plataforma: ["plataforma", "ambiente"],
    disponibilidade: ["disponibilidade"],
    url: ["url", "endereco", "site"],
    descricao: ["descricao"],
    natureza: ["natureza"],
    finalidade: ["finalidade"],
    duracao: ["duracao"],
    numeroPaginas: ["numero de paginas"],
    inventores: ["inventor", "inventores"],
    numero: ["numero do registro", "numero"],
    dataDeposito: ["data de deposito", "deposito"],
    dataConcessao: ["data de concessao", "concessao"],
    titulares: ["titular", "titulares"],
    coordenador: ["coordenador", "coordenadora"],
    integrantes: ["integrante", "integrantes", "equipe"],
    pesquisadores: ["pesquisadores", "pesquisador"],
    instituicoesEnvolvidas: ["instituicoes envolvidas"],
    financiador: ["financiador", "financiamento"],
    instituicaoFinanciadora: ["instituicao financiadora"],
    codigoProjeto: ["codigo do projeto"],
    valorFinanciado: ["valor financiado"],
    agenciaFinanciadora: ["agencia financiadora"],
    bolsa: ["bolsa"],
    instituicaoExecucao: ["instituicao de execucao"],
    orgaoUnidade: ["orgao/unidade", "orgao", "unidade"],
    tematica: ["tematica"],
    objetivosMetas: ["objetivos e metas", "objetivos"],
    inicio: ["inicio"],
    fim: ["fim", "termino"],
    situacao: ["situacao"],
    orientado: ["orientado", "orientanda", "orientando", "orientados"],
    curso: ["curso"],
    orientador: ["orientador", "orientadora"],
    coorientador: ["coorientador"],
    tipoOrientacao: ["tipo de orientacao"],
    candidato: ["candidato", "candidata"],
    papel: ["participacao", "funcao"],
    membros: ["membro", "membros", "banca"],
    participantes: ["participantes", "participante"],
    tipo: ["tipo"],
    instituicao: ["instituicao"],
    vinculo: ["vinculo"],
    funcao: ["funcao"],
    regime: ["regime"],
    entidade: ["entidade"],
    veiculo: ["jornal", "revista", "veiculo"],
    data: ["data"],
    pagina: ["pagina"],
    meioDivulgacao: ["meio de divulgacao", "divulgacao"],
    instituicaoPromotora: ["instituicao promotora", "promotora"],
    categoria: ["categoria"],
    numeroPct: ["numero do deposito pct", "pct"],
    potencialInovacao: ["potencial de inovacao", "potencial"],
    depositantesPessoas: ["depositante/titular pessoas", "depositantes pessoas", "pessoas"],
    depositantesInstituicoes: ["depositante/titular instituicoes", "depositantes instituicoes", "instituicoes"],
    resumo: ["resumo"],
    financiadoras: ["instituicao(oes) financiadora", "instituicoes financiadoras", "financiadora"],
    palavrasChave: ["palavras-chave", "palavra-chave"],
    tipoVinculo: ["tipo do vinculo", "tipo de vinculo"],
    vinculoEmpregaticio: ["possui vinculo empregaticio", "vinculo empregaticio"],
    enquadramento: ["enquadramento funcional", "enquadramento"],
    dedicacaoExclusiva: ["dedicacao exclusiva"],
    inicioMes: ["inicio (mes)", "inicio mes", "mes"],
    inicioAno: ["inicio (ano)", "inicio ano", "ano"],
    atualAnterior: ["atual", "anterior"],
    outrasInformacoes: ["outras informacoes"],
    objetivo: ["objetivo"],
    area: ["area do conhecimento", "area"],
    subarea: ["subarea"],
    especialidade: ["especialidade"],
    agenciaFomento: ["agencia de fomento", "agencia"],
    comite: ["comite"]
  };

  let panel = null;
  let lastPayload = null;

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function labelText(el) {
    let t = "";
    if (el.id) {
      try {
        const lab = document.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]');
        if (lab) t += " " + lab.textContent;
      } catch (e) {}
    }
    const closest = el.closest("label");
    if (closest) t += " " + closest.textContent;
    t += " " + (el.getAttribute("aria-label") || "");
    t += " " + (el.getAttribute("placeholder") || "");
    t += " " + (el.getAttribute("name") || "");
    t += " " + (el.id || "");
    let prev = el.previousElementSibling;
    let steps = 0;
    while (prev && steps < 3) {
      t += " " + prev.textContent;
      prev = prev.previousElementSibling;
      steps++;
    }
    return norm(t);
  }

  function score(text, keywords) {
    let best = 0;
    for (const k of keywords) {
      const n = norm(k);
      if (n && text.indexOf(n) !== -1) best = Math.max(best, n.length);
    }
    return best;
  }

  function fillableControls() {
    return Array.prototype.slice
      .call(document.querySelectorAll("input, textarea, select"))
      .filter(function (el) {
        const type = (el.type || "").toLowerCase();
        const blocked = ["hidden", "submit", "button", "checkbox", "radio", "file", "image", "reset", "range", "color"];
        if (blocked.indexOf(type) !== -1) return false;
        if (el.disabled || el.readOnly) return false;
        if (el.offsetParent === null && el.getClientRects().length === 0) return false;
        return true;
      });
  }

  function setValue(el, val) {
    if (el.tagName === "SELECT") {
      for (const opt of el.options) {
        const o = norm(opt.textContent);
        const v = norm(val);
        if (o.indexOf(v) !== -1 || norm(opt.value) === v) {
          el.value = opt.value;
          break;
        }
      }
    } else {
      el.value = val;
    }
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function fillValues(valores, copiar) {
    const controls = fillableControls();
    const used = new Set();
    const filledKeys = [];
    const missing = [];

    const keys = (copiar || Object.keys(valores || {})).slice().sort(function (a, b) {
      const ka = KEYWORDS[a] || [a];
      const kb = KEYWORDS[b] || [b];
      const la = Math.max.apply(null, ka.map(function (x) { return norm(x).length; }));
      const lb = Math.max.apply(null, kb.map(function (x) { return norm(x).length; }));
      return lb - la;
    });

    for (const key of keys) {
      const val = (valores[key] || "").trim ? (valores[key] || "").trim() : valores[key];
      if (!val) continue;
      const keywords = KEYWORDS[key] || [key];
      let best = null;
      let bestScore = 0;

      for (const el of controls) {
        if (used.has(el)) continue;
        if ((el.value || "").trim()) continue;
        const s = score(labelText(el), keywords);
        if (s > bestScore) {
          bestScore = s;
          best = el;
        }
      }

      if (best) {
        setValue(best, val);
        used.add(best);
        best.style.outline = "2px solid #1f8a63";
        filledKeys.push(key);
      } else {
        missing.push(key);
      }
    }
    return { filled: filledKeys.length, missing: missing };
  }

  function ensurePanel() {
    if (panel && document.body.contains(panel)) return panel;
    panel = document.createElement("div");
    panel.id = "aalattes-panel";
    panel.style.cssText =
      "position:fixed;right:16px;bottom:16px;z-index:2147483647;width:270px;background:#fff;" +
      "border:2px solid #114b3a;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.18);" +
      "font-family:Arial,sans-serif;overflow:hidden";
    panel.innerHTML =
      '<div style="background:#114b3a;color:#fff;padding:8px 12px;font-size:13px;font-weight:bold">AA Lattes</div>' +
      '<div style="padding:10px 12px;font-size:12px;color:#334">' +
      '<div style="color:#567;margin-bottom:8px">Sess\u00e3o do usu\u00e1rio \u00b7 sem senha</div>' +
      '<div id="aal-status">Nenhum campo recebido ainda.</div>' +
      '<div id="aal-caminho" style="margin-top:6px;color:#114b3a;font-size:11px;line-height:1.35"></div>' +
      '<button id="aal-fill" style="margin-top:10px;width:100%;background:#1f8a63;color:#fff;border:0;border-radius:6px;padding:8px;font-weight:bold;cursor:pointer">Preencher tudo</button>' +
      '<div style="margin-top:8px;color:#788;font-size:11px">Preenche apenas campos vazios. Voc\u00ea revisa e salva.</div>' +
      "</div>";
    document.body.appendChild(panel);
    panel.querySelector("#aal-fill").addEventListener("click", function () {
      doFill();
    });
    return panel;
  }

  function setStatus(t) {
    const el = ensurePanel().querySelector("#aal-status");
    if (el) el.textContent = t;
  }

  function doFill() {
    if (!lastPayload) {
      setStatus("Gere os campos no popup primeiro.");
      return;
    }
    const r = fillValues(lastPayload.valores, lastPayload.copiar);
    let txt = "Preenchidos: " + r.filled + ".";
    if (r.missing.length) txt += " Sem campo: " + r.missing.join(", ") + ".";
    else txt += " Revise e clique em Salvar.";
    setStatus(txt);
  }

  chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
    if (msg && msg.type === "AALATTES_FILL") {
      lastPayload = {
        valores: msg.valores || {},
        copiar: msg.copiar || Object.keys(msg.valores || {}),
        caminho: msg.caminho || ""
      };
      ensurePanel();
      const ce = panel.querySelector("#aal-caminho");
      if (ce) {
        ce.textContent = lastPayload.caminho ? "Onde registrar: " + lastPayload.caminho : "";
      }
      doFill();
      sendResponse({ ok: true });
    }
  });
})();
