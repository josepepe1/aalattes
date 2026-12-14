import { allTypes } from "./catalog/index.js";

const byId = new Map(allTypes.map((t) => [t.id, t]));

export function getType(id) {
  return byId.get(id) || null;
}

export function listTypes() {
  return allTypes;
}
