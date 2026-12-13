const registry = new Map();

export function register(types) {
  for (const t of types) {
    if (!t || !t.id || !t.nome || !Array.isArray(t.campos)) {
      throw new Error("Tipo de produ\u00e7\u00e3o inv\u00e1lido: " + (t && t.id));
    }
    registry.set(t.id, t);
  }
}

export function get(id) {
  return registry.get(id);
}

export function all() {
  return [...registry.values()];
}

export function emptyValues(tipo) {
  const valores = {};
  for (const campo of tipo.campos) valores[campo.key] = "";
  return valores;
}
