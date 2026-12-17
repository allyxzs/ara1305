// demo.ts — deterministic offline demo: 10 fictional pieces, fixed date.
import { curar } from "./curadoria.ts";
import type { Curadoria, PecaEntrada } from "./curadoria.ts";

export const DATA_REFERENCIA = "2026-12-17";
export const CAPACIDADE_DEMO = 6;

export const PECAS_DEMO: PecaEntrada[] = [
  { id: "M1", title: "Harbor Customs Ledger", theme: "manuscripts", year: 1784, condition: "good", rarity: "rare", provenance: "documented", relevance: 92 },
  { id: "C1", title: "Blue-Glazed Water Jar", theme: "ceramics", year: 1890, condition: "excellent", rarity: "uncommon", provenance: "documented", relevance: 78 },
  { id: "T1", title: "Festival Banner, Embroidered", theme: "textiles", year: 1925, condition: "fragile", rarity: "rare", provenance: "partial", relevance: 88 },
  { id: "F1", title: "Glass Negative: Market Square", theme: "photography", year: 1912, condition: "fair", rarity: "uncommon", provenance: "documented", relevance: 84 },
  { id: "P1", title: "Portrait of the Founder", theme: "painting", year: 1861, condition: "good", rarity: "exceptional", provenance: "documented", relevance: 95 },
  { id: "W1", title: "Carpenter's Tool Chest", theme: "tools", year: 1948, condition: "good", rarity: "common", provenance: "partial", relevance: 66 },
  { id: "S1", title: "Silver Processional Cross", theme: "metalwork", year: 1695, condition: "critical", rarity: "exceptional", provenance: "documented", relevance: 97 },
  { id: "U1", title: "Street Band Recording Reel", theme: "music", year: 1963, condition: "fair", rarity: "rare", provenance: "unknown", relevance: 81 },
  { id: "C2", title: "Everyday Clay Cooking Pot", theme: "ceramics", year: 1955, condition: "excellent", rarity: "common", provenance: "documented", relevance: 58 },
  { id: "D1", title: "Hand-Drawn Town Map", theme: "manuscripts", year: 1830, condition: "fragile", rarity: "exceptional", provenance: "partial", relevance: 90 },
];

export function executarDemo(): Curadoria {
  return curar(PECAS_DEMO, { capacity: CAPACIDADE_DEMO, referenceDate: DATA_REFERENCIA });
}

export function relatorioDemo(c: Curadoria = executarDemo(), titulo = "demo (fictional collection)"): string {
  const s = c.summary;
  const lines = [
    `ARA 1305 Cultural Heritage Curator — ${titulo} (${s.referenceDate})`,
    `Pieces: ${s.pieceCount} · Showcase capacity: ${s.capacity} · Selected: ${s.selectedCount} · Reserve: ${s.reserveCount} · Withheld: ${s.withheldCount}`,
    `Balance index: ${s.balanceIndex}/100 · Mean selected score: ${s.meanSelectedScore}/100`,
    `Themes on display: ${s.themesSelected.join(", ")} · Periods: ${s.periodsSelected.join(", ")}`,
    "",
    "Pieces by curation score (relevance 35 + rarity 20 + condition 20 + provenance 15 + antiquity 10):",
    ...c.pieces.map((p) =>
      `  ${String(p.rank).padStart(2)}. ${p.id.padEnd(3)} ${p.title.padEnd(34)} score ${String(p.score).padStart(6)}  ` +
      `${p.destination.padEnd(9)} ${p.theme} · ${p.period}${p.year ? ` (${p.year})` : ""}`),
    "",
    "Showcase plaques (contextualized):",
    ...c.pieces.filter((p) => p.destination === "selected").map((p) => `  ${p.id}: ${p.context}`),
    "",
    `Alerts: ${c.alerts.length} (critical ${s.alertCounts.critical}, high ${s.alertCounts.high}, medium ${s.alertCounts.medium})`,
    ...c.alerts.map((al) => `  [${al.severity}] ${al.pieceId} ${al.type} ${al.detail}`),
    "",
    c.narrative,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: catalogue data supplied by you (fictional in the demo) — this",
    "does not authenticate, appraise or register heritage; conservation",
    "and provenance decisions belong to qualified professionals and the",
    "responsible heritage bodies.",
  ];
  return lines.join("\n") + "\n";
}
