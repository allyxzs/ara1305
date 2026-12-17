# ARA 1305 · Curador de Patrimônio Cultural

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1305 Curador de Patrimônio Cultural](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1305" width="96" align="left">

**Uma vitrine de museu para o seu acervo — cada peça pontuada,
equilibrada e contextualizada sob o próprio spotlight, calculado
localmente a partir do seu catálogo.**

O ARA 1305 seleciona e contextualiza acervos de patrimônio cultural:
você entrega peças com título, período/ano, tema, estado de
conservação, raridade, proveniência documentada e relevância, e ele
devolve uma pontuação de curadoria explicável (0–100) por peça, uma
exposição com capacidade limitada que equilibra temas e períodos,
alertas de conservação / proveniência / manuseio, um texto curto de
plaqueta contextualizada por peça e uma narrativa da exposição com
próximos passos recomendados. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página da vitrine com cartões-plaqueta em prateleiras](assets/print.png)

## O que faz

- **Pontuação de curadoria explicável (0–100)** — relevância (35 pts),
  raridade (20), estado de conservação (20), proveniência documentada
  (15) e antiguidade (10). Cada componente aparece, então dá para
  discutir o ranking, não só aceitá-lo.
- **Seleção de exposição equilibrada** — seleção gulosa dentro da
  capacidade da sua vitrine: uma peça que traz um tema novo (+6) ou um
  período novo (+4) pode passar uma pontuação um pouco maior que
  duplicaria o que a vitrine já conta, e uma terceira peça do mesmo
  tema é penalizada. Cada peça carrega uma nota explicando por que
  está em exposição, na reserva ou retida.
- **Conservação vem primeiro** — peças em estado crítico ficam retidas
  fora de exposição independentemente da pontuação; peças frágeis são
  sinalizadas para vitrine climatizada e exposição limitada; peças
  raras + frágeis ganham alerta de manuseio especializado.
- **Alertas de proveniência** — proveniência desconhecida é sinalizada
  como alta, parcial como média, com a ação concreta em cada alerta.
- **Plaquetas contextualizadas** — um texto curto por peça gerado por
  regras a partir dos próprios dados de catálogo (tema, período,
  raridade, conservação, proveniência), mais uma narrativa da
  exposição e um índice de equilíbrio (cobertura de temas + períodos
  da seleção).
- **Página de vitrine trilíngue** — vitrine de museu em dourado velho
  com cartões-plaqueta em prateleiras sob spotlights, em inglês
  (padrão), português e espanhol, com seletor visível e preferência
  salva.

## Exemplo real (demo determinística)

`./bin/ara1305 demo` faz a curadoria de 10 peças fictícias numa vitrine
de 6 lugares (data de referência 2026-12-17). Saída real, resumida:

```text
ARA 1305 Cultural Heritage Curator — demo (fictional collection) (2026-12-17)
Pieces: 10 · Showcase capacity: 6 · Selected: 6 · Reserve: 3 · Withheld: 1
Balance index: 90/100 · Mean selected score: 76.91/100
Themes on display: ceramics, manuscripts, painting, photography, textiles · Periods: 18c, 19c, 20c

   1. P1  Portrait of the Founder            score  90.25  selected  painting · 19th century (1861)
   2. M1  Harbor Customs Ledger              score   86.2  selected  manuscripts · 18th century (1784)
   3. S1  Silver Processional Cross          score  79.95  withheld  metalwork · 17th century (1695)
   4. C1  Blue-Glazed Water Jar              score   77.3  selected  ceramics · 19th century (1890)
   5. D1  Hand-Drawn Town Map                score   72.5  selected  manuscripts · 19th century (1830)
   6. F1  Glass Negative: Market Square      score   70.4  selected  photography · 20th century (1912)
   7. T1  Festival Banner, Embroidered       score   64.8  selected  textiles · 20th century (1925)
   8. C2  Everyday Clay Cooking Pot          score   63.3  reserve   ceramics · 20th century (1955)
   9. U1  Street Band Recording Reel         score  58.35  reserve   music · 20th century (1963)
  10. W1  Carpenter's Tool Chest             score   57.1  reserve   tools · 20th century (1948)

Alerts: 12 (critical 4, high 3, medium 5)
  [critical] S1 conservation condition=critical action=withhold-from-display-restore-first
  [high] U1 provenance provenance=unknown action=document-chain-of-custody
  ...
Recommendations: restore-critical-first, complete-provenance, climate-case-for-fragile, rotate-reserve-pieces
```

Repare na decisão curatorial: a cruz de prata (S1) é a 3ª em pontuação,
mas fica retida — conservação crítica vence relevância. O gráfico
abaixo é gerado pelo próprio agente (`./bin/ara1305 grafico`),
determinístico byte a byte:

![Pontuação de curadoria por peça da demo](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

```sh
./bin/ara1305 demo                              # acervo fictício da demo
./bin/ara1305 demo --json                       # a mesma demo em JSON
./bin/ara1305 curate exemplo/acervo.json        # curadoria do seu acervo
./bin/ara1305 curate meu.json --capacity 8      # 8 lugares na vitrine
./bin/ara1305 curate meu.json --json            # curadoria completa em JSON
./bin/ara1305 grafico                           # imprime assets/grafico.svg
./bin/ara1305 serve                             # página da vitrine (abaixo)
./bin/ara1305 --version
```

JSON de entrada: um array de peças, ou `{"pieces":[...],"capacity":6}`.
Cada peça: `id`, `title`, `theme`, `year` e/ou `period`, `condition`
(`excellent|good|fair|fragile|critical` ou 0–100), `rarity`
(`common|uncommon|rare|exceptional` ou 0–100), `provenance`
(`documented|partial|unknown`; omitida = desconhecida, e sinalizada) e
`relevance` (0–100). Aliases em português/espanhol (`titulo`, `tema`,
`ano`, `estado`, `raridade`, `proveniencia`, `relevancia`) e valores
(`bom`, `raro`, `documentada`, …) também são aceitos — veja
`exemplo/acervo.json`.

A página da vitrine roda em **http://127.0.0.1:13050/** (só local). Use
o seletor EN/PT/ES no topo; a escolha fica salva em `localStorage` e o
inglês é o padrão. Cole o JSON do seu catálogo no formulário para
fazer a curadoria na página.

## API local

| Rota | O que devolve |
| --- | --- |
| `GET /api/health` | `{"ok":true,"agente":"ara1305","porta":13050}` |
| `GET /api/demo` | a curadoria fictícia determinística em JSON |
| `POST /api/curate` | curadoria do acervo enviado (`{"pieces":[...],"capacity":6}`) |

Entrada inválida devolve HTTP 400 com `{"ok":false,"error":"..."}`.

## Testes

```sh
make test    # node --test tests/*.test.ts — 17 testes
make check   # testes + diff byte a byte do grafico + demo + exemplo
```

A suíte cobre a pontuação explicável (componentes somam o total), as
regras de capacidade e equilíbrio, a regra da peça crítica retida, as
regras de alerta, a contextualização, a validação (incluindo aliases
PT/ES), o contrato da API e a regra trilíngue: os dicionários EN/PT/ES
têm exatamente o mesmo conjunto de chaves, a página servida embute os
três com seletor e padrão EN, e os três READMEs existem e se linkam.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, não
há conta, telemetria, CDN nem chamada de rede externa. Seu catálogo
nunca sai da sua máquina.

## Limites honestos

Este curador só raciocina sobre os dados de catálogo que você fornece.
Ele **não** autentica, avalia, data nem registra oficialmente
patrimônio, não enxerga a peça física, e os textos contextualizados são
gerados por regras a partir dos seus campos — são rascunhos de
plaqueta, não pesquisa acadêmica. Decisões de conservação, proveniência
e exposição pertencem a conservadores e curadores qualificados e aos
órgãos de patrimônio responsáveis. O acervo da demo é fictício.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).

ARA 1305 · Curador de Patrimônio Cultural — família 13xx Cultura,
Memória & Futuro.
