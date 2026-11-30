"use strict";
/* Criador de mapas: objetos do mundo depois do Colapso (Assimilação RPG).
   Refúgios, barricadas, hortas, escambo, sucata, rádio, cultos e a vegetação tomando tudo.
   Entram na categoria "Pós-Colapso", a primeira da paleta. Arte original, vista de cima. */
const MA_OBJS_COLAPSO = [
  {
    id: "barricada",
    nome: "Barricada de sucata",
    cat: "Pós-Colapso",
    w: 2,
    h: 1,
    cores: ["#5a4030", "#4a4c50"],
    draw: (g, W, H, R, c) => {
      // tábuas e chapas cruzadas, com pregos e arame
      for (let i = 0; i < 7; i++) {
        g.save();
        g.translate(W * (0.1 + i * 0.13), H * (0.5 + (R() - 0.5) * 0.25));
        g.rotate((R() - 0.5) * 0.9);
        const cor = i % 3 === 1 ? maPick(["#5e6268", "#6a5a4a", "#7a3a22"], R) : maTone(c, (R() - 0.5) * 0.3);
        maBox(g, -W * 0.09, -H * 0.36, W * 0.18, H * 0.72, 2, cor, { k: 0.2 });
        g.restore();
      }
      maLine(
        g,
        [
          [W * 0.04, H * 0.3],
          [W * 0.96, H * 0.36]
        ],
        "#9a9a9a",
        maLW(0.8)
      );
      maLine(
        g,
        [
          [W * 0.04, H * 0.68],
          [W * 0.96, H * 0.62]
        ],
        "#9a9a9a",
        maLW(0.8)
      );
    }
  },
  {
    id: "sacosareia",
    nome: "Sacos de areia",
    cat: "Pós-Colapso",
    w: 2,
    h: 1,
    cores: ["#8a7a58", "#6a6248"],
    draw: (g, W, H, R, c) => {
      for (let fila = 0; fila < 2; fila++)
        for (let i = 0; i < 4; i++) {
          const x = W * (0.06 + i * 0.23 + (fila ? 0.11 : 0));
          if (x > W * 0.8) continue;
          maEll(g, x + W * 0.1, H * (0.32 + fila * 0.36), W * 0.12, H * 0.2, maTone(c, (R() - 0.5) * 0.2), {
            k: 0.2
          });
        }
    }
  },
  {
    id: "torre",
    nome: "Torre de vigia",
    cat: "Pós-Colapso",
    w: 2,
    h: 2,
    z: 2,
    cores: ["#5a4030", "#3e2b1f"],
    luz: { r: 3, c: "#ffb45a" },
    draw: (g, W, H, R, c) => {
      // quatro pés, plataforma de tábuas e um telhado de lona
      [
        [0.12, 0.12],
        [0.88, 0.12],
        [0.12, 0.88],
        [0.88, 0.88]
      ].forEach(([a, b]) => maCirc(g, W * a, H * b, W * 0.06, maTone(c, -0.2)));
      maBox(g, W * 0.14, H * 0.14, W * 0.72, H * 0.72, 3, c, { k: 0.15 });
      g.strokeStyle = maA(MA_INK, 0.45);
      g.lineWidth = maLW(0.8);
      for (let i = 1; i < 6; i++) {
        g.beginPath();
        g.moveTo(W * 0.14, H * (0.14 + i * 0.12));
        g.lineTo(W * 0.86, H * (0.14 + i * 0.12));
        g.stroke();
      }
      maBox(g, W * 0.2, H * 0.2, W * 0.4, H * 0.3, 2, "#4a5a3a", { k: 0.25 });
      maCirc(g, W * 0.7, H * 0.7, W * 0.05, "#ffcf6a", { ink: true });
    }
  },
  {
    id: "horta",
    nome: "Horta (canteiro)",
    cat: "Pós-Colapso",
    w: 2,
    h: 1,
    cores: ["#4a3424", "#3a2a1e"],
    draw: (g, W, H, R, c) => {
      maBox(g, W * 0.03, H * 0.08, W * 0.94, H * 0.84, 2, "#6a4a30", { k: 0.1 });
      maBox(g, W * 0.07, H * 0.16, W * 0.86, H * 0.68, 1, c, { ink: false, k: 0.05 });
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 2; j++)
          mLeaf(
            g,
            W * (0.14 + i * 0.145),
            H * (0.33 + j * 0.34),
            W * 0.06,
            R,
            maPick(["#4a7a32", "#5a8a3a", "#6a8a2a", "#8a6a2a"], R)
          );
    }
  },
  {
    id: "galinheiro",
    nome: "Galinheiro",
    cat: "Pós-Colapso",
    w: 2,
    h: 2,
    cores: ["#6a4a30"],
    draw: (g, W, H, R, c) => {
      maBox(g, W * 0.05, H * 0.05, W * 0.9, H * 0.9, 2, "#6a5a3a", { k: 0.08 });
      maBox(g, W * 0.06, H * 0.06, W * 0.4, H * 0.4, 2, c, { k: 0.2 });
      g.strokeStyle = maA("#c8c8c8", 0.5);
      g.lineWidth = maLW(0.5);
      for (let i = 1; i < 9; i++) {
        g.beginPath();
        g.moveTo(W * (0.05 + i * 0.1), H * 0.05);
        g.lineTo(W * (0.05 + i * 0.1), H * 0.95);
        g.stroke();
      }
      for (let i = 0; i < 5; i++) {
        const x = W * (0.5 + R() * 0.38),
          y = H * (0.5 + R() * 0.38);
        maEll(g, x, y, W * 0.05, W * 0.035, maPick(["#e8e0d0", "#8a5a2a", "#2a2a2a"], R), { rot: R() * 3 });
        maCirc(g, x + W * 0.04, y, W * 0.012, "#c8302a", { ink: false });
      }
    }
  },
  {
    id: "coletor",
    nome: "Coletor de água da chuva",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    cores: ["#2a5a8a", "#2a6a4a", "#5a5e64"],
    draw: (g, W, H, R, c) => {
      maCirc(g, W / 2, H / 2, W * 0.4, c, { k: 0.2 });
      maCirc(g, W / 2, H / 2, W * 0.3, maTone(c, -0.2), { k: 0.1 });
      maCirc(g, W / 2, H / 2, W * 0.22, "#1d3a4a", { k: 0.4 });
      maLine(
        g,
        [
          [W / 2, H / 2],
          [W * 0.95, H * 0.1]
        ],
        "#6a6e74",
        maLW(2)
      );
    }
  },
  {
    id: "carcaca",
    nome: "Carro enferrujado",
    cat: "Pós-Colapso",
    w: 1,
    h: 2,
    cores: ["#6a3a22", "#5a4a3a", "#4a3a2e", "#3a4a3a"],
    draw: (g, W, H, R, c) => {
      mCar(g, W, H, c);
      // ferrugem, vidro quebrado e mato subindo
      maSpeck(
        g,
        W * 0.1,
        H * 0.06,
        W * 0.8,
        H * 0.88,
        R,
        40,
        ["#8a4a1a", "#5a2a12", "#a0622a"],
        W * 0.01,
        W * 0.04
      );
      maSpeck(g, W * 0.2, H * 0.2, W * 0.6, H * 0.15, R, 18, ["#cfe0e8", "#8aa0aa"], W * 0.005, W * 0.015);
      for (let i = 0; i < 3; i++)
        mLeaf(
          g,
          W * (0.15 + R() * 0.7),
          H * (0.1 + R() * 0.8),
          W * 0.14,
          R,
          maPick(["#3a5a28", "#4a6a2a"], R)
        );
    }
  },
  {
    id: "placasolar",
    nome: "Placa solar improvisada",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    draw: (g, W, H, R) => {
      g.save();
      g.translate(W / 2, H / 2);
      g.rotate(0.2);
      maBox(g, -W * 0.4, -H * 0.3, W * 0.8, H * 0.6, 2, "#1d2a4a", { k: 0.25 });
      g.strokeStyle = maA("#8aa8d8", 0.5);
      g.lineWidth = maLW(0.6);
      for (let i = 1; i < 4; i++) {
        g.beginPath();
        g.moveTo(-W * 0.4 + i * W * 0.2, -H * 0.3);
        g.lineTo(-W * 0.4 + i * W * 0.2, H * 0.3);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(-W * 0.4, 0);
      g.lineTo(W * 0.4, 0);
      g.stroke();
      g.restore();
      maLine(
        g,
        [
          [W * 0.5, H * 0.8],
          [W * 0.9, H * 0.95]
        ],
        "#1a1a1a",
        maLW(1.4)
      );
    }
  },
  {
    id: "radio",
    nome: "Rádio de ondas curtas",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    luz: { r: 1.2, c: "#ffcf6a" },
    draw: (g, W, H, R) => {
      maBox(g, W * 0.08, H * 0.15, W * 0.84, H * 0.7, 3, "#5a4030", { k: 0.15 });
      maBox(g, W * 0.16, H * 0.25, W * 0.42, H * 0.5, 2, "#2a2c2e", { k: 0.2 });
      for (let i = 0; i < 4; i++)
        maLine(
          g,
          [
            [W * 0.2, H * (0.33 + i * 0.1)],
            [W * 0.54, H * (0.33 + i * 0.1)]
          ],
          "#4a4c4e",
          maLW(0.7)
        );
      maCirc(g, W * 0.72, H * 0.38, W * 0.08, "#c8b890");
      maCirc(g, W * 0.72, H * 0.62, W * 0.06, "#c8b890");
      maLine(
        g,
        [
          [W * 0.86, H * 0.18],
          [W * 0.98, H * 0.02]
        ],
        "#9a9a9a",
        maLW(1)
      );
    }
  },
  {
    id: "carroca",
    nome: "Carroça",
    cat: "Pós-Colapso",
    w: 1,
    h: 2,
    cores: ["#6a4a30", "#5a4028"],
    draw: (g, W, H, R, c) => {
      [0.3, 0.7].forEach(b => {
        maBox(g, W * 0.02, H * b - H * 0.08, W * 0.12, H * 0.16, 2, "#2a1e14");
        maBox(g, W * 0.86, H * b - H * 0.08, W * 0.12, H * 0.16, 2, "#2a1e14");
      });
      maBox(g, W * 0.12, H * 0.14, W * 0.76, H * 0.76, 2, c, { k: 0.15 });
      for (let i = 0; i < 4; i++)
        maBox(g, W * (0.18 + R() * 0.4), H * (0.2 + i * 0.16), W * 0.3, H * 0.12, 2, "#7a5a34");
      maLine(
        g,
        [
          [W * 0.35, H * 0.14],
          [W * 0.35, H * 0.01]
        ],
        "#3e2b1f",
        maLW(2)
      );
      maLine(
        g,
        [
          [W * 0.65, H * 0.14],
          [W * 0.65, H * 0.01]
        ],
        "#3e2b1f",
        maLW(2)
      );
    }
  },
  {
    id: "banca",
    nome: "Banca de escambo",
    cat: "Pós-Colapso",
    w: 2,
    h: 1,
    cores: ["#8a3a2a", "#2a5a6a", "#6a6a2a", "#5a3a6a"],
    draw: (g, W, H, R, c) => {
      maBox(g, W * 0.04, H * 0.45, W * 0.92, H * 0.48, 2, "#6a4a30", { k: 0.12 });
      for (let i = 0; i < 9; i++) {
        const x = W * (0.1 + R() * 0.8),
          y = H * (0.55 + R() * 0.3);
        if (i % 3 === 0) maCirc(g, x, y, W * 0.03, maPick(["#c8a040", "#a03a2a", "#5a8a3a"], R));
        else
          maBox(
            g,
            x - W * 0.03,
            y - H * 0.06,
            W * 0.06,
            H * 0.12,
            1,
            maPick(["#7a5a34", "#5a5e64", "#d8d0c0"], R)
          );
      }
      // lona por cima, presa em dois paus
      g.save();
      g.globalAlpha = 0.88;
      maBox(g, W * 0.02, H * 0.04, W * 0.96, H * 0.42, 2, c, { k: 0.2 });
      g.restore();
      for (let i = 1; i < 6; i++)
        maLine(
          g,
          [
            [W * (i * 0.16), H * 0.05],
            [W * (i * 0.16), H * 0.45]
          ],
          maTone(c, -0.25),
          maLW(0.8)
        );
    }
  },
  {
    id: "varal",
    nome: "Varal com roupas",
    cat: "Pós-Colapso",
    w: 2,
    h: 1,
    z: 2,
    draw: (g, W, H, R) => {
      maLine(
        g,
        [
          [W * 0.03, H * 0.5],
          [W * 0.97, H * 0.5]
        ],
        "#bab4a8",
        maLW(0.8)
      );
      [0.03, 0.97].forEach(a => maCirc(g, W * a, H * 0.5, W * 0.025, "#4a3424"));
      for (let i = 0; i < 6; i++)
        maBox(
          g,
          W * (0.08 + i * 0.15),
          H * 0.46,
          W * 0.1,
          H * (0.25 + R() * 0.2),
          1,
          maPick(["#7a2a2a", "#3a5a7a", "#c8c0a8", "#5a6a3a", "#8a6a3a"], R),
          { k: 0.12 }
        );
    }
  },
  {
    id: "armadilha",
    nome: "Armadilha",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    z: 0,
    draw: (g, W, H, R) => {
      maCirc(g, W / 2, H / 2, W * 0.3, "#4a4c50", { k: 0.25 });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.28;
        maLine(
          g,
          [
            [W / 2 + Math.cos(a) * W * 0.18, H / 2 + Math.sin(a) * H * 0.18],
            [W / 2 + Math.cos(a) * W * 0.32, H / 2 + Math.sin(a) * H * 0.32]
          ],
          "#8a8c90",
          maLW(1)
        );
      }
      maCirc(g, W / 2, H / 2, W * 0.08, "#2a2c30");
      maSpeck(g, W * 0.1, H * 0.1, W * 0.8, H * 0.8, R, 10, ["#5a4a2a", "#4a3a22"], W * 0.02, W * 0.05);
    }
  },
  {
    id: "totem",
    nome: "Totem de culto",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    cores: ["#5a4030", "#3a3a3a"],
    draw: (g, W, H, R, c) => {
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * 6.28;
        maCirc(g, W / 2 + Math.cos(a) * W * 0.36, H / 2 + Math.sin(a) * H * 0.36, W * 0.04, "#d8d0c0");
      }
      maCirc(g, W / 2, H / 2, W * 0.2, c, { k: 0.25 });
      maCirc(g, W / 2, H / 2 - H * 0.04, W * 0.1, "#e8e0d0", { k: 0.2 });
      maCirc(g, W / 2 - W * 0.04, H / 2 - H * 0.05, W * 0.02, "#111", { ink: false });
      maCirc(g, W / 2 + W * 0.04, H / 2 - H * 0.05, W * 0.02, "#111", { ink: false });
      for (let i = 0; i < 4; i++)
        mLeaf(g, W * (0.2 + R() * 0.6), H * (0.65 + R() * 0.2), W * 0.06, R, "#5fe0b0");
    }
  },
  {
    id: "tambor",
    nome: "Tambor com fogo",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    luz: { r: 4, c: "#ff9a3a" },
    draw: (g, W, H, R) => {
      maCirc(g, W / 2, H / 2, W * 0.32, "#5a4a42", { k: 0.25 });
      maSpeck(g, W * 0.2, H * 0.2, W * 0.6, H * 0.6, R, 14, ["#8a4a1a", "#6a3a1a"], W * 0.01, W * 0.03);
      maCirc(g, W / 2, H / 2, W * 0.24, "#2a1a12", { k: 0.2 });
      for (let i = 0; i < 6; i++) {
        g.fillStyle = maPick(["#ff7a2a", "#ffcf5a", "#e04a1a"], R);
        g.beginPath();
        g.ellipse(
          W / 2 + (R() - 0.5) * W * 0.2,
          H / 2 + (R() - 0.5) * H * 0.2,
          W * 0.07,
          W * 0.045,
          R() * 3,
          0,
          6.3
        );
        g.fill();
      }
    }
  },
  {
    id: "bomba",
    nome: "Bomba de combustível (vazia)",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    cores: ["#a83a2a", "#d8c040", "#2a6a3a"],
    draw: (g, W, H, R, c) => {
      maBox(g, W * 0.22, H * 0.1, W * 0.56, H * 0.8, 3, c, { k: 0.2 });
      maBox(g, W * 0.3, H * 0.2, W * 0.4, H * 0.2, 2, "#2a2c2e");
      maSpeck(g, W * 0.22, H * 0.1, W * 0.56, H * 0.8, R, 16, ["#6a3a1a", "#4a2a12"], W * 0.01, W * 0.03);
      maLine(
        g,
        [
          [W * 0.78, H * 0.5],
          [W * 0.95, H * 0.7],
          [W * 0.85, H * 0.95]
        ],
        "#1a1a1a",
        maLW(1.6)
      );
    }
  },
  {
    id: "trepadeira",
    nome: "Mato e trepadeiras (tomando o lugar)",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    z: 0,
    cores: ["#3a5a28", "#2c4523", "#4a5a20"],
    draw: (g, W, H, R, c) => {
      for (let i = 0; i < 4; i++) {
        let x = W * R(),
          y = H * R();
        const pts = [[x, y]];
        for (let k = 0; k < 5; k++) {
          x += (R() - 0.5) * W * 0.4;
          y += (R() - 0.5) * H * 0.4;
          pts.push([x, y]);
        }
        maLine(g, pts, maTone(c, -0.25), maLW(1.2));
      }
      for (let i = 0; i < 5; i++)
        mLeaf(
          g,
          W * (0.15 + R() * 0.7),
          H * (0.15 + R() * 0.7),
          W * (0.1 + R() * 0.1),
          R,
          maTone(c, (R() - 0.5) * 0.3)
        );
    }
  },
  {
    id: "flora",
    nome: "Flora assimilada (brilha)",
    cat: "Pós-Colapso",
    w: 1,
    h: 1,
    luz: { r: 1.6, c: "#5fe0b0" },
    cores: ["#2a8a6a", "#6a4aa0", "#a04a6a"],
    draw: (g, W, H, R, c) => {
      mLeaf(g, W / 2, H / 2, W * 0.38, R, maTone(c, -0.3));
      for (let i = 0; i < 7; i++) {
        const x = W * (0.2 + R() * 0.6),
          y = H * (0.2 + R() * 0.6);
        g.save();
        g.shadowColor = "#9affd8";
        g.shadowBlur = W * 0.15;
        maCirc(g, x, y, W * (0.03 + R() * 0.04), maPick(["#9affd8", "#e0b0ff", "#ffe08a"], R), {
          ink: false
        });
        g.restore();
      }
    }
  }
];
MA_OBJS_COLAPSO.forEach(o => {
  o.z = o.z ?? 1;
  MA_OBJS.push(o);
  MA_OBJ[o.id] = o;
});
MA_CATS.unshift("Pós-Colapso");
