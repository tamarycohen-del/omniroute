// shared scene helpers (copied from the Butler short)
const RAP = "#ce1141",
  PINK = "#ff7eb6",
  RIMX = 700,
  RIMY = 735;
const sky = (a, b) => {
  const q = g.createLinearGradient(0, 0, 0, H);
  q.addColorStop(0, a);
  q.addColorStop(1, b);
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
};
const stars = (n = 80, a = 1) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(255,255,255,${a * (0.3 + 0.6 * Math.abs(Math.sin(T * 1.3 + i)))})`;
    g.beginPath();
    g.arc(hash(i) * W, hash(i + 50) * 900, 1.5 + 2 * hash(i + 9), 0, 7);
    g.fill();
  }
};
const darkOver = (a) => {
  g.fillStyle = `rgba(4,4,14,${a})`;
  g.fillRect(0, 0, W, H);
};
// one spotlight on a dark high-school gym
const darkGym = (u, x = 540) => {
  stage(u);
  darkOver(0.72);
  g.save();
  g.globalCompositeOperation = "lighter";
  const q = g.createRadialGradient(x, GY - 300, 40, x, GY - 300, 520);
  q.addColorStop(0, "rgba(255,240,200,0.45)");
  q.addColorStop(1, "rgba(255,240,200,0)");
  g.fillStyle = q;
  g.beginPath();
  g.moveTo(x - 90, 0);
  g.lineTo(x + 90, 0);
  g.lineTo(x + 420, GY + 120);
  g.lineTo(x - 420, GY + 120);
  g.closePath();
  g.fill();
  g.restore();
};
const carWash = (night) => {
  if (night) {
    sky("#070b1c", "#1a1d36");
    stars(70);
  } else {
    sky("#6cc4ff", "#ffe6b0");
    g.fillStyle = "#fff2a8";
    g.beginPath();
    g.arc(880, 300, 80, 0, 7);
    g.fill();
    for (const px of [80, 1000]) {
      g.strokeStyle = "#5a4630";
      g.lineWidth = 12;
      g.beginPath();
      g.moveTo(px, 1000);
      g.lineTo(px + 10, 640);
      g.stroke();
      g.fillStyle = "#3f8f4a";
      for (let i = 0; i < 6; i++) {
        g.save();
        g.translate(px + 10, 640);
        g.rotate(-Math.PI / 2 + (i - 2.5) * 0.6 + 0.05 * Math.sin(T * 2 + i));
        g.beginPath();
        g.ellipse(60, 0, 70, 14, 0, 0, 7);
        g.fill();
        g.restore();
      }
    }
  }
  g.fillStyle = night ? "#2b2f45" : "#e9e2d0";
  g.fillRect(150, 760, 780, 500);
  g.fillStyle = night ? "#1a1d2e" : "#b9b09a";
  g.fillRect(150, 740, 780, 40);
  g.fillStyle = night ? "#0c0e18" : "#5d6474";
  g.fillRect(420, 900, 360, 360);
  if (!night) {
    g.fillStyle = "rgba(160,210,255,0.6)";
    for (let i = 0; i < 26; i++) {
      const x = 440 + hash(i) * 320,
        y = 900 + ((hash(i + 4) * 360 + T * 500) % 360);
      g.fillRect(x, y, 3, 18);
    }
  }
  g.fillStyle = night ? "#3a3f5c" : RAP;
  rrect(270, 590, 540, 130, 18);
  g.fill();
  txt("CAR WASH", 540, 680, 78, night ? "#6b7090" : C.white, { stroke: 0 });
  g.fillStyle = night ? "#2a2c3a" : "#8a8f99";
  g.fillRect(0, 1260, W, H - 1260);
};
const flowers = (x, y) => {
  for (let i = 0; i < 7; i++) {
    const fx = x - 90 + i * 30,
      fy = y - 40 - hash(i) * 40;
    g.strokeStyle = "#3f8f4a";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(fx, y);
    g.lineTo(fx, fy);
    g.stroke();
    g.fillStyle = ["#ffffff", PINK, "#ffd84a"][i % 3];
    g.beginPath();
    g.arc(fx, fy, 14, 0, 7);
    g.fill();
  }
  g.fillStyle = "#f4ecd8";
  g.fillRect(x + 120, y - 70, 26, 70);
  g.fillStyle = "rgba(255,200,90,0.95)";
  g.beginPath();
  g.ellipse(x + 133, y - 84 + 2 * Math.sin(T * 9), 8, 16, 0, 0, 7);
  g.fill();
  glow(x + 133, y - 84, 160, "255,190,90", 0.35);
};
const draftStage = (year) => {
  g.fillStyle = "#0d1530";
  g.fillRect(0, 0, W, H);
  glow(540, 600, 800, "120,150,255", 0.25);
  for (let i = 0; i < 9; i++) {
    g.save();
    g.globalAlpha = 0.12;
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.moveTo(100 + i * 110, 0);
    g.lineTo(60 + i * 110 + 80 * Math.sin(T + i), 1500);
    g.lineTo(140 + i * 110 + 80 * Math.sin(T + i), 1500);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.fillStyle = "#1b2442";
  g.fillRect(-100, GY, 1300, 600);
  txt(year + " NBA DRAFT", 540, 160, 56, C.white, { stroke: 8 });
};
// the Game 7 shot: arc from the corner, four bounces on the rim, then in
const shotBall = (u, tShot, tb, tIn) => {
  if (u < tShot) return;
  if (u < tb[0]) {
    const q = clamp((u - tShot) / (tb[0] - tShot));
    ball(lerp(230, RIMX, q), lerp(1050, RIMY - 30, q) - 520 * Math.sin(Math.PI * q), 24, T * 8);
    return;
  }
  if (u < tIn) {
    let k = 0;
    while (k + 1 < tb.length && u >= tb[k + 1]) k++;
    const e = k + 1 < tb.length ? tb[k + 1] : tIn,
      q = clamp((u - tb[k]) / (e - tb[k])),
      hop = (110 - k * 22) * Math.sin(Math.PI * q);
    ball(RIMX + (k % 2 ? 22 : -22) * (1 - q), RIMY - 30 - hop, 24, T * 4);
    return;
  }
  const q = clamp((u - tIn) / 0.5);
  ball(RIMX, RIMY - 30 + 160 * q, 24, T * 3);
};

const BULL = "#ce1141",
  HEAT = "#98002e";
// small house; door glow k = how open the door is (1 open, 0 shut)
const house = (night, k = 1, warm = 1) => {
  if (night) {
    sky("#0b1028", "#2b2440");
    stars(70);
  } else {
    sky("#f7b267", "#f4845f");
    glow(860, 420, 260, "255,230,160", 0.5);
  }
  g.fillStyle = night ? "#151a2e" : "#c4664a";
  for (let i = 0; i < 6; i++)
    g.fillRect(i * 190 - 40, 900 - hash(i) * 200, 170, 400 + hash(i) * 200);
  g.fillStyle = night ? "#4a3b33" : "#e8d6b8";
  g.fillRect(200, 980, 680, 520);
  g.fillStyle = night ? "#2e241f" : "#8a4a3a";
  g.beginPath();
  g.moveTo(160, 990);
  g.lineTo(540, 740);
  g.lineTo(920, 990);
  g.closePath();
  g.fill();
  g.fillStyle = "#ffcf73";
  g.fillRect(270, 1080, 150, 120);
  g.fillRect(700, 1080, 120, 120);
  // door: warm light when open
  g.fillStyle = "#1d1410";
  g.fillRect(470, 1180, 170, 320);
  if (k > 0) {
    g.fillStyle = `rgba(255,207,115,${warm})`;
    g.fillRect(470, 1180, 170 * k, 320);
    glow(555, 1340, 260 * k, "255,200,110", 0.35 * k);
  }
  g.fillStyle = night ? "#3a3030" : "#6a5040";
  g.fillRect(0, GY, W, H - GY);
};
// a simple faceless person (other family members): body + head circle
const person = (x, y, s, col) => {
  g.fillStyle = col;
  g.beginPath();
  g.arc(x, y - 150 * s, 34 * s, 0, 7);
  g.fill();
  rrect(x - 40 * s, y - 110 * s, 80 * s, 110 * s, 22 * s);
  g.fill();
};
const couch = (x, y, col) => {
  g.fillStyle = col;
  rrect(x - 260, y - 170, 520, 120, 30);
  g.fill();
  rrect(x - 300, y - 90, 600, 110, 30);
  g.fill();
  g.fillStyle = "rgba(0,0,0,0.25)";
  rrect(x - 300, y - 10, 600, 30, 15);
  g.fill();
  g.fillStyle = "#2a1c14";
  g.fillRect(x - 270, y + 20, 26, 40);
  g.fillRect(x + 244, y + 20, 26, 40);
};
const backpack = (x, y) => {
  g.fillStyle = "#3a6fd8";
  rrect(x - 34, y - 90, 68, 90, 18);
  g.fill();
  g.fillStyle = "#2a52a8";
  rrect(x - 24, y - 44, 48, 34, 8);
  g.fill();
};

// Bob Cousy Trophy (East champions): sterling-silver ball with 4 quarter seams on three posts, black base with gold band
const cousy = (x, y, s, u) => {
  if (u <= 0) return;
  g.save(); g.translate(x, y); g.scale(s * back(clamp(u / 0.35)), s * back(clamp(u / 0.35)));
  g.lineWidth = 5; g.strokeStyle = "#2a2a30";
  g.fillStyle = "#111"; g.beginPath(); g.rect(-70, 120, 140, 70); g.fill(); g.stroke();
  g.fillStyle = "#d4a52a"; g.fillRect(-70, 140, 140, 14);
  g.fillStyle = "#c9ccd6";
  for (const px of [-40, 0, 40]) { g.beginPath(); g.rect(px - 7, 10, 14, 112); g.fill(); g.stroke(); }
  const gr = g.createRadialGradient(-25, -60, 10, 0, -40, 80);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, "#cfd3dc"); gr.addColorStop(1, "#8a8f9c");
  g.fillStyle = gr; g.beginPath(); g.arc(0, -40, 66, 0, Math.PI * 2); g.fill(); g.stroke();
  g.strokeStyle = "#6c717d"; g.lineWidth = 4;
  g.beginPath(); g.moveTo(-66, -40); g.lineTo(66, -40); g.stroke();
  g.beginPath(); g.moveTo(0, -106); g.lineTo(0, 26); g.stroke();
  g.beginPath(); g.ellipse(0, -40, 30, 66, 0, 0, Math.PI * 2); g.stroke();
  g.restore();
};
