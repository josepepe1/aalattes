import { allTypes } from "./catalog/index.js";
import { caminhos } from "./catalog/caminhos.js";

const els = {
  busca: document.getElementById("busca"),
  lista: document.getElementById("lista")
};

function norm(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const items = allTypes.map((t) => ({
  id: t.id,
  nome: t.nome,
  secao: t.secao,
  fonte: t.fonte,
  caminho: caminhos[t.id] || "",
  campos: (t.campos || []).map((c) => c.label)
}));

function render(filtro) {
  const q = norm(filtro);
  const filtered = items.filter((it) => {
    if (!q) return true;
    const blob = norm(it.nome + " " + it.secao + " " + it.caminho + " " + it.campos.join(" "));
    return blob.includes(q);
  });

  els.lista.innerHTML = "";
  if (!filtered.length) {
    els.lista.innerHTML = '<div class="item">Nenhum item encontrado.</div>';
    return;
  }

  const bySecao = new Map();
  for (const it of filtered) {
    if (!bySecao.has(it.secao)) bySecao.set(it.secao, []);
    bySecao.get(it.secao).push(it);
  }

  for (const [secao, list] of bySecao) {
    const h = document.createElement("h3");
    h.className = "guia-secao";
    h.textContent = secao;
    els.lista.appendChild(h);

    for (const it of list) {
      const div = document.createElement("div");
      div.className = "item";
      const auto = it.fonte === "auto";
      div.innerHTML =
        '<div class="item-head"><div>' +
        '<div class="item-title">' + escapeHtml(it.nome) + "</div>" +
        '<div class="item-meta">' + escapeHtml(it.caminho) + "</div>" +
        "</div>" +
        '<span class="badge ' + (auto ? "ok" : "warn") + '">' +
        (auto ? "autom\u00e1tico (DOI/BibTeX)" : "manual") +
        "</span></div>" +
        '<div class="item-fields">Campos: ' + escapeHtml(it.campos.join(" \u00b7 ")) + "</div>";
      els.lista.appendChild(div);
    }
  }
}

els.busca.addEventListener("input", () => render(els.busca.value));
render("");
