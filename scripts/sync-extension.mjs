import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcCatalog = path.join(root, "catalog");
const dstCatalog = path.join(root, "extension", "lib", "catalog");
const check = process.argv.includes("--check");

const changed = [];
if (!fs.existsSync(dstCatalog)) fs.mkdirSync(dstCatalog, { recursive: true });

for (const name of fs.readdirSync(srcCatalog)) {
  if (!name.endsWith(".js")) continue;
  const src = path.join(srcCatalog, name);
  const dst = path.join(dstCatalog, name);
  const srcData = fs.readFileSync(src);
  const same = fs.existsSync(dst) && fs.readFileSync(dst).equals(srcData);
  if (!same) {
    changed.push("catalog/" + name);
    if (!check) fs.writeFileSync(dst, srcData);
  }
}

const caminhoSrcPath = path.join(root, "catalog", "caminhos.js");
const caminhoDstPath = path.join(root, "extension", "lib", "caminhos.js");
const caminhoSrc = fs.readFileSync(caminhoSrcPath);
const sameCaminho = fs.existsSync(caminhoDstPath) && fs.readFileSync(caminhoDstPath).equals(caminhoSrc);
if (!sameCaminho) {
  changed.push("catalog/caminhos.js -> extension/lib/caminhos.js");
  if (!check) fs.writeFileSync(caminhoDstPath, caminhoSrc);
}

if (check) {
  if (changed.length) {
    console.error("Extens\u00e3o desatualizada. Rode: npm run sync-ext");
    for (const c of changed) console.error("  - " + c);
    process.exit(1);
  }
  console.log("Extens\u00e3o sincronizada.");
} else {
  console.log(changed.length ? "Sincronizados: " + changed.join(", ") : "Tudo j\u00e1 sincronizado.");
}
