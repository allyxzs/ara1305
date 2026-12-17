# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1305 Cultural Heritage Curator (Curador de
  Patrimônio Cultural), family 13xx Cultura, Memória & Futuro.
- Explainable curation score per piece (relevance 35 + rarity 20 +
  condition 20 + provenance 15 + antiquity 10), capacity-limited
  exhibition selection balancing themes and periods (critical-condition
  pieces withheld), conservation/provenance/handling alerts and short
  rule-generated contextual plaque texts.
- CLI: `demo`, `curate <collection.json> [--capacity N]`, `grafico`,
  `serve`, `--version`. PT/ES field aliases accepted in the input JSON.
- Local API on 127.0.0.1:13050 (`/api/health`, `/api/demo`,
  `POST /api/curate`) and a trilingual museum-showcase page (EN
  default, PT, ES) with a saved language preference.
- Deterministic demo (10 fictional pieces, capacity 6, 2026-12-17)
  and chart.
