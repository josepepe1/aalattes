export const PIX_CONFIG = {
  preco: 10.0,
  trialLimit: 3,
  trialDays: 7,
  apiBase: "https://lattes-api.extrac.app.br"
};

const KEY_USES = "aalattes_demo_uses";
const KEY_UNLOCK = "aalattes_unlocked";
const KEY_START = "aalattes_demo_start";
const KEY_CODE = "aalattes_code";

function activationCode() {
  try { return localStorage.getItem(KEY_CODE) || ""; } catch (e) { return ""; }
}

function startTs() {
  try { return parseInt(localStorage.getItem(KEY_START) || "0", 10) || 0; } catch (e) { return 0; }
}

function ensureStart() {
  try {
    if (!localStorage.getItem(KEY_START)) localStorage.setItem(KEY_START, String(Date.now()));
  } catch (e) {}
}

function trialExpired() {
  if (isUnlocked()) return false;
  const s = startTs();
  if (!s) return false;
  return Date.now() - s > PIX_CONFIG.trialDays * 24 * 3600 * 1000;
}

function daysLeft() {
  const s = startTs();
  if (!s) return PIX_CONFIG.trialDays;
  const ms = PIX_CONFIG.trialDays * 24 * 3600 * 1000 - (Date.now() - s);
  return Math.max(0, Math.ceil(ms / (24 * 3600 * 1000)));
}

export function isUnlocked() {
  try { return localStorage.getItem(KEY_UNLOCK) === "1"; } catch (e) { return false; }
}

export function uses() {
  try { return parseInt(localStorage.getItem(KEY_USES) || "0", 10) || 0; } catch (e) { return 0; }
}

export function remaining() {
  return Math.max(0, PIX_CONFIG.trialLimit - uses());
}

export function canGenerate() {
  return isUnlocked() || (!trialExpired() && remaining() > 0);
}

export function consume() {
  if (isUnlocked()) return;
  ensureStart();
  try { localStorage.setItem(KEY_USES, String(uses() + 1)); } catch (e) {}
  renderBar();
}

function unlock(code) {
  try {
    localStorage.setItem(KEY_UNLOCK, "1");
    if (code) localStorage.setItem(KEY_CODE, code);
  } catch (e) {}
  renderBar();
}

function precoStr() {
  return Number(PIX_CONFIG.preco).toFixed(2).replace(".", ",");
}

export function renderBar() {
  const el = document.getElementById("demo-bar");
  if (!el) return;
  if (isUnlocked()) {
    el.className = "demo-bar ok";
    const code = activationCode();
    el.innerHTML = "\u2705 Uso liberado (Pix)." + (code ? " C\u00f3digo da extens\u00e3o: <b>" + code + "</b>" : "");
    return;
  }
  const r = remaining();
  const expired = trialExpired();
  const blocked = expired || r === 0;
  el.className = "demo-bar" + (blocked ? " warn" : "");
  if (blocked) {
    const motivo = expired
      ? "Demo expirado (prazo de " + PIX_CONFIG.trialDays + " dias)."
      : "Demo gr\u00e1tis: <b>0 de " + PIX_CONFIG.trialLimit + "</b> usos.";
    el.innerHTML =
      motivo +
      ' <button id="demo-pay" class="link-btn" type="button">Pagar R$ ' + precoStr() + " via Pix</button>";
  } else {
    el.innerHTML =
      "Demo gr\u00e1tis: <b>" + r + " de " + PIX_CONFIG.trialLimit + "</b> usos \u00b7 expira em " +
      daysLeft() + " dia(s).";
  }
  const b = el.querySelector("#demo-pay");
  if (b) b.addEventListener("click", openPaywall);
}

async function apiCreate() {
  const res = await fetch(PIX_CONFIG.apiBase + "/api/pix/charge", { method: "POST" });
  const data = await res.json();
  if (!res.ok || !data.charge) {
    throw new Error((data && data.error) || "Falha ao gerar cobran\u00e7a Pix");
  }
  return data.charge;
}

async function apiStatus(id) {
  const res = await fetch(PIX_CONFIG.apiBase + "/api/pix/charge/" + encodeURIComponent(id));
  const data = await res.json();
  if (!res.ok || !data.charge) {
    throw new Error("Falha ao consultar pagamento");
  }
  return data.charge;
}

function showLoading(overlay) {
  const area = overlay.querySelector("#pix-area");
  area.innerHTML = '<p class="msg">Gerando cobran\u00e7a Pix\u2026</p>';
}

function showError(overlay, message) {
  const area = overlay.querySelector("#pix-area");
  area.innerHTML =
    '<p class="msg error">' + message + "</p>" +
    '<button id="pix-retry" class="btn" type="button">Tentar novamente</button>';
  const b = area.querySelector("#pix-retry");
  if (b) b.addEventListener("click", () => start(overlay));
}

let pollTimer = null;
function stopPoll() {
  if (pollTimer) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

function showCharge(overlay, charge) {
  const area = overlay.querySelector("#pix-area");
  const precoEl = overlay.querySelector("#paywall-preco");
  if (precoEl && charge.amountCents) {
    precoEl.textContent = "R$ " + (charge.amountCents / 100).toFixed(2).replace(".", ",");
  }
  const qr = charge.qrCode
    ? '<img class="pix-qr" src="' + charge.qrCode + '" alt="QR Code Pix">'
    : "";
  area.innerHTML =
    qr +
    '<label class="lbl" for="pix-code">Pix copia e cola</label>' +
    '<textarea id="pix-code" readonly rows="4">' + (charge.copyPaste || "") + "</textarea>" +
    '<button id="pix-copy" class="btn" type="button">Copiar c\u00f3digo Pix</button>' +
    '<div id="pix-status" class="msg">Aguardando o pagamento\u2026 (verifica automaticamente)</div>' +
    '<button id="pix-check" class="btn ghost" type="button">J\u00e1 paguei \u2014 verificar agora</button>';

  const copyBtn = area.querySelector("#pix-copy");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(charge.copyPaste || "");
    } catch (e) {
      const ta = area.querySelector("#pix-code");
      ta.select();
      document.execCommand("copy");
    }
    copyBtn.textContent = "Copiado!";
    setTimeout(() => { copyBtn.textContent = "Copiar c\u00f3digo Pix"; }, 1200);
  });

  const statusEl = area.querySelector("#pix-status");
  const check = async () => {
    try {
      const st = await apiStatus(charge.id);
      if (st.status === "paid") {
        stopPoll();
        unlock(charge.id);
        statusEl.className = "msg ok";
        statusEl.textContent = "\u2705 Pagamento confirmado! Uso liberado.";
        const codeBox = document.createElement("div");
        codeBox.className = "pix-key";
        codeBox.innerHTML = "Para ativar a <b>extens\u00e3o</b>, use o c\u00f3digo:<br><b>" + charge.id + "</b>";
        const copyCode = document.createElement("button");
        copyCode.type = "button";
        copyCode.className = "btn ghost";
        copyCode.textContent = "Copiar c\u00f3digo da extens\u00e3o";
        copyCode.addEventListener("click", async () => {
          try { await navigator.clipboard.writeText(charge.id); } catch (e) {}
          copyCode.textContent = "Copiado!";
          setTimeout(() => { copyCode.textContent = "Copiar c\u00f3digo da extens\u00e3o"; }, 1200);
        });
        area.appendChild(codeBox);
        area.appendChild(copyCode);
        return;
      }
      if (st.status === "expired") {
        stopPoll();
        statusEl.className = "msg warn";
        statusEl.textContent = "Cobran\u00e7a expirada. Gere um novo Pix.";
        const again = document.createElement("button");
        again.type = "button";
        again.className = "btn";
        again.textContent = "Gerar novo Pix";
        again.addEventListener("click", () => start(overlay));
        area.appendChild(again);
      }
    } catch (e) {
      statusEl.textContent = "N\u00e3o foi poss\u00edvel verificar agora; tentando de novo\u2026";
    }
  };
  area.querySelector("#pix-check").addEventListener("click", check);
  stopPoll();
  pollTimer = setInterval(check, 4000);
}

async function start(overlay) {
  stopPoll();
  showLoading(overlay);
  try {
    const charge = await apiCreate();
    showCharge(overlay, charge);
  } catch (e) {
    showError(overlay, "N\u00e3o foi poss\u00edvel gerar o Pix agora. Tente novamente em instantes.");
  }
}

export function openPaywall() {
  if (document.getElementById("paywall")) return;
  const overlay = document.createElement("div");
  overlay.id = "paywall";
  overlay.className = "overlay";
  const motivo = trialExpired()
    ? "O prazo de teste de " + PIX_CONFIG.trialDays + " dias terminou."
    : "Voc\u00ea usou os " + PIX_CONFIG.trialLimit + " usos gr\u00e1tis.";
  overlay.innerHTML =
    '<div class="modal">' +
    "<h2>Demo encerrado</h2>" +
    "<p>" + motivo + " Para continuar, pague <b id=\"paywall-preco\">R$ " + precoStr() + "</b> via Pix (pagamento \u00fanico, sem mensalidade).</p>" +
    '<div id="pix-area"></div>' +
    '<button id="pix-close" class="btn ghost" type="button">Fechar</button>' +
    '<p class="tiny">Pagamento processado pelo provedor Ef\u00ed (Pix). O status \u00e9 confirmado no servidor; n\u00e3o armazenamos dados do pagador.</p>' +
    "</div>";
  document.body.appendChild(overlay);
  overlay.querySelector("#pix-close").addEventListener("click", () => {
    stopPoll();
    overlay.remove();
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      stopPoll();
      overlay.remove();
    }
  });
  start(overlay);
}
