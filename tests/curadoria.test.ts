import { test } from "node:test";
import assert from "node:assert/strict";
import { curar, pontuar, validarPeca, ErroCuradoria } from "../src/curadoria.ts";
import { executarDemo, PECAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = {
  id: "X", title: "Piece X", theme: "ceramics", year: 1900,
  condition: "good", rarity: "rare", provenance: "documented", relevance: 80,
};

test("score is explainable: components sum to the score, bounds hold", () => {
  const { score, components } = pontuar(validarPeca(base));
  const sum = components.relevance + components.rarity + components.condition +
    components.provenance + components.antiquity;
  assert.ok(Math.abs(sum - score) < 0.01);
  assert.equal(components.relevance, 28); // 80% of 35
  assert.equal(components.rarity, 15);
  assert.equal(components.condition, 16);
  assert.equal(components.provenance, 15);
  assert.equal(components.antiquity, 6); // 1900
  const best = pontuar(validarPeca({ ...base, year: 1600, condition: "excellent",
    rarity: "exceptional", relevance: 100 }));
  assert.equal(best.score, 100);
  const worst = pontuar(validarPeca({ ...base, year: 2020, condition: "critical",
    rarity: "common", provenance: "unknown", relevance: 0 }));
  assert.ok(worst.score < 10);
});

test("demo: 10 pieces, capacity 6 respected, critical piece withheld", () => {
  const c = executarDemo();
  assert.equal(c.summary.pieceCount, 10);
  assert.equal(c.summary.referenceDate, "2026-12-17");
  assert.equal(c.summary.capacity, 6);
  assert.equal(c.summary.selectedCount, 6);
  assert.equal(c.summary.selectedCount + c.summary.reserveCount +
    c.summary.withheldCount, 10);
  const cross = c.pieces.find((p) => p.id === "S1")!;
  assert.equal(cross.destination, "withheld"); // critical condition, top relevance or not
  assert.equal(cross.selectionNote, "withheld-critical-condition");
  assert.ok(!c.summary.selectedIds.includes("S1"));
  // ranked best-first with sequential ranks
  for (let i = 1; i < c.pieces.length; i++)
    assert.ok(c.pieces[i - 1].score >= c.pieces[i].score);
  assert.deepEqual(c.pieces.map((p) => p.rank), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test("selection balances themes and periods within capacity", () => {
  const c = executarDemo();
  assert.ok(c.summary.themesSelected.length >= 5,
    `themes on display: ${c.summary.themesSelected}`);
  assert.ok(c.summary.periodsSelected.length >= 3);
  assert.ok(c.summary.balanceIndex >= 70);
  // a new-theme piece can overtake a duplicate-theme higher score
  const dup = curar([
    { ...base, id: "A", theme: "ceramics", relevance: 100 },
    { ...base, id: "B", theme: "ceramics", relevance: 98 },
    { ...base, id: "C", theme: "textiles", relevance: 90 },
  ], { capacity: 2 });
  assert.deepEqual(new Set(dup.summary.selectedIds), new Set(["A", "C"]));
});

test("alerts: conservation, provenance and handling rules fire", () => {
  const c = executarDemo();
  const byPiece = (id: string) => c.pieces.find((p) => p.id === id)!.alerts;
  assert.ok(byPiece("S1").some((a) => a.type === "conservation" && a.severity === "critical"));
  assert.ok(byPiece("S1").some((a) => a.type === "handling" && a.severity === "critical"));
  assert.ok(byPiece("T1").some((a) => a.type === "conservation" && a.severity === "high"));
  assert.ok(byPiece("U1").some((a) => a.type === "provenance" && a.severity === "high"));
  assert.ok(byPiece("D1").some((a) => a.type === "handling")); // exceptional + fragile
  assert.deepEqual(byPiece("P1"), []); // good, documented
  assert.equal(c.alerts[0].severity, "critical");
  assert.ok(c.summary.recommendations.includes("restore-critical-first"));
  assert.ok(c.summary.recommendations.includes("complete-provenance"));
});

test("contextualization is rule-generated from the data", () => {
  const c = executarDemo();
  for (const p of c.pieces) {
    assert.ok(p.context.includes(p.title), p.id);
    assert.ok(p.context.includes(p.theme), p.id);
    assert.ok(p.context.includes(String(p.score)), p.id);
  }
  assert.ok(c.narrative.includes("6 of 10"));
});

test("capacity edge cases: 1 place, capacity above collection size", () => {
  const one = curar(PECAS_DEMO, { capacity: 1 });
  assert.equal(one.summary.selectedCount, 1);
  const all = curar(PECAS_DEMO, { capacity: 50 });
  assert.equal(all.summary.selectedCount, 9); // 10 minus the withheld critical
  assert.equal(all.summary.reserveCount, 0);
  assert.throws(() => curar(PECAS_DEMO, { capacity: 0 }), ErroCuradoria);
});

test("validation rejects bad input; PT/ES aliases and numeric scales accepted", () => {
  assert.throws(() => curar([]), ErroCuradoria);
  assert.throws(() => curar([{ ...base, relevance: 140 }]), /relevance/);
  assert.throws(() => curar([{ ...base, condition: "shiny" }]), /condition/);
  assert.throws(() => curar([{ ...base, rarity: "priceless" }]), /rarity/);
  assert.throws(() => curar([{ ...base, title: "" }]), /title/);
  assert.throws(() => curar([{ ...base, year: undefined, period: undefined }]), /year/);
  assert.throws(() => curar([base, base]), /duplicate/);
  assert.throws(() => curar("nope"), ErroCuradoria);
  const pt = curar([{ id: "PT1", titulo: "Carta da Câmara", tema: "manuscritos",
    ano: 1822, estado: "bom", raridade: "raro", proveniencia: "documentada",
    relevancia: 90 }], { capacity: 1 });
  assert.equal(pt.pieces[0].title, "Carta da Câmara");
  assert.equal(pt.pieces[0].condition, "good");
  const numeric = curar([{ ...base, condition: 30, rarity: 90 }], { capacity: 1 });
  assert.equal(numeric.pieces[0].condition, "fragile");
  assert.equal(numeric.pieces[0].rarity, "exceptional");
  const noProv = curar([{ id: "N1", title: "Found Object", theme: "tools",
    year: 1970, condition: "good", rarity: "common", relevance: 50 }]);
  assert.equal(noProv.pieces[0].provenance, "unknown");
  assert.ok(noProv.alerts.some((a) => a.type === "provenance"));
});

test("accepts {pieces:[...],capacity} wrapper and is deterministic", () => {
  const a = curar({ pieces: PECAS_DEMO, capacity: 6 });
  const b = curar({ pieces: PECAS_DEMO, capacity: 6 });
  assert.deepEqual(a, b);
  assert.deepEqual(a.summary.selectedIds, executarDemo().summary.selectedIds);
});

test("grafico is deterministic SVG with piece ids and destinations", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  for (const p of PECAS_DEMO) assert.ok(svg.includes(p.id));
  assert.ok(svg.includes("withheld"));
});
