import { bibliografica } from "./bibliografica.js";
import { tecnica } from "./tecnica.js";
import { patentes } from "./patentes.js";
import { projetos } from "./projetos.js";
import { orientacoes } from "./orientacoes.js";
import { bancas } from "./bancas.js";
import { eventos } from "./eventos.js";
import { formacao } from "./formacao.js";
import { atuacao } from "./atuacao.js";
import { premios } from "./premios.js";
import { extras } from "./extras.js";

export const allTypes = [
  ...bibliografica,
  ...tecnica,
  ...patentes,
  ...projetos,
  ...orientacoes,
  ...bancas,
  ...eventos,
  ...formacao,
  ...atuacao,
  ...premios,
  ...extras
];
