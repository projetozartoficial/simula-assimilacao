"use strict";
/* Criador de mapas: o mundo depois do Colapso.
   - mbRuina(M): pega um mapa pronto "de antes" e mostra como ele está anos depois do Colapso:
     sem energia elétrica, carros virando sucata, mato rompendo o asfalto e entrando pelas janelas.
   - mapas novos: Refúgio na fazenda, Feira de escambo e Estrada abandonada.
   Fica antes de mapa/modelos.js, que monta a lista MA_MODELOS. */

// luzes elétricas que não existem mais (somem; às vezes alguém deixou uma lanterna ou velas no lugar)
const RU_LUZ_ELETRICA = [
  "luzteto",
  "luzbranca",
  "luzgrande",
  "lampada",
  "luzverm",
  "luzroxa",
  "luzverde",
  "luzazul"
];
// objetos que acendiam com energia: continuam ali, mas apagados
const RU_APAGADOS = [
  "poste",
  "vending",
  "servidor",
  "fliperama",
  "jukebox",
  "monitor",
  "neon",
  "lustre",
  "gerador"
];
const RU_CARROS = ["carro", "viatura", "van"];

function mbRuina(M, { mato = 1, seed = 7 } = {}) {
  const R = maRng(seed + M.w * 31 + M.h * 17);
  // 1. objetos: carros viram sucata, luz elétrica some, aparelhos ficam apagados
  const objs = [];
  for (const o of M.objs) {
    if (RU_CARROS.includes(o.t)) objs.push({ ...o, t: "carcaca", v: Math.floor(R() * 4) });
    else if (RU_LUZ_ELETRICA.includes(o.t)) {
      if (R() < 0.3) objs.push({ ...o, t: R() < 0.5 ? "lanterna" : "velas", lr: 0.8, v: 0 });
    } else if (RU_APAGADOS.includes(o.t)) objs.push({ ...o, lr: 0.01 });
    else objs.push(o);
  }
  M.objs = objs;
  // 2. onde já tem objeto (para o mato não cair em cima dos móveis)
  const ocup = new Set();
  for (const o of M.objs) {
    const T = MA_OBJ[o.t];
    if (!T || T.z === 0) continue;
    const w = T.w * (o.e || 1),
      h = T.h * (o.e || 1);
    for (let y = Math.floor(o.y - h / 2); y <= Math.floor(o.y + h / 2 - 0.01); y++)
      for (let x = Math.floor(o.x - w / 2); x <= Math.floor(o.x + w / 2 - 0.01); x++) ocup.add(x + "," + y);
  }
  // 3. mato rompendo o asfalto e a calçada; dentro, sujeira, folhas e trepadeiras
  let n = M.nx || 1;
  const por = (t, x, y, o = {}) =>
    M.objs.push({ id: "o" + n++, t, x, y, r: o.r || 0, v: o.v || 0, e: o.e || 1, seed: n * 7 + 3, n, ...o });
  const pavimento = "AseLK";
  for (let y = 0; y < M.h; y++)
    for (let x = 0; x < M.w; x++) {
      const i = y * M.w + x;
      const k = M.chao[i];
      const P = MA_PISO[k];
      if (!P || k === ".") continue;
      const livre = !ocup.has(x + "," + y);
      if (P.cat === "Exterior") {
        // no asfalto e na calçada o mato nasce nas rachaduras (objetos no chão, sem trocar o piso:
        // trocar casa por casa deixaria o chão quadriculado)
        const p = pavimento.includes(k) ? 0.12 : 0.07;
        if (livre && R() < p * mato) {
          const t = maPick(["trepadeira", "trepadeira", "juncos", "arbusto"], R);
          por(t, x + 0.5, y + 0.5, { v: Math.floor(R() * 3), r: Math.floor(R() * 4) * 90 });
        } else if (livre && R() < 0.002 * mato) por("flora", x + 0.5, y + 0.5, { v: Math.floor(R() * 3) });
      } else if (P.cat === "Interior" && livre) {
        const r = R();
        if (r < 0.02 * mato)
          por("trepadeira", x + 0.5, y + 0.5, { v: Math.floor(R() * 3), r: Math.floor(R() * 4) * 90 });
        else if (r < 0.035 * mato)
          por(R() < 0.5 ? "folhas" : "lixo", x + 0.5, y + 0.5, { r: Math.floor(R() * 4) * 90 });
      }
    }
  M.nx = n + 1;
  if (!M.amb || M.amb === "dia") M.amb = "sombrio";
  return M;
}

/* Refúgio na fazenda: paliçada com portão, torres de vigia, casa comunal, enfermaria, oficina,
   dormitório, hortas, galinheiro, poço e coletores de chuva; lá fora, a plantação e a estrada. */
function mbRefugioFazenda() {
  const B = mbNovo(44, 32, "G");
  // terreno: grama seca, estrada de terra até o portão
  B.fill(20, 26, 23, 31, "T");
  // paliçada
  B.fill(5, 3, 38, 25, "T");
  B.wall("h", 5, 3, 34, "madeira");
  B.wall("h", 5, 26, 34, "madeira");
  B.wall("v", 5, 3, 23, "madeira");
  B.wall("v", 39, 3, 23, "madeira");
  B.door("h", 21, 26, "portao");
  B.door("h", 22, 26, "portao");
  B.obj("torre", 7, 5);
  B.obj("torre", 37, 5);
  B.obj("torre", 7, 24);
  B.obj("torre", 37, 24);
  B.obj("sacosareia", 19, 24.5);
  B.obj("sacosareia", 25, 24.5);
  // casa comunal (refeitório e conselho)
  B.room(9, 5, 20, 11, "m", "madeira");
  B.door("h", 14, 12, "portad");
  B.door("h", 15, 12, "portad");
  B.door("h", 12, 5, "janela");
  B.door("h", 17, 5, "janela");
  B.obj("mesaj", 12, 8, { v: 0 });
  B.obj("mesaj", 17, 8, { v: 0 });
  B.obj("lareira", 14.5, 5.5);
  B.obj("radio", 19.5, 10.5);
  B.obj("velas", 12, 8, { lr: 0.9 });
  B.obj("velas", 17, 8, { lr: 0.9 });
  B.obj("caixotes", 10, 10);
  // enfermaria
  B.room(23, 5, 29, 10, "B", "madeira");
  B.door("h", 26, 11, "porta");
  B.obj("leito", 24.5, 6.5);
  B.obj("leito", 27.5, 6.5);
  B.obj("bancadal", 26, 9.6, { v: 0 });
  B.obj("velas", 26, 8, { lr: 0.7 });
  // dormitório
  B.room(31, 5, 37, 12, "m", "madeira");
  B.door("v", 31, 9, "porta");
  B.obj("camah", 33, 6.6);
  B.obj("camah", 35.5, 6.6);
  B.obj("camah", 33, 10.6);
  B.obj("camah", 35.5, 10.6);
  B.obj("lanterna", 34.3, 8.6, { lr: 0.6 });
  // oficina e arsenal
  B.room(28, 15, 37, 21, "c", "madeira");
  B.door("v", 28, 18, "portam");
  B.obj("gerador", 30, 16.5);
  B.obj("placasolar", 36, 16);
  B.obj("bancadaa", 33.5, 20.5);
  B.obj("armas", 36.5, 19);
  B.obj("barril", 29.5, 20.5, { v: 0 });
  B.obj("caixote", 30.6, 20.5);
  B.obj("lanterna", 32, 18, { lr: 0.8 });
  // pátio: fogueira, poço, coletores, varal
  B.obj("fogueira", 21.5, 16.5);
  B.obj("banco", 19.5, 16.5, { r: 90 });
  B.obj("banco", 23.5, 16.5, { r: 90 });
  B.obj("poco", 13, 15);
  B.obj("coletor", 21, 11.8);
  B.obj("coletor", 30, 11.8);
  B.obj("varal", 25, 14);
  // hortas e galinheiro
  [17, 19, 21].forEach(y => [10, 13, 16].forEach(x => B.obj("horta", x, y + 0.5, { v: (x + y) % 2 })));
  B.obj("galinheiro", 9, 23);
  B.obj("espantalho", 19, 20);
  // lá fora: plantação, árvores, carroça na estrada e uma carcaça de carro
  B.obj("plantacao", 2.5, 29);
  B.obj("plantacao", 41.5, 29);
  B.obj("plantacao", 41.5, 14);
  B.obj("arvore", 2, 4);
  B.obj("arvore", 42, 4, { v: 1 });
  B.obj("arvoreg", 2, 15);
  B.obj("carroca", 23.5, 29);
  B.obj("carcaca", 30, 29.5, { r: 70, v: 1 });
  B.obj("trepadeira", 30, 29.5);
  B.obj("armadilha", 12, 28);
  B.obj("flora", 3.5, 21.5, { v: 0 });
  B.txt("Casa comunal", 14.5, 6.4, { tam: 0.34 });
  B.txt("Enfermaria", 26, 8.2, { tam: 0.3 });
  B.txt("Dormitório", 34.3, 9.2, { tam: 0.3 });
  B.txt("Oficina", 32.5, 17.6, { tam: 0.3 });
  B.txt("Hortas", 13, 22.4, { tam: 0.3 });
  const M = B.done();
  M.amb = "noite";
  return M;
}

/* Feira de escambo: praça de terra entre ruínas, com bancas, carroças, guardas e fogo nos tambores. */
function mbFeira() {
  const B = mbNovo(36, 26, "K");
  B.fill(4, 4, 31, 21, "T");
  // ruínas de prédios nas pontas (paredes de concreto pela metade)
  B.fill(0, 0, 9, 3, "c");
  B.wall("h", 0, 4, 7, "concreto");
  B.wall("v", 10, 0, 2, "concreto");
  B.door("h", 3, 4, "janelaq");
  B.fill(26, 22, 35, 25, "c");
  B.wall("h", 28, 22, 8, "concreto");
  B.wall("v", 26, 23, 3, "concreto");
  B.obj("escombros", 8, 2);
  B.obj("escombros", 30, 24);
  // bancas em volta da praça
  [
    [7, 7],
    [12, 7],
    [17, 7],
    [24, 7],
    [29, 7],
    [7, 18],
    [12, 18],
    [24, 18],
    [29, 18]
  ].forEach(([x, y], i) => B.obj("banca", x, y, { v: i % 4, r: y > 10 ? 180 : 0 }));
  B.obj("carroca", 4.5, 12, { r: 90 });
  B.obj("carroca", 31.5, 13, { r: -90, v: 1 });
  B.obj("caixotes", 19, 17);
  B.obj("barril", 21.5, 17.5, { v: 0 });
  // centro: fogueira e o mural de recados
  B.obj("fogueira", 18, 12.5);
  B.obj("tambor", 10, 12.5);
  B.obj("tambor", 26, 12.5);
  B.obj("quadrop", 18, 4.6);
  B.obj("totem", 33, 4);
  // entrada vigiada
  B.obj("barricada", 2, 21);
  B.obj("barricada", 2, 23);
  B.obj("sacosareia", 6, 23.5);
  B.obj("trepadeira", 0.5, 8.5);
  B.obj("trepadeira", 35.5, 15.5);
  B.obj("arvore", 34, 20);
  B.obj("morta", 1.5, 15.5);
  B.txt("Feira", 18, 10.4);
  const M = B.done();
  M.amb = "sombrio";
  return M;
}

/* Estrada abandonada: rodovia rachada tomada pelo mato, carros parados, um ônibus atravessado,
   o posto de gasolina saqueado e uma barricada de saqueadores fechando a pista. */
function mbEstrada() {
  const B = mbNovo(44, 24, "F");
  B.fill(0, 9, 43, 14, "A");
  for (let x = 1; x < 43; x += 3) B.obj("listra", x + 1, 12, { v: 0 });
  // posto de gasolina e loja de conveniência
  B.fill(4, 2, 19, 8, "c");
  B.room(4, 2, 10, 6, "B", "concreto");
  B.door("h", 7, 7, "portaq");
  B.door("h", 5, 7, "janelaq");
  B.obj("gondola", 7, 3.6, { v: 0 });
  B.obj("caixareg", 9, 5.6);
  B.obj("prateleira", 6, 5.6, { v: 0 });
  B.obj("vidros", 5.5, 6.5);
  B.obj("lixo", 8.5, 4.5);
  B.obj("bomba", 13.5, 4.5);
  B.obj("bomba", 16.5, 4.5, { v: 1 });
  B.obj("bomba", 13.5, 7, { v: 2 });
  B.obj("placa", 19, 1.5);
  // pista: carcaças e o ônibus atravessado
  B.obj("carcaca", 6, 10.5, { r: 95 });
  B.obj("carcaca", 14, 13, { r: 80, v: 2 });
  B.obj("carcaca", 33, 10.5, { r: 100, v: 3 });
  B.obj("onibus", 24, 11.5, { r: 75 });
  B.obj("trepadeira", 24, 11);
  B.obj("trepadeira", 25, 12);
  // barricada de saqueadores e o acampamento deles
  B.obj("barricada", 38, 10);
  B.obj("barricada", 38, 12);
  B.obj("barricada", 38, 14);
  B.obj("sacosareia", 41, 8);
  B.obj("fogueira", 40.5, 18.5);
  B.obj("barraca", 38.5, 20.5);
  B.obj("barraca", 42, 20.5, { r: 90 });
  B.obj("caixotes", 42, 17);
  B.obj("ossos", 36, 17.5);
  B.obj("armadilha", 31, 16.5);
  // mata dos dois lados
  [
    [2, 18],
    [6, 21],
    [11, 17],
    [15, 21],
    [21, 19],
    [27, 21],
    [30, 3],
    [35, 4],
    [40, 3],
    [25, 3]
  ].forEach(([x, y], i) => B.obj(i % 3 ? "arvore" : "arvoreg", x, y, { v: i % 2 }));
  B.obj("flora", 18.5, 17.5, { v: 1 });
  B.obj("flora", 29.5, 6.5, { v: 0 });
  B.obj("tronco", 9, 16);
  B.txt("Posto", 13, 2.6, { tam: 0.36 });
  const M = mbRuina(B.done(), { mato: 0.6, seed: 3 });
  M.amb = "noite";
  return M;
}
