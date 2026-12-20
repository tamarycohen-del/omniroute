// ---------- Tim Duncan "The Promise" shots (timings from lines.json / words.json) ----------
const TEAL = "#18a99e",
  SPURS_S = "#c4ced4",
  WAKE_G = "#cfb53b",
  SEA = "#1d7fb8",
  PINK = "#ff7eb6";
// head sprite drawn directly (for swimming shots); centred on the eye line
const head = (k, x, y, s, rot = 0) => {
  const im = window[k],
    m = window[k + "_M"];
  if (!im || !m) return;
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.drawImage(im, -m.cx * s, -m.eye * s, m.w * s, m.h * s);
  g.restore();
};
const sky = (a, b) => {
  const q = g.createLinearGradient(0, 0, 0, H);
  q.addColorStop(0, a);
  q.addColorStop(1, b);
  g.fillStyle = q;
  g.fillRect(0, 0, W, H);
};
const palm = (x, y, s, bend = 0) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.strokeStyle = "#6b4a2b";
  g.lineWidth = 26;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(30 + bend * 40, -200, 10 + bend * 120, -380);
  g.stroke();
  g.translate(10 + bend * 120, -380);
  g.fillStyle = "#2f9e4a";
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.55 + bend * 0.6 + 0.05 * Math.sin(T * 2 + i);
    g.save();
    g.rotate(a);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(90, -50, 190, 20);
    g.quadraticCurveTo(90, -10, 0, 12);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.restore();
};
const waves = (y, col, amp, sp, a = 1) => {
  g.save();
  g.globalAlpha = a;
  g.fillStyle = col;
  g.beginPath();
  g.moveTo(0, H);
  for (let x = 0; x <= W; x += 20) g.lineTo(x, y + amp * Math.sin(x / 70 + T * sp));
  g.lineTo(W, H);
  g.closePath();
  g.fill();
  g.restore();
};
const rings = (x, y, s, a = 1) => {
  g.save();
  g.globalAlpha = a;
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 12;
  [
    ["#0085c7", -110, 0],
    ["#111111", 0, 0],
    ["#df0024", 110, 0],
    ["#f4c300", -55, 50],
    ["#009f3d", 55, 50],
  ].forEach(([c, dx, dy]) => {
    g.strokeStyle = c;
    g.beginPath();
    g.arc(dx, dy, 48, 0, 7);
    g.stroke();
  });
  g.restore();
};
const pool = (y, lit = 1) => {
  g.fillStyle = "#2a8fd0";
  g.fillRect(0, y, W, H - y);
  for (let i = 0; i < 5; i++) {
    g.strokeStyle = i % 2 ? "#f2d43c" : "#e8443a";
    g.lineWidth = 8;
    g.setLineDash([24, 18]);
    g.beginPath();
    g.moveTo(0, y + 120 + i * 170);
    g.lineTo(W, y + 120 + i * 170);
    g.stroke();
  }
  g.setLineDash([]);
  g.save();
  g.globalAlpha = 0.25 * lit;
  g.strokeStyle = "#ffffff";
  g.lineWidth = 3;
  for (let i = 0; i < 26; i++) {
    const x = (hash(i) * W + T * 40) % W,
      yy = y + 40 + hash(i + 3) * (H - y - 80);
    g.beginPath();
    g.moveTo(x, yy);
    g.quadraticCurveTo(x + 30, yy - 8, x + 60, yy);
    g.stroke();
  }
  g.restore();
};
const swimHead = (k, x, y, s, ph) => {
  g.save();
  g.fillStyle = "rgba(255,255,255,0.7)";
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.arc(
      x - 90 - i * 40 + 10 * Math.sin(T * 9 + i),
      y + 40 + 6 * Math.sin(T * 7 + i),
      18 - i * 2,
      0,
      7
    );
    g.fill();
  }
  g.restore();
  const arm = Math.sin(ph);
  g.save();
  g.strokeStyle = "#c17d58";
  g.lineCap = "round";
  g.lineWidth = 34 * s;
  g.beginPath();
  g.moveTo(x - 20, y + 40);
  g.quadraticCurveTo(x + 40, y - 120 * arm, x + 150, y + 40 - 80 * arm);
  g.stroke();
  g.restore();
  head(k, x, y - 10 * s, s * 1.6, 0.25);
  g.fillStyle = "rgba(42,143,208,0.85)";
  g.fillRect(x - 160, y + 55, 320, 60);
};
const fin = (x, y, s) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "#5d6b78";
  g.beginPath();
  g.moveTo(-50, 0);
  g.quadraticCurveTo(-10, -60, 30, -130);
  g.quadraticCurveTo(30, -40, 60, 0);
  g.closePath();
  g.fill();
  g.fillStyle = "rgba(255,255,255,0.6)";
  g.fillRect(-70, -4, 150, 8);
  g.restore();
};
const briefcase = (x, y, s, open = 0) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "#3a2618";
  rrect(-160, -100, 320, 200, 18);
  g.fill();
  g.strokeStyle = "#2a1a10";
  g.lineWidth = 14;
  g.beginPath();
  g.moveTo(-50, -100);
  g.lineTo(-50, -140);
  g.lineTo(50, -140);
  g.lineTo(50, -100);
  g.stroke();
  g.fillStyle = "#d9b45a";
  g.fillRect(-14, -20, 28, 22);
  if (open > 0) {
    for (let i = 0; i < 5; i++) {
      g.save();
      g.translate(-110 + i * 55, -100 - 40 * open - 12 * Math.sin(T * 5 + i));
      g.rotate((hash(i) - 0.5) * 0.4);
      g.fillStyle = "#3d9a52";
      g.fillRect(-40, -18, 80, 36);
      g.fillStyle = "#e8f4e6";
      g.font = font(26, 900, "");
      g.textAlign = "center";
      g.fillText("$", 0, 10);
      g.restore();
    }
  }
  g.restore();
};
const hospital = (lit) => {
  sky("#0b1430", "#172347");
  g.fillStyle = "#1e2a4f";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "#0a1028";
  rrect(180, 160, 720, 640, 16);
  g.fill();
  g.strokeStyle = "#3a4670";
  g.lineWidth = 18;
  rrect(180, 160, 720, 640, 16);
  g.stroke();
  g.beginPath();
  g.moveTo(540, 160);
  g.lineTo(540, 800);
  g.moveTo(180, 480);
  g.lineTo(900, 480);
  g.stroke();
  g.fillStyle = "#f4f1d9";
  g.beginPath();
  g.arc(760, 300, 50, 0, 7);
  g.fill();
  for (let i = 0; i < 30; i++) {
    g.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(T * 2 + i)})`;
    g.fillRect(200 + hash(i) * 680, 180 + hash(i + 7) * 600, 4, 4);
  }
  g.fillStyle = "#e9edf5";
  rrect(-40, 1050, 1160, 900, 40);
  g.fill();
  g.fillStyle = "#cfd6e4";
  g.fillRect(-40, 1050, 1160, 40);
  glow(540, 1200, 700, "255,220,180", 0.18 * lit);
};
const hands = (u) => {
  g.save();
  g.lineCap = "round"; // her hand (from the right) + his hand (from the left)
  g.strokeStyle = "#b9805c";
  g.lineWidth = 110;
  g.beginPath();
  g.moveTo(1200, 1500);
  g.lineTo(640, 1270);
  g.stroke();
  g.fillStyle = "#f6f3ee";
  g.save();
  g.translate(1000, 1420);
  g.rotate(-0.38);
  g.fillRect(-40, -70, 260, 140);
  g.restore();
  g.strokeStyle = "#c17d58";
  g.lineWidth = 90;
  g.beginPath();
  g.moveTo(-120, 1520);
  g.lineTo(470, 1290);
  g.stroke();
  g.fillStyle = "#2a9fd6";
  g.save();
  g.translate(60, 1470);
  g.rotate(-0.36);
  g.fillRect(-140, -60, 220, 120);
  g.restore();
  g.fillStyle = "#c17d58";
  g.beginPath();
  g.ellipse(520, 1275, 85, 62, -0.4, 0, 7);
  g.fill();
  g.fillStyle = "#b9805c";
  g.beginPath();
  g.ellipse(600, 1250, 92, 66, 0.3, 0, 7);
  g.fill();
  g.strokeStyle = "#a86f4e";
  g.lineWidth = 6;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(570 + i * 18, 1210);
    g.lineTo(560 + i * 18, 1290);
    g.stroke();
  }
  g.save();
  g.translate(880, 1130);
  g.strokeStyle = PINK;
  g.lineWidth = 22;
  g.beginPath();
  g.moveTo(-30, 60);
  g.quadraticCurveTo(0, -70, 0, -40);
  g.quadraticCurveTo(0, -70, 30, 60);
  g.stroke();
  g.restore();
  g.restore();
};
const cake = (x, y, lit = 0) => {
  g.save();
  g.translate(x, y);
  g.fillStyle = "#f4ecd8";
  rrect(-170, -40, 340, 130, 18);
  g.fill();
  g.fillStyle = "#7fc8e8";
  g.fillRect(-170, 0, 340, 16);
  for (let i = 0; i < 14; i++) {
    const cx = -150 + i * 23;
    g.fillStyle = i % 2 ? "#ffd0e0" : "#d0ecff";
    g.fillRect(cx - 5, -100, 10, 60);
    if (lit) {
      g.fillStyle = "rgba(255,200,90,0.9)";
      g.beginPath();
      g.ellipse(cx, -110, 5, 10, 0, 0, 7);
      g.fill();
    } else {
      g.strokeStyle = "rgba(200,200,210,0.6)";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(cx, -104);
      g.quadraticCurveTo(cx + 8 * Math.sin(T * 3 + i), -140, cx, -170);
      g.stroke();
    }
  }
  g.restore();
};
const calendar = (x, y, ring) => {
  g.save();
  g.translate(x, y);
  g.fillStyle = "#ffffff";
  rrect(-260, -250, 520, 500, 22);
  g.fill();
  g.fillStyle = "#c8102e";
  rrect(-260, -250, 520, 120, 22);
  g.fill();
  g.fillRect(-260, -160, 520, 30);
  g.restore();
  txt("APRIL 1990", x, y - 170, 56, "#ffffff", { stroke: 0 });
  g.save();
  g.translate(x, y);
  g.fillStyle = "#333";
  g.font = font(34, 700, "");
  g.textAlign = "center";
  for (let dd = 1; dd <= 30; dd++) {
    const c = (dd - 1) % 7,
      r = Math.floor((dd - 1) / 7);
    g.fillText(String(dd), -210 + c * 70, -70 + r * 70);
  }
  if (ring > 0) {
    const c = 23 % 7,
      r = Math.floor(23 / 7);
    g.strokeStyle = "#c8102e";
    g.lineWidth = 8;
    g.beginPath();
    g.arc(-210 + c * 70, -82 + r * 70, 34, 0, 7 * clamp(ring));
    g.stroke();
  }
  g.restore();
};
const islandCourt = () => {
  sky("#ff9a5a", "#ffd49a");
  g.fillStyle = "#ffe9a8";
  g.beginPath();
  g.arc(780, 640, 120, 0, 7);
  g.fill();
  waves(900, "#2d8fbf", 10, 1.5);
  palm(130, 1180, 1.1, 0.1);
  palm(960, 1160, 1.0, -0.2);
  g.fillStyle = "#5a6670";
  g.fillRect(-100, 1180, 1300, 800);
  g.strokeStyle = "#e8e8e8";
  g.lineWidth = 8;
  g.beginPath();
  g.ellipse(540, 1500, 380, 110, 0, 0, 7);
  g.stroke();
};
const draftStage = (year, col = "#0d1530") => {
  g.fillStyle = col;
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
const starsBG = (a = 1) => {
  sky("#05061a", "#1b1546");
  for (let i = 0; i < 120; i++) {
    g.fillStyle = `rgba(255,255,255,${a * (0.3 + 0.6 * Math.abs(Math.sin(T * 1.3 + i)))})`;
    g.beginPath();
    g.arc(hash(i) * W, hash(i + 50) * 1300, 1.5 + 2 * hash(i + 9), 0, 7);
    g.fill();
  }
};

const buildShots = () => {
  const S = [];
  // 0 HOOK: on the draft stage he says NO (twice) and walks away; "because of a promise to his mom"
  S.push((u, d) => {
    const tN = wt(0, /^no$/, 0, 1.1),
      tT = wt(0, /^twice/, 0, 3.9),
      tB = wt(0, /^because/, 0, 5.3),
      tM = wt(0, /^mom/, 0, 6.5);
    draftStage("1995");
    g.save();
    cam(lerp(0.9, 1.0, clamp(u / 2)), 540, 1150);
    g.fillStyle = "#c9d3e6";
    rrect(300, GY - 860, 480, 90, 12);
    g.fill();
    g.restore();
    g.save();
    cam(lerp(0.9, 1.0, clamp(u / 2)), 540, 1150);
    txt("#1 PICK", 540, GY - 798, 64, "#0d1530", { stroke: 0 });
    briefcase(820, GY - 120, 0.9, u > 0.3 ? 1 : 0);
    const walk0 = u > tB - 0.3;
    const wx = walk0 ? 440 - (u - tB + 0.3) * 260 : 440;
    ch("dnw", wx, walk0 ? walk(u, 9) : u > tN ? POSE_HEADDOWN : P.stand, {
      h: 74,
      serious: true,
      flip: walk0,
    });
    g.restore();
    if (u > tN && u < tB - 0.2) {
      const sh = Math.sin(u * 30) * 6;
      bigNum("NO.", 540 + sh, 380, 190, RED, u - tN, { glow: RED });
    }
    if (u > tT && u < tB - 0.2) bigNum("TWICE", 540, 540, 110, C.white, u - tT, {});
    shotFlash(u - tN, 0.12, 0.35);
    shotFlash(u - tT, 0.12, 0.35);
    if (u < 1.0) {
      g.fillStyle = "rgba(0,0,0,0.5)";
      g.fillRect(0, 300, W, 160);
      bigNum("DID YOU KNOW?", 540, 400, 96, GOLDL, u, { glow: GOLDL });
    }
    if (u > tB - 0.2) {
      g.fillStyle = `rgba(8,6,20,${0.55 * clamp((u - tB + 0.2) / 0.4)})`;
      g.fillRect(0, 0, W, H);
      bigNum("A PROMISE", 540, 560, 120, GOLDL, u - tB, { glow: GOLDL });
      if (u > tM - 0.1) bigNum("TO HIS MOM", 540, 720, 90, PINK, u - tM + 0.1, { glow: PINK });
    }
    vign(0.45);
  });
  // 1 St. Croix island; the Olympic dream; a swimmer
  S.push((u, d) => {
    const tO = wt(1, /^olympics/, 0, 5.4),
      tS = wt(1, /^swimmer/, 0, 6.8);
    if (u < tO - 0.3) {
      sky("#5ec8f2", "#bfeaff");
      waves(1000, SEA, 14, 1.2);
      waves(1060, "#2a9bd1", 10, 1.8, 0.8);
      g.save();
      g.translate(540, 1080);
      g.fillStyle = "#f2d98d";
      g.beginPath();
      g.ellipse(0, 0, 330, 80, 0, Math.PI, 0);
      g.fill();
      g.fillStyle = "#3fae55";
      g.beginPath();
      g.ellipse(0, -30, 260, 70, 0, Math.PI, 0);
      g.fill();
      g.restore();
      palm(380, 1040, 0.8, 0.2);
      palm(700, 1040, 0.7, -0.1);
      const k = ease(clamp(u / 0.6));
      g.save();
      g.translate(540, 760 - 60 * (1 - k));
      g.globalAlpha = k;
      g.fillStyle = RED;
      g.beginPath();
      g.arc(0, 0, 42, Math.PI, 0);
      g.lineTo(0, 90);
      g.closePath();
      g.fill();
      g.fillStyle = "#fff";
      g.beginPath();
      g.arc(0, 0, 16, 0, 7);
      g.fill();
      g.restore();
      bigNum("ST. CROIX", 540, 380, 110, C.white, u - 0.2, {});
      txt("U.S. VIRGIN ISLANDS", 540, 490, 44, "#0d3a5c", { stroke: 0 });
      return;
    }
    g.fillStyle = "#0d2e4f";
    g.fillRect(0, 0, W, H);
    pool(1180);
    rings(540, 420, 1.2, clamp((u - tO + 0.3) / 0.4));
    g.fillStyle = "#e8eef4";
    g.fillRect(400, 1080, 280, 100);
    g.fillStyle = "#c9d3dc";
    g.fillRect(400, 1160, 280, 20);
    g.save();
    cam(1, 540, 1000);
    ch("dnk", 540, u > tS ? POSE_RAISE : P.stand, { h: 58, y: 1080, smile: true });
    g.restore();
    if (u > tS) bigNum("THE DREAM: SWIMMER", 540, 700, 74, GOLDL, u - tS, { glow: GOLDL });
    vign(0.35);
  });
  // 2 age 13: one of the best in America, 400 free
  S.push((u, d) => {
    const t4 = wt(2, /^400/, 0, 3.3);
    g.fillStyle = "#0d2e4f";
    g.fillRect(0, 0, W, 300);
    pool(300);
    const x = 200 + (u / d) * 700;
    swimHead("DNR", x, 1000, 0.9, T * 9);
    for (let i = 0; i < 2; i++) {
      const ox = 120 + (u / d) * 520 - i * 140;
      g.fillStyle = "rgba(255,255,255,0.5)";
      g.beginPath();
      g.arc(ox, 1000 + (i ? 340 : -340), 30, 0, 7);
      g.fill();
    }
    bigNum("AGE 13", 540, 200, 100, C.white, u, {});
    if (u > t4) {
      g.fillStyle = "rgba(0,0,0,0.55)";
      rrect(140, 1250, 800, 220, 26);
      g.fill();
      bigNum("400M FREE", 540, 1340, 80, C.white, u - t4, {});
      bigNum("TOP IN THE USA", 540, 1430, 60, GOLDL, u - t4 - 0.15, { glow: GOLDL });
    }
  });
  // 3 1989: Hurricane Hugo destroys the island's only Olympic pool
  S.push((u, d) => {
    const tH = wt(3, /^hugo/, 0, 2.2),
      tD = wt(3, /^destroyed/, 0, 3.7);
    const sh = Math.sin(T * 40) * (u > tH ? 7 : 2);
    g.save();
    g.translate(sh, 0);
    sky("#2b3340", "#55606e");
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = "rgba(200,215,230,0.5)";
      g.lineWidth = 3;
      const x = ((hash(i) * 1400 + T * 900) % 1400) - 200,
        y = (hash(i + 4) * 1900 + T * 1400) % 1900;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x - 60, y + 40);
      g.stroke();
    }
    palm(160, 1150, 1.1, 1.0 + 0.2 * Math.sin(T * 6));
    palm(930, 1150, 1.0, 1.1 + 0.2 * Math.sin(T * 5 + 1));
    const k = clamp((u - tD) / 1.2);
    g.fillStyle = "#e8eef4";
    g.fillRect(90, 1180, 900, 30);
    g.fillStyle = k > 0 ? "#3b4a55" : "#2a8fd0";
    g.fillRect(110, 1210, 860, 420);
    if (k < 1) {
      g.fillStyle = "#2a8fd0";
      g.fillRect(110, 1210 + 420 * k, 860, 420 * (1 - k));
    }
    if (k > 0) {
      g.strokeStyle = "#111";
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(300, 1210);
      g.lineTo(360, 1330);
      g.lineTo(320, 1420);
      g.lineTo(400, 1560);
      g.moveTo(760, 1210);
      g.lineTo(700, 1350);
      g.lineTo(780, 1480);
      g.stroke();
    }
    g.restore();
    g.save();
    g.globalAlpha = 0.85;
    g.translate(540, 780);
    g.rotate(-T * 3);
    g.strokeStyle = "#dfe7ef";
    g.lineWidth = 16;
    for (let a = 0; a < 3; a++) {
      g.beginPath();
      g.arc(0, 0, 60 + a * 60, a * 2, a * 2 + 2.2);
      g.stroke();
    }
    g.restore();
    bigNum("HURRICANE HUGO", 540, 300, 96, C.white, u - tH + 0.2, {});
    bigNum("1989", 540, 420, 80, RED, u - 0.3, { glow: RED });
    if (u > tD) bigNum("POOL: GONE", 540, 680, 90, RED, u - tD, { glow: RED });
  });
  // 4 ocean swim... sharks
  S.push((u, d) => {
    const tS = wt(4, /^sharks/, 0, 4.0),
      tP = wt(4, /^problem/, 0, 1.6);
    sky("#6cc4ec", "#bfe8fb");
    waves(700, SEA, 16, 1.2);
    waves(760, "#2a9bd1", 12, 1.6, 0.9);
    const flee = u > tS - 0.6;
    const hx = flee ? 560 - (u - tS + 0.6) * 500 : 560,
      hy = 1050;
    swimHead("DNR", hx, hy, 0.9, T * (flee ? 22 : 8));
    const fx = u < tP ? 1300 : lerp(1200, 820, clamp((u - tP) / 1.2)) + 30 * Math.sin(T * 2);
    fin(flee ? fx - (u - tS + 0.6) * 300 : fx, 1120, 1.2);
    fin(fx + 260, 1300, 0.8);
    if (u > tP) bigNum("ONE PROBLEM...", 540, 330, 80, C.white, u - tP, {});
    if (u > tS) {
      bigNum("SHARKS!", 540, 480, 150, RED, u - tS, { glow: RED });
      g.fillStyle = "rgba(255,255,255,0.9)";
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(hx + 120 + i * 20, hy - 150 - i * 30, 10 - i * 2, 0, 7);
        g.fill();
      }
    }
  });
  // 5 mom's breast cancer; the promise: finish college
  S.push((u, d) => {
    const tP = wt(5, /^promise/, 0, 4.3),
      tC = wt(5, /^college/, 0, 6.3);
    hospital(1);
    hands(u);
    g.fillStyle = "rgba(5,8,25,0.25)";
    g.fillRect(0, 0, W, H);
    if (u < tP - 0.3) bigNum("BREAST CANCER", 540, 960, 80, PINK, u - 0.6, { glow: PINK });
    if (u > tP - 0.3) bubble("Promise me...", 540, 920, 60, u - tP + 0.3, "#7a2a50");
    if (u > tC) bigNum("FINISH COLLEGE.", 540, 1700, 90, GOLDL, u - tC, { glow: GOLDL });
    vign(0.6);
  });
  // 6 April 24, 1990: one day before his 14th birthday
  S.push((u, d) => {
    const tA = wt(6, /^april/, 0, 0.6),
      tB = wt(6, /^birthday/, 0, 4.8);
    g.fillStyle = "#0c0d16";
    g.fillRect(0, 0, W, H);
    glow(540, 700, 700, "120,120,170", 0.15);
    calendar(540, 600, clamp((u - tA) / 0.8));
    g.save();
    g.translate(540, 1150);
    g.scale(1.6, 1.6);
    cake(0, 0, 0);
    g.restore();
    if (u > tB - 0.6) {
      txt("14", 540, 1115, 56, "#c0336a", { stroke: 0 });
      bigNum("1 DAY BEFORE", 540, 1330, 60, C.white, u - tB + 0.6, {}); bigNum("HIS 14TH BIRTHDAY", 540, 1420, 60, PINK, u - tB + 0.4, { glow: PINK });
    }
    g.fillStyle = "rgba(0,0,10,0.2)";
    g.fillRect(0, 0, W, H);
    vign(0.6);
  });
  // 7 at 14, very late, he picks up a basketball
  S.push((u, d) => {
    const tL = wt(7, /^late/, 0, 1.4),
      tB = wt(7, /^basketball/, 0, 2.6);
    islandCourt();
    g.save();
    cam(1.0, 540, 1150);
    hoop(900, GY, 0.62, 9);
    const sh = u > tB;
    ch("dnk", 470, sh ? (u - tB < 0.35 ? P.load : P.follow) : P.dribA, {
      h: 60,
      serious: !sh,
      smile: sh,
    });
    if (sh) {
      const p = clamp((u - tB - 0.3) / 0.8);
      ball(
        lerp(500, 900 - 240 * 0.62, p),
        lerp(GY - 560, GY - 1300 * 0.62, p) - 260 * 4 * p * (1 - p),
        26,
        T * 8
      );
    } else ball(560, GY - 120 + 60 * Math.abs(Math.sin(T * 7)), 26, T * 6);
    g.restore();
    bigNum("AGE 14", 540, 300, 110, C.white, u, {});
    if (u > tL) bigNum("VERY LATE START", 540, 430, 70, GOLDL, u - tL, { glow: GOLDL });
  });
  // 8 Wake Forest star; the NBA wants him #1; millions; he says no
  S.push((u, d) => {
    const tW = wt(8, /^wake/, 0, 1.9),
      tM = wt(8, /^millions/, 0, 4.6),
      tN = wt(8, /^no$/, 0, 6.4);
    if (u < tM - 0.4) {
      g.save();
      cam(lerp(0.95, 1.05, u / 3), 560, 1060);
      stage(u);
      crowdBand();
      const ph = (u % 1.6) / 1.6;
      hoop(900, GY, 0.78, ph > 0.7 ? (ph - 0.7) * 10 : 9);
      ch("dnw", 520, ph < 0.35 ? POSE_LEAP : P.stand, {
        h: 74,
        smile: true,
        jump: ph < 0.35 ? -160 * Math.sin((ph / 0.35) * Math.PI) : 0,
      });
      g.restore();
      if (u > tW - 0.3)
        bigNum("WAKE FOREST", 540, 330, 100, WAKE_G, u - tW + 0.3, { glow: WAKE_G });
      if (u > tW + 1.0) bigNum('NBA: "#1 PICK!"', 540, 470, 70, C.white, u - tW - 1.0, {});
      return;
    }
    draftStage("1995", "#101426");
    g.save();
    cam(1.0, 540, 1150);
    const push = u > tN ? clamp((u - tN) / 0.4) : 0;
    briefcase(lerp(700, 980, push), GY - 140, 1.1, 1);
    ch("dnw", 380, u > tN ? POSE_GIVE : P.stand, { h: 74, serious: true });
    g.restore();
    bigNum("$$$ MILLIONS", 540, 340, 100, "#4fd16b", u - tM, { glow: "#4fd16b" });
    if (u > tN) {
      shotFlash(u - tN, 0.12, 0.4);
      bigNum("NO.", 540, 560, 190, RED, u - tN, { glow: RED });
    }
    vign(0.45);
  });
  // 9 a year later, asked again: again... no
  S.push((u, d) => {
    const tN = wt(9, /^no$/, 0, 2.6);
    draftStage("1996", "#140f22");
    g.save();
    cam(1.0, 540, 1150);
    const push = u > tN ? clamp((u - tN) / 0.4) : 0;
    briefcase(lerp(720, 1020, push), GY - 170, 1.5, 1);
    ch("dnw", 360, u > tN ? POSE_GIVE : POSE_CROSS, { h: 74, serious: true });
    g.restore();
    bigNum("BIGGER OFFER", 540, 340, 90, "#4fd16b", u - 0.2, {});
    if (u > tN) {
      shotFlash(u - tN, 0.12, 0.4);
      bigNum("NO. AGAIN.", 540, 560, 150, RED, u - tN, { glow: RED });
    }
    vign(0.45);
  });
  // 10 1997: graduates (psychology), then the Spurs take him #1
  S.push((u, d) => {
    const tP = wt(10, /^psychology/, 0, 2.9),
      tS = wt(10, /^spurs/, 0, 4.0);
    if (u < tS - 0.3) {
      sky("#2a6fd6", "#9fd0ff");
      g.fillStyle = "#3f9e4f";
      g.fillRect(0, GY - 40, W, 600);
      g.save();
      cam(1.0, 540, 1150);
      ch("dng", 540, u > tP ? POSE_UP : P.stand, { h: 74, smile: true });
      g.restore();
      const cy = u > tP ? 700 - 500 * Math.sin(clamp((u - tP) / 1.2) * Math.PI) : 860;
      g.save();
      g.translate(560, cy);
      g.rotate(u > tP ? T * 6 : -0.1);
      g.fillStyle = "#111114";
      g.fillRect(-80, -12, 160, 24);
      g.fillRect(-40, 0, 80, 40);
      g.fillStyle = WAKE_G;
      g.fillRect(50, 0, 8, 60);
      g.restore();
      bigNum("1997: GRADUATED", 540, 300, 90, C.white, u, {});
      if (u > tP) {
        g.save();
        g.translate(540, 470);
        g.fillStyle = "#f1e6cf";
        rrect(-260, -60, 520, 120, 16);
        g.fill();
        g.restore();
        txt("DEGREE: PSYCHOLOGY", 540, 488, 46, "#5a3d1a", { stroke: 0 });
        confetti(u - tP, 60);
      }
      return;
    }
    draftStage("1997");
    g.save();
    cam(1.0, 540, 1150);
    ch("dnr", 540, POSE_TROPHY, { h: 74, smile: true });
    g.restore();
    shotFlash(u - tS + 0.3, 0.15, 0.5);
    bigNum("SPURS", 540, 420, 140, SPURS_S, u - tS + 0.3, {});
    bigNum("#1 OVERALL", 540, 580, 100, GOLDL, u - tS, { glow: GOLDL });
    vign(0.4);
  });
  // 11 19 years, one team, five championships
  S.push((u, d) => {
    const tO = wt(11, /^one$/, 0, 0.9),
      tF = wt(11, /^five/, 0, 1.7);
    g.save();
    cam(1.0, 540, 1100);
    stage(u);
    crowdBand();
    ch("dnv", 540, POSE_TROPHY, { h: 74, smile: true });
    g.restore();
    bigNum("19 YEARS", 540, 260, 100, C.white, u, {});
    if (u > tO) bigNum("1 TEAM", 540, 380, 90, SPURS_S, u - tO, {});
    if (u > tF - 0.1) {
      const yrs = ["1999", "2003", "2005", "2007", "2014"];
      yrs.forEach((y, i) => {
        const a = u - tF - i * 0.22;
        if (a < 0) return;
        const x = 150 + i * 195,
          yy = 560;
        const sc = clamp(back(a / 0.3));
        g.save();
        g.translate(x, yy);
        g.scale(sc, sc);
        g.fillStyle = GOLDL;
        g.beginPath();
        g.ellipse(0, 0, 62, 70, 0, 0, 7);
        g.fill();
        g.fillStyle = "#7a5a10";
        g.beginPath();
        g.ellipse(0, 0, 40, 46, 0, 0, 7);
        g.fill();
        g.fillStyle = "#fff3c4";
        g.beginPath();
        g.arc(0, -40, 14, 0, 7);
        g.fill();
        g.restore();
        txt(y, x, yy + 110, 34, C.white, { stroke: 6 });
      });
      sparks(540, 560, (u - tF) / 1.2, 26);
    }
  });
  // 12 he kept the promise + her words, word by word under the stars
  S.push((u, d) => {
    const tK = wt(12, /^promise/, 0, 0.6);
    const ws = [
      ["GOOD,", /^good/],
      ["BETTER,", /^better/],
      ["BEST.", /^best/],
      ["NEVER", /^never/],
      ["LET IT", /^let/],
      ["REST.", /^rest/],
    ];
    starsBG();
    g.save();
    cam(lerp(1.0, 1.08, u / d), 540, 1150);
    g.fillStyle = "#0a0c1c";
    g.fillRect(-200, GY, 1500, 700);
    ch("dnv", 540, POSE_UP, { h: 74, serious: true });
    g.restore();
    glow(540, 300, 500, "255,230,180", 0.25 * clamp(u / 2));
    if (u > tK - 0.2)
      bigNum("HE KEPT THE PROMISE.", 540, 260, 70, GOLDL, u - tK + 0.2, { glow: GOLDL });
    ws.forEach(([w, re], i) => {
      const t = wt(12, re, 0, 2.5 + i * 0.5);
      if (u < t) return;
      const row = i < 3 ? 0 : 1,
        col = i < 3 ? i : i - 3;
      const x = row === 0 ? 220 + col * 320 : 250 + col * 290;
      bigNum(w, x, 470 + row * 130, 64, i === 2 || i === 5 ? GOLDL : C.white, u - t, {});
    });
    vign(0.5);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i];
};
