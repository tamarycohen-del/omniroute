// ---------- Giannis "He couldn't leave Greece" shots (timings from lines.json / words.json) ----------
const BUCKS = "#00471b",
  GREEN_OK = "#2ecc71",
  GRK = "#0d5eaf";
// rubber stamp that slams in (u = time since it started)
const stamp = (s, x, y, u, col = RED, o = {}) => {
  if (u <= 0) return;
  const size = o.size || 84,
    k = back(clamp(u / 0.18));
  g.save();
  g.translate(x, y);
  g.rotate(o.rot === undefined ? -0.16 : o.rot);
  g.scale(lerp(2.4, 1, clamp(k)), lerp(2.4, 1, clamp(k)));
  g.globalAlpha = clamp(u / 0.08);
  g.font = font(size, 900, "");
  const w = g.measureText(s).width + 60,
    h = size * 1.35;
  g.fillStyle = "rgba(255,255,255,0.12)";
  rrect(-w / 2, -h / 2, w, h, 16);
  g.fill();
  g.strokeStyle = col;
  g.lineWidth = 10;
  rrect(-w / 2, -h / 2, w, h, 16);
  g.stroke();
  g.fillStyle = col;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(s, 0, 4);
  g.restore();
};
const counter = (u, t0, dur, to) => Math.round(to * ease(clamp((u - t0) / dur)));
// airport gate: big window, a plane taking off, the gate sign and a rope barrier
const airport = (u, o = {}) => {
  sky("#1a2350", "#f08a5d");
  glow(800, 700, 420, "255,190,120", 0.35);
  const q0 = (u * 0.22 + (o.ph || 0)) % 1,
    px = lerp(-200, 1300, q0),
    py = lerp(900, 380, q0);
  g.save();
  g.translate(px, py);
  g.rotate(-0.32);
  g.fillStyle = "#e9edf5";
  rrect(-150, -22, 300, 44, 22);
  g.fill();
  g.beginPath();
  g.moveTo(-30, 0);
  g.lineTo(-90, 110);
  g.lineTo(-40, 110);
  g.lineTo(40, 0);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(-140, -10);
  g.lineTo(-170, -80);
  g.lineTo(-120, -80);
  g.lineTo(-100, -10);
  g.closePath();
  g.fill();
  g.fillStyle = GRK;
  g.fillRect(-110, -6, 220, 8);
  g.restore();
  g.strokeStyle = "#1b2030";
  g.lineWidth = 26;
  for (let x = 0; x <= 1080; x += 270) {
    g.beginPath();
    g.moveTo(x, 120);
    g.lineTo(x, 1180);
    g.stroke();
  }
  g.fillStyle = "#1b2030";
  g.fillRect(0, 0, W, 130);
  g.fillRect(0, 1160, W, 60);
  g.fillStyle = "#11151f";
  rrect(250, 150, 580, 100, 14);
  g.fill();
  g.font = font(50, 900, "");
  g.textAlign = "center";
  g.fillStyle = "#ffd23f";
  g.fillText("GATE A3  ✈  DEPARTURES", 540, 218, 540);
  const f = g.createLinearGradient(0, 1200, 0, H);
  f.addColorStop(0, "#5a5f70");
  f.addColorStop(1, "#22252f");
  g.fillStyle = f;
  g.fillRect(0, 1200, W, H - 1200);
  if (!o.open) {
    for (const x of [120, 960]) {
      g.fillStyle = "#c9a646";
      g.fillRect(x - 10, 1180, 20, 220);
      g.beginPath();
      g.arc(x, 1180, 18, 0, 7);
      g.fill();
    }
    g.strokeStyle = "#b3122e";
    g.lineWidth = 16;
    g.beginPath();
    g.moveTo(120, 1200);
    g.quadraticCurveTo(540, 1300, 960, 1200);
    g.stroke();
  }
};
// Parthenon silhouette on a hill (Athens at night)
const parthenon = (x, y, s, col = "#0c1024") => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = col;
  g.beginPath();
  g.moveTo(-700, 200);
  g.quadraticCurveTo(-300, -40, 0, -30);
  g.quadraticCurveTo(300, -40, 700, 200);
  g.closePath();
  g.fill();
  g.fillRect(-260, -70, 520, 40);
  for (let i = 0; i < 8; i++) g.fillRect(-245 + i * 68, -230, 34, 170);
  g.fillRect(-270, -260, 540, 36);
  g.beginPath();
  g.moveTo(-270, -260);
  g.lineTo(0, -330);
  g.lineTo(270, -260);
  g.closePath();
  g.fill();
  g.restore();
};
const athensNight = () => {
  sky("#070b22", "#2a2a5a");
  stars(90);
  g.fillStyle = "#f4f0d8";
  g.beginPath();
  g.arc(860, 300, 70, 0, 7);
  g.fill();
  glow(860, 300, 240, "255,250,220", 0.3);
  glow(540, 820, 520, "255,200,120", 0.18);
  parthenon(540, 900, 1.1, "#1a1d3a");
  g.fillStyle = "#151a30";
  for (let i = 0; i < 7; i++) g.fillRect(i * 170 - 30, 1050 - hash(i + 3) * 180, 150, 500);
  g.fillStyle = "#ffcf73";
  for (let i = 0; i < 20; i++) g.fillRect(hash(i * 2) * 1050, 1000 + hash(i * 5) * 300, 16, 20);
  g.fillStyle = "#2a2730";
  g.fillRect(0, GY, W, H - GY);
};
const streetDay = () => {
  sky("#7fc8ff", "#fff0c8");
  g.fillStyle = "#fff6c0";
  g.beginPath();
  g.arc(880, 260, 70, 0, 7);
  g.fill();
  const cols = ["#f2e3c6", "#e9cfa5", "#f5e8d8", "#dcc39a", "#efd9b5", "#e2c79a"];
  for (let i = 0; i < 6; i++) {
    const top = 520 + hash(i) * 120;
    g.fillStyle = cols[i];
    g.fillRect(i * 190 - 30, top, 180, 900);
    g.fillStyle = "#3f6c9a";
    for (let r = 0; r < 3; r++) {
      g.fillRect(i * 190 + 10, top + 120 + r * 170, 50, 80);
      g.fillRect(i * 190 + 90, top + 120 + r * 170, 50, 80);
    }
  }
  g.fillStyle = "#b9b3a8";
  g.fillRect(0, 1180, W, H - 1180);
  g.fillStyle = "#8d877c";
  g.fillRect(0, 1180, W, 16);
};
// blanket on the pavement with sunglasses and watches
const blanket = (x, y) => {
  g.fillStyle = "#b5243a";
  g.beginPath();
  g.moveTo(x - 300, y);
  g.lineTo(x + 300, y);
  g.lineTo(x + 250, y - 120);
  g.lineTo(x - 250, y - 120);
  g.closePath();
  g.fill();
  for (let i = 0; i < 4; i++) {
    const gx = x - 190 + i * 125,
      gy = y - 80;
    g.fillStyle = "#111";
    g.beginPath();
    g.ellipse(gx - 22, gy, 20, 14, 0, 0, 7);
    g.ellipse(gx + 22, gy, 20, 14, 0, 0, 7);
    g.fill();
    g.strokeStyle = "#111";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(gx - 4, gy - 4);
    g.lineTo(gx + 4, gy - 4);
    g.stroke();
    g.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(T * 3 + i)})`;
    g.fillRect(gx - 32, gy - 8, 8, 4);
  }
  for (let i = 0; i < 4; i++) {
    const wx = x - 190 + i * 125,
      wy = y - 30;
    g.strokeStyle = "#c9a646";
    g.lineWidth = 7;
    g.beginPath();
    g.ellipse(wx, wy, 26, 12, 0, 0, 7);
    g.stroke();
    g.fillStyle = "#f4f4f4";
    g.beginPath();
    g.arc(wx, wy - 4, 13, 0, 7);
    g.fill();
    g.strokeStyle = "#111";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(wx, wy - 4);
    g.lineTo(wx + 6 * Math.cos(T * 2 + i), wy - 4 + 6 * Math.sin(T * 2 + i));
    g.stroke();
  }
};
// one basketball shoe (side view)
const sneaker = (x, y, s, col = "#f4f4f4", flip = false) => {
  g.save();
  g.translate(x, y);
  g.scale(s * (flip ? -1 : 1), s);
  g.fillStyle = col;
  g.strokeStyle = "#222";
  g.lineWidth = 6;
  g.beginPath();
  g.moveTo(-120, 0);
  g.lineTo(130, 0);
  g.quadraticCurveTo(150, -40, 100, -55);
  g.lineTo(20, -70);
  g.lineTo(-10, -150);
  g.lineTo(-110, -150);
  g.quadraticCurveTo(-130, -80, -120, 0);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = "#222";
  g.fillRect(-124, -14, 258, 16);
  g.strokeStyle = BUCKS;
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(-90, -40);
  g.quadraticCurveTo(0, -20, 90, -50);
  g.stroke();
  g.strokeStyle = "#999";
  g.lineWidth = 4;
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(-20 + i * 8, -80 - i * 16);
    g.lineTo(-60 + i * 8, -80 - i * 16);
    g.stroke();
  }
  g.restore();
};
// passport booklet: open = 0 closed .. 1 open; photo = sprite key
const passport = (x, y, s, open, photo) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.translate(-170, 0);
  if (open <= 0) {
    g.fillStyle = "#6b1a2a";
    rrect(0, -260, 340, 520, 20);
    g.fill();
    g.fillStyle = "#d9b45a";
    g.font = font(40, 900, "");
    g.textAlign = "center";
    g.fillText("PASSPORT", 170, 140);
    g.strokeStyle = "#d9b45a";
    g.lineWidth = 6;
    g.beginPath();
    g.arc(170, -40, 60, 0, 7);
    g.stroke();
    g.restore();
    return;
  }
  // left cover swings open
  g.save();
  g.scale(-open, 1);
  g.fillStyle = "#6b1a2a";
  rrect(0, -260, 340, 520, 20);
  g.fill();
  g.restore();
  g.fillStyle = "#f6f1e3";
  rrect(0, -260, 340, 520, 16);
  g.fill();
  g.strokeStyle = "#c7bfa8";
  g.lineWidth = 3;
  for (let k = 0; k < 6; k++) {
    g.beginPath();
    g.moveTo(170, k * 30 - 100);
    g.lineTo(320, k * 30 - 100);
    g.stroke();
  }
  const SP = window[photo],
    M = window[photo + "_M"];
  if (SP && M && open > 0.6) {
    g.fillStyle = "#cfd8e6";
    g.fillRect(20, -230, 130, 180);
    const k = 120 / M.w;
    g.drawImage(SP, 25, -225, M.w * k, Math.min(170, M.h * k));
  }
  g.fillStyle = "#333";
  g.font = font(24, 800, "");
  g.textAlign = "left";
  g.fillText("ANTETOKOUNMPO", 20, 120);
  g.fillText("HELLENIC REPUBLIC", 20, 160);
  g.restore();
};
// MVP plaque (a gold shield with the year, not the real trophy)
const mvpPlaque = (x, y, s, year, u) => {
  if (u <= 0) return;
  const k = back(clamp(u / 0.3));
  g.save();
  g.translate(x, y);
  g.scale(s * k, s * k);
  glow(0, 0, 220, "255,210,90", 0.35);
  const q = g.createLinearGradient(-110, -150, 110, 150);
  q.addColorStop(0, "#fff0a8");
  q.addColorStop(0.5, "#e0aa28");
  q.addColorStop(1, "#a8650c");
  g.fillStyle = q;
  g.strokeStyle = "#6b4308";
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(-110, -150);
  g.lineTo(110, -150);
  g.lineTo(110, 30);
  g.lineTo(0, 170);
  g.lineTo(-110, 30);
  g.closePath();
  g.fill();
  g.stroke();
  g.font = font(84, 900, "");
  g.textAlign = "center";
  g.fillStyle = "#4a2a05";
  g.fillText("MVP", 0, -20);
  g.font = font(56, 900, "");
  g.fillText(year, 0, 70);
  g.restore();
};
// dollar bill flying along an arc from (x0,y0) to (x1,y1), q = 0..1
const bill = (x0, y0, x1, y1, q, i) => {
  if (q <= 0 || q >= 1) return;
  const x = lerp(x0, x1, q),
    y = lerp(y0, y1, q) - 380 * Math.sin(Math.PI * q);
  g.save();
  g.translate(x, y);
  g.rotate(T * 5 + i);
  g.fillStyle = "#6fbf5a";
  g.strokeStyle = "#2e6b22";
  g.lineWidth = 4;
  rrect(-50, -24, 100, 48, 6);
  g.fill();
  g.stroke();
  g.fillStyle = "#2e6b22";
  g.font = font(32, 900, "");
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("$", 0, 2);
  g.restore();
};
// Thanasis: no approved face yet, so a shadow figure with a name tag
const thanasis = (x, pose, o = {}) => {
  g.save();
  g.filter = "brightness(0.18)";
  ch("gik", x, pose, { h: 74, ...o });
  g.restore();
};

const buildShots = () => {
  const S = [];
  // 0 HOOK: airport gate, the plane leaves without him; DENIED slams at once, then 18 YEARS
  S.push((u, d) => {
    const tE = wt(0, /^eighteen/, 0, 0.3),
      tL = wt(0, /^leave/, 0, 2.2);
    airport(u, { ph: 0.3 });
    ch("gik", 330, P.stand, { h: 64, sad: true });
    passport(760, 900, 0.5, 0, null);
    stamp("DENIED", 760, 900, u - 0.05, RED, { size: 72 });
    shotFlash(u - 0.05, 0.12, 0.4);
    if (u > tE) bigNum("18 YEARS", 540, 420, 160, C.white, u - tE, {});
    if (u > tL) bigNum("CAN'T LEAVE GREECE", 540, 580, 80, RED, u - tL, { glow: RED });
    vign(0.45);
  });
  // 1 flash-forward: one night, 50 points, wins it all
  S.push((u, d) => {
    const tF = wt(1, /^fifty/, 0, 1.6),
      tA = wt(1, /^all/, 0, 3.3);
    stage(u);
    const jump = Math.max(0, Math.sin(Math.min(Math.PI, u * 2.2))) * 120;
    if (u < tA) {
      ch("gi", 540, POSE_DUNK, { h: 84, bounce: jump, serious: true });
      ball(640, GY - 860 - jump, 30, T * 8);
    } else ch("gi", 540, POSE_TROPHY, { h: 84, smile: true });
    if (u > tF)
      bigNum(String(counter(u, tF, 0.9, 50)), 540, 470, 230, GOLDL, u - tF, { glow: GOLDL });
    if (u > tF + 0.9) txt("POINTS", 540, 590, 70, C.white, { stroke: 8 });
    if (u > tA) {
      trophy(830, 760, 1.2, clamp((u - tA) / 0.3));
      confetti(u - tA);
      bigNum("TO WIN IT ALL", 540, 300, 100, C.white, u - tA, {});
      shotFlash(u - tA, 0.12, 0.4);
    }
    vign(0.4);
  });
  // 2 Athens: no passport, no papers, born here, no country
  S.push((u, d) => {
    const tP = wt(2, /^passport/, 0, 0.4),
      tR = wt(2, /^papers/, 0, 1.4),
      tB = wt(2, /^athens/, 0, 2.6),
      tC = wt(2, /^country/, 0, 3.8);
    athensNight();
    ch("gik", 540, P.stand, { h: 64, sad: u > tC });
    stamp("NO PASSPORT", 300, 450, u - tP, RED, { size: 62, rot: -0.12 });
    stamp("NO PAPERS", 780, 590, u - tR, RED, { size: 62, rot: 0.1 });
    if (u > tB) bigNum("BORN IN ATHENS", 540, 760, 90, GOLDL, u - tB, { glow: GOLDL });
    if (u > tC) {
      stamp("NO COUNTRY", 540, 230, u - tC, RED, { size: 90, rot: -0.05 });
      shotFlash(u - tC, 0.12, 0.35);
    }
    vign(0.5);
  });
  // 3 the street: two brothers selling sunglasses and watches, people walking past
  S.push((u, d) => {
    const tT = wt(3, /^thanasis/, 0, 1.2),
      tW = wt(3, /^watches/, 0, 2.2),
      tS = wt(3, /^sunglasses/, 0, 2.9),
      tF = wt(3, /^food/, 0, 5.8);
    streetDay();
    const cols = ["#3f6a8a", "#8a3f6a", "#6a7a3f", "#7a4b3a", "#4a4a8a"];
    for (let i = 0; i < 5; i++) {
      const x = ((((i * 300 + u * 160 * (i % 2 ? 1 : -1)) % 1500) + 1500) % 1500) - 200;
      person(x, 1260, 1.6, cols[i]);
    }
    blanket(540, GY - 10);
    ch("gik", 260, u > tW && u < tF ? POSE_FWD : P.stand, { h: 64, smile: u > tW && u < tF });
    thanasis(830, P.stand, { flip: true });
    if (u > tT) txt("THANASIS", 830, GY - 680, 50, C.white, { stroke: 8 });
    if (u > tW) bigNum("WATCHES", 330, 360, 90, C.white, u - tW, {});
    if (u > tS) bigNum("SUNGLASSES", 700, 480, 90, GOLDL, u - tS, { glow: GOLDL });
    if (u > tF) {
      bigNum("TO PAY FOR FOOD", 540, 660, 96, RED, u - tF, { glow: RED });
      shotFlash(u - tF, 0.12, 0.3);
    }
    vign(0.4);
  });
  // 4 one pair of shoes, two brothers, they took turns (the shoes hop from one brother to the other)
  S.push((u, d) => {
    const tO = wt(4, /^one$/, 0, 0.1),
      tB = wt(4, /^brothers/, 0, 1.9),
      tT = wt(4, /^turns/, 0, 3.4);
    sky("#1d2a4a", "#3a2f55");
    glow(540, 900, 600, "255,220,160", 0.25);
    g.fillStyle = "#3a3346";
    g.fillRect(0, GY, W, H - GY);
    const ph = (u - tB) / 0.7,
      side = u < tB ? 0 : Math.floor(ph) % 2 ? 1 : -1;
    ch("gik", 290, P.stand, { h: 64, smile: side < 0 });
    thanasis(800, P.stand, { flip: true });
    txt("THANASIS", 800, GY - 680, 50, C.white, { stroke: 8 });
    if (u < tB) {
      sneaker(450, 1100, 1.1, "#f4f4f4", true);
      sneaker(640, 1100, 1.1, "#f4f4f4", false);
    } else {
      const sx = side < 0 ? 290 : 800,
        lift = Math.abs(Math.sin(ph * Math.PI)) * 70;
      sneaker(sx - 50, GY - 10 - lift, 0.42, "#f4f4f4", true);
      sneaker(sx + 50, GY - 10 - lift, 0.42, "#f4f4f4", false);
    }
    if (u > tO) bigNum("1 PAIR", 540, 360, 140, GOLDL, u - tO, { glow: GOLDL });
    if (u > tB) bigNum("2 BROTHERS", 540, 520, 110, C.white, u - tB, {});
    if (u > tT) bigNum("TOOK TURNS", 540, 680, 100, GOLDL, u - tT, { glow: GOLDL });
    vign(0.45);
  });
  // 5 2013: the passport opens, APPROVED
  S.push((u, d) => {
    const tY = wt(5, /^2013/, 0, 0.2),
      tP = wt(5, /^passport/, 0, 2.6);
    athensNight();
    glow(540, 900, 700, "255,240,200", 0.25);
    passport(560, 960, 1.15, ease(clamp((u - 0.3) / 0.7)), "GI_SM");
    if (u > tY) bigNum("2013", 540, 330, 180, GOLDL, u - tY, { glow: GOLDL });
    if (u > tP) {
      stamp("APPROVED", 660, 1250, u - tP, GREEN_OK, { size: 76 });
      shotFlash(u - tP, 0.12, 0.4);
    }
    vign(0.4);
  });
  // 6 the draft: two months later, Bucks, pick 15
  S.push((u, d) => {
    const tM = wt(6, /^months/, 0, 0.4),
      tB = wt(6, /^bucks/, 0, 2.0),
      tF = wt(6, /^fifteen/, 0, 4.1);
    draftStage(2013);
    ch("gis", 540, u > tB ? POSE_RAISE : P.stand, { h: 80, smile: u > tB });
    if (u > tM) bigNum("2 MONTHS LATER", 540, 300, 90, C.white, u - tM, {});
    if (u > tB) bigNum("MILWAUKEE BUCKS", 540, 440, 96, "#2fa84f", u - tB, { glow: "#2fa84f" });
    if (u > tF) {
      bigNum("PICK #15", 540, 620, 150, GOLDL, u - tF, { glow: GOLDL });
      shotFlash(u - tF, 0.12, 0.4);
    }
    vign(0.4);
  });
  // 7 first contract: the money flies home to Athens
  S.push((u, d) => {
    const tC = wt(7, /^contract/, 0, 1.4),
      tH = wt(7, /^home/, 0, 3.4),
      tF = wt(7, /^family/, 0, 4.4);
    house(false, u > tH ? 1 : 0.3);
    txt("ATHENS", 555, 700, 70, C.white, { stroke: 8 });
    ch("gi", 170, POSE_FWD, { h: 70, smile: true });
    for (let i = 0; i < 10; i++) bill(260, 900, 555, 1330, (u - tC - i * 0.22) / 1.3, i);
    if (u > tF)
      for (let i = 0; i < 4; i++)
        person(
          700 + i * 90,
          GY,
          0.95 * back(clamp((u - tF - i * 0.08) / 0.3)),
          ["#5a9ae0", "#e05a5a", "#e0c05a", "#7ac05a"][i]
        );
    if (u > tC) bigNum("1ST CONTRACT", 540, 330, 100, GOLDL, u - tC, { glow: GOLDL });
    if (u > tH) {
      bigNum("SENT HOME", 540, 490, 120, C.white, u - tH, {});
      shotFlash(u - tH, 0.12, 0.3);
    }
    vign(0.35);
  });
  // 8 two MVPs in a row
  S.push((u, d) => {
    const tM = wt(8, /^mvps/, 0, 0.6),
      tR = wt(8, /^row/, 0, 1.4);
    stage(u);
    ch("gi", 540, POSE_RAISE, { h: 84, smile: true });
    mvpPlaque(220, 900, 0.85, "2019", u - tM);
    mvpPlaque(860, 900, 0.85, "2020", u - tM - 0.25);
    if (u > tM) bigNum("2 MVPs", 540, 330, 160, GOLDL, u - tM, { glow: GOLDL });
    if (u > tR) bigNum("IN A ROW", 540, 500, 100, C.white, u - tR, {});
    vign(0.4);
  });
  // 9 2021 Finals, Game 6, 50 points, champion
  S.push((u, d) => {
    const tG = wt(9, /^six/, 0, 1.2),
      tF = wt(9, /^fifty/, 0, 1.9),
      tC = wt(9, /^champion/, 0, 3.0);
    stage(u);
    if (u < tC) {
      const b = u > tF ? Math.max(0, Math.sin(Math.min(Math.PI, (u - tF) * 3))) * 110 : 0;
      ch("gi", 540, u < tF ? P.stand : POSE_DUNK, { h: 84, serious: true, bounce: b });
    } else ch("gi", 540, POSE_TROPHY, { h: 84, smile: true });
    txt("2021 FINALS", 540, 230, 70, C.white, { stroke: 8 });
    if (u > tG && u < tC) bigNum("GAME 6", 540, 360, 110, C.white, u - tG, {});
    if (u > tF && u < tC)
      bigNum(String(counter(u, tF, 0.7, 50)), 540, 560, 220, GOLDL, u - tF, { glow: GOLDL });
    if (u > tC) txt("50 POINTS", 540, 560, 90, C.white, { stroke: 10 });
    if (u > tC) {
      trophy(830, 760, 1.2, clamp((u - tC) / 0.3));
      confetti(u - tC);
      bigNum("CHAMPION", 540, 390, 140, GOLDL, u - tC, { glow: GOLDL });
      shotFlash(u - tC, 0.12, 0.45);
    }
    vign(0.35);
  });
  // 10 loop: back at the gate; the rope is gone, the kid becomes the champion and walks through
  S.push((u, d) => {
    const tK = wt(10, /^kid/, 0, 1.4),
      tL = wt(10, /^leave/, 0, 2.6);
    airport(u, { open: u > tK, ph: 0.4 });
    if (u < tK) ch("gik", 330, P.stand, { h: 64 });
    else
      ch("gi", lerp(330, 720, ease(clamp((u - tK) / 1.6))), walk(u, 6), {
        h: 84,
        smile: true,
        flip: true,
      });
    bigNum("NOT BAD...", 540, 400, 140, C.white, u, {});
    if (u > tK) bigNum("FOR THE KID WHO", 540, 560, 80, C.white, u - tK, {});
    if (u > tL) bigNum("COULDN'T LEAVE GREECE", 540, 680, 72, GOLDL, u - tL, { glow: GOLDL });
    vign(0.4);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  // a new picture every ~2 s: punch-in / punch-out inside long shots; last 2 s: the question on screen (no end card)
  const draw = (u) => {
    const seg = Math.floor(u / 2),
      k = clamp((u - seg * 2) / 0.12);
    const z = seg === 0 ? 1 : seg % 2 ? lerp(1, 1.07, k) : lerp(1.07, 1, k);
    g.translate(W / 2, H * 0.55);
    g.scale(z, z);
    g.translate(-W / 2, -H * 0.55);
    SH[i][1](u, SH.dur(i));
    const tq = Math.max(0.3, SH.dur(i) - 2.2);
    if (i === SH.length - 1 && u > tq) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      bigNum("GREATEST NBA STORY?", 540, 1770, 80, GOLDL, u - tq, { glow: GOLDL });
      txt("COMMENT ↓", 540, 1860, 52, C.white, { stroke: 7 });
    }
  };
  return [draw, t - SH[i][0], i];
};
