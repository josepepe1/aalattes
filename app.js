import { register, get, all } from "./engine/schema.js";
import { allTypes } from "./catalog/index.js";
import { caminhos } from "./catalog/caminhos.js";
import { renderForm, writeClipboard } from "./engine/form.js";
import { buildCopyAll } from "./engine/render.js";
import { extractDoi } from "./sources/crossref.js";
import { lookupDoi } from "./sources/lookup.js";
import { looksLikeBibtex, parseBibtex, mapBibtex } from "./sources/bibtex.js";
import { canGenerate, consume, openPaywall, renderBar } from "./paywall.js";

register(allTypes);
renderBar();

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
  limpar: document.getElementById("limpar")
};

let current = { tipo: null, form: null };

const grupos = new Map();
for (const t of all()) {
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

function show(tipoId, valores, fonte) {
  const tipo = get(tipoId);
  if (!tipo) throw new Error("Tipo desconhecido: " + tipoId);
  els.tipoNome.textContent = tipo.nome;
  els.fonte.textContent = fonte;
  const caminho = caminhos[tipoId];
  els.caminho.innerHTML = caminho
    ? '<div class="caminho-titulo">Como registrar no Lattes</div>' +
      '<ol>' +
      '<li>Abra no Lattes: <b>' + caminho + '</b></li>' +
      '<li>Clique em <b>Incluir novo</b></li>' +
      '<li>Cole os campos abaixo e clique em <b>Salvar</b></li>' +
      '</ol>'
    : "";
  els.caminho.hidden = !caminho;
  els.resultado.hidden = false;
  current.tipo = tipo;
  current.form = renderForm(els.form, tipo, valores || {});
  consume();
}

els.gerar.addEventListener("click", async () => {
  setMsg("");
  if (!canGenerate()) {
    openPaywall();
    return;
  }
  const raw = els.entrada.value.trim();
  const tipoManual = els.tipo.value;

  try {
    if (!raw) {
      if (tipoManual) {
        show(tipoManual, (get(tipoManual) || {}).padroes || {}, "manual");
        setMsg("Preencha os campos e copie.");
      } else {
        setMsg("Cole um DOI, um link ou um BibTeX, ou escolha o tipo.", "warn");
      }
      return;
    }
    if (looksLikeBibtex(raw)) {
      const entry = parseBibtex(raw);
      if (!entry) throw new Error("BibTeX inv\u00e1lido.");
      const { tipo, valores } = mapBibtex(entry);
      show(tipo, valores, "BibTeX");
      setMsg("Campos gerados. Revise e copie.");
      return;
    }
    const doi = extractDoi(raw);
    if (!doi) {
      if (tipoManual) {
        show(tipoManual, (get(tipoManual) || {}).padroes || {}, "manual");
        setMsg("Sem DOI reconhecido: preencha os campos e copie.");
      } else {
        setMsg("N\u00e3o encontrei um DOI. Cole o DOI/BibTeX ou escolha o tipo.", "warn");
      }
      return;
    }
    els.gerar.disabled = true;
    setMsg("Consultando Crossref e DataCite\u2026");
    const { tipo, valores, fonte } = await lookupDoi(doi);
    show(tipo, valores, fonte);
    setMsg("Campos gerados. Revise e copie.");
  } catch (err) {
    setMsg(err.message || "Erro inesperado.", "error");
  } finally {
    els.gerar.disabled = false;
  }
});

els.copiarTudo.addEventListener("click", async () => {
  if (!current.tipo || !current.form) return;
  const texto = buildCopyAll(current.tipo, current.form.getValues());
  await writeClipboard(texto);
  const original = els.copiarTudo.textContent;
  els.copiarTudo.textContent = "Copiado!";
  setTimeout(() => { els.copiarTudo.textContent = original; }, 1200);
});

els.limpar.addEventListener("click", () => {
  els.resultado.hidden = true;
  els.form.innerHTML = "";
  current = { tipo: null, form: null };
  setMsg("");
});

const shareCopy = document.getElementById("share-copy");
if (shareCopy) {
  shareCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("https://lattes.extrac.app.br/?src=copia");
    } catch (e) {}
    shareCopy.textContent = "Link copiado!";
    setTimeout(() => { shareCopy.textContent = "Copiar link"; }, 1500);
  });
}
