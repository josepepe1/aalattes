export const PIX_CONFIG = {
  preco: 10.0,
  trialLimit: 3,
  apiBase: "https://lattes-api.extrac.app.br"
};

const KEY_USES = "aalattes_demo_uses";
const KEY_UNLOCK = "aalattes_unlocked";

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
  return isUnlocked() || remaining() > 0;
}

export function consume() {
  if (isUnlocked()) return;
  try { localStorage.setItem(KEY_USES, String(uses() + 1)); } catch (e) {}
  renderBar();
}

function unlock() {
  try { localStorage.setItem(KEY_UNLOCK, "1"); } catch (e) {}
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
    el.textContent = "\u2705 Uso liberado (Pix). Obrigado!";
    return;
  }
  const r = remaining();
  el.className = "demo-bar" + (r === 0 ? " warn" : "");
  el.innerHTML =
    "Demo gr\u00e1tis: <b>" + r + " de " + PIX_CONFIG.trialLimit + "</b> usos." +
    (r === 0
      ? ' <button id="demo-pay" class="link-btn" type="button">Pagar R$ ' + precoStr() + " via Pix</button>"
      : "");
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
        statusEl.className = "msg ok";
        statusEl.textContent = "\u2705 Pagamento confirmado! Uso liberado.";
        unlock();
        setTimeout(() => { overlay.remove(); }, 1200);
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
  overlay.innerHTML =
    '<div class="modal">' +
    "<h2>Demo conclu\u00eddo</h2>" +
    "<p>Voc\u00ea usou os " + PIX_CONFIG.trialLimit + " usos gr\u00e1tis. Para continuar, pague <b>R$ " + precoStr() + "</b> via Pix (pagamento \u00fanico, sem mensalidade).</p>" +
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
