(function () {
"use strict";

const IMGS = {
  antonelli: {src:"https://adapta-one-prod.s3.sa-east-1.amazonaws.com/isaacramosrk%40gmail.com/png/image-01a21e91-570e-7338-83f8-711423d98a46.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA3FLD6RMYLYFE2L2Q%2F20261127%2Fsa-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261127T195406Z&X-Amz-Expires=3600&X-Amz-Signature=859bf1b84b28d8a5528a1671d1ca5c00fa3a1600cee897ff32e907379440aa0c&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject", page:"", credit:"Arquivo enviado pelo autor do projeto"},
  russell: {src:"https://adapta-one-prod.s3.sa-east-1.amazonaws.com/isaacramosrk%40gmail.com/png/image-01a21e91-66c9-728a-9d50-a0cd0c55c3db.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA3FLD6RMYLYFE2L2Q%2F20261127%2Fsa-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261127T195406Z&X-Amz-Expires=3600&X-Amz-Signature=951206696aae09965ab2822faa8eae9c96d2f6c30fac77792c11664597c5b16b&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject", page:"", credit:"Arquivo enviado pelo autor do projeto"},
  hamiltonRetrato: {src:"https://adapta-one-prod.s3.sa-east-1.amazonaws.com/isaacramosrk%40gmail.com/png/image-01a21e92-1896-745d-a78b-6c92a54bf9fe.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-SHA256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA3FLD6RMYLYFE2L2Q%2F20261127%2Fsa-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261127T195406Z&X-Amz-Expires=3600&X-Amz-Signature=5e16eb5d4d11195ce47e558576d9ad65084237fa41a0b22a1e596de297d4a14e&X-Amz-SignedHeaders=host&x-amz-checksum-mode=ENABLED&x-id=GetObject", page:"", credit:"Arquivo enviado pelo autor do projeto"},
  antonelliWiki: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/2026_Bahrain_GP_-_Mercedes_-_Kimi_Antonelli_-_Race.jpg/960px-2026_Bahrain_GP_-_Mercedes_-_Kimi_Antonelli_-_Race.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Bahrain_GP_-_Mercedes_-_Kimi_Antonelli_-_Race.jpg", credit:"Wikimedia Commons"},
  verstappen: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/2026_Chinese_GP_-_Red_Bull_-_Max_Verstappen_-_FP1.jpg/960px-2026_Chinese_GP_-_Red_Bull_-_Max_Verstappen_-_FP1.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Red_Bull_-_Max_Verstappen_-_FP1.jpg", credit:"Wikimedia Commons"},
  hamilton: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/2026_Bahrain_GP_-_Ferrari_-_Lewis_Hamilton_-_Qualifying.jpg/960px-2026_Bahrain_GP_-_Ferrari_-_Lewis_Hamilton_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Bahrain_GP_-_Ferrari_-_Lewis_Hamilton_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  russell: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/2026_Chinese_GP_-_Mercedes_-_George_Russell_-_Qualifying.jpg/960px-2026_Chinese_GP_-_Mercedes_-_George_Russell_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Mercedes_-_George_Russell_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  norris: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/2026_Chinese_GP_-_McLaren_-_Lando_Norris_-_Qualifying.jpg/960px-2026_Chinese_GP_-_McLaren_-_Lando_Norris_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_McLaren_-_Lando_Norris_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  leclerc: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/2026_Chinese_GP_-_Ferrari_-_Charles_Leclerc_-_Qualifying.jpg/960px-2026_Chinese_GP_-_Ferrari_-_Charles_Leclerc_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Ferrari_-_Charles_Leclerc_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  piastri: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/2026_Bahrain_GP_-_McLaren_-_Oscar_Piastri_-_Race.jpg/960px-2026_Bahrain_GP_-_McLaren_-_Oscar_Piastri_-_Race.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Bahrain_GP_-_McLaren_-_Oscar_Piastri_-_Race.jpg", credit:"Wikimedia Commons"},
  hadjar: {src:"https://upload.wikimedia.org/wikipedia/commons/5/5f/Isack_Hadjar_2025.png", page:"https://commons.wikimedia.org/wiki/File:Isack_Hadjar_2025.png", credit:"Wikimedia Commons"},
  lawson: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/2026_Chinese_GP_-_Racing_Bulls_-_Liam_Lawson_-_Qualifying.jpg/960px-2026_Chinese_GP_-_Racing_Bulls_-_Liam_Lawson_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Racing_Bulls_-_Liam_Lawson_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  gasly: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/2026_Chinese_GP_-_Alpine_-_Pierre_Gasly_-_Qualifying.jpg/960px-2026_Chinese_GP_-_Alpine_-_Pierre_Gasly_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Alpine_-_Pierre_Gasly_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  lindblad: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/2026_Chinese_GP_-_Racing_Bulls_-_Arvid_Lindblad_-_Qualifying.jpg/960px-2026_Chinese_GP_-_Racing_Bulls_-_Arvid_Lindblad_-_Qualifying.jpg", page:"https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Racing_Bulls_-_Arvid_Lindblad_-_Qualifying.jpg", credit:"Wikimedia Commons"},
  pistaLusail: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Lusail_International_Circuit_2023.svg/960px-Lusail_International_Circuit_2023.svg.png", page:"https://commons.wikimedia.org/wiki/File:Lusail_International_Circuit_2023.svg", credit:"Wikimedia Commons"},
  pistaYas: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Yas_Marina_Circuit.png/960px-Yas_Marina_Circuit.png", page:"https://commons.wikimedia.org/wiki/File:Yas_Marina_Circuit.png", credit:"Wikimedia Commons"},
  pistaMexico: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Autodromo_Hermanos_Rodriguez_%28National_Circuit_with_Foro_Sol%29.png/960px-Autodromo_Hermanos_Rodriguez_%28National_Circuit_with_Foro_Sol%29.png", page:"https://commons.wikimedia.org/wiki/File:Autodromo_Hermanos_Rodriguez_(National_Circuit_with_Foro_Sol).png", credit:"Wikimedia Commons"},
  pistaVegas: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/LasVegasStripCircuit2024.png/960px-LasVegasStripCircuit2024.png", page:"https://commons.wikimedia.org/wiki/File:LasVegasStripCircuit2024.png", credit:"Wikimedia Commons"},
  abuDhabiFoto: {src:"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/North_Grandstand_at_the_Yas_Marina_circuit_in_Abu_Dhabi.jpg/960px-North_Grandstand_at_the_Yas_Marina_circuit_in_Abu_Dhabi.jpg", page:"https://commons.wikimedia.org/wiki/File:North_Grandstand_at_the_Yas_Marina_circuit_in_Abu_Dhabi.jpg", credit:"Wikimedia Commons"}
};

/* ===== Imagens embutidas (funcionam offline) ===== */
Object.keys(FOTOS).forEach(k => { IMGS[k] = { src: FOTOS[k], page: "", credit: "Imagem enviada pelo autor" }; });
IMGS.hamiltonRetrato = IMGS.hamilton;
IMGS.f1logo = { src: LOGO_F1, page: "", credit: "" };
const PHOTO_OF = {
  Antonelli: "antonelli", Verstappen: "verstappen", Hamilton: "hamiltonRetrato", Russell: "russell",
  Norris: "norris", Leclerc: "leclerc", Piastri: "piastri", Hadjar: "hadjar",
  Lawson: "lawson", Gasly: "gasly", Lindblad: "lindblad"
};
const TEAM_PHOTO = { mercedes: "antonelli", ferrari: "hamiltonRetrato", mclaren: "norris", redbull: "verstappen", racing: "lawson", alpine: "gasly" };

function photoImg(key, alt, eager) {
  const i = IMGS[key];
  return `<img src="${i.src}" alt="${esc(alt)}" loading="${eager ? "eager" : "lazy"}" decoding="async" width="960" height="540" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block;" onerror="this.closest('[data-photo]').classList.add('img-failed');this.remove();">`;
}
function photoCredit(key) {
  const i = IMGS[key];
  return i.page ? `<a class="photo-credit" href="${i.page}" target="_blank" rel="noopener">Foto: Wikimedia Commons</a>` : `<span class="muted-d text-xs">Imagem do autor</span>`;
}

const TEAM = {
mercedes: { nome: "Mercedes", c1: "#00d2be", c2: "#0b0c0f" },
ferrari: { nome: "Ferrari", c1: "#dc0000", c2: "#ffd800" },
redbull: { nome: "Red Bull", c1: "#1e41ff", c2: "#ffd500" },
mclaren: { nome: "McLaren", c1: "#ff8000", c2: "#1b1b1b" },
racing: { nome: "Racing Bulls", c1: "#6692ff", c2: "#ffffff" },
alpine: { nome: "Alpine", c1: "#ff87bc", c2: "#0090ff" },
haas: { nome: "Haas", c1: "#b6babd", c2: "#5a5f63" },
audi: { nome: "Audi", c1: "#00e701", c2: "#0d4a10" },
williams: { nome: "Williams", c1: "#00a0de", c2: "#04405c" },
aston: { nome: "Aston Martin", c1: "#006f62", c2: "#00332d" },
cadillac: { nome: "Cadillac", c1: "#c8a13a", c2: "#4a3a10" }
};
const FALLBACK_BG = {
mercedes: ["#00d2be","#0d5f57"], redbull: ["#1e2a78","#0b1130"], ferrari: ["#dc0000","#6b0000"],
mclaren: ["#ff8000","#7a3d00"], racing: ["#6c98ff","#1b2e6b"], alpine: ["#ff87bc","#0f4fa8"],
haas: ["#b6babd","#5a5f63"], audi: ["#00e701","#0d4a10"], williams: ["#00a0de","#04405c"], aston: ["#006f62","#00332d"],
cadillac: ["#c8a13a","#4a3a10"]
};
const faceFb = (p) => {
const bg = FALLBACK_BG[p.equipe];
const ini = p.nome.split(" ").filter(w => /^[A-Za-zÀ-ÿ]/.test(w)).map(w => w[0]).slice(0, 2).join("");
return `<span class="driver-face f" role="img" aria-label="${esc(p.nome)}" style="background:linear-gradient(135deg,${bg[0]},${bg[1]});">${esc(ini)}</span>`;
};

const NAC = { ITA:"Itália", HOL:"Holanda", GBR:"Reino Unido", MON:"Mônaco", AUS:"Austrália", FRA:"França", NZL:"Nova Zelândia", ARG:"Argentina", BRA:"Brasil", ALE:"Alemanha", ESP:"Espanha", TAI:"Tailândia", JAP:"Japão", CAN:"Canadá", FIN:"Finlândia", MEX:"México" };
const PILOTOS = [
{ pos:1, nome:"Andrea Kimi Antonelli", num:12, pais:"ITA", equipe:"mercedes", eqTxt:"Mercedes", pontos:402, vitorias:9 },
{ pos:2, nome:"Max Verstappen", num:3, pais:"HOL", equipe:"redbull", eqTxt:"Red Bull / Ford", pontos:304, vitorias:4 },
{ pos:3, nome:"Lewis Hamilton", num:44, pais:"GBR", equipe:"ferrari", eqTxt:"Ferrari", pontos:267, vitorias:1 },
{ pos:4, nome:"George Russell", num:63, pais:"GBR", equipe:"mercedes", eqTxt:"Mercedes", pontos:264, vitorias:3 },
{ pos:5, nome:"Lando Norris", num:4, pais:"GBR", equipe:"mclaren", eqTxt:"McLaren / Mercedes", pontos:264, vitorias:3 },
{ pos:6, nome:"Charles Leclerc", num:16, pais:"MON", equipe:"ferrari", eqTxt:"Ferrari", pontos:250, vitorias:1 },
{ pos:7, nome:"Oscar Piastri", num:81, pais:"AUS", equipe:"mclaren", eqTxt:"McLaren / Mercedes", pontos:167, vitorias:0 },
{ pos:8, nome:"Isack Hadjar", num:6, pais:"FRA", equipe:"redbull", eqTxt:"Red Bull / Ford", pontos:122, vitorias:0 },
{ pos:9, nome:"Liam Lawson", num:30, pais:"NZL", equipe:"racing", eqTxt:"Racing Bulls / Ford", pontos:89, vitorias:0 },
{ pos:10, nome:"Pierre Gasly", num:10, pais:"FRA", equipe:"alpine", eqTxt:"Alpine / Mercedes", pontos:52, vitorias:0 },
{ pos:11, nome:"Arvid Lindblad", num:41, pais:"GBR", equipe:"racing", eqTxt:"Racing Bulls / Ford", pontos:38, vitorias:0 },
{ pos:12, nome:"Franco Colapinto", num:43, pais:"ARG", equipe:"alpine", eqTxt:"Alpine / Mercedes", pontos:35, vitorias:null },
{ pos:13, nome:"Oliver Bearman", num:87, pais:"GBR", equipe:"haas", eqTxt:"Haas / Ferrari", pontos:23, vitorias:null },
{ pos:14, nome:"Gabriel Bortoleto", num:5, pais:"BRA", equipe:"audi", eqTxt:"Audi", pontos:14, vitorias:null },
{ pos:15, nome:"Nico Hülkenberg", num:27, pais:"ALE", equipe:"audi", eqTxt:"Audi", pontos:14, vitorias:null },
{ pos:16, nome:"Carlos Sainz Jr.", num:55, pais:"ESP", equipe:"williams", eqTxt:"Williams / Mercedes", pontos:11, vitorias:null },
{ pos:17, nome:"Esteban Ocon", num:31, pais:"FRA", equipe:"haas", eqTxt:"Haas / Ferrari", pontos:7, vitorias:null },
{ pos:18, nome:"Fernando Alonso", num:14, pais:"ESP", equipe:"aston", eqTxt:"Aston Martin / Honda", pontos:7, vitorias:null },
{ pos:19, nome:"Alexander Albon", num:23, pais:"TAI", equipe:"williams", eqTxt:"Williams / Mercedes", pontos:5, vitorias:null },
{ pos:20, nome:"Yuki Tsunoda", num:22, pais:"JAP", equipe:"racing", eqTxt:"Racing Bulls / Ford", pontos:1, vitorias:null },
{ pos:21, nome:"Ryō Hirakawa", num:21, pais:"JAP", equipe:"haas", eqTxt:"Haas / Ferrari", pontos:1, vitorias:null },
{ pos:22, nome:"Lance Stroll", num:18, pais:"CAN", equipe:"aston", eqTxt:"Aston Martin / Honda", pontos:0, vitorias:null },
{ pos:23, nome:"Valtteri Bottas", num:77, pais:"FIN", equipe:"cadillac", eqTxt:"Cadillac / Ferrari", pontos:0, vitorias:null },
{ pos:24, nome:"Sergio Pérez", num:11, pais:"MEX", equipe:"cadillac", eqTxt:"Cadillac / Ferrari", pontos:0, vitorias:null },
{ pos:25, nome:"Rafael Câmara", num:99, pais:"BRA", equipe:"haas", eqTxt:"Haas / Ferrari", pontos:0, vitorias:null }
];

const CONSTRUTORES = [
{ pos:1, nome:"Mercedes", equipe:"mercedes", pontos:666, vitorias:12 },
{ pos:2, nome:"Ferrari", equipe:"ferrari", pontos:517, vitorias:2 },
{ pos:3, nome:"Red Bull", equipe:"redbull", pontos:426, vitorias:4 },
{ pos:4, nome:"McLaren", equipe:"mclaren", pontos:431, vitorias:3 },
{ pos:5, nome:"Racing Bulls", equipe:"racing", pontos:127, vitorias:0 },
{ pos:6, nome:"Alpine", equipe:"alpine", pontos:52, vitorias:0 }
];

/* ===== Dados complementares (melhorias) ===== */
const FOTO_NUM = {12:"antonelli",3:"verstappen",44:"hamiltonRetrato",63:"russell",4:"norris",16:"leclerc",81:"piastri",6:"hadjar",30:"lawson",10:"gasly",41:"lindblad",43:"colapinto",87:"bearman",5:"bortoleto",27:"hulkenberg",55:"sainz",31:"ocon",14:"alonso",23:"albon",21:"hirakawa",18:"stroll",77:"bottas",11:"perez",99:"camara"};
Object.assign(TEAM_PHOTO, { haas:"ocon", audi:"bortoleto", williams:"albon", aston:"alonso", cadillac:"perez" });
PILOTOS.sort((a, b) => b.pontos - a.pontos);
PILOTOS.forEach((p, i) => { p.pos = i + 1; p.foto = FOTO_NUM[p.num] || null; });
/* equipes que a tabela original não trazia: soma dos pilotos (marcadas com *) */
["haas", "audi", "williams", "aston", "cadillac"].forEach(k => {
  if (!CONSTRUTORES.some(c => c.equipe === k)) {
    CONSTRUTORES.push({ pos: 0, nome: TEAM[k].nome, equipe: k, pontos: PILOTOS.filter(p => p.equipe === k).reduce((s, p) => s + p.pontos, 0), vitorias: 0, calc: true });
  }
});
CONSTRUTORES.sort((a, b) => b.pontos - a.pontos);
CONSTRUTORES.forEach((c, i) => { c.pos = i + 1; });
const CORRIDAS_TOTAL = 24;
const CORRIDAS_FEITAS = 21;
const PROXIMAS = [
  { id:"qat", nome:"GP do Catar", local:"Lusail International Circuit, Lusail", utc:"2026-11-29T16:00:00Z" },
  { id:"abu", nome:"GP de Abu Dhabi", local:"Yas Marina Circuit, Abu Dhabi", utc:"2026-12-06T13:00:00Z" }
];

const NOTICIAS = [
{ cat:"titulo", titulo:"Antonelli é campeão do mundo aos 20 anos", fonte:"F1Mania", data:"01/11/2026", resumo:"Com um 3º lugar no GP do México, o piloto da Mercedes garante o título.", c:"#00d2be", photo:"antonelli" },
{ cat:"titulo", titulo:"Mais jovem campeão da história", fonte:"F1Mania", data:"31/10/2026", resumo:"Antonelli quebra a marca de Vettel (2010), que foi campeão aos 23 anos.", c:"#ffd800", photo:"piastri" },
{ cat:"classificacao", titulo:"Classificação após Las Vegas", fonte:"Crash.net", data:"21/11/2026", resumo:"Verstappen vence em Las Vegas, sua 4ª vitória no ano, e encosta na disputa.", c:"#1e41ff", photo:"verstappen" },
{ cat:"bastidores", titulo:"Briga britânica pelo 3º lugar", fonte:"Silverstone", data:"26/11/2026", resumo:"Hamilton, Russell e Norris disputam posições nas últimas etapas da temporada.", c:"#ff8000", photo:"hamilton" },
{ cat:"bastidores", titulo:"Horários do GP do Catar confirmados", fonte:"Formula 1", data:"23/11/2026", resumo:"Programação completa do fim de semana no Lusail International Circuit.", c:"#dc0000", photo:"pistaLusail" },
{ cat:"bastidores", titulo:"Segurança no Golfo", fonte:"O POVO", data:"26/11/2026", resumo:"Organização reforça protocolos para as últimas etapas no Golfo.", c:"#39ff88", photo:"abuDhabiFoto" }
];

const CALENDARIO = [
{ id:"qat", nome:"GP do Catar", local:"Lusail International Circuit", datas:"27 a 29/11/2026", dist:"5,4 km", voltas:57, status:"Próximo", vencedor:null, tipo:"lusail", c:"#dc0000", photo:"pistaLusail" },
{ id:"abu", nome:"GP de Abu Dhabi", local:"Yas Marina Circuit", datas:"04 a 06/12/2026", dist:"5,5 km", voltas:58, status:"Última etapa", vencedor:null, tipo:"yas", c:"#ffd800", photo:"pistaYas" },
{ id:"mex", nome:"GP da Cidade do México", local:"Hermanos Rodríguez", datas:"30/10 a 01/11/2026", dist:"4,3 km", voltas:71, status:"Disputado", vencedor:"Andrea Kimi Antonelli", tipo:"mex", c:"#00d2be", photo:"pistaMexico" },
{ id:"lv", nome:"GP de Las Vegas", local:"Las Vegas Strip", datas:"19 a 21/11/2026", dist:"6,2 km", voltas:50, status:"Disputado", vencedor:"Max Verstappen", tipo:"vegas", c:"#1e41ff", photo:"pistaVegas" }
];

const GALERIA = [
{ t:"Antonelli campeão", s:"Mais jovem campeão da história", tipo:"titulo", photo:"antonelli" },
{ t:"Verstappen vence em Las Vegas", s:"Strip noturno · Verstappen vence", tipo:"vegas", photo:"verstappen" },
{ t:"Batalha britânica", s:"Hamilton, Russell e Norris", tipo:"brit", photo:"hamiltonRetrato" },
{ t:"Mercedes campeã de construtores", s:"Mercedes lidera o campeonato", tipo:"mex", photo:"antonelli" },
{ t:"Reta final no Golfo", s:"Lusail · reta final no Golfo", tipo:"qat", photo:"pistaLusail" },
{ t:"Abu Dhabi", s:"Yas Marina · última etapa", tipo:"abu", photo:"abuDhabiFoto" }
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const reduced = () => document.body.classList.contains("motion-reduced");

function toast(msg) {
const n = $("#liveMsg");
n.textContent = msg;
n.classList.add("on");
clearTimeout(toast._t);
toast._t = setTimeout(() => n.classList.remove("on"), 3200);
if (window.skipUI && skipUI.toast) skipUI.toast(msg);
}

function helmetSVG(team, num) {
const t = TEAM[team];
return `<svg viewBox="0 0 44 44" role="img" aria-label="Capacete ${esc(t.nome)}, número ${num}"><circle cx="22" cy="22" r="20" fill="#0b0c0f"/><path d="M8 24 Q8 9 22 9 Q36 9 36 24 L36 30 Q36 34 31 34 L13 34 Q8 34 8 29Z" fill="${t.c1}"/><path d="M12 22 L32 22 L32 27 L12 27Z" fill="#0b0c0f" opacity=".85"/><text x="22" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="system-ui">${num}</text></svg>`;
}

function carSVG(team) {
const t = TEAM[team];
return `<svg viewBox="0 0 64 32" role="img" aria-label="Silhueta de carro ${esc(t.nome)}"><path d="M4 20 Q6 14 16 13 L26 9 Q34 7 42 9 L52 13 Q60 15 60 21 L60 24 L4 24Z" fill="${t.c1}"/><path d="M22 9 L30 3 L40 3 L38 9Z" fill="${t.c2}"/><circle cx="16" cy="24" r="5" fill="#0b0c0f"/><circle cx="50" cy="24" r="5" fill="#0b0c0f"/></svg>`;
}

function portraitSVG(p) {
const t = TEAM[p.equipe];
return `<svg viewBox="0 0 320 180" role="img" aria-label="Retrato estilizado de ${esc(p.nome)} com capacete e macacão nas cores da ${esc(t.nome)}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:auto;display:block;"><defs><linearGradient id="pg${p.num}" x1="0" x2="1"><stop offset="0" stop-color="${t.c1}" stop-opacity=".35"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient></defs><rect width="320" height="180" fill="url(#pg${p.num})"/><g stroke="${t.c1}" stroke-opacity=".15" stroke-width="2">${[0,1,2,3,4,5].map(i=>`<line x1="${i*70-20}" y1="0" x2="${i*70+60}" y2="180"/>`).join("")}</g><path d="M110 180 Q115 110 160 100 Q205 110 210 180Z" fill="${t.c1}"/><path d="M130 180 L190 180 L185 120 L135 120Z" fill="${t.c2}" opacity=".8"/><circle cx="160" cy="78" r="36" fill="${t.c1}"/><path d="M124 80 Q124 46 160 46 Q196 46 196 80 L196 92 L124 92Z" fill="#0b0c0f"/><rect x="130" y="72" width="60" height="12" rx="4" fill="${t.c2}" opacity=".9"/><text x="160" y="170" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Arial Narrow,Arial,sans-serif">#${p.num}</text></svg>`;
}

function renderNews(filter) {
const list = NOTICIAS.filter(n => filter === "all" || n.cat === filter);
$("#newsGrid").innerHTML = list.map(n => `
<article class="card-d news-card reveal" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
<div class="thumb"><div data-photo style="aspect-ratio:16/9;"><img src="${IMGS[n.photo].src}" alt="Foto relacionada à notícia: ${esc(n.titulo)}" loading="lazy" decoding="async" width="960" height="540" onerror="this.closest('[data-photo]').classList.add('img-failed')"><svg viewBox="0 0 400 225" role="img" aria-label="Ilustração da notícia: ${esc(n.titulo)}" style="position:absolute;inset:0;width:100%;height:100%;"><defs><linearGradient id="nw${esc(n.data.replace(/\//g,""))}${n.cat}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${n.c}" stop-opacity=".6"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient></defs><rect width="400" height="225" fill="url(#nw${esc(n.data.replace(/\//g,""))}${n.cat})"/><path d="M0 170 L400 150 L400 225 L0 225Z" fill="#0b0c0f" opacity=".7"/><path d="M40 170 L360 120" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-dasharray="14 8"/><circle cx="300" cy="90" r="30" fill="#ffd27a" opacity=".35"/><text x="24" y="60" font-size="20" font-weight="800" fill="#fff" font-family="Arial Narrow,Arial,sans-serif">${esc(n.fonte.toUpperCase())}</text></svg></div></div>
<div class="body"><div class="meta"><span class="eyebrow">${esc(n.cat)}</span><span>${esc(n.fonte)} · ${esc(n.data)}</span></div><h3>${n.url ? `<a href="${esc(n.url)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">${esc(n.titulo)}</a>` : esc(n.titulo)}</h3><p class="sub">${esc(n.resumo)}</p></div>
</article>`).join("");
observeReveal();
}

function sortTable(tbl, rows, key, dir, renderRow, bodyId) {
const sorted = [...rows].sort((a, b) => {
const va = a[key], vb = b[key];
if (typeof va === "number") return dir === "ascending" ? va - vb : vb - va;
return dir === "ascending" ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
});
$("#" + bodyId).innerHTML = sorted.map(renderRow).join("");
}

function bindSortable(tblId, rows, renderRow, bodyId) {
$$("#" + tblId + " thead th").forEach(th => th.replaceWith(th.cloneNode(true)));
const ths = $$("#" + tblId + " thead th");
ths.forEach(th => {
th.tabIndex = 0;
const go = () => {
const dir = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
ths.forEach(t => t.removeAttribute("aria-sort"));
th.setAttribute("aria-sort", dir);
sortTable(null, rows, th.dataset.key, dir, renderRow, bodyId);
toast(`Ordenado por ${th.textContent.trim()} (${dir === "ascending" ? "crescente" : "decrescente"})`);
};
th.addEventListener("click", go);
th.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});
}

function renderTables() {
const faceCls = (p) => p.nome.includes("Hamilton") ? "h" : p.nome.includes("Russell") ? "r" : p.nome.includes("Antonelli") ? "a" : "";
const faceFallback = (p) => `<span class="driver-face f" style="background:${TEAM[p.equipe].c1};" aria-hidden="true">${esc(p.nome.charAt(0))}</span>`;
const rowP = (p) => {
const key = p.foto;
const face = key ? `<span class="driver-face ${faceCls(p)}" data-face><img src="${IMGS[key].src}" alt="Rosto de ${esc(p.nome)}" loading="lazy" decoding="async" width="40" height="40" onerror="this.parentNode.outerHTML=this.parentNode.dataset.fb" data-fb='${faceFb(p).replace(/'/g,"&#39;")}'></span>` : faceFb(p);
const vit = p.vitorias === null ? `<span aria-label="Sem dado de vitórias confirmado" title="Sem dado de vitórias confirmado">—</span>` : p.vitorias;
const nacName = NAC[p.pais] || p.pais;
return `<tr><td class="num"><span class="pos">${p.pos}</span></td><td><div class="driver-cell">${face}<div><strong>${esc(p.nome)}</strong><div class="muted-d text-xs">#${p.num}</div></div></div></td><td class="num"><abbr title="${esc(nacName)}" aria-label="${esc(nacName)}" style="text-decoration:none;font-size:.75rem;color:#a9adb8;letter-spacing:.06em;">${esc(p.pais)}</abbr></td><td><div class="team-cell"><span>${esc(p.eqTxt)}</span></div></td><td class="num" data-v="${p.vitorias === null ? "" : p.vitorias}">${vit}</td><td class="num"><strong>${p.pontos}</strong></td></tr>`;
};
const rowC = (c) => `<tr><td class="num"><span class="pos">${c.pos}</span></td><td><div class="team-cell"><img src="${IMGS[TEAM_PHOTO[c.equipe]].src}" alt="Foto do piloto principal da ${esc(c.nome)}" loading="lazy" decoding="async" width="64" height="40" style="width:64px;height:40px;object-fit:cover;border-radius:6px;border:2px solid ${TEAM[c.equipe].c1};" onerror="this.outerHTML=this.dataset.fb" data-fb="${esc(carSVG(c.equipe))}"><strong>${esc(c.nome)}${c.calc ? "*" : ""}</strong></div></td><td class="num"><strong>${c.pontos}</strong></td><td class="num">${c.vitorias}</td></tr>`;
const pil = [...PILOTOS].map(p => ({ ...p, vitorias: p.vitorias === null ? -1 : p.vitorias, nacionalidade: p.pais, _orig: p }));
const rowPOrig = rowP;
const con = [...CONSTRUTORES];
const rowPW = (p) => rowPOrig(p._orig);
$("#bodyPil").innerHTML = pil.map(rowPW).join("");
$("#bodyCon").innerHTML = con.map(rowC).join("");
bindSortable("tblPil", pil, rowPW, "bodyPil");
bindSortable("tblCon", con, rowC, "bodyCon");
}

function setupTabs() {
const tabs = [$("#tabPil"), $("#tabCon")];
const panels = { tabPil: $("#panelPil"), tabCon: $("#panelCon") };
tabs.forEach((t, i) => {
t.addEventListener("click", () => {
tabs.forEach(x => x.setAttribute("aria-selected", "false"));
t.setAttribute("aria-selected", "true");
Object.values(panels).forEach(p => p.hidden = true);
panels[t.id].hidden = false;
});
t.addEventListener("keydown", e => {
if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
e.preventDefault();
const next = tabs[(i + (e.key === "ArrowRight" ? 1 : 1)) % 2];
next.focus(); next.click();
}
});
});
}

function renderPilots(q) {
const term = (q || "").trim().toLowerCase();
const list = PILOTOS.filter(p => {
const eq = TEAM[p.equipe].nome.toLowerCase();
return !term || p.nome.toLowerCase().includes(term) || eq.includes(term) || p.pais.toLowerCase().includes(term);
});
$("#pilotGrid").innerHTML = list.map(p => `
<article class="card-d reveal" onmousemove="this.style.setProperty('--mx',event.offsetX+'px');this.style.setProperty('--my',event.offsetY+'px')">
<div data-photo class="photo-ratio">${p.foto ? `<img src="${IMGS[p.foto].src}" alt="Foto do piloto ${esc(p.nome)}, equipe ${esc(TEAM[p.equipe].nome)}" loading="lazy" decoding="async" width="960" height="720" onerror="this.closest('[data-photo]').classList.add('img-failed')">` : ""}<div style="position:absolute;inset:0;${p.foto ? "z-index:-1;" : ""}" aria-hidden="true">${portraitSVG(p)}</div><div class="photo-shade"><span class="muted-d text-xs">#${p.num} · ${p.pontos} pts · ${p.vitorias || 0} vit.</span>${p.foto ? photoCredit(p.foto) : ""}</div></div>
<div class="body">
<div class="row between"><span class="eyebrow">${esc(TEAM[p.equipe].nome)}</span><span class="muted-d text-xs">#${p.num}</span></div>
<h3>${esc(p.nome)}</h3>
<p class="sub">${esc(p.pais)} · ${p.pontos} pts · ${p.vitorias || 0} vitória${p.vitorias === 1 ? "" : "s"}</p>
</div>
</article>`).join("");
$("#pilotEmpty").hidden = list.length > 0;
observeReveal();
}

function renderCalendar() {
$("#calGrid").innerHTML = CALENDARIO.map(c => `
<article class="race ${c.vencedor ? "done" : ""} reveal" aria-label="${esc(c.nome)}">
${trackSVG(c.tipo)}
<div class="row between"><strong>${esc(c.nome)}</strong><span class="badge" data-variant="${c.vencedor ? "secondary" : "outline"}">${esc(c.status)}</span></div>
<div class="muted-d text-sm">${esc(c.local)} · ${esc(c.datas)}</div>
<div class="race-meta"><span>${esc(c.dist)}</span><span>${c.voltas} voltas</span></div>
${c.vencedor ? `<div class="text-sm"><strong>Vencedor:</strong> ${esc(c.vencedor)}</div>` : `<div class="text-sm muted-d">${c.status === "Disputado" ? "Vencedor não informado neste projeto" : "Vencedor ainda não definido"}</div>`}
<a class="text-sm" href="#circuitos" data-circ="${c.tipo}">Ver circuito em foco →</a>
</article>`).join("");
observeReveal();
}

function renderGallery() {
const track = $("#galTrack");
const dots = $("#galDots");
track.innerHTML = GALERIA.map((g, i) => `
<figure class="gallery-slide" style="margin:0;" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${GALERIA.length}: ${esc(g.t)}">
${galleryArt(g.tipo, g.t, g.photo)}
<figcaption class="gallery-cap"><h3>${esc(g.t)}</h3><p>${esc(g.s)}</p></figcaption>
</figure>`).join("");
dots.innerHTML = GALERIA.map((g, i) => `<button type="button" data-go="${i}" aria-label="Ir para slide ${i + 1}" aria-current="${i === 0}"><span></span></button>`).join("");
}

function galleryArt(tipo, titulo, photo) {
const label = `Ilustração: ${titulo}`;
if (photo) return `<div data-photo class="${(photo === "hamiltonRetrato" || FOTOS[photo]) ? "portrait-slide" : ""}" style="aspect-ratio:2/1;"><img src="${IMGS[photo].src}" alt="Foto: ${esc(titulo)}" loading="lazy" decoding="async" width="960" height="480" onerror="this.closest('[data-photo]').classList.add('img-failed')"><div class="photo-shade" style="position:absolute;inset:0;background:linear-gradient(transparent 40%, rgba(0,0,0,.85));pointer-events:none;"></div>${photoCredit(photo)}</div>`;
const bg = {
mex: ["#1a0a10", "#00d2be"], vegas: ["#0b0a1f", "#ffd27a"], qat: ["#1a0a10", "#dc0000"],
abu: ["#0a1020", "#ffd800"], titulo: ["#052019", "#00d2be"], brit: ["#0b0c14", "#ff8000"]
}[tipo];
return `<svg viewBox="0 0 800 400" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gb${tipo}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="#0b0c0f"/></linearGradient><radialGradient id="gl${tipo}" cx=".7" cy=".3" r=".5"><stop offset="0" stop-color="${bg[1]}" stop-opacity=".7"/><stop offset="1" stop-color="${bg[1]}" stop-opacity="0"/></radialGradient></defs><rect width="800" height="400" fill="url(#gb${tipo})"/><circle cx="560" cy="120" r="260" fill="url(#gl${tipo})"/><rect y="300" width="800" height="100" fill="#101217"/><path d="M0 300 L800 300" stroke="${bg[1]}" stroke-opacity=".6" stroke-width="3"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*90}" y1="330" x2="${i*90-40}" y2="400" stroke="#ffffff" stroke-opacity=".08"/>`).join("")}${[0,1,2,3,4].map(i=>`<line x1="${100+i*120}" y1="${40+i*10}" x2="${-40+i*150}" y2="${300}" stroke="${bg[1]}" stroke-opacity=".15" stroke-width="2"/>`).join("")}<g transform="translate(260 180) scale(1.4)"><path d="M0 60 L60 30 Q140 10 220 26 L300 22 Q360 22 380 42 L440 50 Q470 54 470 72 L440 82 L60 90 Q0 90 0 60Z" fill="${bg[1]}" opacity=".85"/><path d="M60 32 Q140 10 220 26 L240 32 L120 54Z" fill="#0b0c0f"/><circle cx="90" cy="92" r="30" fill="#050506"/><circle cx="380" cy="92" r="32" fill="#050506"/></g><path d="M80 250 Q400 220 760 250" stroke="${bg[1]}" stroke-width="10" fill="none" opacity=".35"/></svg>`;
}

function setupGallery() {
const g = $("#gallery");
const track = $("#galTrack");
let idx = 0, timer = null, playing = true;
const total = GALERIA.length;
const go = (n) => {
idx = (n + total) % total;
track.style.transform = `translateX(-${idx * 100}%)`;
$$("#galDots button").forEach((b, i) => b.setAttribute("aria-current", String(i === idx)));
$$(".gallery-slide", track).forEach((s, i) => s.setAttribute("aria-hidden", String(i !== idx)));
};
const start = () => { stop(); if (playing && !reduced()) timer = setInterval(() => go(idx + 1), 5500); };
const stop = () => clearInterval(timer);
$("#galPrev").addEventListener("click", () => { go(idx - 1); start(); });
$("#galNext").addEventListener("click", () => { go(idx + 1); start(); });
$("#galPlay").addEventListener("click", (e) => {
playing = !playing;
e.currentTarget.textContent = playing ? "Pausar" : "Reproduzir";
e.currentTarget.setAttribute("aria-pressed", String(!playing));
playing ? start() : stop();
});
$("#galDots").addEventListener("click", (e) => { const b = e.target.closest("button[data-go]"); if (b) { go(+b.dataset.go); start(); } });
g.addEventListener("keydown", (e) => {
if (e.key === "ArrowRight") { go(idx + 1); start(); }
if (e.key === "ArrowLeft") { go(idx - 1); start(); }
});
let sx = null;
g.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
g.addEventListener("touchend", e => {
if (sx === null) return;
const dx = e.changedTouches[0].clientX - sx;
if (Math.abs(dx) > 40) { go(dx < 0 ? idx + 1 : idx - 1); start(); }
sx = null;
});
g.addEventListener("mouseenter", stop);
g.addEventListener("mouseleave", () => { if (playing) start(); });
go(0);
start();
}

function animateNumbers() {
if (reduced()) return;
$$(".counter strong").forEach(el => {
const end = parseInt(el.textContent, 10) || 0;
const t0 = performance.now();
const step = (now) => {
const p = Math.min(1, (now - t0) / 700);
el.textContent = String(Math.round(end * p)).padStart(2, "0");
if (p < 1) requestAnimationFrame(step);
};
requestAnimationFrame(step);
});
}

let io = null;
function observeReveal() {
if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(e => e.classList.add("in")); return; }
if (io) io.disconnect();
io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
$$(".reveal:not(.in)").forEach(el => io.observe(el));
}

function setupContact() {
const form = $("#contactForm");
const msg = $("#cMsg");
msg.addEventListener("input", () => { $("#cMsgCount").textContent = `${msg.value.length}/500`; });
form.addEventListener("submit", (e) => {
e.preventDefault();
if (form.website.value) return;
let ok = true;
const setErr = (id, text) => { $("#" + id).textContent = text; if (text) ok = false; };
const nome = $("#cNome").value.trim();
const email = $("#cEmail").value.trim();
setErr("cNomeErr", nome.length < 2 ? "Informe um nome com pelo menos 2 letras." : "");
setErr("cEmailErr", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Informe um e-mail válido, ex.: nome@exemplo.com.");
setErr("cMsgErr", msg.value.trim().length < 10 ? "A mensagem precisa ter pelo menos 10 caracteres." : "");
if (!ok) { toast("Corrija os campos destacados."); return; }
form.reset();
$("#cMsgCount").textContent = "0/500";
$("#contactOk").hidden = false;
toast("Mensagem registrada (nada foi enviado).");
});
}

function setupAuth() {
const store = window.skipStore("paddock26-users", []);
const session = window.skipStore("paddock26-session", { user: null });
const dLogin = $("#dlgLogin"), dCreate = $("#dlgCreate"), dRec = $("#dlgRecover");
$("#btnLoginOpen").addEventListener("click", () => dLogin.showModal());
$("#goCreate").addEventListener("click", () => { dLogin.close(); dCreate.showModal(); });
$("#goRecover").addEventListener("click", () => { dLogin.close(); dRec.showModal(); });
$$("[data-close]").forEach(b => b.addEventListener("click", () => b.closest("dialog").close()));
$("#loginForm").addEventListener("submit", (e) => {
e.preventDefault();
const email = $("#lEmail").value.trim();
const pass = $("#lPass").value;
const u = store.get().find(x => x.email === email && x.pass === pass);
if (!u) { $("#lErr").textContent = "Credenciais não encontradas neste navegador (demonstração)."; return; }
session.set({ user: u.nome });
$("#lErr").textContent = "";
dLogin.close();
toast(`Bem-vindo, ${u.nome}! (sessão de demonstração)`);
});
$("#createForm").addEventListener("submit", (e) => {
e.preventDefault();
const nome = $("#cuNome").value.trim();
const email = $("#cuEmail").value.trim();
const pass = $("#cuPass").value;
if (!nome || !email || pass.length < 6) { toast("Preencha todos os campos (senha com 6+)."); return; }
store.update(list => [...list.filter(x => x.email !== email), { nome, email, pass }]);
session.set({ user: nome });
dCreate.close();
toast("Conta criada neste navegador (demonstração).");
});
$("#recoverForm").addEventListener("submit", (e) => {
e.preventDefault();
dRec.close();
toast("Link de exemplo gerado. Nenhum e-mail real foi enviado.");
});
}

function setupA11y() {
const KEY = "paddock26-a11y";
const prefs = window.skipStore(KEY, { size: 1, contrast: false, gray: false, dyslexia: false, underline: false, motion: false });
const body = document.body;
const apply = () => {
const p = prefs.get();
body.classList.toggle("big", p.size === 2);
body.classList.toggle("bigger", p.size === 3);
body.classList.toggle("hc", p.contrast);
body.classList.toggle("gs", p.gray);
body.classList.toggle("dys", p.dyslexia);
body.classList.toggle("u", p.underline);
body.classList.toggle("motion-reduced", p.motion);
$$("[data-a11y]").forEach(b => {
const k = b.dataset.a11y;
const on = k === "size" ? String(p.size) === b.dataset.val : !!p[k];
b.setAttribute("aria-pressed", String(on));
});
};
$$("[data-a11y]").forEach(b => b.addEventListener("click", () => {
const k = b.dataset.a11y;
const cur = prefs.get();
if (k === "size") cur.size = +b.dataset.val; else cur[k] = !cur[k];
prefs.set(cur);
apply();
toast("Preferência de acessibilidade atualizada.");
}));
$("#a11yReset").addEventListener("click", () => {
prefs.set({ size: 1, contrast: false, gray: false, dyslexia: false, underline: false, motion: false });
apply();
toast("Acessibilidade redefinida.");
});
const tog = $("#a11yToggle"), menu = $("#a11yMenu");
tog.addEventListener("click", () => {
const open = menu.classList.toggle("open");
tog.setAttribute("aria-expanded", String(open));
});
apply();
}

function setupMisc() {
window.addEventListener("scroll", () => {
$("#toTop").classList.toggle("on", window.scrollY > 500);
}, { passive: true });
$("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" }));
$$(".nav a").forEach(a => a.addEventListener("click", () => {
$$(".nav a").forEach(x => x.setAttribute("aria-current", x === a ? "true" : "false"));
}));
$$(".filter-row [data-nfilter]").forEach(b => b.addEventListener("click", () => {
$$(".filter-row [data-nfilter]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
renderNews(b.dataset.nfilter);
}));
$("#busca").addEventListener("input", (e) => renderPilots(e.target.value));
}

/* ===== Circuitos: traçados esquemáticos em SVG ===== */
const CIRCUITOS = [
  { id:"qat", tipo:"lusail", nome:"Lusail International Circuit", gp:"GP do Catar", pais:"Catar", km:5.419, voltas:57, curvas:16, wiki:"pistaLusail", vencedor:null,
    pts:[[120,310],[430,310],[520,300],[540,240],[500,215],[470,235],[440,200],[480,150],[520,120],[470,70],[380,80],[330,60],[270,90],[300,130],[250,150],[200,120],[150,150],[180,200],[130,230],[70,200],[60,260],[90,300]],
    nota:"Circuito de alta velocidade com muitas curvas médias e rápidas, usado sob luzes à noite. A reta principal concentra as ultrapassagens.",
    prog:[["TL1","sex 27/11","16h30"],["TL2","sex 27/11","20h00"],["Classificação","sáb 28/11","21h00"],["Corrida","dom 29/11","19h00"]], fuso:"UTC+3" },
  { id:"abu", tipo:"yas", nome:"Yas Marina Circuit", gp:"GP de Abu Dhabi", pais:"Emirados Árabes Unidos", km:5.281, voltas:58, curvas:16, wiki:"pistaYas", vencedor:null,
    pts:[[80,320],[330,320],[380,300],[400,250],[450,230],[520,250],[555,210],[520,170],[470,185],[430,150],[450,100],[390,70],[330,90],[300,60],[220,50],[140,70],[120,110],[160,140],[90,160],[70,220]],
    nota:"Etapa final do calendário. Longas retas ligadas por curvas lentas, com trechos entre o hotel e a área da marina.", prog:null, fuso:"UTC+4" },
  { id:"mex", tipo:"mex", nome:"Autódromo Hermanos Rodríguez", gp:"GP da Cidade do México", pais:"México", km:4.304, voltas:71, curvas:17, wiki:"pistaMexico", vencedor:"Andrea Kimi Antonelli",
    pts:[[100,330],[400,330],[480,325],[525,290],[500,250],[540,210],[520,150],[450,140],[420,110],[470,70],[420,40],[330,60],[280,100],[200,95],[150,130],[190,170],[130,200],[80,250],[70,300]],
    nota:"A 2.240 m de altitude, o ar rarefeito reduz o arrasto e a refrigeração. O trecho final passa dentro do estádio Foro Sol.", prog:null, fuso:"UTC−6" },
  { id:"vegas", tipo:"vegas", nome:"Las Vegas Strip Circuit", gp:"GP de Las Vegas", pais:"Estados Unidos", km:6.201, voltas:50, curvas:17, wiki:"pistaVegas", vencedor:"Max Verstappen",
    pts:[[90,330],[450,330],[520,320],[545,270],[520,210],[430,205],[400,170],[440,130],[540,120],[560,70],[520,40],[300,40],[260,70],[200,60],[120,70],[70,110],[120,160],[70,200],[60,280]],
    nota:"Corrida noturna em rua, com retas longas ao lado da Strip e frenagens fortes ao fim de cada uma.", prog:null, fuso:"UTC−8" }
];
const SECTOR_COLORS = ["#e10600", "#d4af37", "#39ff88"];
function roundPath(pts, r) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const d1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), d2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const k1 = Math.min(r, d1 / 2) / d1, k2 = Math.min(r, d2 / 2) / d2;
    out.push([[p1[0] + (p0[0] - p1[0]) * k1, p1[1] + (p0[1] - p1[1]) * k1], p1, [p1[0] + (p2[0] - p1[0]) * k2, p1[1] + (p2[1] - p1[1]) * k2]]);
  }
  let d = "M" + out[0][2][0].toFixed(1) + " " + out[0][2][1].toFixed(1);
  for (let i = 1; i <= n; i++) {
    const c = out[i % n];
    d += " L" + c[0][0].toFixed(1) + " " + c[0][1].toFixed(1) + " Q" + c[1][0] + " " + c[1][1] + " " + c[2][0].toFixed(1) + " " + c[2][1].toFixed(1);
  }
  return d + "Z";
}
function circuitById(tipo) {
  return CIRCUITOS.find(c => c.tipo === tipo || c.id === tipo) || CIRCUITOS[0];
}
function trackSVG(tipo, big) {
  const c = circuitById(tipo), d = roundPath(c.pts, 34), uid = "t" + c.id + (big ? "b" : "s");
  const sw = big ? 22 : 16, lw = big ? 5 : 4;
  const sect = SECTOR_COLORS.map((col, i) => `<path d="${d}" pathLength="300" fill="none" stroke="${col}" stroke-width="${lw}" stroke-linecap="butt" stroke-dasharray="100 200" stroke-dashoffset="${-100 * i}"/>`).join("");
  return `<svg viewBox="0 0 600 380" role="img" aria-label="Traçado esquemático do ${esc(c.nome)}, ${c.curvas} curvas, com os três setores em cores diferentes" ${big ? `id="trackBig"` : ""}><defs><pattern id="bg${uid}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#0d0f13"/><path d="M0 10L10 0" stroke="#151922" stroke-width="2"/></pattern></defs><rect width="600" height="380" fill="url(#bg${uid})"/><path id="p${uid}" d="${d}" fill="none" stroke="#2a2f3a" stroke-width="${sw}" stroke-linejoin="round"/>${sect}<g data-sf></g>${big ? `<circle id="carDot" r="7" fill="#fff" stroke="#e10600" stroke-width="3" cx="-20" cy="-20"/>` : ""}</svg>`;
}
function placeStartLine(svg) {
  const path = svg.querySelector("path[id^='p']");
  if (!path || !path.getTotalLength) return;
  const p0 = path.getPointAtLength(0), p1 = path.getPointAtLength(4);
  const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI;
  const g = svg.querySelector("[data-sf]");
  g.innerHTML = `<g transform="translate(${p0.x.toFixed(1)} ${p0.y.toFixed(1)}) rotate(${ang.toFixed(1)})"><rect x="-2.5" y="-14" width="5" height="28" fill="#fff"/><rect x="-2.5" y="-14" width="5" height="7" fill="#000"/><rect x="-2.5" y="0" width="5" height="7" fill="#000"/></g>`;
}
let carRAF = 0;
function animateCar(svg, durMs) {
  cancelAnimationFrame(carRAF);
  const path = svg.querySelector("path[id^='p']"), dot = svg.querySelector("#carDot");
  if (!path || !dot) return;
  const L = path.getTotalLength();
  if (reduced()) { const p = path.getPointAtLength(0); dot.setAttribute("cx", p.x); dot.setAttribute("cy", p.y); return; }
  const t0 = performance.now();
  const step = (now) => {
    const f = ((now - t0) % durMs) / durMs;
    const p = path.getPointAtLength(f * L);
    dot.setAttribute("cx", p.x.toFixed(1)); dot.setAttribute("cy", p.y.toFixed(1));
    carRAF = requestAnimationFrame(step);
  };
  carRAF = requestAnimationFrame(step);
}
function renderCircuit(id) {
  const c = circuitById(id), box = $("#circuitApp");
  $$("#circuitTabs button").forEach(b => { const on = b.dataset.c === c.id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
  const dist = (c.km * c.voltas).toFixed(1).replace(".", ",");
  const prog = c.prog
    ? `<h3 class="mt-3">Programação do fim de semana</h3><p class="muted-d text-xs mb-1">Horário local, ${c.fuso}.</p><table class="sched" aria-label="Programação do fim de semana"><tbody>${c.prog.map(r => `<tr><td>${esc(r[0])} · ${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table><div class="row gap-2 mt-2"><button class="btn-ghost-d" type="button" id="btnCopyProg">Copiar programação</button><button class="btn-ghost-d" type="button" id="btnPrint">Imprimir / PDF</button></div>`
    : `<p class="muted-d text-sm mt-3">${c.vencedor ? `Etapa disputada. Vencedor: <strong>${esc(c.vencedor)}</strong>.` : "Programação detalhada não informada neste projeto."}</p><div class="row gap-2 mt-2"><button class="btn-ghost-d" type="button" id="btnPrint">Imprimir / PDF</button></div>`;
  box.innerHTML = `<div class="circuit-panel"><div class="map">${trackSVG(c.tipo, true)}<p class="muted-d text-xs mt-1 mb-0">Traçado esquemático, fora de escala. Largada na linha quadriculada; o ponto branco percorre a volta.</p>
    <div class="map-white mt-2" data-official><img src="${IMGS[c.wiki].src}" alt="Mapa oficial do ${esc(c.nome)} (Wikimedia Commons)" loading="lazy" decoding="async" width="960" height="540" onerror="this.closest('[data-official]').remove()"></div></div>
    <div class="stack gap-3"><div class="grid-cards" style="grid-template-columns:repeat(2,1fr);">
      <div class="card-d"><div class="body"><span class="eyebrow">Extensão</span><h3>${c.km.toFixed(3).replace(".", ",")} km</h3><p class="sub">Volta completa</p></div></div>
      <div class="card-d"><div class="body"><span class="eyebrow">Corrida</span><h3>${c.voltas} voltas</h3><p class="sub">${dist} km no total</p></div></div>
      <div class="card-d"><div class="body"><span class="eyebrow">Curvas</span><h3>${c.curvas}</h3><p class="sub">Contagem oficial</p></div></div>
      <div class="card-d"><div class="body"><span class="eyebrow">País</span><h3 style="font-size:1rem">${esc(c.pais)}</h3><p class="sub">${esc(c.gp)}</p></div></div></div>
      <p class="muted-d">${esc(c.nota)}</p>
      <ul class="sector-list"><li style="--c:#e10600"><strong>Setor 1</strong> · primeiro terço da volta, a partir da linha de largada.</li><li style="--c:#d4af37"><strong>Setor 2</strong> · trecho intermediário.</li><li style="--c:#39ff88"><strong>Setor 3</strong> · terço final, até a linha de chegada.</li></ul>${prog}</div></div>`;
  $("#circTitle").textContent = c.nome;
  const svg = $("#trackBig"); placeStartLine(svg); animateCar(svg, 9000);
  const cp = $("#btnCopyProg"); if (cp) cp.addEventListener("click", () => {
    const txt = c.gp + " · " + c.nome + " · " + c.prog.map(r => r[0] + " " + r[1] + " " + r[2]).join(" · ") + " (horário local " + c.fuso + ")";
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Programação copiada.")).catch(() => toast("Não foi possível copiar."));
    else toast("Cópia indisponível neste navegador.");
  });
  const pr = $("#btnPrint"); if (pr) pr.addEventListener("click", () => { toast("Abrindo impressão…"); window.print(); });
}
function setupCircuits() {
  $("#circuitTabs").innerHTML = CIRCUITOS.map((c, i) => `<button class="tab-d" role="tab" type="button" data-c="${c.id}" aria-selected="${i === 0}">${esc(c.gp)}</button>`).join("");
  $$("#circuitTabs button").forEach(b => {
    b.addEventListener("click", () => renderCircuit(b.dataset.c));
    b.addEventListener("keydown", e => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const bs = $$("#circuitTabs button"), i = bs.indexOf(b), n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length];
      n.focus(); renderCircuit(n.dataset.c);
    });
  });
  renderCircuit("qat");
}

/* ===== Atualização automática (API Jolpica/Ergast + notícias RSS) ===== */
const STATE = { feitas: CORRIDAS_FEITAS, total: CORRIDAS_TOTAL, sprints: 0, next: PROXIMAS.slice() };
const LIVE_API = "https://api.jolpi.ca/ergast/f1/current";
const TEAM_ID = { mercedes:"mercedes", ferrari:"ferrari", red_bull:"redbull", mclaren:"mclaren", rb:"racing", racing_bulls:"racing", alpine:"alpine", haas:"haas", audi:"audi", sauber:"audi", williams:"williams", aston_martin:"aston", cadillac:"cadillac" };
const GP_PT = { "Qatar Grand Prix":"GP do Catar", "Abu Dhabi Grand Prix":"GP de Abu Dhabi", "Las Vegas Grand Prix":"GP de Las Vegas", "Mexico City Grand Prix":"GP da Cidade do México", "São Paulo Grand Prix":"GP de São Paulo", "Sao Paulo Grand Prix":"GP de São Paulo", "United States Grand Prix":"GP dos Estados Unidos" };
const FEEDS = [
  { nome:"Motorsport.com", url:"https://br.motorsport.com/rss/f1/news/" },
  { nome:"Google Notícias", url:"https://news.google.com/rss/search?q=F%C3%B3rmula+1&hl=pt-BR&gl=BR&ceid=BR:pt-419" },
  { nome:"Formula1.com", url:"https://www.formula1.com/content/fom-website/en/latest/all.xml" }
];
const PROXIES = [(u) => "https://api.allorigins.win/raw?url=" + encodeURIComponent(u), (u) => "https://corsproxy.io/?" + encodeURIComponent(u)];
const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
async function fetchText(u, ms) {
  const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), ms || 12000);
  try { const r = await fetch(u, { signal: ctl.signal }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.text(); } finally { clearTimeout(to); }
}
const fetchJSON = async (u) => JSON.parse(await fetchText(u));
function setLive(kind, msg) { const e = $("#liveState"); if (!e) return; e.dataset.k = kind; e.textContent = msg; }
const hhmm = () => new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(new Date());
let CD_TARGET = 0;
function setNextRace() {
  const now = Date.now(), n = STATE.next.find(r => Date.parse(r.utc) > now);
  const t = $("#cdTitle"), sub = $("#cdSub"), when = $("#cdWhen"), eb = $("#cdEyebrow");
  if (!n) { CD_TARGET = 0; t.textContent = "Temporada encerrada"; sub.textContent = "Todas as corridas do calendário foram disputadas."; when.textContent = ""; eb.textContent = "Fim da temporada"; return; }
  CD_TARGET = Date.parse(n.utc); eb.textContent = "Próximo GP";
  t.textContent = n.nome; sub.textContent = n.local;
  when.textContent = "Largada " + new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date(n.utc)) + " (horário do seu dispositivo)";
}
function countdown() {
  setNextRace();
  const tick = () => {
    let diff = Math.max(0, CD_TARGET - Date.now());
    if (CD_TARGET && diff === 0) setNextRace();
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    $("#cdD").textContent = String(d).padStart(2, "0"); $("#cdH").textContent = String(h).padStart(2, "0");
    $("#cdM").textContent = String(m).padStart(2, "0"); $("#cdS").textContent = String(s).padStart(2, "0");
  };
  tick(); setInterval(tick, 1000);
}
function updateHero() {
  const rem = STATE.total - STATE.feitas, maxPts = rem * 25 + (STATE.sprints || 0) * 8;
  const a = PILOTOS[0], b = PILOTOS[1], gap = a.pontos - b.pontos;
  const champ = rem === 0 || gap > maxPts, nomeCurto = a.nome.split(" ").slice(-1)[0];
  $("#heroTitle").innerHTML = champ ? `${esc(nomeCurto)} é <em>campeão</em> do mundo de F1 2026` : `${esc(nomeCurto)} lidera o mundial de F1 2026`;
  const stat = $("#heroText");
  if (STATE.liveOn) stat.textContent = champ
    ? `${a.nome} (${TEAM[a.equipe].nome}) soma ${fmtN(a.pontos)} pontos, ${fmtN(gap)} a mais que ${b.nome}, e já não pode ser alcançado${rem ? " com " + rem + (rem === 1 ? " corrida" : " corridas") + " ainda por disputar" : ""}.`
    : `${a.nome} tem ${fmtN(a.pontos)} pontos, ${fmtN(gap)} sobre ${b.nome}. Restam ${rem} corridas e até ${fmtN(maxPts)} pontos por piloto.`;
  const rd = Math.min(STATE.total, STATE.feitas + 1);
  $("#heroPill").textContent = `Rodada ${rd} de ${STATE.total} · ${STATE.feitas} corridas disputadas`;
  $(".eyebrow", $(".hero-body")).textContent = `Temporada 2026 · Rodada ${rd} de ${STATE.total}`;
  $("#seasonFill").style.width = (STATE.feitas / STATE.total * 100).toFixed(1) + "%";
  const pb = $(".progress"); if (pb) { pb.setAttribute("aria-valuemax", STATE.total); pb.setAttribute("aria-valuenow", STATE.feitas); }
  $(".season-bar strong").textContent = STATE.feitas + " de " + STATE.total;
}
function mergeStandings(ds, cs) {
  ds.forEach(s => {
    const fam = norm(s.Driver.familyName), last = s.Constructors[s.Constructors.length - 1] || {}, eq = TEAM_ID[last.constructorId];
    let p = PILOTOS.find(x => norm(x.nome).includes(fam));
    if (!p) {
      if (!eq) return;
      p = { nome: s.Driver.givenName + " " + s.Driver.familyName, num: +s.Driver.permanentNumber || 0, pais: "—", equipe: eq, eqTxt: TEAM[eq].nome, pontos: 0, vitorias: 0, foto: null };
      PILOTOS.push(p);
    }
    p.pontos = +s.points; p.vitorias = +s.wins;
    if (eq && TEAM[eq]) p.equipe = eq;
  });
  PILOTOS.sort((a, b) => b.pontos - a.pontos); PILOTOS.forEach((p, i) => { p.pos = i + 1; });
  cs.forEach(s => {
    const k = TEAM_ID[s.Constructor.constructorId]; if (!k || !TEAM[k]) return;
    let c = CONSTRUTORES.find(x => x.equipe === k);
    if (!c) { c = { pos: 0, nome: TEAM[k].nome, equipe: k, pontos: 0, vitorias: 0 }; CONSTRUTORES.push(c); }
    c.pontos = +s.points; c.vitorias = +s.wins; delete c.calc;
  });
  CONSTRUTORES.sort((a, b) => b.pontos - a.pontos); CONSTRUTORES.forEach((c, i) => { c.pos = i + 1; });
}
function redrawAll() { renderTables(); renderPilots($("#busca").value); renderAnalise(); renderAudit(); updateHero(); }
async function refreshStandings() {
  const [sc, ds, cs] = await Promise.all([fetchJSON(LIVE_API + ".json?limit=100"), fetchJSON(LIVE_API + "/driverstandings.json?limit=100"), fetchJSON(LIVE_API + "/constructorstandings.json?limit=100")]);
  const races = sc.MRData.RaceTable.Races, dl = ds.MRData.StandingsTable.StandingsLists[0], cl = cs.MRData.StandingsTable.StandingsLists[0];
  if (!dl || !cl) throw new Error("classificação vazia");
  const ts = (r) => Date.parse(r.date + "T" + (r.time || "15:00:00Z"));
  STATE.liveOn = true; STATE.total = races.length; STATE.feitas = +dl.round;
  STATE.sprints = races.filter(r => +r.round > STATE.feitas && r.Sprint).length;
  STATE.next = races.filter(r => ts(r) > Date.now()).map(r => ({ id: r.Circuit.circuitId, nome: GP_PT[r.raceName] || r.raceName.replace("Grand Prix", "GP"), local: r.Circuit.circuitName + ", " + r.Circuit.Location.locality, utc: new Date(ts(r)).toISOString() }));
  mergeStandings(dl.DriverStandings, cl.ConstructorStandings);
  redrawAll(); setNextRace();
}
function parseRSS(xml, src) {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  if (doc.querySelector("parsererror")) throw new Error("xml");
  return [...doc.querySelectorAll("item")].map(it => {
    const tx = (n) => { const e = it.getElementsByTagName(n)[0]; return e ? e.textContent.trim() : ""; };
    let title = tx("title"); const s = tx("source");
    if (s && title.endsWith(" - " + s)) title = title.slice(0, -s.length - 3);
    const d = document.createElement("div"); d.innerHTML = tx("description");
    let desc = (d.textContent || "").replace(/\s+/g, " ").trim(); if (desc.startsWith(title)) desc = "";
    const link = tx("link");
    return { titulo: title, url: /^https?:\/\//i.test(link) ? link : "", resumo: desc.slice(0, 200), ts: Date.parse(tx("pubDate")) || 0, fonte: s || src };
  }).filter(n => n.titulo && n.url);
}
async function feedFrom(f) {
  const tries = [() => fetchText(f.url)].concat(PROXIES.map(p => () => fetchText(p(f.url))));
  for (const t of tries) { try { const a = parseRSS(await t(), f.nome); if (a.length) return a; } catch (e) { /* tenta o próximo caminho */ } }
  return [];
}
function catNoticia(n) {
  const t = norm(n.titulo + " " + n.resumo);
  if (/campe(a|o)o|titulo|champion|crowned/.test(t)) return ["titulo", "#ffd800"];
  if (/classifica|pontos|standings|vence|vitoria|wins|result/.test(t)) return ["classificacao", "#1e41ff"];
  return ["bastidores", "#ff8000"];
}
async function refreshNews() {
  const all = (await Promise.all(FEEDS.map(feedFrom))).flat();
  if (!all.length) throw new Error("sem notícias");
  const seen = new Set();
  const uniq = all.filter(n => { const k = norm(n.titulo).replace(/[^a-z0-9]+/g, " ").slice(0, 60); if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => b.ts - a.ts).slice(0, 9);
  const dt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  NOTICIAS.length = 0;
  uniq.forEach(n => {
    const c = catNoticia(n), t = norm(n.titulo);
    const pil = PILOTOS.find(p => p.foto && t.includes(norm(p.nome.split(" ").slice(-1)[0])));
    NOTICIAS.push({ cat: c[0], titulo: n.titulo, fonte: n.fonte, data: n.ts ? dt.format(new Date(n.ts)) : "recente", resumo: n.resumo || "Leia a matéria completa na fonte.", c: c[1], photo: pil ? pil.foto : "f1logo", url: n.url });
  });
  $("#newsLead").textContent = "Manchetes atualizadas automaticamente a partir de feeds de notícias da F1 (às " + hhmm() + "). Toque no título para abrir a matéria.";
  renderNews($(".filter-row [aria-pressed=true]").dataset.nfilter);
}
async function liveRefresh(manual) {
  setLive("load", "Atualizando…");
  const r = await Promise.allSettled([refreshStandings(), refreshNews()]);
  r.forEach(x => { if (x.status === "rejected" && window.console) console.warn("Paddock26 atualização:", x.reason && x.reason.message); });
  const ok = r.filter(x => x.status === "fulfilled").length;
  if (ok === 2) setLive("ok", "Ao vivo · atualizado às " + hhmm());
  else if (ok === 1) setLive("part", "Atualização parcial às " + hhmm() + (r[0].status === "rejected" ? " (classificação indisponível)" : " (notícias indisponíveis)"));
  else setLive("off", "Sem conexão com as fontes · exibindo dados embutidos");
  if (manual) toast(ok ? "Dados atualizados." : "Não foi possível acessar as fontes agora.");
}
function setupLive() {
  $("#btnRefresh").addEventListener("click", () => liveRefresh(true));
  liveRefresh(false);
  const loop = () => setTimeout(async () => { if (!document.hidden) await liveRefresh(false); loop(); }, 5 * 60 * 1000);
  loop();
}

/* ===== Análise, comparador, exportação e auditoria ===== */
const teamColor = (k) => TEAM[k].c1;
const fmtN = (n) => new Intl.NumberFormat("pt-BR").format(n);
function renderAnalise() {
  const top = PILOTOS[0], second = PILOTOS[1];
  const feitas = STATE.feitas, total = STATE.total;
  window.skipUI.kpis("#kpiGrid", [
    { label: "Líder do mundial", value: top.nome.split(" ").slice(-1)[0], hint: fmtN(top.pontos) + " pontos" },
    { label: "Vantagem sobre o 2º", value: top.pontos - second.pontos, format: "number", hint: "pontos" },
    { label: "Média do líder", value: +(top.pontos / Math.max(1, feitas)).toFixed(1), format: "number", hint: "pontos por corrida" },
    { label: "Corridas restantes", value: Math.max(0, total - feitas), format: "number", hint: "de " + total + " no calendário" }
  ]);
  const t10 = PILOTOS.slice(0, 10);
  window.skipChart.bar("#chartPilotos", { labels: t10.map(p => p.nome.split(" ").slice(-1)[0]), values: t10.map(p => p.pontos), colors: t10.map(p => teamColor(p.equipe)) });
  const cs = CONSTRUTORES.filter(c => c.pontos > 0);
  window.skipChart.donut("#chartEquipes", { labels: cs.map(c => c.nome), values: cs.map(c => c.pontos), colors: cs.map(c => teamColor(c.equipe)), legend: true, center: fmtN(cs.reduce((s, c) => s + c.pontos, 0)), centerLabel: "pontos" });
  const w = PILOTOS.filter(p => p.vitorias > 0);
  window.skipChart.bar("#chartVitorias", { labels: w.map(p => p.nome.split(" ").slice(-1)[0]), values: w.map(p => p.vitorias), colors: w.map(p => teamColor(p.equipe)) });
  const sel = [$("#cmpA"), $("#cmpB")];
  const opts = PILOTOS.map(p => `<option value="${p.num}">${esc(p.nome)} (#${p.num})</option>`).join("");
  sel.forEach((s, i) => { const keep = s.value; s.innerHTML = opts; s.value = keep || String(PILOTOS[i].num); if (!s.value) s.value = String(PILOTOS[i].num); });
  renderCompare();
}
function renderCompare() {
  const a = PILOTOS.find(p => String(p.num) === $("#cmpA").value), b = PILOTOS.find(p => String(p.num) === $("#cmpB").value);
  if (!a || !b) return;
  const f = STATE.feitas, topPts = PILOTOS[0].pontos || 1;
  const rows = [
    ["Equipe", TEAM[a.equipe].nome, TEAM[b.equipe].nome, null],
    ["Posição", a.pos, b.pos, "low"],
    ["Pontos", a.pontos, b.pontos, "high"],
    ["Vitórias", a.vitorias == null ? 0 : a.vitorias, b.vitorias == null ? 0 : b.vitorias, "high"],
    ["Pontos por corrida", +(a.pontos / Math.max(1, f)).toFixed(1), +(b.pontos / Math.max(1, f)).toFixed(1), "high"],
    ["% dos pontos do líder", +(a.pontos / topPts * 100).toFixed(1), +(b.pontos / topPts * 100).toFixed(1), "high"]
  ];
  const cell = (v, other, mode, suffix) => {
    const win = mode && typeof v === "number" && typeof other === "number" && (mode === "high" ? v > other : v < other);
    return `<td class="num"${win ? ' style="color:#39ff88;font-weight:800"' : ""}>${typeof v === "number" ? fmtN(v) + (suffix || "") : esc(v)}${win ? " ▲" : ""}</td>`;
  };
  const maxP = Math.max(a.pontos, b.pontos, 1);
  $("#cmpOut").innerHTML = `<div class="cmp-head"><div style="--tc:${teamColor(a.equipe)}">${a.foto ? `<img src="${IMGS[a.foto].src}" alt="Foto de ${esc(a.nome)}" width="72" height="90">` : ""}<strong>${esc(a.nome)}</strong></div><span aria-hidden="true">×</span><div style="--tc:${teamColor(b.equipe)}">${b.foto ? `<img src="${IMGS[b.foto].src}" alt="Foto de ${esc(b.nome)}" width="72" height="90">` : ""}<strong>${esc(b.nome)}</strong></div></div>
  <div class="cmp-bars" aria-hidden="true"><i style="width:${a.pontos / maxP * 100}%;background:${teamColor(a.equipe)}"></i><i style="width:${b.pontos / maxP * 100}%;background:${teamColor(b.equipe)}"></i></div>
  <div class="table-wrap"><table class="table-d"><caption class="sr-only">Comparação entre ${esc(a.nome)} e ${esc(b.nome)}</caption><thead><tr><th scope="col">Indicador</th><th scope="col" class="num">${esc(a.nome.split(" ").slice(-1)[0])}</th><th scope="col" class="num">${esc(b.nome.split(" ").slice(-1)[0])}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td>${cell(r[1], r[2], r[3], r[0].startsWith("%") ? "%" : "")}${cell(r[2], r[1], r[3], r[0].startsWith("%") ? "%" : "")}</tr>`).join("")}</tbody></table></div>`;
}
function renderAudit() {
  $("#auditBody").innerHTML = CONSTRUTORES.map(c => {
    const soma = PILOTOS.filter(p => p.equipe === c.equipe).reduce((s, p) => s + p.pontos, 0);
    const ok = c.calc || soma === c.pontos;
    return `<tr><td>${esc(c.nome)}${c.calc ? "*" : ""}</td><td class="num">${fmtN(c.pontos)}</td><td class="num">${fmtN(soma)}</td><td class="num">${ok ? `<span class="ok-pill">coerente</span>` : `<span class="warn-pill">diferença de ${fmtN(Math.abs(c.pontos - soma))}</span>`}</td></tr>`;
  }).join("");
}
function download(name, mime, text) {
  const blob = new Blob(["﻿" + text], { type: mime + ";charset=utf-8" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const csvCell = (v) => { const s = String(v == null ? "" : v); return /[",;\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
function exportCSV(kind) {
  let head, rows;
  if (kind === "pilotos") { head = ["Posição", "Piloto", "Número", "País", "Equipe", "Vitórias", "Pontos"]; rows = PILOTOS.map(p => [p.pos, p.nome, p.num, p.pais, TEAM[p.equipe].nome, p.vitorias == null ? "" : p.vitorias, p.pontos]); }
  else { head = ["Posição", "Equipe", "Pontos", "Vitórias", "Calculado pela soma dos pilotos"]; rows = CONSTRUTORES.map(c => [c.pos, c.nome, c.pontos, c.vitorias, c.calc ? "sim" : "não"]); }
  download("paddock26-" + kind + ".csv", "text/csv", [head].concat(rows).map(r => r.map(csvCell).join(";")).join("\n"));
  toast("Arquivo CSV gerado: " + kind + ".");
}
function exportJSON() {
  download("paddock26-dados.json", "application/json", JSON.stringify({ geradoEm: new Date().toISOString(), pilotos: PILOTOS.map(({ foto, ...p }) => p), construtores: CONSTRUTORES, corridasDisputadas: STATE.feitas, corridasTotal: STATE.total }, null, 2));
  toast("Arquivo JSON gerado.");
}
function setupAnalise() {
  $("#cmpA").addEventListener("change", renderCompare);
  $("#cmpB").addEventListener("change", renderCompare);
  $("#cmpSwap").addEventListener("click", () => { const a = $("#cmpA").value; $("#cmpA").value = $("#cmpB").value; $("#cmpB").value = a; renderCompare(); });
  $("#expPil").addEventListener("click", () => exportCSV("pilotos"));
  $("#expCon").addEventListener("click", () => exportCSV("construtores"));
  $("#expJson").addEventListener("click", exportJSON);
  $("#abnt").textContent = "MELO, Arthur. Paddock26: classificação e calendário da Fórmula 1 em 2026. [S. l.]: Paddock26, 2026. Disponível em: <endereço da publicação>. Acesso em: " + new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date()).replace(/\./g, "") + ".";
  $("#btnCopyAbnt").addEventListener("click", () => {
    if (navigator.clipboard) navigator.clipboard.writeText($("#abnt").textContent).then(() => toast("Referência copiada.")).catch(() => toast("Não foi possível copiar."));
    else toast("Cópia indisponível neste navegador.");
  });
  $$("#teamChips button").forEach(b => b.addEventListener("click", () => {
    $$("#teamChips button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    $("#busca").value = b.dataset.t; renderPilots(b.dataset.t);
  }));
}

/* ===== Jogo: Desvio de Pista ===== */
function setupGame() {
  const cv = $("#gameCanvas"), ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
  const ov = $("#gameOverlay"), keys = { l: false, r: false };
  const store = (() => { try { return window.localStorage; } catch (e) { return null; } })();
  let best = 0; try { best = +(store && store.getItem("paddock26-game-best")) || 0; } catch (e) { best = 0; }
  $("#gBest").textContent = best;
  $("#gTeam").innerHTML = Object.keys(TEAM).map(k => `<option value="${k}">${esc(TEAM[k].nome)}</option>`).join("");
  let st = "idle", g = null, last = 0, raf = 0;
  const car = (x, y, col, blink) => {
    if (blink) return;
    ctx.fillStyle = "#0b0c0f"; ctx.fillRect(x - 17, y - 8, 7, 18); ctx.fillRect(x + 10, y - 8, 7, 18); ctx.fillRect(x - 17, y + 24, 7, 18); ctx.fillRect(x + 10, y + 24, 7, 18);
    ctx.fillStyle = col; ctx.fillRect(x - 11, y - 20, 22, 62); ctx.fillRect(x - 17, y - 22, 34, 7); ctx.fillRect(x - 15, y + 38, 30, 6);
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y + 8, 5, 0, 7); ctx.fill();
  };
  function reset() {
    g = { x: W / 2, y: H - 90, score: 0, lives: 3, level: 1, speed: 190, t: 0, obs: [], coins: [], spawn: 0, inv: 0, road: 0, col: TEAM[$("#gTeam").value].c1 };
    hud();
  }
  const hud = () => { $("#gScore").textContent = Math.floor(g.score); $("#gLevel").textContent = g.level; $("#gLives").textContent = "♥".repeat(Math.max(0, g.lives)) || "—"; $("#gLives").setAttribute("aria-label", g.lives + " vidas"); };
  function showOverlay(m, s) { $("#gameMsg").textContent = m; $("#gameSub").textContent = s; ov.hidden = false; }
  function start() { reset(); st = "play"; ov.hidden = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); $("#gPause").setAttribute("aria-pressed", "false"); $("#gPause").textContent = "Pausar"; $("#gLive").textContent = "Jogo iniciado."; }
  function over() {
    st = "over"; const sc = Math.floor(g.score);
    const rec = sc > best; if (rec) { best = sc; try { store && store.setItem("paddock26-game-best", String(best)); } catch (e) { /* sem armazenamento */ } $("#gBest").textContent = best; }
    showOverlay("Fim de corrida", sc + " pontos" + (rec ? " · novo recorde!" : "") + ". Espaço para recomeçar.");
    $("#gLive").textContent = "Fim de jogo. " + sc + " pontos.";
  }
  function togglePause() {
    if (st === "play") { st = "pause"; showOverlay("Pausado", "Espaço ou P para continuar."); $("#gPause").setAttribute("aria-pressed", "true"); $("#gPause").textContent = "Continuar"; }
    else if (st === "pause") { st = "play"; ov.hidden = true; last = performance.now(); raf = requestAnimationFrame(loop); $("#gPause").setAttribute("aria-pressed", "false"); $("#gPause").textContent = "Pausar"; }
  }
  function loop(now) {
    if (st !== "play") return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    g.t += dt; g.score += dt * g.speed / 12; g.level = 1 + Math.floor(g.score / 150); g.speed = 190 + (g.level - 1) * 35;
    const mv = (keys.r ? 1 : 0) - (keys.l ? 1 : 0); g.x = Math.max(40, Math.min(W - 40, g.x + mv * 330 * dt));
    g.road = (g.road + g.speed * dt) % 60; g.inv = Math.max(0, g.inv - dt);
    g.spawn -= dt;
    if (g.spawn <= 0) {
      g.spawn = Math.max(0.35, 0.95 - g.level * 0.07) * (0.7 + Math.random() * 0.6);
      const x = 40 + Math.random() * (W - 80);
      if (Math.random() < 0.28) g.coins.push({ x, y: -20 }); else g.obs.push({ x, y: -30, k: Math.random() < 0.5 ? "pneu" : "cone" });
    }
    g.obs.forEach(o => { o.y += g.speed * dt; }); g.coins.forEach(c => { c.y += g.speed * dt; });
    g.obs = g.obs.filter(o => o.y < H + 40); g.coins = g.coins.filter(c => c.y < H + 30);
    if (g.inv === 0) for (const o of g.obs) if (Math.abs(o.x - g.x) < 22 && o.y > g.y - 24 && o.y < g.y + 44) { o.y = H + 99; g.lives--; g.inv = 1.4; hud(); if (!reduced() && navigator.vibrate) navigator.vibrate(60); if (g.lives <= 0) return over(); break; }
    g.coins = g.coins.filter(c => { if (Math.abs(c.x - g.x) < 24 && c.y > g.y - 24 && c.y < g.y + 44) { g.score += 25; return false; } return true; });
    hud(); draw(); raf = requestAnimationFrame(loop);
  }
  function draw() {
    ctx.fillStyle = "#15171c"; ctx.fillRect(0, 0, W, H);
    for (let y = -60; y < H; y += 60) { ctx.fillStyle = "#e4e6eb"; ctx.fillRect(W / 2 - 3, y + g.road, 6, 30); }
    for (let y = -40; y < H; y += 40) { const a = (Math.floor((y + g.road * 0.667) / 40) % 2) === 0; ctx.fillStyle = a ? "#dc0000" : "#f1f1f3"; ctx.fillRect(0, y + (g.road * 0.667) % 40, 14, 40); ctx.fillRect(W - 14, y + (g.road * 0.667) % 40, 14, 40); }
    g.coins.forEach(c => { ctx.fillStyle = "#ffd400"; ctx.beginPath(); ctx.arc(c.x, c.y, 11, 0, 7); ctx.fill(); ctx.fillStyle = "#8a6d00"; ctx.font = "bold 13px system-ui"; ctx.textAlign = "center"; ctx.fillText("★", c.x, c.y + 5); });
    g.obs.forEach(o => {
      if (o.k === "pneu") { ctx.fillStyle = "#050506"; ctx.beginPath(); ctx.arc(o.x, o.y, 17, 0, 7); ctx.fill(); ctx.fillStyle = "#dc0000"; ctx.beginPath(); ctx.arc(o.x, o.y, 7, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = "#ff7a00"; ctx.beginPath(); ctx.moveTo(o.x, o.y - 18); ctx.lineTo(o.x + 15, o.y + 14); ctx.lineTo(o.x - 15, o.y + 14); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(o.x - 8, o.y + 2, 16, 4); }
    });
    car(g.x, g.y, g.col, g.inv > 0 && Math.floor(g.inv * 10) % 2 === 0);
  }
  function idleDraw() { reset(); draw(); }
  $("#gStart").addEventListener("click", start);
  $("#gPause").addEventListener("click", togglePause);
  $("#gTeam").addEventListener("change", () => { if (st === "idle" || st === "over") idleDraw(); else g.col = TEAM[$("#gTeam").value].c1; });
  const hold = (id, k) => { const b = $(id); ["pointerdown"].forEach(e => b.addEventListener(e, ev => { ev.preventDefault(); keys[k] = true; })); ["pointerup", "pointerleave", "pointercancel"].forEach(e => b.addEventListener(e, () => { keys[k] = false; })); };
  hold("#gLeft", "l"); hold("#gRight", "r");
  window.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase(); if (tag === "input" || tag === "textarea" || tag === "select") return;
    const k = e.key.toLowerCase(), inView = (() => { const r = cv.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; })();
    if (k === "arrowleft" || k === "a") { keys.l = true; if (inView && st === "play") e.preventDefault(); }
    else if (k === "arrowright" || k === "d") { keys.r = true; if (inView && st === "play") e.preventDefault(); }
    else if ((k === " " || k === "enter") && inView && tag !== "button") { e.preventDefault(); if (st === "idle" || st === "over") start(); else togglePause(); }
    else if (k === "p" && inView) togglePause();
  });
  window.addEventListener("keyup", (e) => { const k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") keys.l = false; if (k === "arrowright" || k === "d") keys.r = false; });
  const drag = (ev) => { if (st !== "play") return; const r = cv.getBoundingClientRect(); g.x = Math.max(40, Math.min(W - 40, (ev.clientX - r.left) / r.width * W)); };
  cv.addEventListener("pointerdown", (ev) => { if (st === "idle" || st === "over") { start(); return; } drag(ev); cv.setPointerCapture(ev.pointerId); });
  cv.addEventListener("pointermove", (ev) => { if (ev.buttons || ev.pointerType === "touch") drag(ev); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && st === "play") togglePause(); });
  idleDraw();
}
/* ===== Simulador de carreira F1 (Arthur Melo) ===== */
const LENDAS = [["Michael Schumacher",7,91],["Lewis Hamilton",7,105],["Juan Manuel Fangio",5,24],["Alain Prost",4,51],["Sebastian Vettel",4,53],["Max Verstappen",4,63],["Ayrton Senna",3,41],["Jackie Stewart",3,27],["Niki Lauda",3,25],["Jim Clark",2,25]];
const TEAM_STR = { mercedes:.92, ferrari:.86, mclaren:.85, redbull:.84, williams:.6, racing:.62, alpine:.55, audi:.52, haas:.5, aston:.5, cadillac:.4 };
const PTS = [25,18,15,12,10,8,6,4,2,1], SPR = [8,7,6,5,4,3,2,1];
const GP = [
 {n:"Austrália",c:"Melbourne",r:.25},{n:"China",c:"Xangai",r:.3,s:1},{n:"Japão",c:"Suzuka",r:.3},{n:"Bahrein",c:"Sakhir",r:0},
 {n:"Arábia Saudita",c:"Jedá",r:.02},{n:"Miami",c:"Miami",r:.25,s:1},{n:"Canadá",c:"Montreal",r:.35,s:1},{n:"Mônaco",c:"Monte Carlo",r:.2},
 {n:"Barcelona",c:"Catalunha",r:.1},{n:"Áustria",c:"Spielberg",r:.3},{n:"Grã-Bretanha",c:"Silverstone",r:.4,s:1},{n:"Bélgica",c:"Spa-Francorchamps",r:.45},
 {n:"Hungria",c:"Hungaroring",r:.2},{n:"Holanda",c:"Zandvoort",r:.3,s:1},{n:"Itália",c:"Monza",r:.15},{n:"Madri",c:"Madring",r:.1},
 {n:"Azerbaijão",c:"Baku",r:.08},{n:"Singapura",c:"Marina Bay",r:.3,s:1},{n:"Estados Unidos",c:"Austin",r:.15},{n:"Cidade do México",c:"Hermanos Rodríguez",r:.1},
 {n:"São Paulo",c:"Interlagos",r:.45},{n:"Las Vegas",c:"Las Vegas",r:.03},{n:"Catar",c:"Lusail",r:.02},{n:"Abu Dhabi",c:"Yas Marina",r:.02}];
const STRAT = {
 agr:{n:"Agressiva",t:"S",col:"#e10600",sig:1.3,mean:.006,dnf:.02,d:"Pneus macios: mais ultrapassagens, mais risco."},
 equ:{n:"Equilibrada",t:"M",col:"#ffd500",sig:1,mean:0,dnf:0,d:"Pneus médios: o meio-termo."},
 con:{n:"Conservadora",t:"H",col:"#f2f2f2",sig:.75,mean:-.004,dnf:-.012,d:"Pneus duros: pouca emoção, poucos abandonos."}};
const DEV = {
 now:{n:"Evolução imediata",a:.025,b:-.01,d:"Carro melhor agora, pior no ano seguinte."},
 bal:{n:"Equilibrado",a:.008,b:.008,d:"Ganhos pequenos nos dois anos."},
 fut:{n:"Projeto do futuro",a:-.01,b:.03,d:"Sacrifica este ano para o próximo."}};
const FOCUS = {rit:"Ritmo (+evolução)",con:"Consistência (+chuva)",fis:"Físico (freia o declínio)"};
const NOVOS = ["Matteo Rossi","Lucas Duarte","Jonas Becker","Kenji Mori","Liam O'Connor","Théo Laurent","Mateus Vidal","Aarav Shah","Nikolai Petrov","Diego Salas","Ethan Clarke","Hugo Bernard","Tomás Ibarra","Felix Aaltonen","Sven Lindqvist","Rafael Moreira","Jun Takeda","Ivan Morel","Bruno Castelli","Oskar Nyberg"];
const CAUSAS = ["falha no motor","colisão","furo","problema no câmbio","falha hidráulica","superaquecimento","erro de pilotagem"];
const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const careerIdx = (t, w, p, peak) => Math.round(50 + 49 * (1 - Math.exp(-(t * 10 + w * 0.5 + p * 0.2 + Math.max(0, peak - 70) * 0.5) / 90)));
const tierOf = (i) => i >= 90 ? "O Campeão" : i >= 75 ? "Craque" : "Novato";
const codeOf = (nome) => { const t = String(nome).replace(/\bJr\.?/i, "").trim().split(/\s+/); const s = (t[t.length - 1] || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase(); return s || "PIL"; };
const okColor = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d;
const helmetSvg = (c1, c2, num, sz) => `<svg class="helmet" width="${sz || 64}" height="${sz || 64}" viewBox="0 0 64 64" role="img" aria-label="Capacete número ${esc(num)}"><path d="M8 40c0-17 11-30 26-30 14 0 22 10 22 22v10c0 4-3 7-7 7H15c-4 0-7-3-7-9z" fill="${c1}"/><path d="M8 40c0-6 1-11 4-16 6 2 14 4 44 6v6H8z" fill="${c2}"/><path d="M34 26h22c0 5-1 9-3 12H34z" fill="#0d0f13"/><path d="M36 28h18c0 3-1 6-2 8H36z" fill="#2a3a52"/><text x="22" y="53" font-size="12" font-weight="800" fill="#fff" stroke="#000" stroke-width=".8" paint-order="stroke" text-anchor="middle">${esc(num)}</text></svg>`;
const tyre = (k) => `<span class="tyre" style="--tc:${STRAT[k].col}" aria-hidden="true">${STRAT[k].t}</span>`;
let SIM = null, BUSY = false;
const RK = "paddock26-sim-ranking", SK = "paddock26-sim-save";
const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const lsSet = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } };
const loadRank = () => lsGet(RK) || [];
const saveRank = (r) => lsSet(RK, r.slice(-30));
function saveGame() { if (!SIM) return; const c = JSON.parse(JSON.stringify(SIM)); c.log.forEach((l, i) => { if (i < c.log.length - 1) delete l.races; }); lsSet(SK, c); }

function baseGrid() {
  const by = {};
  PILOTOS.filter(p => p.num !== 21 && p.num !== 99).forEach(p => (by[p.equipe] = by[p.equipe] || []).push(p));
  const g = [];
  Object.keys(TEAM).forEach(k => (by[k] || []).slice(0, 2).forEach((p, i) => g.push({ nome: p.nome, code: codeOf(p.nome), team: k, seat: i, ovr: clamp(68 + 30 * Math.sqrt((p.pontos || 0) / 402), 68, 97), wet: (Math.random() - .4) * .06, age: 20 + Math.floor(Math.random() * 16) })));
  return g;
}
function evolveGrid(S) {
  S.grid.forEach(r => {
    r.age++; r.ovr = clamp(Math.min(r.ovr, 100) + (r.age <= 27 ? .9 + gauss() : r.age <= 33 ? gauss() * .8 : -1.2 + gauss() * .5), 64, 97);
    if (r.age >= 42 || (r.age >= 38 && Math.random() < .3)) {
      const used = S.grid.map(x => x.nome), nome = rnd(NOVOS.filter(n => !used.includes(n))) || "Novo Piloto";
      S.news.push(`${r.nome} se aposenta; ${nome} chega à ${TEAM[r.team].nome}`);
      Object.assign(r, { nome, code: codeOf(nome), ovr: 68 + Math.random() * 14, age: 19 + Math.floor(Math.random() * 4), wet: (Math.random() - .4) * .06 });
    }
  });
}
const carOf = (S, d) => S.str[d.team] + (d.team === S.team ? S.carNow : 0);
function weekend(S, D, gp) {
  const wet = Math.random() < gp.r, sc = Math.random() < .35, st = STRAT[S.tyre], sg = (S.diff === "pro" ? .075 : .06);
  const sc_ = (d, s) => .5 * d.ovr / 100 + .5 * carOf(S, d) + (wet ? d.wet : 0) + (d.me ? st.mean : 0) + gauss() * s * (wet ? 1.6 : 1);
  const q = D.map(d => ({ d, v: sc_(d, sg * .6) })).sort((a, b) => b.v - a.v);
  q.forEach((x, i) => { x.d.grid = i + 1; x.d.tags = []; x.d.sprint = 0; x.d.rpts = 0; }); q[0].d.pol++;
  if (gp.s) D.map(d => ({ d, v: sc_(d, sg * (sc ? .7 : 1) * (d.me ? st.sig : 1)) + (23 - d.grid) * .002 })).sort((a, b) => b.v - a.v)
    .forEach((x, i) => { x.d.sprint = i + 1; if (i < 8) { x.d.pts += SPR[i]; x.d.rpts += SPR[i]; } });
  const res = D.map(d => {
    const dnfP = clamp(.035 + (1 - carOf(S, d)) * .03 + (d.me ? st.dnf : 0) + (wet ? .015 : 0), .01, .2), dnf = Math.random() < dnfP, pit = Math.random() < .04;
    return { d, dnf, pit, v: dnf ? -9 : sc_(d, sg * (sc ? .7 : 1) * (d.me ? st.sig : 1)) + (23 - d.grid) * .0015 - (pit ? .03 : 0) };
  }).sort((a, b) => b.v - a.v);
  const fin = res.filter(x => !x.dnf), flc = fin.slice(0, 10).length ? rnd(fin.slice(0, 10)) : null;
  res.forEach((x, i) => {
    const d = x.d; d.rpos = x.dnf ? 99 : i + 1;
    if (!x.dnf && i < 10) { d.pts += PTS[i]; d.rpts += PTS[i]; }
    if (!x.dnf && i === 0) { d.w++; if (wet) d.ww++; }
    if (!x.dnf && i < 3) d.p++;
    if (x === flc) d.fl++;
    if (d.me) {
      if (d.grid === 1) d.tags.push("Pole");
      if (!x.dnf && i === 0) d.tags.push("Vitória");
      else if (!x.dnf && i < 3) d.tags.push("Pódio");
      if (x === flc) d.tags.push("Volta mais rápida");
      if (d.grid === 1 && !x.dnf && i === 0 && x === flc) { d.tags.push("Grand Chelem"); d.chelem++; }
      if (x.dnf) { d.tags.push("Abandono: " + rnd(CAUSAS)); d.dnf++; }
      if (x.pit) d.tags.push("Pit lento");
      if (gp.s) d.tags.push("Sprint P" + d.sprint);
    }
  });
  return { wet, sc, win: res[0].d.code };
}
function simSeason(S) {
  const D = S.grid.map(r => ({ code: r.code, nome: r.nome, team: r.team, ovr: r.ovr, wet: r.wet, me: false }));
  D.push({ code: S.code, nome: S.name, team: S.team, ovr: S.ovr, wet: S.wet, me: true });
  D.forEach(d => Object.assign(d, { pts: 0, w: 0, p: 0, pol: 0, fl: 0, ww: 0, dnf: 0, chelem: 0, grid: 0 }));
  const me = D.find(d => d.me), tm = D.find(d => !d.me && d.team === S.team), races = []; let ahead = 0;
  GP.forEach((gp, i) => {
    const r = weekend(S, D, gp);
    if (me.rpos < tm.rpos) ahead++;
    races.push({ rd: i + 1, gp: gp.n, wet: r.wet, sc: r.sc, grid: me.grid, pos: me.rpos === 99 ? 0 : me.rpos, pts: me.rpts, tags: me.tags.slice(), win: r.win });
  });
  const order = D.slice().sort((a, b) => b.pts - a.pts || b.w - a.w || b.p - a.p);
  const cons = {}; D.forEach(d => cons[d.team] = (cons[d.team] || 0) + d.pts);
  return { me, tm, races, ahead, order, cons: Object.keys(cons).map(k => ({ k, pts: cons[k] })).sort((a, b) => b.pts - a.pts), champ: order[0] === me };
}
function radio(r) {
  if (r.champ) return "É isso! Somos campeões do mundo! Que temporada, pessoal, obrigado a todos!";
  if (r.w >= 3) return "Que temporada! Várias vitórias, mas ainda falta o título. Vamos buscar.";
  if (r.w) return "P1, P1! Vitória! Obrigado, time, que carro incrível!";
  if (r.p) return "Pódio! Bom trabalho, vamos seguir empurrando.";
  if (r.pts > 40) return "Bons pontos esta temporada. Vamos continuar evoluindo.";
  return "Faltou ritmo este ano... vamos entender o que aconteceu e voltar mais fortes.";
}
function playYear(focus) {
  const S = SIM, year = 2026 + S.age - 18;
  const dv = DEV[S.dev]; S.carNow = S.carCarry + dv.a; S.carCarry = dv.b;
  const R = simSeason(S), me = R.me, pos = R.order.indexOf(me) + 1;
  S.tot.pts += me.pts; S.tot.w += me.w; S.tot.p += me.p; S.tot.pol += me.pol; S.tot.fl += me.fl; S.tot.ww += me.ww; S.tot.dnf += me.dnf; S.tot.ch += me.chelem; S.tot.gp += GP.length;
  if (R.champ) { S.tot.t++; S.titles.push({ year, age: S.age, team: S.team }); }
  const rec = { year, age: S.age, team: S.team, teamN: TEAM[S.team].nome, ovr: Math.round(S.ovr), pos, pts: me.pts, w: me.w, p: me.p, pol: me.pol, champ: R.champ, champName: R.order[0].nome, ahead: R.ahead, tmCode: R.tm.code, tyre: S.tyre, dev: S.dev,
    races: R.races, stand: R.order.map(d => ({ code: d.code, nome: d.nome, team: d.team, pts: d.pts, w: d.w, me: d.me })), cons: R.cons, radio: radio({ champ: R.champ, w: me.w, p: me.p, pts: me.pts }) };
  S.log.push(rec);
  S.news.push(R.champ ? `${S.name} é campeão mundial de ${year}!` : me.w ? `${S.name} vence ${me.w} GP${me.w > 1 ? "s" : ""} em ${year} e termina em ${pos}º` : `${S.name} termina ${year} em ${pos}º com ${me.pts} pontos`);
  if (!R.champ) S.news.push(`${R.order[0].nome} é campeão de ${year}`);
  Object.keys(TEAM).forEach(k => { S.str[k] = clamp(S.str[k] + gauss() * .045, .3, .98); });
  evolveGrid(S); S.age++; develop(S, focus);
  return rec;
}
function develop(S, focus) {
  const g = S.age <= 27 ? (S.pot - S.ovr) * .15 + gauss() * 1.2 : S.age <= 32 ? gauss() * .8 : -(1.4 + Math.random() * 1.4) * (focus === "fis" ? .55 : 1);
  S.ovr = clamp(S.ovr + g + (S.age <= 27 && focus === "rit" ? 1.2 : 0) + (focus === "con" ? .4 : 0), 55, 99);
  if (focus === "con") S.wet = clamp(S.wet + .005, -.03, .07);
  S.peak = Math.max(S.peak, S.ovr);
}
function transfer() {
  const S = SIM, cur = S.str[S.team];
  const better = Object.keys(TEAM).filter(k => k !== S.team && S.str[k] > cur).sort((a, b) => S.str[b] - S.str[a]);
  if (!better.length || Math.random() > clamp(.15 + (S.ovr - 75) / 80, .05, .6)) return null;
  const k = better[Math.min(better.length - 1, Math.floor(Math.random() * Math.min(3, better.length)))];
  const cands = S.grid.filter(x => x.team === k).sort((a, b) => a.ovr - b.ovr), out = cands[0];
  if (out) out.team = S.team;
  S.team = k; S.carCarry = 0; S.news.push(`${S.name} assina com a ${TEAM[k].nome}`); return k;
}
const mustRetire = () => SIM.age >= 41 || (SIM.age >= 34 && SIM.ovr < 70);
function newSim() {
  const team = $("#sTeam").value, diff = $("#sDiff").value, name = ($("#sName").value.trim() || "Piloto").slice(0, 24);
  const num = clamp(parseInt($("#sNum").value, 10) || 7, 1, 99);
  const grid = baseGrid(), seat = grid.filter(g => g.team === team).sort((a, b) => b.seat - a.seat)[0];
  if (seat) grid.splice(grid.indexOf(seat), 1);
  const S = { name, code: codeOf(name), num, c1: okColor($("#sC1").value, "#e10600"), c2: okColor($("#sC2").value, "#ffffff"), team, diff, mode: $("#sMode").value, age: 18, ovr: 62 + Math.random() * 8, pot: diff === "am" ? 78 + Math.random() * 14 : 72 + Math.random() * 16, peak: 0, wet: (Math.random() - .4) * .04,
    str: Object.assign({}, TEAM_STR), grid, log: [], titles: [], news: [`${name} estreia na ${TEAM[team].nome}`], tot: { t: 0, w: 0, p: 0, pol: 0, pts: 0, fl: 0, ww: 0, dnf: 0, ch: 0, gp: 0 }, focus: "rit", tyre: "equ", dev: "bal", carNow: 0, carCarry: 0 };
  S.peak = S.ovr; return S;
}
function startSim() {
  SIM = newSim();
  if (SIM.mode === "fast") { while (true) { playYear(rnd(["rit", "con", "fis"])); if (mustRetire()) break; if (SIM.age > 21 && Math.random() < .5) transfer(); SIM.tyre = rnd(["agr", "equ", "con"]); SIM.dev = rnd(["now", "bal", "fut"]); } return finish(); }
  saveGame(); renderYear(null); ticker();
}
function ticker() {
  const base = SIM ? SIM.news.slice(-8) : ["Simulador de carreira: assine com uma equipe e comece aos 18 anos", "Antonelli é o mais jovem campeão da história", "24 GPs, sprints, chuva e safety car: será que você supera as lendas?"];
  const h = base.map(n => `<span>${esc(n)}</span>`).join("");
  $("#simTicker").innerHTML = h + h;
}
const opts = (g, items, cur, tyreIcon) => `<div class="opt-grid" role="group" aria-label="${g === "focus" ? "Foco de treino" : g === "tyre" ? "Estratégia de pneus" : "Desenvolvimento do carro"}">${Object.keys(items).map(k => { const it = items[k]; return `<button type="button" class="opt" data-g="${g}" data-v="${k}" aria-pressed="${cur === k}">${tyreIcon ? tyre(k) : ""}<b>${esc(typeof it === "string" ? it : it.n)}</b>${typeof it === "string" ? "" : `<small>${esc(it.d)}</small>`}</button>`; }).join("")}</div>`;
function seasonView(l) {
  const max = Math.max(1, l.stand[0].pts), top = l.stand.slice(0, 10), meIdx = l.stand.findIndex(x => x.me);
  const rows = top.concat(meIdx >= 10 ? [l.stand[meIdx]] : []);
  const tower = rows.map(x => { const p = l.stand.indexOf(x) + 1, t = TEAM[x.team]; return `<div class="tw-row${x.me ? " me" : ""}"><span class="tw-pos">${p}</span><span class="tw-team" style="background:${t.c1}"></span><span class="tw-code">${esc(x.code)}</span><span class="tw-bar"><i data-w="${Math.round(x.pts / max * 100)}" style="background:${t.c1}"></i></span><span class="tw-pts">${x.pts}</span></div>`; }).join("");
  const cmax = Math.max(1, l.cons[0].pts), cons = l.cons.map((c, i) => `<div class="tw-row"><span class="tw-pos">${i + 1}</span><span class="tw-team" style="background:${TEAM[c.k].c1}"></span><span class="tw-code">${esc(TEAM[c.k].nome)}</span><span class="tw-bar"><i data-w="${Math.round(c.pts / cmax * 100)}" style="background:${TEAM[c.k].c1}"></i></span><span class="tw-pts">${c.pts}</span></div>`).join("");
  const pod = [1, 0, 2].map(i => { const x = l.stand[i], t = TEAM[x.team]; return `<div class="pd p${i + 1}${x.me ? " me" : ""}"><span class="pd-code">${esc(x.code)}</span><div class="pd-blk" style="border-top-color:${t.c1}"><b>${i + 1}</b></div></div>`; }).join("");
  const race = l.races.map(r => `<tr><td class="num">${r.rd}</td><td>${esc(r.gp)}</td><td><span title="${r.wet ? "Chuva" : "Seco"}" aria-label="${r.wet ? "Chuva" : "Seco"}">${r.wet ? "🌧" : "☀"}</span>${r.sc ? ' <span title="Safety Car" aria-label="Safety Car">🚨</span>' : ""}</td><td class="num">${r.grid}</td><td class="num">${r.pos ? r.pos + "º" : "ABD"}</td><td class="num">${r.pts}</td><td class="tags">${r.tags.map(t => `<span class="tag${/Vit|Chelem/.test(t) ? " gold" : /Pole|Pódio/.test(t) ? " grn" : /Volta/.test(t) ? " pur" : /Aband/.test(t) ? " red" : ""}">${esc(t)}</span>`).join("")}</td></tr>`).join("");
  return `${l.champ ? `<div class="champ-banner">🏆 CAMPEÃO MUNDIAL ${l.year}</div>` : ""}
  <p class="${l.champ ? "" : "muted-d"}"><b>${l.year}</b>: ${l.pos}º lugar, ${l.pts} pontos, ${l.w} vitória(s), ${l.p} pódio(s), ${l.pol} pole(s). Campeão: ${l.champ ? "você" : esc(l.champName)}.</p>
  <div class="podium" role="img" aria-label="Pódio do campeonato: 1º ${esc(l.stand[0].nome)}, 2º ${esc(l.stand[1].nome)}, 3º ${esc(l.stand[2].nome)}">${pod}</div>
  <blockquote class="radio"><span>📻 Rádio da equipe</span>${esc(l.radio)}</blockquote>
  <p class="muted-d text-sm">Duelo com o companheiro (${esc(l.tmCode)}): você chegou à frente em <b>${l.ahead}</b> de ${GP.length} GPs.</p>
  <div class="two-col"><div><h4 class="h-s">Pilotos</h4><div class="tower">${tower}</div></div><div><h4 class="h-s">Construtores</h4><div class="tower">${cons}</div></div></div>
  <details class="mt-2"><summary>Corrida a corrida (${GP.length} GPs)</summary><div class="log-wrap table-wrap"><table class="table-d"><caption class="sr-only">Resultados por GP</caption><thead><tr><th class="num">Rd</th><th>GP</th><th>Clima</th><th class="num">Grid</th><th class="num">Result.</th><th class="num">Pts</th><th>Notas</th></tr></thead><tbody>${race}</tbody></table></div></details>`;
}
function animBars(root) { const go = () => root.querySelectorAll(".tw-bar i").forEach(i => i.style.width = i.dataset.w + "%"); reduced() ? go() : requestAnimationFrame(() => requestAnimationFrame(go)); }
function renderYear(last) {
  const S = SIM, el = $("#simPlay"), t = TEAM[S.team], year = 2026 + S.age - 18;
  const hist = S.log.length ? `<div class="log-wrap table-wrap"><table class="table-d"><caption class="sr-only">Histórico de temporadas</caption><thead><tr><th class="num">Ano</th><th class="num">Idade</th><th>Equipe</th><th class="num">OVR</th><th class="num">Pos.</th><th class="num">Pts</th><th class="num">Vit.</th><th></th></tr></thead><tbody>${S.log.slice().reverse().map(l => `<tr><td class="num">${l.year}</td><td class="num">${l.age}</td><td>${esc(l.teamN)}</td><td class="num">${l.ovr}</td><td class="num">${l.pos}º</td><td class="num">${l.pts}</td><td class="num">${l.w}</td><td>${l.champ ? "🏆" : ""}</td></tr>`).join("")}</tbody></table></div>` : "";
  el.innerHTML = `<div class="driver-head" style="--tc:${t.c1}">${helmetSvg(S.c1, S.c2, S.num, 56)}<div><h3>${esc(S.name)} <span class="muted-d">#${S.num}</span></h3><p class="muted-d mb-0">${S.age} anos · ${esc(t.nome)} · ${S.diff === "pro" ? "Pro" : "Amador"}</p></div></div>
  <div class="season-stats"><div><span>OVR</span><strong>${Math.round(S.ovr)}</strong></div><div><span>Títulos</span><strong>${S.tot.t}</strong></div><div><span>Vitórias</span><strong>${S.tot.w}</strong></div><div><span>Pódios</span><strong>${S.tot.p}</strong></div><div><span>Poles</span><strong>${S.tot.pol}</strong></div></div>
  ${last ? seasonView(last) : ""}
  <h4 class="h-s mt-2">Preparação da temporada ${year}</h4>
  <p class="muted-d text-sm mb-1">Treino</p>${opts("focus", FOCUS, S.focus)}
  <p class="muted-d text-sm mb-1 mt-1">Estratégia de pneus nas corridas</p>${opts("tyre", STRAT, S.tyre, true)}
  <p class="muted-d text-sm mb-1 mt-1">Desenvolvimento do carro</p>${opts("dev", DEV, S.dev)}
  <div class="btn-row-s mt-2"><button class="btn-primary-d" type="button" data-a="race">🚦 Apagar as luzes: ${year}</button>${last ? '<button class="btn-ghost-d" type="button" data-a="move">Pedir transferência</button>' : ""}<button class="btn-ghost-d" type="button" data-a="retire">Aposentar</button></div>
  ${hist}`;
  animBars(el);
}
function lights(cb) {
  if (reduced()) return cb();
  const ov = document.createElement("div"); ov.className = "lights-ov"; ov.setAttribute("role", "status");
  ov.innerHTML = '<div class="lamps">' + "<i></i>".repeat(5) + '</div><strong id="lgTxt">Prepare-se…</strong><small>Clique para pular</small>';
  const host = $("#simPlay"); host.appendChild(ov); ov.scrollIntoView({ block: "center", behavior: "auto" });
  const T = []; let done = false;
  const end = () => { if (done) return; done = true; T.forEach(clearTimeout); ov.remove(); cb(); };
  ov.addEventListener("click", end);
  const l = ov.querySelectorAll("i");
  l.forEach((x, i) => T.push(setTimeout(() => x.classList.add("on"), 450 * (i + 1))));
  T.push(setTimeout(() => { l.forEach(x => x.classList.remove("on")); $("#lgTxt", ov).textContent = "LUZES APAGADAS!"; T.push(setTimeout(end, 500)); }, 450 * 5 + 300 + Math.random() * 700));
}
function toastAch(S) { const have = S.ach || (S.ach = []); achievements(S).forEach(a => { if (!have.includes(a.k)) { have.push(a.k); toast("🏅 Conquista: " + a.t); } }); }
function achievements(S) {
  const t = S.tot, A = [], add = (k, c, tt, d) => c && A.push({ k, t: tt, d });
  add("pole", t.pol >= 10, "Caçador de poles", "10 ou mais poles");
  add("win", t.w >= 1, "Primeira vitória", "Venceu um GP");
  add("w25", t.w >= 25, "Máquina de vencer", "25 ou mais vitórias");
  add("rain", t.ww >= 3, "Rei da chuva", "3 vitórias com chuva");
  add("chelem", t.ch >= 1, "Grand Chelem", "Pole, vitória e volta mais rápida na mesma corrida");
  add("t1", t.t >= 1, "Campeão mundial", "1 título");
  add("t2", t.t >= 2, "Bicampeão", "2 títulos");
  add("t4", t.t >= 4, "Tetracampeão", "4 títulos");
  add("t7", t.t >= 7, "Heptacampeão", "7 títulos, como Schumacher e Hamilton");
  add("rook", S.titles.some(x => x.age <= 21), "Campeão precoce", "Título aos 21 anos ou menos");
  add("dyn", S.titles.some((x, i) => i && S.titles[i - 1].year === x.year - 1 && S.titles[i - 2] && S.titles[i - 2].year === x.year - 2), "Dinastia", "3 títulos seguidos");
  add("two", new Set(S.titles.map(x => x.team)).size >= 2, "Campeão em duas equipes", "Títulos por times diferentes");
  add("vet", t.gp >= 200, "Veterano", "200 ou mais GPs");
  add("under", S.titles.some(x => (S.log.find(l => l.year === x.year) || {}).team !== undefined && TEAM_STR[x.team] < .6), "Zebra", "Campeão com carro de meio ou fundo de grid");
  return A;
}
function finish() {
  const S = SIM, idx = careerIdx(S.tot.t, S.tot.w, S.tot.p, S.peak), tier = tierOf(idx);
  toastAch(S);
  const rank = loadRank(); const me = { name: S.name, idx, t: S.tot.t, w: S.tot.w, c1: S.c1, c2: S.c2, num: S.num, id: Date.now() }; rank.push(me); saveRank(rank); lsSet(SK, null);
  const all = LENDAS.map(l => ({ name: l[0], idx: careerIdx(l[1], l[2], l[2] * 1.8, 95), t: l[1], w: l[2] })).concat(rank).sort((a, b) => b.idx - a.idx || b.t - a.t);
  const pos = all.findIndex(x => x.id === me.id) + 1, ach = achievements(S);
  S.news.push(`${S.name} se aposenta: ${S.tot.t} título(s), ${S.tot.w} vitórias`);
  const txt = `${S.name} #${S.num}: carreira ${tier} (índice ${idx}), ${S.tot.t} título(s), ${S.tot.w} vitórias, ${S.tot.p} pódios em ${S.tot.gp} GPs. #${pos} no ranking do Paddock26.`;
  $("#simPlay").innerHTML = `<div class="career-card"><span class="tierlbl">${tier}</span><div class="cc-head">${helmetSvg(S.c1, S.c2, S.num, 72)}<h3>${esc(S.name)}</h3></div><p class="muted-d mb-0">${S.log.length} temporadas · ${S.tot.gp} GPs · pico de OVR ${Math.round(S.peak)}</p><div class="ovr" aria-label="Índice de carreira ${idx}">${idx}</div>
  <div class="tot"><div><b>${S.tot.t}</b><span>Títulos</span></div><div><b>${S.tot.w}</b><span>Vitórias</span></div><div><b>${S.tot.p}</b><span>Pódios</span></div><div><b>${S.tot.pol}</b><span>Poles</span></div><div><b>${S.tot.fl}</b><span>Voltas rápidas</span></div><div><b>${S.tot.pts}</b><span>Pontos</span></div></div>
  <p class="mt-2">Você ficou em <strong>${pos}º</strong> entre as maiores carreiras.</p></div>
  <h4 class="h-s mt-2">Conquistas (${ach.length})</h4><div class="ach">${ach.length ? ach.map(a => `<div class="ach-i" title="${esc(a.d)}"><b>🏅 ${esc(a.t)}</b><small>${esc(a.d)}</small></div>`).join("") : '<p class="muted-d">Nenhuma conquista desta vez.</p>'}</div>
  <div class="btn-row-s mt-2"><button class="btn-primary-d" type="button" id="sAgain">Nova carreira</button><button class="btn-ghost-d" type="button" id="sCopy">Copiar resultado</button></div>
  <div class="log-wrap table-wrap"><table class="table-d"><caption class="sr-only">Histórico de temporadas</caption><thead><tr><th class="num">Ano</th><th>Equipe</th><th class="num">OVR</th><th class="num">Pos.</th><th class="num">Pts</th><th class="num">Vit.</th><th></th></tr></thead><tbody>${S.log.map(l => `<tr><td class="num">${l.year}</td><td>${esc(l.teamN)}</td><td class="num">${l.ovr}</td><td class="num">${l.pos}º</td><td class="num">${l.pts}</td><td class="num">${l.w}</td><td>${l.champ ? "🏆" : ""}</td></tr>`).join("")}</tbody></table></div>`;
  $("#sAgain").addEventListener("click", () => { SIM = null; $("#simPlay").innerHTML = '<p class="muted-d">Ajuste as opções e assine um novo contrato.</p>'; $("#simSetup").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); checkSaved(); });
  $("#sCopy").addEventListener("click", () => { if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => toast("Resultado copiado.")).catch(() => toast("Não foi possível copiar.")); else toast("Cópia indisponível."); });
  ticker(); renderRank(me.id);
}
function renderRank() {
  const mine = loadRank(), only = $("#rankFilter [aria-pressed=true]").dataset.f === "mine";
  let all = mine.map(m => ({ ...m, me: true }));
  if (!only) all = all.concat(LENDAS.map(l => ({ name: l[0], idx: careerIdx(l[1], l[2], l[2] * 1.8, 95), t: l[1], w: l[2] })));
  all.sort((a, b) => b.idx - a.idx || b.t - a.t);
  $("#rankBody").innerHTML = all.slice(0, 10).map((x, i) => `<tr class="${x.me ? "me" : ""}"><td class="num">${i + 1}</td><td>${x.me ? helmetSvg(okColor(x.c1, "#e10600"), okColor(x.c2, "#fff"), x.num || "", 22) + " " : ""}${esc(x.name)}${x.me ? " (você)" : ""}</td><td class="num"><strong>${x.idx}</strong></td><td class="num">${x.t}</td><td class="num">${x.w}</td></tr>`).join("") || `<tr><td colspan="5" class="muted-d">Nenhuma carreira salva ainda.</td></tr>`;
}
function checkSaved() {
  const s = lsGet(SK), b = $("#sSaved");
  if (s && s.log && s.grid && s.str) { b.hidden = false; b.innerHTML = `<span>Carreira salva: <b>${esc(s.name)}</b>, ${s.age} anos, ${s.tot.t} título(s)</span> <button class="btn-ghost-d" type="button" id="sCont">Continuar</button>`; $("#sCont").addEventListener("click", () => { SIM = s; renderYear(s.log[s.log.length - 1] || null); ticker(); }); }
  else b.hidden = true;
}
function previewHelmet() { $("#sHelmet").innerHTML = helmetSvg(okColor($("#sC1").value, "#e10600"), okColor($("#sC2").value, "#fff"), clamp(parseInt($("#sNum").value, 10) || 7, 1, 99), 84); }
function setupSim() {
  $("#sTeam").innerHTML = Object.keys(TEAM).sort((a, b) => TEAM_STR[b] - TEAM_STR[a]).map(k => `<option value="${k}">${esc(TEAM[k].nome)}</option>`).join("");
  $("#sTeam").value = "williams";
  const hint = () => { const k = $("#sTeam").value, mate = baseGrid().find(g => g.team === k && g.seat === 0); $("#sTeamHint").textContent = "Força do carro: " + Math.round(TEAM_STR[k] * 100) + "/100" + (mate ? ". Companheiro: " + mate.nome + "." : "."); $("#sCar").style.width = Math.round(TEAM_STR[k] * 100) + "%"; $("#sCar").style.background = TEAM[k].c1; };
  $("#sTeam").addEventListener("change", hint); hint();
  ["#sC1", "#sC2", "#sNum"].forEach(s => $(s).addEventListener("input", previewHelmet)); previewHelmet();
  $("#sStart").addEventListener("click", startSim);
  $("#simPlay").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !SIM) return; const S = SIM;
    if (b.dataset.g) { S[b.dataset.g] = b.dataset.v; b.parentElement.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", String(x === b))); return; }
    const a = b.dataset.a; if (!a || BUSY) return;
    if (a === "race") { BUSY = true; lights(() => { BUSY = false; const r = playYear(S.focus); toastAch(S); if (mustRetire()) return finish(); saveGame(); renderYear(r); ticker(); $("#simPlay").scrollIntoView({ behavior: "auto", block: "start" }); }); }
    else if (a === "move") { const k = transfer(); toast(k ? "Proposta aceita: " + TEAM[k].nome : "Nenhuma equipe melhor quis você agora."); saveGame(); renderYear(S.log[S.log.length - 1]); ticker(); }
    else if (a === "retire") finish();
  });
  $$("#rankFilter button").forEach(b => b.addEventListener("click", () => { $$("#rankFilter button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); renderRank(); }));
  const tabs = [$("#tabSim"), $("#tabArc")], panels = [$("#simPanel"), $("#arcadePanel")];
  tabs.forEach((t, i) => t.addEventListener("click", () => { tabs.forEach((x, j) => { x.setAttribute("aria-selected", String(i === j)); panels[j].hidden = i !== j; }); }));
  checkSaved(); renderRank(); ticker();
}

function init() {
$(".hero-driver").src = IMGS.antonelli.src;
updateHero();
renderNews("all");
renderTables();
setupTabs();
renderPilots("");
CALENDARIO.forEach(c => { const k = circuitById(c.tipo); c.dist = k.km.toFixed(1).replace(".", ",") + " km"; c.voltas = k.voltas; });
CALENDARIO.forEach(c => { const p = PROXIMAS.find(x => x.id === c.id); if (!p) return; const feita = Date.parse(p.utc) + 2 * 36e5 < Date.now(); const prox = PROXIMAS.find(x => Date.parse(x.utc) + 2 * 36e5 > Date.now()); c.status = feita ? "Disputado" : (prox && prox.id === c.id ? "Próximo" : "Última etapa"); });
renderCalendar();
$$("#calGrid svg").forEach(placeStartLine);
$("#calGrid").addEventListener("click", (e) => { const a = e.target.closest("[data-circ]"); if (a) renderCircuit(circuitById(a.dataset.circ).id); });
renderGallery();
setupGallery();
countdown();
setupContact();
setupAuth();
setupA11y();
setupMisc();
setupCircuits();
renderAnalise();
renderAudit();
setupAnalise();
setupLive();
setupGame();
setupSim();
observeReveal();
const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { animateNumbers(); io2.disconnect(); } }));
io2.observe($("#contagem"));
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
})();
