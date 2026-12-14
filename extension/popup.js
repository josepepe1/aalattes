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

const EXT_API = "https://lattes-api.extrac.app.br";
const EXT_KEY_UNLOCK = "aalattes_ext_unlocked";
const EXT_KEY_USES = "aalattes_ext_uses";
const EXT_KEY_START = "aalattes_ext_start";
const EXT_LIMIT = 3;
const EXT_DAYS = 7;

function extUnlocked() {
  try { return localStorage.getItem(EXT_KEY_UNLOCK) === "1"; } catch (e) { return false; }
}
function extUses() {
  try { return parseInt(localStorage.getItem(EXT_KEY_USES) || "0", 10) || 0; } catch (e) { return 0; }
}
function extStart() {
  try { return parseInt(localStorage.getItem(EXT_KEY_START) || "0", 10) || 0; } catch (e) { return 0; }
}
function extRemaining() {
  return Math.max(0, EXT_LIMIT - extUses());
}
function extExpired() {
  if (extUnlocked()) return false;
  const s = extStart();
  if (!s) return false;
  return Date.now() - s > EXT_DAYS * 24 * 3600 * 1000;
}
function extDaysLeft() {
  const s = extStart();
  if (!s) return EXT_DAYS;
  const ms = EXT_DAYS * 24 * 3600 * 1000 - (Date.now() - s);
  return Math.max(0, Math.ceil(ms / (24 * 3600 * 1000)));
}
function extCanUse() {
  return extUnlocked() || (!extExpired() && extRemaining() > 0);
}
function extConsume() {
  if (extUnlocked()) return;
  try {
    if (!localStorage.getItem(EXT_KEY_START)) localStorage.setItem(EXT_KEY_START, String(Date.now()));
    localStorage.setItem(EXT_KEY_USES, String(extUses() + 1));
  } catch (e) {}
  renderExtDemo();
}
function showActivate(show) {
  const box = document.getElementById("ext-activate");
  if (box) box.hidden = !show;
  if (show) {
    const inp = document.getElementById("ext-code");
    if (inp) inp.focus();
  }
}
function renderExtDemo() {
  const el = document.getElementById("ext-demo");
  if (!el) return;
  if (extUnlocked()) {
    el.className = "ext-demo ok";
    el.textContent = "\u2705 Extens\u00e3o ativada (Pix).";
    showActivate(false);
    return;
  }
  const expired = extExpired();
  const r = extRemaining();
  const blocked = expired || r === 0;
  el.className = "ext-demo" + (blocked ? " warn" : "");
  if (!blocked) {
    el.innerHTML =
      "Demo: <b>" + r + " de " + EXT_LIMIT + "</b> usos \u00b7 expira em " + extDaysLeft() +
      " dia(s). <button id='ext-act-toggle' class='link-btn' type='button'>Ativar</button>";
  } else {
    el.innerHTML =
      (expired ? "Demo expirada (" + EXT_DAYS + " dias)." : "Demo: <b>0 de " + EXT_LIMIT + "</b> usos.") +
      " Pague R$ 10 em lattes.extrac.app.br e ative com o c\u00f3digo. " +
      "<button id='ext-open-web' class='link-btn' type='button'>Abrir site</button> " +
      "<button id='ext-act-toggle' class='link-btn' type='button'>Ativar</button>";
  }
  const toggle = el.querySelector("#ext-act-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const box = document.getElementById("ext-activate");
      showActivate(box ? box.hidden : true);
    });
  }
  const openWeb = el.querySelector("#ext-open-web");
  if (openWeb) {
    openWeb.addEventListener("click", () => {
      chrome.tabs.create({ url: "https://lattes.extrac.app.br" });
    });
  }
}
function initActivation() {
  const btn = document.getElementById("ext-verify");
  const inp = document.getElementById("ext-code");
  const msg = document.getElementById("ext-act-msg");
  if (!btn || !inp || !msg) return;
  btn.addEventListener("click", async () => {
    const code = inp.value.trim();
    msg.className = "msg";
    msg.textContent = "";
    if (!/^[A-Za-z0-9]{6,35}$/.test(code)) {
      msg.className = "msg error";
      msg.textContent = "C\u00f3digo inv\u00e1lido.";
      return;
    }
    btn.disabled = true;
    msg.textContent = "Verificando\u2026";
    try {
      const res = await fetch(EXT_API + "/api/pix/charge/" + encodeURIComponent(code));
      const data = await res.json();
      if (res.ok && data.charge && data.charge.status === "paid") {
        try { localStorage.setItem(EXT_KEY_UNLOCK, "1"); } catch (e) {}
        msg.className = "msg ok";
        msg.textContent = "Extens\u00e3o ativada!";
        renderExtDemo();
      } else {
        msg.className = "msg error";
        msg.textContent = "C\u00f3digo n\u00e3o encontrado ou pagamento n\u00e3o confirmado.";
      }
    } catch (e) {
      msg.className = "msg error";
      msg.textContent = "Falha ao verificar (verifique a conex\u00e3o).";
    } finally {
      btn.disabled = false;
    }
  });
}
renderExtDemo();
initActivation();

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
  extConsume();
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
  if (!extCanUse()) {
    setMsg("Demo da extens\u00e3o encerrada. Ative com o c\u00f3digo do Pix.", "warn");
    showActivate(true);
    return;
  }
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
