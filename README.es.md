# ARA 1305 · Curador de Patrimonio Cultural

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1305 Curador de Patrimonio Cultural](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1305" width="96" align="left">

**Una vitrina de museo para tu colección — cada pieza puntuada,
equilibrada y contextualizada bajo su propio spotlight, calculado
localmente a partir de tu catálogo.**

El ARA 1305 selecciona y contextualiza colecciones de patrimonio
cultural: le entregas piezas con título, período/año, tema, estado de
conservación, rareza, procedencia documentada y relevancia, y devuelve
una puntuación de curaduría explicable (0–100) por pieza, una
exposición de capacidad limitada que equilibra temas y períodos,
alertas de conservación / procedencia / manipulación, un texto corto
de plaqueta contextualizada por pieza y una narrativa de la exposición
con próximos pasos recomendados. Todo funciona en tu máquina: sin
cuenta, sin telemetría, sin red externa, cero dependencias (solo la
biblioteca estándar de Node 22+).

<br clear="left">

![Página de la vitrina con tarjetas-plaqueta en estantes](assets/print.png)

## Qué hace

- **Puntuación de curaduría explicable (0–100)** — relevancia (35 pts),
  rareza (20), estado de conservación (20), procedencia documentada
  (15) y antigüedad (10). Cada componente se muestra, así que el
  ranking se puede discutir, no solo aceptar.
- **Selección de exposición equilibrada** — selección voraz dentro de
  la capacidad de tu vitrina: una pieza que aporta un tema nuevo (+6) o
  un período nuevo (+4) puede superar una puntuación algo mayor que
  duplicaría lo que la vitrina ya cuenta, y una tercera pieza del mismo
  tema se penaliza. Cada pieza lleva una nota que explica por qué está
  en exposición, en reserva o retenida.
- **La conservación va primero** — las piezas en estado crítico quedan
  retenidas fuera de exposición sin importar la puntuación; las piezas
  frágiles se señalan para vitrina climatizada y exposición limitada;
  las piezas raras + frágiles reciben alerta de manipulación
  especializada.
- **Alertas de procedencia** — la procedencia desconocida se señala
  como alta, la parcial como media, con la acción concreta en cada
  alerta.
- **Plaquetas contextualizadas** — un texto corto por pieza generado
  por reglas a partir de sus propios datos de catálogo (tema, período,
  rareza, conservación, procedencia), más una narrativa de la
  exposición y un índice de equilibrio (cobertura de temas + períodos
  de la selección).
- **Página de vitrina trilingüe** — vitrina de museo en dorado viejo
  con tarjetas-plaqueta en estantes bajo spotlights, en inglés (por
  defecto), portugués y español, con selector visible y preferencia
  guardada.

## Ejemplo real (demo determinística)

`./bin/ara1305 demo` hace la curaduría de 10 piezas ficticias en una
vitrina de 6 lugares (fecha de referencia 2026-12-17). Salida real,
resumida:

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

Fíjate en la decisión curatorial: la cruz de plata (S1) es la 3ª en
puntuación, pero queda retenida — la conservación crítica vence a la
relevancia. El gráfico de abajo lo genera el propio agente
(`./bin/ara1305 grafico`), determinístico byte a byte:

![Puntuación de curaduría por pieza de la demo](assets/grafico.svg)

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

```sh
./bin/ara1305 demo                              # colección ficticia de la demo
./bin/ara1305 demo --json                       # la misma demo en JSON
./bin/ara1305 curate exemplo/acervo.json        # curaduría de tu colección
./bin/ara1305 curate mio.json --capacity 8      # 8 lugares en la vitrina
./bin/ara1305 curate mio.json --json            # curaduría completa en JSON
./bin/ara1305 grafico                           # imprime assets/grafico.svg
./bin/ara1305 serve                             # página de la vitrina (abajo)
./bin/ara1305 --version
```

JSON de entrada: un arreglo de piezas, o `{"pieces":[...],"capacity":6}`.
Cada pieza: `id`, `title`, `theme`, `year` y/o `period`, `condition`
(`excellent|good|fair|fragile|critical` o 0–100), `rarity`
(`common|uncommon|rare|exceptional` o 0–100), `provenance`
(`documented|partial|unknown`; omitida = desconocida, y señalada) y
`relevance` (0–100). Los alias en portugués/español (`titulo`, `tema`,
`ano`, `estado`, `raridade`, `proveniencia`, `relevancia`) y valores
(`bom`, `raro`, `documentada`, …) también se aceptan — mira
`exemplo/acervo.json`.

La página de la vitrina funciona en **http://127.0.0.1:13050/** (solo
local). Usa el selector EN/PT/ES de arriba; la elección se guarda en
`localStorage` y el inglés es el idioma por defecto. Pega el JSON de tu
catálogo en el formulario para hacer la curaduría en la página.

## API local

| Ruta | Qué devuelve |
| --- | --- |
| `GET /api/health` | `{"ok":true,"agente":"ara1305","porta":13050}` |
| `GET /api/demo` | la curaduría ficticia determinística en JSON |
| `POST /api/curate` | curaduría de la colección enviada (`{"pieces":[...],"capacity":6}`) |

Una entrada inválida devuelve HTTP 400 con `{"ok":false,"error":"..."}`.

## Pruebas

```sh
make test    # node --test tests/*.test.ts — 17 pruebas
make check   # pruebas + diff byte a byte del grafico + demo + ejemplo
```

La suite cubre la puntuación explicable (los componentes suman el
total), las reglas de capacidad y equilibrio, la regla de la pieza
crítica retenida, las reglas de alerta, la contextualización, la
validación (incluidos los alias PT/ES), el contrato de la API y la
regla trilingüe: los diccionarios EN/PT/ES tienen exactamente el mismo
conjunto de claves, la página servida incrusta los tres con selector y
defecto EN, y los tres READMEs existen y se enlazan entre sí.

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`, no
hay cuenta, telemetría, CDN ni llamada de red externa. Tu catálogo
nunca sale de tu máquina.

## Límites honestos

Este curador solo razona sobre los datos de catálogo que tú
proporcionas. **No** autentica, valora, data ni registra oficialmente
patrimonio, no ve la pieza física, y los textos contextualizados se
generan por reglas a partir de tus campos — son borradores de plaqueta,
no investigación académica. Las decisiones de conservación, procedencia
y exposición pertenecen a conservadores y curadores cualificados y a
los organismos de patrimonio responsables. La colección de la demo es
ficticia.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Mira [LICENSE](LICENSE).

ARA 1305 · Curador de Patrimônio Cultural — familia 13xx Cultura,
Memória & Futuro.
