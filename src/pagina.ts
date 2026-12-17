// pagina.ts — trilingual museum-showcase page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Cultural Heritage Curator",
    subtitle: "A museum showcase for your collection: explainable curation scores, a balanced exhibition, conservation and provenance alerts, and contextual plaques.",
    vitrine: "Museum showcase · local only",
    showcase: "On display (selected)",
    reserve: "Reserve & withheld",
    summary: "Exhibition summary",
    balance: "Balance index",
    meanScore: "Mean selected score",
    selectedCount: "Pieces on display",
    activeAlerts: "Active alerts",
    alerts: "Conservation & provenance alerts",
    noAlerts: "No alerts for this collection.",
    score: "Curation score",
    theme: "Theme", period: "Period", condition: "Condition",
    rarity: "Rarity", provenance: "Provenance", relevance: "Relevance",
    components: "Score breakdown",
    compRelevance: "relevance /35", compRarity: "rarity /20",
    compCondition: "condition /20", compProvenance: "provenance /15",
    compAntiquity: "antiquity /10",
    themesOnDisplay: "Themes on display",
    periodsOnDisplay: "Periods on display",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo collection",
    curateTitle: "Curate your own collection",
    curateHint: "Paste your catalogue as JSON (pieces with title, theme, year, condition, rarity, provenance, relevance). Nothing leaves this machine.",
    fCapacity: "Showcase capacity (places)",
    fJson: "Collection JSON",
    curate: "Curate collection",
    result: "Result",
    error: "Could not curate. Check the JSON and try again.",
    loading: "Opening the showcase…",
    dest_selected: "On display", dest_reserve: "Reserve", dest_withheld: "Withheld",
    cond_excellent: "Excellent", cond_good: "Good", cond_fair: "Fair",
    cond_fragile: "Fragile", cond_critical: "Critical",
    rar_common: "Common", rar_uncommon: "Uncommon", rar_rare: "Rare", rar_exceptional: "Exceptional",
    prov_documented: "Documented", prov_partial: "Partial", prov_unknown: "Unknown",
    alert_conservation: "Conservation", alert_provenance: "Provenance", alert_handling: "Handling",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    note_selected_new_theme_and_period: "brings a new theme and period",
    note_selected_new_theme: "brings a new theme",
    note_selected_new_period: "brings a new period",
    note_selected_by_score: "selected by score",
    note_reserve_capacity_full: "showcase capacity full",
    note_withheld_critical_condition: "withheld: critical condition",
    rec_restore: "Restore critical pieces before any display.",
    rec_provenance: "Complete the provenance records flagged above.",
    rec_fragile: "Give fragile pieces a climate case and limited exposure.",
    rec_rebalance: "Rebalance themes and periods — coverage is thin.",
    rec_rotate: "Rotate reserve pieces in future hangings.",
    rec_ready: "The showcase is ready.",
    ctxTemplate: "{place} · score {score}/100 — “{title}” ({when}) represents the {theme} theme as a {rarity} piece in {condition} condition; provenance: {provenance}.",
    narrativeTemplate: "The showcase holds {selected} of {total} pieces across {themes} theme(s) and {periods} period(s), balance {balance}/100, mean score {mean}/100. Reserve: {reserve}. Withheld: {withheld}.",
    limits: "Honest limits: this curator only reasons over catalogue data you provide. It does not authenticate, appraise or officially register heritage, and it does not replace conservators, curators or the responsible heritage bodies. The demo collection is fictional.",
    footer: "ARA 1305 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Curador de Patrimônio Cultural",
    subtitle: "Uma vitrine de museu para o seu acervo: pontuação de curadoria explicável, exposição equilibrada, alertas de conservação e proveniência e plaquetas contextualizadas.",
    vitrine: "Vitrine de museu · só local",
    showcase: "Em exposição (selecionadas)",
    reserve: "Reserva e retidas",
    summary: "Resumo da exposição",
    balance: "Índice de equilíbrio",
    meanScore: "Pontuação média das selecionadas",
    selectedCount: "Peças em exposição",
    activeAlerts: "Alertas ativos",
    alerts: "Alertas de conservação e proveniência",
    noAlerts: "Nenhum alerta para este acervo.",
    score: "Pontuação de curadoria",
    theme: "Tema", period: "Período", condition: "Conservação",
    rarity: "Raridade", provenance: "Proveniência", relevance: "Relevância",
    components: "Detalhe da pontuação",
    compRelevance: "relevância /35", compRarity: "raridade /20",
    compCondition: "conservação /20", compProvenance: "proveniência /15",
    compAntiquity: "antiguidade /10",
    themesOnDisplay: "Temas em exposição",
    periodsOnDisplay: "Períodos em exposição",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar acervo da demo",
    curateTitle: "Faça a curadoria do seu acervo",
    curateHint: "Cole seu catálogo em JSON (peças com título, tema, ano, conservação, raridade, proveniência, relevância). Nada sai desta máquina.",
    fCapacity: "Capacidade da vitrine (lugares)",
    fJson: "JSON do acervo",
    curate: "Fazer curadoria",
    result: "Resultado",
    error: "Não foi possível fazer a curadoria. Confira o JSON e tente de novo.",
    loading: "Abrindo a vitrine…",
    dest_selected: "Em exposição", dest_reserve: "Reserva", dest_withheld: "Retida",
    cond_excellent: "Excelente", cond_good: "Boa", cond_fair: "Regular",
    cond_fragile: "Frágil", cond_critical: "Crítica",
    rar_common: "Comum", rar_uncommon: "Incomum", rar_rare: "Rara", rar_exceptional: "Excepcional",
    prov_documented: "Documentada", prov_partial: "Parcial", prov_unknown: "Desconhecida",
    alert_conservation: "Conservação", alert_provenance: "Proveniência", alert_handling: "Manuseio",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    note_selected_new_theme_and_period: "traz tema e período novos",
    note_selected_new_theme: "traz um tema novo",
    note_selected_new_period: "traz um período novo",
    note_selected_by_score: "selecionada pela pontuação",
    note_reserve_capacity_full: "capacidade da vitrine cheia",
    note_withheld_critical_condition: "retida: conservação crítica",
    rec_restore: "Restaure as peças críticas antes de qualquer exposição.",
    rec_provenance: "Complete os registros de proveniência sinalizados acima.",
    rec_fragile: "Dê às peças frágeis vitrine climatizada e exposição limitada.",
    rec_rebalance: "Reequilibre temas e períodos — a cobertura está fina.",
    rec_rotate: "Faça rodízio das peças da reserva em montagens futuras.",
    rec_ready: "A vitrine está pronta.",
    ctxTemplate: "{place} · pontuação {score}/100 — “{title}” ({when}) representa o tema {theme} como peça {rarity} em conservação {condition}; proveniência: {provenance}.",
    narrativeTemplate: "A vitrine guarda {selected} de {total} peças em {themes} tema(s) e {periods} período(s), equilíbrio {balance}/100, pontuação média {mean}/100. Reserva: {reserve}. Retidas: {withheld}.",
    limits: "Limites honestos: este curador só raciocina sobre os dados de catálogo que você fornece. Não autentica, não avalia nem registra oficialmente patrimônio, e não substitui conservadores, curadores nem os órgãos de patrimônio responsáveis. O acervo da demo é fictício.",
    footer: "ARA 1305 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Curador de Patrimonio Cultural",
    subtitle: "Una vitrina de museo para tu colección: puntuación de curaduría explicable, exposición equilibrada, alertas de conservación y procedencia y plaquetas contextualizadas.",
    vitrine: "Vitrina de museo · solo local",
    showcase: "En exposición (seleccionadas)",
    reserve: "Reserva y retenidas",
    summary: "Resumen de la exposición",
    balance: "Índice de equilibrio",
    meanScore: "Puntuación media de las seleccionadas",
    selectedCount: "Piezas en exposición",
    activeAlerts: "Alertas activas",
    alerts: "Alertas de conservación y procedencia",
    noAlerts: "Sin alertas para esta colección.",
    score: "Puntuación de curaduría",
    theme: "Tema", period: "Período", condition: "Conservación",
    rarity: "Rareza", provenance: "Procedencia", relevance: "Relevancia",
    components: "Detalle de la puntuación",
    compRelevance: "relevancia /35", compRarity: "rareza /20",
    compCondition: "conservación /20", compProvenance: "procedencia /15",
    compAntiquity: "antigüedad /10",
    themesOnDisplay: "Temas en exposición",
    periodsOnDisplay: "Períodos en exposición",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar colección de la demo",
    curateTitle: "Haz la curaduría de tu colección",
    curateHint: "Pega tu catálogo en JSON (piezas con título, tema, año, conservación, rareza, procedencia, relevancia). Nada sale de esta máquina.",
    fCapacity: "Capacidad de la vitrina (lugares)",
    fJson: "JSON de la colección",
    curate: "Hacer curaduría",
    result: "Resultado",
    error: "No se pudo hacer la curaduría. Revisa el JSON e inténtalo de nuevo.",
    loading: "Abriendo la vitrina…",
    dest_selected: "En exposición", dest_reserve: "Reserva", dest_withheld: "Retenida",
    cond_excellent: "Excelente", cond_good: "Buena", cond_fair: "Regular",
    cond_fragile: "Frágil", cond_critical: "Crítica",
    rar_common: "Común", rar_uncommon: "Poco común", rar_rare: "Rara", rar_exceptional: "Excepcional",
    prov_documented: "Documentada", prov_partial: "Parcial", prov_unknown: "Desconocida",
    alert_conservation: "Conservación", alert_provenance: "Procedencia", alert_handling: "Manipulación",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    note_selected_new_theme_and_period: "aporta tema y período nuevos",
    note_selected_new_theme: "aporta un tema nuevo",
    note_selected_new_period: "aporta un período nuevo",
    note_selected_by_score: "seleccionada por puntuación",
    note_reserve_capacity_full: "capacidad de la vitrina completa",
    note_withheld_critical_condition: "retenida: conservación crítica",
    rec_restore: "Restaura las piezas críticas antes de cualquier exposición.",
    rec_provenance: "Completa los registros de procedencia señalados arriba.",
    rec_fragile: "Da a las piezas frágiles vitrina climatizada y exposición limitada.",
    rec_rebalance: "Reequilibra temas y períodos: la cobertura es escasa.",
    rec_rotate: "Rota las piezas de reserva en montajes futuros.",
    rec_ready: "La vitrina está lista.",
    ctxTemplate: "{place} · puntuación {score}/100 — “{title}” ({when}) representa el tema {theme} como pieza {rarity} en conservación {condition}; procedencia: {provenance}.",
    narrativeTemplate: "La vitrina guarda {selected} de {total} piezas en {themes} tema(s) y {periods} período(s), equilibrio {balance}/100, puntuación media {mean}/100. Reserva: {reserve}. Retenidas: {withheld}.",
    limits: "Límites honestos: este curador solo razona sobre los datos de catálogo que tú proporcionas. No autentica, no valora ni registra oficialmente patrimonio, y no reemplaza a conservadores, curadores ni a los organismos de patrimonio responsables. La colección de la demo es ficticia.",
    footer: "ARA 1305 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1305 · Cultural Heritage Curator</title>
<style>
:root{--bg:#120d05;--panel:rgba(42,32,14,.72);--panel2:rgba(58,44,18,.55);--line:#5c4718;--gold:#d4a72c;--gold2:#f5d67b;--old:#9c7c2e;--text:#f7ead0;--muted:#b8a678;--red:#f87171;--orange:#fb923c;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(1000px 520px at 50% -12%,rgba(212,167,44,.22) 0,transparent 60%),radial-gradient(700px 420px at -10% 40%,rgba(92,71,24,.35) 0,transparent 55%),var(--bg);color:var(--text);font-family:Georgia,"Times New Roman",serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:18px;align-items:center;min-width:min(100%,340px);flex:1}
.arch{flex:0 0 72px;height:92px;position:relative;border:3px solid var(--gold);border-bottom-width:10px;border-radius:38px 38px 6px 6px;background:linear-gradient(180deg,rgba(245,214,123,.30),rgba(212,167,44,.04) 70%);box-shadow:0 0 28px rgba(212,167,44,.35),inset 0 0 22px rgba(245,214,123,.25)}
.arch:before{content:"";position:absolute;left:50%;top:16px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle,var(--gold2),var(--old));box-shadow:0 0 18px rgba(245,214,123,.8)}
.arch:after{content:"";position:absolute;left:10px;right:10px;bottom:16px;height:6px;border-radius:3px;background:linear-gradient(90deg,var(--old),var(--gold2),var(--old))}
h1{margin:0;font-size:clamp(27px,5vw,42px);letter-spacing:.01em}h1 .n{color:var(--gold)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.5;font-family:system-ui,sans-serif;font-size:15px}
.pill{display:inline-block;margin-top:10px;padding:4px 13px;border:1px solid var(--line);border-radius:999px;color:var(--gold2);font-size:12.5px;background:var(--panel);font-family:system-ui,sans-serif}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px;font-family:system-ui,sans-serif}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:linear-gradient(180deg,var(--gold2),var(--gold));color:#2a1e05}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0;font-family:system-ui,sans-serif}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--gold);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:22px;margin:28px 0 4px;color:var(--gold2)}
.shelf-rule{height:8px;border-radius:4px;background:linear-gradient(90deg,transparent,var(--old) 12%,var(--gold) 50%,var(--old) 88%,transparent);margin:8px 0 16px;box-shadow:0 6px 14px rgba(0,0,0,.5)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:18px;font-family:system-ui,sans-serif}
.plaque{background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-bottom:9px solid #6b5320;border-radius:16px 16px 8px 8px;padding:30px 17px 15px;position:relative;overflow:hidden}
.plaque:before{content:"";position:absolute;inset:0 0 auto 0;height:74px;background:radial-gradient(180px 74px at 50% 0,rgba(245,214,123,.38),transparent 72%)}
.plaque .spot{position:absolute;top:9px;left:50%;width:9px;height:9px;margin-left:-4px;border-radius:50%;background:var(--gold2);box-shadow:0 0 14px 5px rgba(245,214,123,.75)}
.plaque .id{color:var(--gold);font-weight:800;font-size:12px;letter-spacing:.14em}
.plaque .name{font-family:Georgia,serif;font-size:19px;font-weight:700;margin:3px 0 9px;overflow-wrap:anywhere}
.big{font-size:42px;font-weight:850;line-height:1}.big small{font-size:13px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--gold);color:var(--gold2);margin-left:8px;vertical-align:middle}
.meter{height:8px;border-radius:99px;background:#241a08;margin:10px 0 6px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--old),var(--gold2))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:7px;overflow-wrap:anywhere}
.rows b{color:var(--text);float:right}
.ctx{color:var(--text);font-size:13.5px;line-height:1.55;margin-top:10px;border-top:1px dashed var(--line);padding-top:9px}
.note{color:var(--gold2);font-size:12.5px;margin-top:7px}
.reserve-list{display:flex;flex-direction:column;gap:9px;font-family:system-ui,sans-serif}
.rrow{display:flex;flex-wrap:wrap;gap:7px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-radius:13px;padding:11px 15px}
.rrow .sc{color:var(--gold);font-weight:800}
.rrow .mut{color:var(--muted);font-size:13px}
.alerts{display:flex;flex-direction:column;gap:9px;font-family:system-ui,sans-serif}
.alert{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--yellow);border-radius:14px;padding:11px 15px}
.alert.critical{border-left-color:var(--red)}.alert.high{border-left-color:var(--orange)}
.alert .sev{font-weight:800}.alert .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:18px;font-family:system-ui,sans-serif}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin:6px 0 12px}
.chip{border:1px solid var(--gold);color:var(--gold2);border-radius:999px;padding:3px 12px;font-size:13px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
input,textarea{background:#1c1406;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:14px;width:100%;font-family:ui-monospace,monospace}
textarea{min-height:150px;resize:vertical}
.btn{background:linear-gradient(180deg,var(--gold2),var(--gold));color:#2a1e05;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px;font-family:system-ui,sans-serif}
.btn.ghost{background:transparent;color:var(--gold2);border:1px solid var(--old)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.6}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6;font-family:system-ui,sans-serif}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.65}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="arch" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1305</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="vitrine"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="showcase"></h2><div class="shelf-rule"></div>
<div class="grid" id="grid"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="reserve"></h2><div class="shelf-rule"></div>
<div class="reserve-list" id="reserve"></div>

<h2 data-i18n="alerts"></h2><div class="shelf-rule"></div>
<div class="alerts" id="alerts"></div>

<h2 data-i18n="summary"></h2><div class="shelf-rule"></div>
<div class="panel" id="summary"></div>

<h2 data-i18n="curateTitle"></h2><div class="shelf-rule"></div>
<div class="panel">
  <p class="muted" data-i18n="curateHint"></p>
  <form id="form">
    <label><span data-i18n="fCapacity"></span><input id="f-capacity" type="number" min="1" step="1" value="2"></label>
    <label><span data-i18n="fJson"></span><textarea id="f-json" spellcheck="false">{"pieces":[
 {"id":"A1","title":"Town Charter","theme":"manuscripts","year":1822,"condition":"good","rarity":"rare","provenance":"documented","relevance":90},
 {"id":"A2","title":"Market Day Photograph","theme":"photography","year":1935,"condition":"fragile","rarity":"uncommon","provenance":"partial","relevance":76},
 {"id":"A3","title":"Guild Banner","theme":"textiles","year":1901,"condition":"fair","rarity":"rare","provenance":"unknown","relevance":84}
]}</textarea></label>
    <button class="btn" type="submit" data-i18n="curate"></button>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1305-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"restore-critical-first":"rec_restore","complete-provenance":"rec_provenance","climate-case-for-fragile":"rec_fragile","rebalance-themes-periods":"rec_rebalance","rotate-reserve-pieces":"rec_rotate","showcase-ready":"rec_ready"};
function fill(tpl, vals){ return tpl.replace(/\\{(\\w+)\\}/g, function(m, k){ return vals[k] !== undefined ? vals[k] : m; }); }
function ctxOf(p){
  var when = p.year ? p.period + " (" + p.year + ")" : p.period;
  return fill(t("ctxTemplate"), { place: t("dest_" + p.destination), score: p.score,
    title: p.title, when: when, theme: p.theme, rarity: t("rar_" + p.rarity).toLowerCase(),
    condition: t("cond_" + p.condition).toLowerCase(), provenance: t("prov_" + p.provenance).toLowerCase() });
}
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1305 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.balanceIndex + "/100", t("balance")) +
    stat(s.meanSelectedScore + "/100", t("meanScore")) +
    stat(s.selectedCount + " / " + s.capacity, t("selectedCount")) +
    stat(demo.alerts.length, t("activeAlerts"));
  document.getElementById("grid").innerHTML = demo.pieces.filter(function(p){ return p.destination === "selected"; }).map(function(p){
    var c = p.components;
    return '<article class="plaque"><div class="spot"></div><div class="id">' + esc(p.id) + ' · #' + p.rank + '</div>' +
      '<div class="name">' + esc(p.title) + '</div>' +
      '<div class="big">' + p.score + '<small> ' + t("score") + '</small><span class="badge">' + t("dest_selected") + '</span></div>' +
      '<div class="meter"><i style="width:' + p.score + '%"></i></div>' +
      '<div class="rows">' + t("theme") + ' <b>' + esc(p.theme) + '</b><br>' +
      t("period") + ' <b>' + esc(p.period) + (p.year ? " (" + p.year + ")" : "") + '</b><br>' +
      t("condition") + ' <b>' + t("cond_" + p.condition) + '</b><br>' +
      t("rarity") + ' <b>' + t("rar_" + p.rarity) + '</b><br>' +
      t("provenance") + ' <b>' + t("prov_" + p.provenance) + '</b></div>' +
      '<div class="rows">' + t("components") + ': ' + c.relevance + ' ' + t("compRelevance") + ' · ' +
      c.rarity + ' ' + t("compRarity") + ' · ' + c.condition + ' ' + t("compCondition") + ' · ' +
      c.provenance + ' ' + t("compProvenance") + ' · ' + c.antiquity + ' ' + t("compAntiquity") + '</div>' +
      '<p class="ctx">' + esc(ctxOf(p)) + '</p>' +
      '<div class="note">' + t("note_" + p.selectionNote.replace(/-/g, "_")) + '</div></article>';
  }).join("");
  document.getElementById("reserve").innerHTML = demo.pieces.filter(function(p){ return p.destination !== "selected"; }).map(function(p){
    return '<div class="rrow"><b>' + esc(p.id) + ' · ' + esc(p.title) + '</b>' +
      '<span class="sc">' + p.score + '/100</span><span class="badge">' + t("dest_" + p.destination) + '</span>' +
      '<span class="mut">' + esc(p.theme) + ' · ' + esc(p.period) + (p.year ? " (" + p.year + ")" : "") + ' · ' +
      t("note_" + p.selectionNote.replace(/-/g, "_")) + '</span></div>';
  }).join("");
  document.getElementById("alerts").innerHTML = demo.alerts.length ? demo.alerts.map(function(a){
    return '<div class="alert ' + a.severity + '"><span class="sev">' + t("sev_" + a.severity) + '</span><b>' +
      esc(a.pieceId) + ' · ' + t("alert_" + a.type) + '</b><span class="det">' + esc(a.detail) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noAlerts") + '</p>';
  document.getElementById("summary").innerHTML =
    '<p>' + esc(fill(t("narrativeTemplate"), { selected: s.selectedCount, total: s.pieceCount,
      themes: s.themesSelected.length, periods: s.periodsSelected.length, balance: s.balanceIndex,
      mean: s.meanSelectedScore, reserve: s.reserveCount, withheld: s.withheldCount })) + '</p>' +
    '<div class="rows">' + t("themesOnDisplay") + '</div><div class="chips">' +
    s.themesSelected.map(function(x){ return '<span class="chip">' + esc(x) + '</span>'; }).join("") + '</div>' +
    '<div class="rows">' + t("periodsOnDisplay") + '</div><div class="chips">' +
    s.periodsSelected.map(function(x){ return '<span class="chip">' + esc(x) + '</span>'; }).join("") + '</div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1305-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var payload;
  try {
    payload = JSON.parse(document.getElementById("f-json").value);
    if (Array.isArray(payload)) payload = { pieces: payload };
    payload.capacity = parseInt(document.getElementById("f-capacity").value, 10);
  } catch (e) { document.getElementById("result").textContent = t("error"); return; }
  fetch("/api/curate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      demo = d; render();
      var lines = [t("result") + ": " + d.summary.selectedIds.join(", ")];
      d.pieces.forEach(function(p){ lines.push(p.id + " · " + p.score + "/100 · " + t("dest_" + p.destination) + " — " + ctxOf(p)); });
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
