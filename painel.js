import { register, get } from "./engine/schema.js";
import { allTypes } from "./catalog/index.js";
import { caminhos } from "./catalog/caminhos.js";
import { renderForm, writeClipboard } from "./engine/form.js";
import { buildCopyAll } from "./engine/render.js";
import { lookupDoi } from "./sources/lookup.js";
import { extractOrcid, fetchWorks } from "./sources/orcid.js";

register(allTypes);

const els = {
  orcid: document.getElementById("orcid"),
  lattesDois: document.getElementById("lattesDois"),
  comparar: document.getElementById("comparar"),
  msg: document.getElementById("msg"),
  resultado: document.getElementById("resultado"),
  resumo: document.getElementById("resumo"),
  gerarTodos: document.getElementById("gerarTodos"),
  lista: document.getElementById("lista")
};

let works = [];
let doisLattes = new Set();
let jobs = [];

function setMsg(texto, kind) {
  els.msg.textContent = texto || "";
  els.msg.className = "msg" + (kind ? " " + kind : "");
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isPending(w) {
  if (!w.doi) return true;
  return !doisLattes.has(w.doi.toLowerCase());
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function badgeFor(w) {
  if (!w.doi) return '<span class="badge warn">sem DOI</span>';
  if (isPending(w)) return '<span class="badge warn">falta no Lattes</span>';
  return '<span class="badge ok">no Lattes</span>';
}

async function generateFor(w, item, btn) {
  if (item.querySelector(".gen")) return;
  const box = document.createElement("div");
  box.className = "gen";
  const status = document.createElement("div");
  status.className = "msg";
  status.textContent = "Consultando Crossref/DataCite\u2026";
  box.appendChild(status);
  item.appendChild(box);
  btn.disabled = true;

  try {
    const { tipo, valores, fonte } = await lookupDoi(w.doi);
    const schema = get(tipo);
    if (!schema) throw new Error("Tipo n\u00e3o suportado: " + tipo);
    status.remove();

    const head = document.createElement("div");
    head.className = "gen-head";
    head.textContent = schema.nome + " \u00b7 " + fonte;
    box.appendChild(head);

    if (caminhos[tipo]) {
      const caminho = document.createElement("div");
      caminho.className = "caminho";
      caminho.innerHTML =
        '<div class="caminho-titulo">Como registrar no Lattes</div>' +
        '<ol>' +
        '<li>Abra no Lattes: <b>' + caminhos[tipo] + '</b></li>' +
        '<li>Clique em <b>Incluir novo</b></li>' +
        '<li>Cole os campos abaixo e clique em <b>Salvar</b></li>' +
        '</ol>';
      box.appendChild(caminho);
    }

    const formEl = document.createElement("div");
    formEl.className = "form";
    box.appendChild(formEl);
    const form = renderForm(formEl, schema, valores);

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn ghost small";
    copy.textContent = "Copiar tudo";
    copy.addEventListener("click", async () => {
      await writeClipboard(buildCopyAll(schema, form.getValues()));
      copy.textContent = "Copiado!";
      setTimeout(() => { copy.textContent = "Copiar tudo"; }, 1200);
    });
    box.appendChild(copy);
  } catch (e) {
    status.textContent = e.message || "Erro ao gerar campos.";
    status.className = "msg error";
    btn.disabled = false;
  }
}

function render() {
  els.resultado.hidden = false;
  els.lista.innerHTML = "";
  jobs = [];
  const pendentes = works.filter(isPending);
  els.resumo.textContent = `${pendentes.length} pendente(s) \u00b7 ${works.length - pendentes.length} j\u00e1 no Lattes`;

  for (const w of works) {
    const item = document.createElement("div");
    item.className = "item";
    const meta = [w.ano, w.journal].filter(Boolean).join(" \u00b7 ");
    item.innerHTML =
      '<div class="item-head"><div>' +
      '<div class="item-title">' + escapeHtml(w.titulo || "(sem t\u00edtulo)") + "</div>" +
      '<div class="item-meta">' + escapeHtml(meta) + "</div>" +
      "</div>" + badgeFor(w) + "</div>";

    if (isPending(w) && w.doi) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn small";
      btn.textContent = "Gerar campos";
      btn.addEventListener("click", () => generateFor(w, item, btn));
      item.appendChild(btn);
      jobs.push({ w, item, btn });
    }
    els.lista.appendChild(item);
  }
}

els.comparar.addEventListener("click", async () => {
  setMsg("");
  const orcid = extractOrcid(els.orcid.value);
  if (!orcid) {
    setMsg("Informe um ORCID iD v\u00e1lido (0000-0000-0000-000X).", "warn");
    return;
  }
  const dois = els.lattesDois.value.match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g) || [];
  doisLattes = new Set(dois.map((d) => d.replace(/[.,;]+$/, "").toLowerCase()));

  els.comparar.disabled = true;
  setMsg("Consultando ORCID\u2026");
  try {
    works = await fetchWorks(orcid);
    render();
    setMsg(`${works.length} trabalho(s) no ORCID.`);
  } catch (e) {
    setMsg(e.message || "Erro ao consultar o ORCID.", "error");
  } finally {
    els.comparar.disabled = false;
  }
});

els.gerarTodos.addEventListener("click", async () => {
  els.gerarTodos.disabled = true;
  for (const job of jobs) {
    if (job.item.querySelector(".gen")) continue;
    await generateFor(job.w, job.item, job.btn);
    await delay(250);
  }
  els.gerarTodos.disabled = false;
});
