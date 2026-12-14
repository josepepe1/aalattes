import { allTypes } from "./catalog/index.js";
import { caminhos } from "./catalog/caminhos.js";
import { menuReal } from "./catalog/menu_real.js";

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

const typeItems = allTypes.map((t) => ({
  nome: t.nome,
  secao: t.secao,
  fonte: t.fonte,
  caminho: caminhos[t.id] || "",
  campos: (t.campos || []).map((c) => c.label)
}));

const menuItems = menuReal.map((m) => ({
  categoria: m.categoria,
  nome: m.nome,
  url: m.url
}));

function groupBy(list, key) {
  const map = new Map();
  for (const it of list) {
    if (!map.has(it[key])) map.set(it[key], []);
    map.get(it[key]).push(it);
  }
  return map;
}

function render() {
  const q = norm(els.busca.value);
  els.lista.innerHTML = "";

  const types = typeItems.filter((it) => {
    if (!q) return true;
    return norm(it.nome + " " + it.secao + " " + it.caminho + " " + it.campos.join(" ")).includes(q);
  });
  const menus = menuItems.filter((it) => {
    if (!q) return true;
    return norm(it.nome + " " + it.categoria + " " + it.url).includes(q);
  });

  if (!types.length && !menus.length) {
    els.lista.innerHTML = '<div class="item">Nenhum item encontrado.</div>';
    return;
  }

  if (types.length) {
    const h = document.createElement("h2");
    h.className = "guia-titulo";
    h.textContent = "Tipos para preencher / copiar (" + types.length + ")";
    els.lista.appendChild(h);

    for (const [secao, list] of groupBy(types, "secao")) {
      const hs = document.createElement("h3");
      hs.className = "guia-secao";
      hs.textContent = secao;
      els.lista.appendChild(hs);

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

  if (menus.length) {
    const h = document.createElement("h2");
    h.className = "guia-titulo";
    h.textContent = "Menu completo do Lattes (" + menus.length + " itens)";
    els.lista.appendChild(h);

    for (const [cat, list] of groupBy(menus, "categoria")) {
      const hs = document.createElement("h3");
      hs.className = "guia-secao";
      hs.textContent = cat;
      els.lista.appendChild(hs);

      for (const it of list) {
        const div = document.createElement("div");
        div.className = "item";
        div.innerHTML =
          '<div class="item-title">' + escapeHtml(it.nome) + "</div>" +
          '<div class="item-meta">Caminho: <b>' + escapeHtml(it.categoria) + " \u2192 " + escapeHtml(it.nome) + "</b></div>" +
          '<div class="item-url">' + escapeHtml(it.url) + "</div>";
        els.lista.appendChild(div);
      }
    }
  }
}

els.busca.addEventListener("input", render);
render();
