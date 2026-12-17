// main.ts — CLI of ARA 1305 Cultural Heritage Curator (Curador de
// Patrimônio Cultural).
//
//   bin/ara1305 demo [--json]
//   bin/ara1305 curate exemplo/acervo.json [--capacity 6] [--json]
//   bin/ara1305 grafico [file.svg]
//   bin/ara1305 serve [--porta 13050]
//   bin/ara1305 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { curar, ErroCuradoria } from "./curadoria.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1305 · Cultural Heritage Curator ${VERSAO}
A museum showcase for your collection — local and private.

Selects and contextualizes cultural-heritage pieces you catalogue:
title, period/year, theme, conservation state, rarity, documented
provenance and relevance become an explainable curation score
(0–100), a capacity-limited exhibition balancing themes and periods,
conservation/provenance alerts and short contextual plaque texts.
It authenticates and appraises nothing: it reasons over your data.

Usage:
  ./bin/ara1305 demo                            offline demo (fictional collection)
  ./bin/ara1305 demo --json                     the same demo as JSON
  ./bin/ara1305 curate exemplo/acervo.json      curate pieces from a JSON file
  ./bin/ara1305 curate file.json --capacity 8   showcase capacity (places)
  ./bin/ara1305 curate file.json --json         full curation as JSON
  ./bin/ara1305 grafico                         print assets/grafico.svg
  ./bin/ara1305 grafico out.svg                 write the chart to out.svg
  ./bin/ara1305 serve                           showcase at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1305 --version                       version
  ./bin/ara1305 help                            this help

Input JSON: an array of pieces, or {"pieces":[...],"capacity":6}.
Each piece: id, title, theme, year and/or period,
condition (excellent|good|fair|fragile|critical or 0–100),
rarity (common|uncommon|rare|exceptional or 0–100),
provenance (documented|partial|unknown) and relevance (0–100).
Portuguese/Spanish field aliases (titulo, tema, ano, estado,
raridade, proveniencia, relevancia) are accepted too.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1305 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "curate" || cmd === "curar" || cmd === "curadoria") {
      const file = rest.find((a) => !a.startsWith("--") &&
        a !== opcao(rest, "--capacity") && a !== opcao(rest, "--capacidade"));
      if (!file) throw new ErroCuradoria("usage: ara1305 curate <collection.json> [--capacity N] [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroCuradoria(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const capRaw = opcao(rest, "--capacity") ?? opcao(rest, "--capacidade");
      const capacity = capRaw === undefined ? undefined : Number(capRaw);
      if (capacity !== undefined && (!Number.isInteger(capacity) || capacity < 1))
        throw new ErroCuradoria("--capacity must be a positive integer");
      const curadoria = curar(parsed, { capacity });
      console.log(rest.includes("--json")
        ? JSON.stringify(curadoria, null, 2)
        : relatorioDemo(curadoria, `curation of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroCuradoria("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
