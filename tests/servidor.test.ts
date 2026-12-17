import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1305", porta: 13050 });
});

test("GET /api/demo returns the fictional curation", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.pieceCount, 10);
  assert.equal(d.summary.selectedCount, 6);
  assert.ok(d.alerts.length > 0);
});

test("POST /api/curate curates user pieces within capacity", async () => {
  const r = await fetch(`${baseUrl}/api/curate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ capacity: 1, pieces: [
      { id: "Z1", title: "Town Charter", theme: "manuscripts", year: 1822,
        condition: "good", rarity: "rare", provenance: "documented", relevance: 90 },
      { id: "Z2", title: "Cracked Vase", theme: "ceramics", year: 1905,
        condition: "critical", rarity: "rare", provenance: "unknown", relevance: 99 },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.deepEqual(d.summary.selectedIds, ["Z1"]); // Z2 withheld despite relevance
  assert.equal(d.pieces.find((p: { id: string }) => p.id === "Z2").destination, "withheld");
});

test("POST /api/curate rejects invalid JSON and invalid pieces", async () => {
  const bad = await fetch(`${baseUrl}/api/curate`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/curate`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ pieces: [{ id: "Z", relevance: 500 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1305"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
