export async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

function flash(btn, texto) {
  const original = btn.textContent;
  btn.textContent = texto;
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 1200);
}

export function renderForm(container, tipo, valores) {
  container.innerHTML = "";
  const state = {};

  for (const campo of tipo.campos) {
    const wrap = document.createElement("div");
    wrap.className = "field";

    const id = `f_${campo.key}`;
    const label = document.createElement("label");
    label.className = "flabel";
    label.htmlFor = id;
    label.textContent = campo.label + (campo.obrigatorio ? " *" : "");

    let input;
    if (campo.tipo === "area") {
      input = document.createElement("textarea");
      input.rows = 2;
    } else if (campo.tipo === "select") {
      input = document.createElement("select");
      const vazio = document.createElement("option");
      vazio.value = "";
      vazio.textContent = "Selecione\u2026";
      input.appendChild(vazio);
      for (const op of campo.opcoes || []) {
        const opt = document.createElement("option");
        opt.value = op;
        opt.textContent = op;
        input.appendChild(opt);
      }
    } else {
      input = document.createElement("input");
      input.type = "text";
    }
    input.id = id;
    input.className = "finput";
    input.value = valores[campo.key] || "";
    if (campo.tipo === "ano") input.inputMode = "numeric";
    state[campo.key] = input;

    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "mini-copy";
    copy.textContent = "Copiar";
    copy.addEventListener("click", async () => {
      await writeClipboard(input.value.trim());
      flash(copy, "Copiado");
    });

    wrap.append(label, input, copy);
    container.appendChild(wrap);
  }

  return {
    getValues() {
      const out = {};
      for (const key of Object.keys(state)) out[key] = state[key].value.trim();
      return out;
    }
  };
}
