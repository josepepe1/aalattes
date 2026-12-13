export function buildCopyAll(tipo, valores) {
  return tipo.copiar
    .map((key) => {
      const campo = tipo.campos.find((c) => c.key === key);
      const label = campo ? campo.label : key;
      const valor = valores[key] || "";
      return valor ? `${label}: ${valor}` : null;
    })
    .filter(Boolean)
    .join("\n");
}
