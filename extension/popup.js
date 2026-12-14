import { extractDoi } from "./lib/crossref.js";
import { lookupDoi } from "./lib/lookup.js";
import { looksLikeBibtex, parseBibtex, mapBibtex } from "./lib/bibtex.js";
import { getType, listTypes } from "./lib/catalog.js";
import { caminhos } from "./lib/caminhos.js";

const els = {
  entrada: document.getElementById("entrada"),
  tipo: document.getElementById("tipo"),
  gerar: document.getElementById("gerar"),
  msg: document.getElementById("msg"),
  resultado: document.getElementById("resultado"),
  tipoNome: document.getElementById("tipoNome"),
  fonte: document.getElementById("fonte"),
  caminho: document.getElementById("caminho"),
  form: document.getElementById("form"),
  copiarTudo: document.getElementById("copiarTudo"),
  preencher: document.getElementById("preencher")
};

let current = { tipo: null, form: null };

const grupos = new Map();
for (const t of listTypes()) {
  if (!grupos.has(t.secao)) grupos.set(t.secao, []);
  grupos.get(t.secao).push(t);
}
for (const [secao, tipos] of grupos) {
  const og = document.createElement("optgroup");
  og.label = secao;
  for (const t of tipos) {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.nome;
    og.appendChild(opt);
  }
  els.tipo.appendChild(og);
}

function setMsg(texto, kind) {
  els.msg.textContent = texto || "";
  els.msg.className = "msg" + (kind ? " " + kind : "");
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function renderForm(tipo, valores) {
  els.form.innerHTML = "";
  const state = {};
  for (const campo of tipo.campos) {
    const wrap = document.createElement("div");
    wrap.className = "field";

    const label = document.createElement("label");
    label.className = "flabel";
    label.textContent = campo.label;

    let input;
    if (campo.tipo === "select") {
      input = document.createElement("select");
      const vazio = document.createElement("option");
      vazio.value = "";
      vazio.textContent = "Selecione\u2026";
      input.appendChild(vazio);
      for (const op of campo.opcoes || []) {
        const o = document.createElement("option");
        o.value = op;
        o.textContent = op;
        input.appendChild(o);
      }
    } else if (campo.tipo === "area") {
      input = document.createElement("textarea");
      input.rows = 2;
    } else {
      input = document.createElement("input");
      input.type = "text";
    }
    input.value = valores[campo.key] || "";
    state[campo.key] = input;

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "mini-copy";
    copy.textContent = "Copiar";
    copy.addEventListener("click", async () => {
      await writeClipboard(input.value.trim());
      copy.textContent = "Copiado";
      copy.disabled = true;
      setTimeout(() => {
        copy.textContent = "Copiar";
        copy.disabled = false;
      }, 1200);
    });

    wrap.append(label, input, copy);
    els.form.appendChild(wrap);
  }
  return {
    getValues() {
      const out = {};
      for (const key of Object.keys(state)) out[key] = state[key].value.trim();
      return out;
    }
  };
}

function show(tipoId, valores, fonte) {
  const tipo = getType(tipoId);
  if (!tipo) throw new Error("Tipo n\u00e3o suportado no popup: " + tipoId);
  els.tipoNome.textContent = tipo.nome;
  els.fonte.textContent = fonte;
  const caminho = caminhos[tipoId];
  els.caminho.innerHTML = caminho
    ? '<div class="caminho-titulo">Como registrar no Lattes</div>' +
      '<ol>' +
      '<li>Abra no Lattes: <b>' + caminho + '</b></li>' +
      '<li>Clique em <b>Incluir novo</b></li>' +
      '<li>Preencha/copie e clique em <b>Salvar</b></li>' +
      '</ol>'
    : "";
  els.caminho.hidden = !caminho;
  els.resultado.hidden = false;
  current.tipo = tipo;
  current.form = renderForm(tipo, valores || {});
}

function buildCopyAll(tipo, valores) {
  return tipo.copiar
    .map((key) => {
      const campo = tipo.campos.find((c) => c.key === key);
      const valor = valores[key] || "";
      return valor ? `${campo ? campo.label : key}: ${valor}` : null;
    })
    .filter(Boolean)
    .join("\n");
}

function showManual(tipoId) {
  const schema = getType(tipoId);
  show(tipoId, (schema && schema.padroes) || {}, "manual");
}

els.gerar.addEventListener("click", async () => {
  setMsg("");
  const raw = els.entrada.value.trim();
  const tipoManual = els.tipo.value;
  try {
    if (!raw) {
      if (tipoManual) {
        showManual(tipoManual);
        setMsg("Preencha os campos e a p\u00e1gina do Lattes.");
      } else {
        setMsg("Cole um DOI/BibTeX, ou escolha um tipo.", "warn");
      }
      return;
    }
    if (looksLikeBibtex(raw)) {
      const entry = parseBibtex(raw);
      if (!entry) throw new Error("BibTeX inv\u00e1lido.");
      const { tipo, valores } = mapBibtex(entry);
      show(tipo, valores, "BibTeX");
      setMsg("Campos gerados. Revise e preencha.");
      return;
    }
    const doi = extractDoi(raw);
    if (!doi) {
      if (tipoManual) {
        showManual(tipoManual);
        setMsg("Sem DOI reconhecido: preencha os campos.");
      } else {
        setMsg("N\u00e3o encontrei um DOI. Confira o valor.", "warn");
      }
      return;
    }
    els.gerar.disabled = true;
    setMsg("Consultando Crossref e DataCite\u2026");
    const { tipo, valores, fonte } = await lookupDoi(doi);
    show(tipo, valores, fonte);
    setMsg("Campos gerados. Revise e preencha.");
  } catch (err) {
    setMsg(err.message || "Erro inesperado.", "error");
  } finally {
    els.gerar.disabled = false;
  }
});

els.copiarTudo.addEventListener("click", async () => {
  if (!current.tipo || !current.form) return;
  await writeClipboard(buildCopyAll(current.tipo, current.form.getValues()));
  els.copiarTudo.textContent = "Copiado!";
  setTimeout(() => { els.copiarTudo.textContent = "Copiar tudo"; }, 1200);
});

els.preencher.addEventListener("click", async () => {
  if (!current.tipo || !current.form) {
    setMsg("Gere os campos primeiro.", "warn");
    return;
  }
  const valores = current.form.getValues();
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  const tab = tabs && tabs[0];
  if (!tab) {
    setMsg("Nenhuma aba ativa.", "error");
    return;
  }
  try {
    await chrome.tabs.sendMessage(tab.id, {
      type: "AALATTES_FILL",
      tipo: current.tipo.id,
      valores,
      copiar: current.tipo.copiar,
      caminho: caminhos[current.tipo.id] || ""
    });
    setMsg("Enviado. Revise os campos na p\u00e1gina e clique em Salvar.");
  } catch (e) {
    setMsg("Abra a p\u00e1gina do formul\u00e1rio do Lattes e tente de novo.", "error");
  }
});
