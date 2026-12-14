export const PIX_CONFIG = {
  preco: 10.0,
  trialLimit: 3,
  chave: "pepearmando00@gmail.com",
  nome: "JOSE ARMANDO ESPINOSA MARTINEZ",
  cidade: "BRASIL"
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

function tlv(id, val) {
  return id + String(val.length).padStart(2, "0") + val;
}

function crc16(str) {
  let crc = 0xffff;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function sanitize(s, max) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function buildPixCode() {
  const chave = String(PIX_CONFIG.chave || "").trim();
  if (!chave || chave.indexOf("SUA_CHAVE") === 0) return "";
  const gui = tlv("00", "br.gov.bcb.pix") + tlv("01", chave);
  const valor = Number(PIX_CONFIG.preco).toFixed(2);
  const nome = sanitize(PIX_CONFIG.nome, 25) || "AA LATTES";
  const cidade = sanitize(PIX_CONFIG.cidade, 15) || "BRASIL";
  const payload =
    tlv("00", "01") +
    tlv("26", gui) +
    tlv("52", "0000") +
    tlv("53", "986") +
    tlv("54", valor) +
    tlv("58", "BR") +
    tlv("59", nome) +
    tlv("60", cidade) +
    tlv("62", tlv("05", "***")) +
    "6304";
  return payload + crc16(payload);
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
  const preco = Number(PIX_CONFIG.preco).toFixed(2).replace(".", ",");
  el.className = "demo-bar" + (r === 0 ? " warn" : "");
  el.innerHTML =
    "Demo gr\u00e1tis: <b>" + r + " de " + PIX_CONFIG.trialLimit + "</b> usos." +
    (r === 0
      ? ' <button id="demo-pay" class="link-btn" type="button">Pagar R$ ' + preco + " via Pix</button>"
      : "");
  const b = el.querySelector("#demo-pay");
  if (b) b.addEventListener("click", openPaywall);
}

export function openPaywall() {
  if (document.getElementById("paywall")) return;
  const code = buildPixCode();
  const preco = Number(PIX_CONFIG.preco).toFixed(2).replace(".", ",");
  const overlay = document.createElement("div");
  overlay.id = "paywall";
  overlay.className = "overlay";
  overlay.innerHTML =
    '<div class="modal">' +
    "<h2>Demo conclu\u00eddo</h2>" +
    "<p>Voc\u00ea usou os " + PIX_CONFIG.trialLimit + " usos gr\u00e1tis. Para continuar, pague <b>R$ " + preco + "</b> via Pix (pagamento \u00fanico, sem mensalidade).</p>" +
    (code
      ? '<label class="lbl" for="pix-code">Pix copia e cola</label>' +
        '<textarea id="pix-code" readonly rows="4">' + code + "</textarea>" +
        '<button id="pix-copy" class="btn" type="button">Copiar c\u00f3digo Pix</button>'
      : '<p class="msg error">Configure a chave Pix em paywall.js.</p>') +
    '<div class="pix-key">Chave Pix: <b>' + String(PIX_CONFIG.chave || "") + "</b></div>" +
    '<button id="pix-paid" class="btn ghost" type="button">J\u00e1 paguei \u2014 liberar</button>' +
    '<button id="pix-close" class="btn ghost" type="button">Fechar</button>' +
    '<p class="tiny">O c\u00f3digo \u00e9 gerado no seu navegador. N\u00e3o processamos nem armazenamos o pagamento.</p>' +
    "</div>";
  document.body.appendChild(overlay);

  const copyBtn = overlay.querySelector("#pix-copy");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(code);
      } catch (e) {
        const ta = overlay.querySelector("#pix-code");
        ta.select();
        document.execCommand("copy");
      }
      copyBtn.textContent = "Copiado!";
      setTimeout(() => { copyBtn.textContent = "Copiar c\u00f3digo Pix"; }, 1200);
    });
  }
  overlay.querySelector("#pix-paid").addEventListener("click", () => {
    try { localStorage.setItem(KEY_UNLOCK, "1"); } catch (e) {}
    overlay.remove();
    renderBar();
  });
  overlay.querySelector("#pix-close").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });
}
