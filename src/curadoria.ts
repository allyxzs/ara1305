// curadoria.ts — core of ARA 1305 Cultural Heritage Curator.
// Pure, deterministic, offline. Selects and contextualizes pieces from a
// cultural-heritage collection described by the user (title, period/year,
// theme, conservation state, rarity, documented provenance, relevance)
// into an exhibition: explainable curation score, capacity-limited
// selection balancing themes and periods, conservation/provenance alerts
// and short rule-generated contextual texts. It appraises nothing by
// itself: no authentication, no valuation, no official registry — it
// only reasons over the catalogue data it is given.

export type Condicao = "excellent" | "good" | "fair" | "fragile" | "critical";
export type Raridade = "common" | "uncommon" | "rare" | "exceptional";
export type Proveniencia = "documented" | "partial" | "unknown";
export type Severidade = "critical" | "high" | "medium" | "low";
export type TipoAlerta = "conservation" | "provenance" | "handling";
export type Destino = "selected" | "reserve" | "withheld";

export interface PecaEntrada {
  id: string;
  title: string;
  theme: string;
  year?: number;
  period?: string;
  condition: Condicao;
  rarity: Raridade;
  provenance: Proveniencia;
  relevance: number; // 0..100, curatorial relevance declared by the user
}

export interface Componentes {
  relevance: number; // of 35
  rarity: number; // of 20
  condition: number; // of 20
  provenance: number; // of 15
  antiquity: number; // of 10
}

export interface Alerta {
  pieceId: string;
  type: TipoAlerta;
  severity: Severidade;
  detail: string; // stable machine-readable detail code + values
}

export interface PecaCurada {
  id: string;
  title: string;
  theme: string;
  year: number | null;
  period: string;
  periodBucket: string; // e.g. "19c" or the declared period label
  condition: Condicao;
  rarity: Raridade;
  provenance: Proveniencia;
  relevance: number;
  score: number; // 0..100, sum of components
  components: Componentes;
  rank: number; // 1 = highest score
  destination: Destino;
  selectionNote: string; // stable code explaining the destination
  context: string; // short rule-generated contextual text (EN)
  alerts: Alerta[];
}

export interface Resumo {
  referenceDate: string;
  pieceCount: number;
  capacity: number;
  selectedCount: number;
  reserveCount: number;
  withheldCount: number;
  selectedIds: string[];
  themesInCollection: string[];
  themesSelected: string[];
  periodsSelected: string[];
  balanceIndex: number; // 0..100 theme+period coverage of the selection
  meanSelectedScore: number;
  topPieceId: string | null;
  alertCounts: Record<Severidade, number>;
  alertsByType: Record<TipoAlerta, number>;
  recommendations: string[];
}

export interface Curadoria {
  pieces: PecaCurada[]; // ranked by score, best first
  alerts: Alerta[]; // all alerts, most severe first
  narrative: string; // rule-generated exhibition narrative (EN)
  summary: Resumo;
}

export class ErroCuradoria extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;

const CONDICOES: Record<string, Condicao> = {
  excellent: "excellent", excelente: "excellent", otimo: "excellent", "ótimo": "excellent",
  good: "good", bom: "good", boa: "good", bueno: "good", buena: "good",
  fair: "fair", regular: "fair", razoavel: "fair", "razoável": "fair",
  fragile: "fragile", fragil: "fragile", "frágil": "fragile",
  critical: "critical", critico: "critical", "crítico": "critical",
};
const RARIDADES: Record<string, Raridade> = {
  common: "common", comum: "common", "común": "common",
  uncommon: "uncommon", incomum: "uncommon", "poco común": "uncommon",
  rare: "rare", raro: "rare", rara: "rare",
  exceptional: "exceptional", excepcional: "exceptional", unique: "exceptional",
  "único": "exceptional", unico: "exceptional",
};
const PROVENIENCIAS: Record<string, Proveniencia> = {
  documented: "documented", documentada: "documented", documentado: "documented",
  partial: "partial", parcial: "partial",
  unknown: "unknown", desconhecida: "unknown", desconhecido: "unknown",
  desconocida: "unknown", desconocido: "unknown",
};

function texto(p: Record<string, unknown>, campos: string[]): string | undefined {
  for (const c of campos) {
    const v = p[c];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return undefined;
}

export function validarPeca(raw: unknown, indice = 0): PecaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroCuradoria(`piece at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = texto(p, ["id"]) ?? `P${indice + 1}`;
  const title = texto(p, ["title", "titulo", "título", "name", "nome", "nombre"]);
  if (!title) throw new ErroCuradoria(`piece ${id}: field "title" is required`);
  const theme = texto(p, ["theme", "tema", "category", "categoria", "categoría"]);
  if (!theme) throw new ErroCuradoria(`piece ${id}: field "theme" is required`);

  let year: number | undefined;
  const anoRaw = p.year ?? p.ano ?? p["año"];
  if (anoRaw !== undefined) {
    if (typeof anoRaw !== "number" || !Number.isFinite(anoRaw) || !Number.isInteger(anoRaw))
      throw new ErroCuradoria(`piece ${id}: field "year" must be an integer`);
    if (anoRaw < -3000 || anoRaw > 2100)
      throw new ErroCuradoria(`piece ${id}: year must be -3000..2100`);
    year = anoRaw;
  }
  const period = texto(p, ["period", "periodo", "período", "era"]);
  if (year === undefined && !period)
    throw new ErroCuradoria(`piece ${id}: give "year" and/or "period"`);

  const condRaw = p.condition ?? p.estado ?? p.conservacao ?? p["conservação"] ?? p.conservacion;
  let condition: Condicao;
  if (typeof condRaw === "number") {
    if (!Number.isFinite(condRaw) || condRaw < 0 || condRaw > 100)
      throw new ErroCuradoria(`piece ${id}: numeric condition must be 0..100`);
    condition = condRaw >= 85 ? "excellent" : condRaw >= 65 ? "good"
      : condRaw >= 45 ? "fair" : condRaw >= 25 ? "fragile" : "critical";
  } else if (typeof condRaw === "string" && CONDICOES[condRaw.trim().toLowerCase()]) {
    condition = CONDICOES[condRaw.trim().toLowerCase()];
  } else {
    throw new ErroCuradoria(
      `piece ${id}: field "condition" must be excellent|good|fair|fragile|critical (or 0..100)`);
  }

  const rarRaw = p.rarity ?? p.raridade ?? p.rareza;
  let rarity: Raridade;
  if (typeof rarRaw === "number") {
    if (!Number.isFinite(rarRaw) || rarRaw < 0 || rarRaw > 100)
      throw new ErroCuradoria(`piece ${id}: numeric rarity must be 0..100`);
    rarity = rarRaw >= 85 ? "exceptional" : rarRaw >= 60 ? "rare"
      : rarRaw >= 35 ? "uncommon" : "common";
  } else if (typeof rarRaw === "string" && RARIDADES[rarRaw.trim().toLowerCase()]) {
    rarity = RARIDADES[rarRaw.trim().toLowerCase()];
  } else {
    throw new ErroCuradoria(
      `piece ${id}: field "rarity" must be common|uncommon|rare|exceptional (or 0..100)`);
  }

  const provRaw = p.provenance ?? p.proveniencia ?? p["proveniência"] ?? p.procedencia;
  const provDoc = p.provenanceDocumented ?? p.provenienciaDocumentada;
  let provenance: Proveniencia;
  if (typeof provDoc === "boolean") {
    provenance = provDoc ? "documented" : "unknown";
  } else if (typeof provRaw === "string" && PROVENIENCIAS[provRaw.trim().toLowerCase()]) {
    provenance = PROVENIENCIAS[provRaw.trim().toLowerCase()];
  } else if (provRaw === undefined && provDoc === undefined) {
    provenance = "unknown"; // undocumented by default — and flagged as such
  } else {
    throw new ErroCuradoria(
      `piece ${id}: field "provenance" must be documented|partial|unknown`);
  }

  const relRaw = p.relevance ?? p.relevancia ?? p["relevância"] ?? p.relevanciaCuratorial;
  if (typeof relRaw !== "number" || !Number.isFinite(relRaw) || relRaw < 0 || relRaw > 100)
    throw new ErroCuradoria(`piece ${id}: field "relevance" must be a number 0..100`);

  return { id, title, theme, year, period, condition, rarity, provenance, relevance: relRaw };
}

export function periodoDe(p: PecaEntrada): { period: string; bucket: string } {
  if (p.year !== undefined) {
    const century = p.year > 0 ? Math.floor((p.year - 1) / 100) + 1 : Math.floor(p.year / 100);
    const label = p.period ?? (p.year > 0 ? `${century}th century` : `${p.year}`);
    return { period: label, bucket: `${century}c` };
  }
  return { period: p.period as string, bucket: (p.period as string).toLowerCase() };
}

const PONTOS_RARIDADE: Record<Raridade, number> = {
  common: 4, uncommon: 9, rare: 15, exceptional: 20,
};
const PONTOS_CONDICAO: Record<Condicao, number> = {
  excellent: 20, good: 16, fair: 11, fragile: 5, critical: 1,
};
const PONTOS_PROVENIENCIA: Record<Proveniencia, number> = {
  documented: 15, partial: 8, unknown: 0,
};

export function antiquidade(year: number | undefined): number {
  if (year === undefined) return 4; // declared period only: middle value
  if (year <= 1700) return 10;
  if (year <= 1850) return 8;
  if (year <= 1950) return 6;
  if (year <= 2000) return 4;
  return 2;
}

/** Explainable curation score 0..100 = relevance 35 + rarity 20 +
 *  condition 20 + provenance 15 + antiquity 10. */
export function pontuar(p: PecaEntrada): { score: number; components: Componentes } {
  const components: Componentes = {
    relevance: round2((p.relevance / 100) * 35),
    rarity: PONTOS_RARIDADE[p.rarity],
    condition: PONTOS_CONDICAO[p.condition],
    provenance: PONTOS_PROVENIENCIA[p.provenance],
    antiquity: antiquidade(p.year),
  };
  const score = round2(clamp(
    components.relevance + components.rarity + components.condition +
    components.provenance + components.antiquity, 0, 100));
  return { score, components };
}

export function alertasDaPeca(p: PecaEntrada): Alerta[] {
  const out: Alerta[] = [];
  if (p.condition === "critical") {
    out.push({ pieceId: p.id, type: "conservation", severity: "critical",
      detail: `condition=critical action=withhold-from-display-restore-first` });
  } else if (p.condition === "fragile") {
    out.push({ pieceId: p.id, type: "conservation", severity: "high",
      detail: `condition=fragile action=limited-exposure-climate-case` });
  } else if (p.condition === "fair") {
    out.push({ pieceId: p.id, type: "conservation", severity: "medium",
      detail: `condition=fair action=inspect-before-display` });
  }
  if (p.provenance === "unknown") {
    out.push({ pieceId: p.id, type: "provenance", severity: "high",
      detail: `provenance=unknown action=document-chain-of-custody` });
  } else if (p.provenance === "partial") {
    out.push({ pieceId: p.id, type: "provenance", severity: "medium",
      detail: `provenance=partial action=complete-provenance-record` });
  }
  if ((p.rarity === "exceptional" || p.rarity === "rare") &&
      (p.condition === "fragile" || p.condition === "critical")) {
    out.push({ pieceId: p.id, type: "handling", severity: "critical",
      detail: `rarity=${p.rarity} condition=${p.condition} action=specialist-handling-only` });
  }
  return out;
}

/** Short contextual text generated by rules from the catalogue data. */
export function contextualizar(
  p: PecaEntrada, period: string, destination: Destino, score: number,
): string {
  const when = p.year !== undefined ? `${period} (${p.year})` : period;
  const prov = p.provenance === "documented"
    ? "its documented provenance lets the label tell a verifiable story"
    : p.provenance === "partial"
      ? "its partial provenance should be completed before the label makes claims"
      : "its undocumented provenance must be researched before any public claim";
  const cond = p.condition === "excellent" || p.condition === "good"
    ? `in ${p.condition} condition, it can hold a spotlight`
    : p.condition === "fair"
      ? "in fair condition, it asks for a careful mount and inspection"
      : p.condition === "fragile"
        ? "fragile, it belongs in a climate case with limited exposure"
        : "in critical condition, it stays off display until restored";
  const place = destination === "selected"
    ? "Selected for the showcase"
    : destination === "reserve"
      ? "Held in reserve"
      : "Withheld from display";
  return `${place} with a curation score of ${score}/100: “${p.title}” (${when}) ` +
    `represents the ${p.theme} theme as ${/^[aeiou]/.test(p.rarity) ? "an" : "a"} ${p.rarity} piece; ${cond}, and ${prov}.`;
}

const ORDEM_SEV: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };

export interface OpcoesCuradoria {
  capacity?: number;
  referenceDate?: string;
}

export function curar(entradas: unknown, opcoes: OpcoesCuradoria = {}): Curadoria {
  let lista: unknown;
  let capacity = opcoes.capacity;
  if (Array.isArray(entradas)) {
    lista = entradas;
  } else if (entradas !== null && typeof entradas === "object") {
    const o = entradas as Record<string, unknown>;
    lista = o.pieces ?? o.acervo ?? o.items ?? o.pecas ?? o["peças"];
    if (capacity === undefined) {
      const cap = o.capacity ?? o.capacidade ?? o.capacidad;
      if (cap !== undefined) capacity = cap as number;
    }
  }
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroCuradoria('expected a non-empty array of pieces or {"pieces":[...],"capacity":6}');
  if (lista.length > 500) throw new ErroCuradoria("at most 500 pieces per curation");
  if (capacity === undefined) capacity = Math.min(6, lista.length);
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 500)
    throw new ErroCuradoria("capacity must be an integer 1..500");

  const pecas = lista.map((r, i) => validarPeca(r, i));
  const ids = new Set<string>();
  for (const p of pecas) {
    if (ids.has(p.id)) throw new ErroCuradoria(`duplicate piece id: ${p.id}`);
    ids.add(p.id);
  }

  const pontuadas = pecas.map((p) => {
    const { score, components } = pontuar(p);
    const { period, bucket } = periodoDe(p);
    return { p, score, components, period, bucket, alerts: alertasDaPeca(p) };
  }).sort((a, b) => b.score - a.score || a.p.id.localeCompare(b.p.id));

  // Selection: greedy by score adjusted for balance — a piece bringing a
  // new theme (+6) or a new period (+4) can overtake a slightly higher
  // score that would duplicate what the showcase already tells; a third
  // piece of the same theme is penalized (-5 each extra). Pieces in
  // critical condition are withheld regardless of score.
  const destino = new Map<string, { destination: Destino; note: string }>();
  const temasSel = new Map<string, number>();
  const periodosSel = new Set<string>();
  const candidatas = pontuadas.filter((x) => x.p.condition !== "critical");
  for (const x of pontuadas) {
    if (x.p.condition === "critical")
      destino.set(x.p.id, { destination: "withheld", note: "withheld-critical-condition" });
  }
  let vagas = capacity;
  const restantes = [...candidatas];
  while (vagas > 0 && restantes.length > 0) {
    let melhor = 0;
    let melhorValor = -Infinity;
    restantes.forEach((x, i) => {
      const temaNovo = !temasSel.has(x.p.theme);
      const periodoNovo = !periodosSel.has(x.bucket);
      const repeticoes = Math.max(0, (temasSel.get(x.p.theme) ?? 0) - 1);
      const valor = x.score + (temaNovo ? 6 : 0) + (periodoNovo ? 4 : 0) - repeticoes * 5;
      if (valor > melhorValor) { melhorValor = valor; melhor = i; }
    });
    const [escolhida] = restantes.splice(melhor, 1);
    const temaNovo = !temasSel.has(escolhida.p.theme);
    const periodoNovo = !periodosSel.has(escolhida.bucket);
    const note = temaNovo && periodoNovo ? "selected-new-theme-and-period"
      : temaNovo ? "selected-new-theme"
      : periodoNovo ? "selected-new-period"
      : "selected-by-score";
    destino.set(escolhida.p.id, { destination: "selected", note });
    temasSel.set(escolhida.p.theme, (temasSel.get(escolhida.p.theme) ?? 0) + 1);
    periodosSel.add(escolhida.bucket);
    vagas--;
  }
  for (const x of restantes)
    destino.set(x.p.id, { destination: "reserve", note: "reserve-capacity-full" });

  const pieces: PecaCurada[] = pontuadas.map((x, i) => {
    const d = destino.get(x.p.id) as { destination: Destino; note: string };
    return {
      id: x.p.id, title: x.p.title, theme: x.p.theme,
      year: x.p.year ?? null, period: x.period, periodBucket: x.bucket,
      condition: x.p.condition, rarity: x.p.rarity, provenance: x.p.provenance,
      relevance: x.p.relevance, score: x.score, components: x.components,
      rank: i + 1, destination: d.destination, selectionNote: d.note,
      context: contextualizar(x.p, x.period, d.destination, x.score),
      alerts: x.alerts,
    };
  });

  const alerts = pieces.flatMap((p) => p.alerts)
    .sort((a, b) => ORDEM_SEV[a.severity] - ORDEM_SEV[b.severity] ||
      a.pieceId.localeCompare(b.pieceId) || a.type.localeCompare(b.type));
  const selecionadas = pieces.filter((p) => p.destination === "selected");
  const themesInCollection = [...new Set(pieces.map((p) => p.theme))].sort();
  const themesSelected = [...new Set(selecionadas.map((p) => p.theme))].sort();
  const periodsSelected = [...new Set(selecionadas.map((p) => p.periodBucket))].sort();
  const periodsInCollection = new Set(
    pieces.filter((p) => p.destination !== "withheld").map((p) => p.periodBucket)).size;
  const coberturaTema = themesSelected.length /
    Math.max(1, Math.min(capacity, themesInCollection.length));
  const coberturaPeriodo = periodsSelected.length /
    Math.max(1, Math.min(capacity, periodsInCollection));
  const balanceIndex = round2(clamp((coberturaTema * 0.6 + coberturaPeriodo * 0.4) * 100, 0, 100));
  const meanSelectedScore = selecionadas.length
    ? round2(selecionadas.reduce((s, p) => s + p.score, 0) / selecionadas.length) : 0;
  const alertCounts: Record<Severidade, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  const alertsByType: Record<TipoAlerta, number> = { conservation: 0, provenance: 0, handling: 0 };
  for (const a of alerts) { alertCounts[a.severity]++; alertsByType[a.type]++; }

  const recommendations: string[] = [];
  if (alertCounts.critical > 0) recommendations.push("restore-critical-first");
  if (alertsByType.provenance > 0) recommendations.push("complete-provenance");
  if (selecionadas.some((p) => p.condition === "fragile"))
    recommendations.push("climate-case-for-fragile");
  if (balanceIndex < 70) recommendations.push("rebalance-themes-periods");
  if (pieces.some((p) => p.destination === "reserve"))
    recommendations.push("rotate-reserve-pieces");
  if (recommendations.length === 0) recommendations.push("showcase-ready");

  const narrative = selecionadas.length
    ? `The showcase holds ${selecionadas.length} of ${pieces.length} pieces across ` +
      `${themesSelected.length} theme(s) (${themesSelected.join(", ")}) and ` +
      `${periodsSelected.length} period(s), with a balance index of ${balanceIndex}/100 ` +
      `and a mean curation score of ${meanSelectedScore}/100. ` +
      `${pieces.filter((p) => p.destination === "reserve").length} piece(s) wait in reserve` +
      (pieces.some((p) => p.destination === "withheld")
        ? ` and ${pieces.filter((p) => p.destination === "withheld").length} ` +
          `${pieces.filter((p) => p.destination === "withheld").length === 1 ? "stays" : "stay"} withheld for conservation.`
        : ".")
    : "No piece can be displayed yet: conservation comes before exhibition.";

  return {
    pieces, alerts, narrative,
    summary: {
      referenceDate: opcoes.referenceDate ?? "2026-12-17",
      pieceCount: pieces.length,
      capacity,
      selectedCount: selecionadas.length,
      reserveCount: pieces.filter((p) => p.destination === "reserve").length,
      withheldCount: pieces.filter((p) => p.destination === "withheld").length,
      selectedIds: selecionadas.map((p) => p.id),
      themesInCollection, themesSelected, periodsSelected,
      balanceIndex, meanSelectedScore,
      topPieceId: pieces[0]?.id ?? null,
      alertCounts, alertsByType, recommendations,
    },
  };
}
