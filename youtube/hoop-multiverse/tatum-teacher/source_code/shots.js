// ---------- Tatum "his teacher said NOT realistic" shots (timings from lines.json / words.json) ----------
const CELT = "#007a33",
  MONEY = "#3ddc84";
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
  g.fillStyle = "rgba(255,255,255,0.14)";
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
const hahas = (u, y0 = 640) => {
  const W8 = ["HA HA", "LOL", "HA!", "HAHA", "NBA?!", "HA HA"];
  for (let i = 0; i < 6; i++) {
    const t0 = i * 0.25;
    if (u > t0)
      bubble(
        W8[i],
        160 + (i % 3) * 380,
        y0 + Math.floor(i / 3) * 190 + Math.sin(T * 5 + i) * 10,
        46,
        u - t0
      );
  }
};
// classroom: wall, chalkboard, floor, small desks
const classroom = (board = "WHAT DO YOU WANT TO BE?") => {
  sky("#f3e3c3", "#e6cfa4");
  g.fillStyle = "#c9b28a";
  g.fillRect(0, 1180, W, 30);
  g.fillStyle = "#a8794c";
  g.fillRect(0, 1210, W, H - 1210);
  g.fillStyle = "rgba(0,0,0,0.06)";
  for (let i = 0; i < 12; i++) g.fillRect(i * 100, 1210, 4, H - 1210);
  g.fillStyle = "#6b4a2a";
  rrect(110, 380, 860, 440, 18);
  g.fill();
  g.fillStyle = "#2f5a43";
  rrect(130, 400, 820, 400, 10);
  g.fill();
  g.save();
  g.globalAlpha = 0.85;
  g.fillStyle = "#f4f4ec";
  g.font = font(58, 400, "");
  g.textAlign = "center";
  g.fillText(board, 540, 520, 760);
  g.globalAlpha = 0.35;
  g.font = font(40, 400, "");
  g.fillText("DOCTOR · TEACHER · FIREFIGHTER", 540, 620, 760);
  g.fillText("ASTRONAUT · VET · ???", 540, 690, 760);
  g.restore();
  g.fillStyle = "#e8e3d6";
  g.fillRect(400, 800, 280, 14);
  g.fillStyle = "#ffffff";
  g.strokeStyle = "#333";
  g.lineWidth = 6;
  g.beginPath();
  g.arc(930, 250, 60, 0, 7);
  g.fill();
  g.stroke();
  g.strokeStyle = "#222";
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(930, 250);
  g.lineTo(930, 205);
  g.moveTo(930, 250);
  g.lineTo(962, 262);
  g.stroke();
};
const desk = (x, y, s = 1) => {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.fillStyle = "#c58a4e";
  rrect(-130, -20, 260, 34, 8);
  g.fill();
  g.fillStyle = "#8a5a2e";
  g.fillRect(-110, 14, 14, 120);
  g.fillRect(96, 14, 14, 120);
  g.restore();
};
// the kid's paper: handwriting appears letter by letter (q 0..1)
const paper = (x, y, s, q, text = "NBA PLAYER") => {
  g.save();
  g.translate(x, y);
  g.rotate(-0.05);
  g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.25)";
  g.fillRect(-300, -380, 620, 780);
  g.fillStyle = "#fbfaf4";
  g.fillRect(-310, -390, 620, 780);
  g.strokeStyle = "rgba(60,110,200,0.35)";
  g.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    g.beginPath();
    g.moveTo(-310, -300 + i * 60);
    g.lineTo(310, -300 + i * 60);
    g.stroke();
  }
  g.strokeStyle = "rgba(220,60,60,0.5)";
  g.beginPath();
  g.moveTo(-230, -390);
  g.lineTo(-230, 390);
  g.stroke();
  g.fillStyle = "#3a3f52";
  g.font = font(40, 400, "");
  g.textAlign = "left";
  g.fillText("When I grow up I want to be:", -210, -250);
  const n = Math.floor(text.length * clamp(q));
  g.fillStyle = "#1a3fa0";
  g.font = font(120, 400, "");
  g.textAlign = "center";
  g.fillText(text.slice(0, n), 20, -40);
  if (q >= 1) {
    g.strokeStyle = "#1a3fa0";
    g.lineWidth = 8;
    g.beginPath();
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        r = i % 2 ? 30 : 70;
      g.lineTo(20 + Math.cos(a) * r, 140 + Math.sin(a) * r);
    }
    g.stroke();
  }
  g.restore();
};
// a necktie hanging from (x, y); tangle 0..1 turns it into a knot mess
const necktie = (x, y, s, ang = 0, tangle = 0, col = "#b3202a") => {
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  g.scale(s, s);
  g.fillStyle = col;
  g.strokeStyle = "rgba(0,0,0,0.35)";
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(-22, 0);
  g.lineTo(22, 0);
  g.lineTo(14, 40);
  g.lineTo(-14, 40);
  g.closePath();
  g.fill();
  g.stroke();
  g.beginPath();
  g.moveTo(-12, 40);
  g.lineTo(12, 40);
  g.lineTo(34, 300);
  g.lineTo(0, 340);
  g.lineTo(-34, 300);
  g.closePath();
  g.fill();
  g.stroke();
  g.fillStyle = "rgba(255,255,255,0.25)";
  for (let i = 0; i < 6; i++) g.fillRect(-26, 80 + i * 40, 52, 10);
  if (tangle > 0) {
    g.strokeStyle = col;
    g.lineWidth = 22;
    g.lineCap = "round";
    g.globalAlpha = clamp(tangle);
    g.beginPath();
    for (let i = 0; i < 40; i++) {
      const a = i * 0.9;
      g.lineTo(Math.cos(a) * (30 + (i % 7) * 9), 20 + Math.sin(a * 1.3) * (26 + (i % 5) * 8));
    }
    g.stroke();
  }
  g.restore();
};
// a video-player screen (generic, our own drawing): frame, title, views
const playerScreen = (u, o = {}) => {
  sky("#121218", "#1c1c26");
  g.fillStyle = "#000";
  rrect(40, 330, 1000, 620, 24);
  g.fill();
  g.save();
  g.beginPath();
  rrect(40, 330, 1000, 620, 24);
  g.clip();
  const q = g.createLinearGradient(0, 330, 0, 950);
  q.addColorStop(0, "#7d8aa3");
  q.addColorStop(1, "#4b556b");
  g.fillStyle = q;
  g.fillRect(40, 330, 1000, 620);
  g.fillStyle = "#e9e0cf";
  g.fillRect(40, 330, 1000, 300);
  g.fillStyle = "#c9b896";
  g.fillRect(780, 380, 160, 220);
  if (o.inside) o.inside();
  g.restore();
  g.fillStyle = "rgba(255,255,255,0.3)";
  g.fillRect(70, 920, 940, 8);
  g.fillStyle = "#ff2a3a";
  g.fillRect(70, 920, 940 * clamp(u / 8), 8);
  g.fillStyle = "#ffffff";
  g.font = font(76, 900, "");
  g.textAlign = "left";
  g.fillText(o.title || "TIE A TIE", 60, 1060);
  g.fillStyle = "#b9bdc8";
  g.font = font(44, 400, "");
  g.fillText(o.meta || "", 60, 1130, 960);
};
const medal = (x, y, s, label, u) => {
  if (u <= 0) return;
  const k = back(clamp(u / 0.3));
  g.save();
  g.translate(x, y);
  g.scale(s * k, s * k);
  g.fillStyle = "#1f3f8f";
  g.beginPath();
  g.moveTo(-50, -230);
  g.lineTo(-10, -80);
  g.lineTo(10, -80);
  g.lineTo(50, -230);
  g.closePath();
  g.fill();
  g.fillStyle = "#c8102e";
  g.fillRect(-14, -230, 28, 150);
  glow(0, 0, 200, "255,210,90", 0.35);
  const q = g.createRadialGradient(-30, -30, 10, 0, 0, 110);
  q.addColorStop(0, "#fff3b0");
  q.addColorStop(0.6, "#e0aa28");
  q.addColorStop(1, "#a8650c");
  g.fillStyle = q;
  g.strokeStyle = "#6b4308";
  g.lineWidth = 8;
  g.beginPath();
  g.arc(0, 0, 100, 0, 7);
  g.fill();
  g.stroke();
  g.fillStyle = "#4a2a05";
  g.font = font(54, 900, "");
  g.textAlign = "center";
  g.fillText(label, 0, 20);
  g.restore();
};
const bills = (u) => {
  for (let i = 0; i < 40; i++) {
    const x = hash(i * 3.1) * 1080,
      y = ((hash(i * 5.7) * 1920 + u * (380 + hash(i) * 260)) % 2100) - 120,
      a = T * (1 + hash(i * 2)) + i;
    g.save();
    g.translate(x + Math.sin(a) * 30, y);
    g.rotate(Math.sin(a) * 0.8);
    g.fillStyle = "#4caf50";
    g.fillRect(-46, -22, 92, 44);
    g.strokeStyle = "#1e6b2a";
    g.lineWidth = 3;
    g.strokeRect(-40, -16, 80, 32);
    g.fillStyle = "#1e6b2a";
    g.font = font(26, 900, "");
    g.textAlign = "center";
    g.fillText("$", 0, 9);
    g.restore();
  }
};
// tears run from the eyes down the cheeks (x, y = between the eyes)
const tears = (x, y, u, gap = 17, fall = 40) => {
  for (let i = 0; i < 3; i++) {
    const q = (u * 0.8 + i * 0.33) % 1;
    g.fillStyle = `rgba(120,190,255,${0.95 - q * 0.7})`;
    for (const sx of [-gap, gap]) {
      g.beginPath();
      g.ellipse(x + sx + q * 3 * Math.sign(sx), y + (sx > 0 ? 4 : 0) + q * fall, 3.5 + q * 1.5, 5 + q * 2, 0, 0, 7);
      g.fill();
    }
  }
};
// no basketball in anyone's hands in this story
const C2 = (k, x, p, o = {}) => ch(k, x, p, { item: () => {}, ...o });
const POSE_WRITE = {
  lean: 0.12,
  sh: [0.9, 1.1],
  el: [-1.2, -1.4],
  hip: [1.5, 1.4],
  kn: [-1.5, -1.5],
  head: 0.25,
  ball: 0,
};
const POSE_POINT = {
  lean: -0.02,
  sh: [-0.2, 1.75],
  el: [0.1, 0.0],
  hip: [-0.1, 0.1],
  kn: [-0.06, -0.04],
  head: 0.0,
  ball: 0,
};
const POSE_HUG = {
  lean: 0.12,
  sh: [1.3, 1.35],
  el: [-1.4, -1.5],
  hip: [-0.1, 0.1],
  kn: [-0.2, -0.1],
  head: 0.15,
  ball: 0,
};
const POSE_SHRUG = {
  lean: 0,
  sh: [0.6, 0.6],
  el: [-2.2, -2.2],
  hip: [-0.1, 0.1],
  kn: [-0.06, -0.04],
  head: 0.12,
  ball: 0,
};

const buildShots = () => {
  const S = [];
  // 0 HOOK: the classroom, the teacher points, NOT REALISTIC stamp; then BIG MISTAKE: the champion
  S.push((u, d) => {
    const tN = wt(0, /^realistic/, 0, 2.4),
      tB = wt(0, /^big/, 0, 3.6);
    if (u < tB) {
      classroom();
      C2("tch", 280, POSE_POINT, { h: 76, serious: true });
      C2("jtk", 760, P.stand, { h: 56, flip: true, sad: u > tN });
      paper(800, 1450, 0.32, 1);
      if (u > tN) {
        stamp("NOT REALISTIC", 540, 1000, u - tN, RED, { size: 110 });
        shotFlash(u - tN, 0.12, 0.45);
      }
    } else {
      stage(u);
      C2("jt", 540, POSE_TROPHY, { h: 86, smile: true });
      bigNum("BIG MISTAKE", 540, 620, 150, GOLDL, u - tB, { glow: GOLDL });
      confetti(u - tB);
      shotFlash(u - tB, 0.12, 0.5);
    }
    if (u < tB) {
      g.save();
      g.translate(540, 250);
      g.rotate(-0.05);
      txt("HIS TEACHER SAID", 0, -40, 110, C.white, { stroke: 14 });
      txt("NOT REALISTIC", 0, 110, 160, GOLDL, { stroke: 16 });
      g.restore();
    }
    vign(0.4);
  });
  // 1 promise: it started with a TIE (a tie drops in and swings)
  S.push((u, d) => {
    const tT = wt(1, /^tie/, 0, 3.0);
    sky("#0b0b16", "#1b1530");
    glow(540, 900, 600, "255,220,160", 0.18);
    g.save();
    cam(lerp(1.3, 1.45, u / d), 540, 1050);
    C2("jt", 540, P.stand, { h: 84, serious: true });
    g.restore();
    bigNum("HE PROVED HER WRONG", 540, 300, 88, C.white, u, {});
    if (u > tT) {
      const drop = ease(clamp((u - tT) / 0.35));
      necktie(
        540,
        lerp(-400, 420, drop),
        1.4,
        Math.sin((u - tT) * 5) * 0.25 * Math.exp(-(u - tT) * 1.2)
      );
      bigNum("WITH A TIE?!", 540, 1500, 130, GOLDL, u - tT, { glow: GOLDL });
      shotFlash(u - tT, 0.1, 0.4);
    }
    vign(0.5);
  });
  // 2 elementary school: the class writes what they want to be
  S.push((u, d) => {
    const tW = wt(2, /^write/, 0, 3.6);
    classroom();
    for (const x of [200, 880]) {
      C2("kid", x, POSE_WRITE, { h: 52, y: GY - 10 });
      desk(x + 40, GY - 175, 0.8);
    }
    C2("jtk", 540, POSE_WRITE, { h: 54, y: GY - 10, smile: u > tW });
    desk(580, GY - 180, 0.85);
    bigNum("ELEMENTARY SCHOOL", 540, 260, 96, C.white, u, {});
    vign(0.35);
  });
  // 3 he wrote: NBA PLAYER (the paper, close)
  S.push((u, d) => {
    const tN = wt(3, /^nba/, 0, 0.8);
    sky("#e6cfa4", "#d4b88a");
    paper(540, 980, 1.25, (u - tN + 0.2) / 0.8);
    g.save();
    g.translate(lerp(700, 640, (u % 0.5) / 0.5), 980 + Math.sin(u * 20) * 10);
    g.rotate(0.6);
    g.fillStyle = "#f2c230";
    g.fillRect(-14, -160, 28, 200);
    g.fillStyle = "#f4a0a0";
    g.fillRect(-14, -190, 28, 30);
    g.fillStyle = "#e8c9a0";
    g.beginPath();
    g.moveTo(-14, 40);
    g.lineTo(14, 40);
    g.lineTo(0, 80);
    g.closePath();
    g.fill();
    g.restore();
    vign(0.4);
  });
  // 4 the teacher: be more realistic; the class laughs
  S.push((u, d) => {
    const tP = wt(4, /^pick/, 0, 1.0),
      tL = wt(4, /^laughed/, 0, 4.4);
    classroom();
    C2("tch", 300, POSE_POINT, { h: 76, serious: true });
    C2("jtk", 780, P.stand, { h: 56, flip: true, sad: u > tP });
    if (u > tP) bubble("PICK SOMETHING MORE REALISTIC", 470, 920, 46, u - tP);
    if (u > tL) {
      hahas(u - tL, 1240);
      bigNum("EVERYBODY LAUGHED", 540, 260, 100, RED, u - tL, { glow: RED });
      shotFlash(u - tL, 0.1, 0.3);
    }
    vign(0.4);
  });
  // 5 home: he cries; his mom: never let anyone tell you what you can or can't do
  S.push((u, d) => {
    const tM = wt(5, /^mom/, 0, 2.4),
      tN = wt(5, /^never/, 0, 3.2);
    sky("#ff9f6b", "#ffd9a8");
    house(false, 1);
    g.fillStyle = "#5c9a46";
    g.fillRect(0, 1250, W, H - 1250);
    if (u < tM) {
      g.save();
      cam(lerp(1.25, 1.4, u / tM), 540, 1100);
      C2("jtk", 540, POSE_HEADDOWN, { h: 56, sad: true });
      tears(560, GY - 393, u, 12);
      g.restore();
      bigNum("HE WENT HOME CRYING", 540, 300, 92, C.white, u, {});
    } else {
      C2("ma", 500, { lean: 0.03, sh: [-0.15, 1.0], el: [0.05, -0.7], hip: [-0.1, 0.1], kn: [-0.06, -0.04], head: 0.08 }, { h: 74 }); // hand on his shoulder
      C2("jtk", 650, P.stand, { h: 56, flip: true, smile: u > tN + 1.2 });
      if (u > tN) {
        g.fillStyle = "rgba(0,0,0,0.45)";
        g.fillRect(0, 170, W, 360);
        bigNum("NEVER LET ANYONE TELL YOU", 540, 280, 78, C.white, u - tN, {});
        bigNum("WHAT YOU CAN OR CAN'T DO", 540, 420, 84, GOLDL, u - tN - 0.4, { glow: GOLDL });
      } else bigNum("HIS MOM", 540, 320, 120, GOLDL, u - tM, { glow: GOLDL });
    }
    vign(0.35);
  });
  // 6 RE-HOOK: hard cut to black
  S.push((u, d) => {
    const tF = wt(6, /^funny/, 0, 1.2);
    g.fillStyle = "#000";
    g.fillRect(0, 0, W, H);
    const jx = u < 0.25 ? (hash(Math.floor(T * 30)) - 0.5) * 40 : 0;
    bigNum("BUT...", 540 + jx, 620, 200, C.white, u, {});
    if (u > tF) bigNum("THAT WASN'T THE FUNNY PART", 540, 860, 74, GOLDL, u - tF, { glow: GOLDL });
    shotFlash(u, 0.1, 0.6);
  });
  // 7 at fifteen: his video "TIE A TIE" (our own drawing of a video player)
  S.push((u, d) => {
    const tF = wt(7, /^fifteen/, 0, 0.6),
      tH = wt(7, /^how/, 0, 3.2);
    playerScreen(u, {
      title: "TIE A TIE",
      meta: "Jayson Tatum · April 2013",
      inside: () => {
        C2("jtt", 540, POSE_SHRUG, { h: 96, y: 1420, smile: true });
      },
    });
    if (u > tF) bigNum("AGE 15", 540, 230, 120, GOLDL, u - tF, { glow: GOLDL });
    if (u > tH) {
      stamp("HOW TO TIE A TIE", 540, 1300, u - tH, "#ffffff", { size: 84, rot: -0.06 });
      shotFlash(u - tH, 0.1, 0.35);
    }
    vign(0.3);
  });
  // 8 millions watched; years later: he forgot how (tie tangles)
  S.push((u, d) => {
    const tY = wt(8, /^years/, 0, 2.0),
      tF = wt(8, /^forgot/, 0, 4.0);
    if (u < tY) {
      playerScreen(u + 5, {
        title: "TIE A TIE",
        meta: counter(u, 0.1, 1.4, 7900000).toLocaleString("en-US") + " views",
        inside: () => {
          C2("jtt", 540, POSE_SHRUG, { h: 96, y: 1420, smile: true });
        },
      });
      bigNum("MILLIONS", 540, 230, 140, GOLDL, u - 0.6, { glow: GOLDL });
    } else {
      sky("#1d2a4a", "#0e1528");
      glow(540, 800, 600, "255,255,255", 0.12);
      g.save();
      cam(lerp(1.2, 1.5, clamp((u - tY) / 2)), 540, 900);
      C2("jts", 540, u > tF ? POSE_PANIC_A : P.stand, { h: 84, sad: u > tF });
      if (u > tF) necktie(548, GY - 600, 0.5, 0.2, clamp((u - tF) / 0.6), CELT);
      g.restore();
      bigNum("YEARS LATER...", 540, 260, 96, C.white, u - tY, {});
      if (u > tF) {
        bigNum("HE FORGOT HOW", 540, 420, 110, GOLDL, u - tF, { glow: GOLDL });
        shotFlash(u - tF, 0.1, 0.35);
      }
    }
    vign(0.35);
  });
  // 9 his own teammate joked he learned from it
  S.push((u, d) => {
    const tL = wt(9, /^learned/, 0, 2.2);
    stage(u);
    C2("dw", 330, P.stand, { h: 82, smile: true });
    C2("jt", 760, POSE_SHRUG, { h: 86, flip: true, smile: u > tL });
    bigNum("HIS OWN TEAMMATE", 540, 280, 96, C.white, u, {});
    if (u > tL) bubble("I WATCHED JT'S TUTORIAL!", 470, 700, 50, u - tL, "#111111");
    vign(0.35);
  });
  // 10 proof: #3 pick, two Olympic golds, NBA title 2024
  S.push((u, d) => {
    const tG = wt(10, /^two$/, 0, 5.8),
      tT = wt(10, /^title/, 0, 7.3);
    stage(u);
    const tS = wt(10, /^select/, 0, 1.7),
      tP = wt(10, /^number/, 0, 4.5);
    if (u < tP) {
      // the real 2017 draft call plays here
      C2("jts", 540, u > tS + 0.6 ? POSE_RAISE : P.stand, { h: 86, smile: u > tS });
      txt("2017 NBA DRAFT", 540, 260, 80, C.white, { stroke: 10 });
      if (u > tS) {
        bigNum("CELTICS SELECT", 540, 400, 100, GOLDL, u - tS, { glow: GOLDL });
        bigNum("JAYSON TATUM", 540, 530, 110, C.white, u - tS - 0.5, {});
        confetti(u - tS - 0.5, 60);
        shotFlash(u - tS - 0.5, 0.12, 0.4);
      }
    } else if (u < tG) {
      C2("jts", 540, P.stand, { h: 86, smile: true });
      bigNum("#3 PICK", 540, 380, 180, GOLDL, u - tP, { glow: GOLDL });
      txt("2017 NBA DRAFT", 540, 520, 64, C.white, { stroke: 8 });
    } else if (u < tT) {
      C2("jt", 540, POSE_RAISE, { h: 86, smile: true });
      medal(330, 720, 0.85, "2021", u - tG);
      medal(750, 720, 0.85, "2024", u - tG - 0.25);
      bigNum("2 OLYMPIC GOLDS", 540, 300, 110, GOLDL, u - tG, { glow: GOLDL });
      shotFlash(u - tG, 0.1, 0.3);
    } else {
      C2("jt", 540, POSE_TROPHY, { h: 86, smile: true });
      bigNum("NBA CHAMPION", 540, 300, 130, GOLDL, u - tT, { glow: GOLDL });
      bigNum("2024", 540, 450, 110, C.white, u - tT - 0.2, {});
      confetti(u - tT);
      shotFlash(u - tT, 0.12, 0.4);
    }
    vign(0.35);
  });
  // 11 the contract: $314,000,000 counter, money rain
  S.push((u, d) => {
    const tM = wt(11, /^million/, 0, 2.4);
    sky("#0b1f14", "#123a24");
    glow(540, 900, 700, "120,255,170", 0.2);
    C2("jts", 540, POSE_RAISE, { h: 86, smile: true });
    bills(u);
    txt("CONTRACT", 540, 260, 80, C.white, { stroke: 10 });
    bigNum(
      "$" + counter(u, 0.2, Math.max(0.6, tM - 0.2), 314000000).toLocaleString("en-US"),
      540,
      420,
      118,
      MONEY,
      u,
      { glow: MONEY }
    );
    if (u > tM) {
      stamp("$314 MILLION", 540, 640, u - tM, GOLDL, { size: 110, rot: -0.08 });
      shotFlash(u - tM, 0.12, 0.45);
    }
    vign(0.3);
  });
  // 12 loop: pretty realistic... for a kid who can't tie a tie
  S.push((u, d) => {
    const tK = wt(12, /^kid/, 0, 1.6);
    stage(u);
    C2("jts", 540, POSE_SHRUG, { h: 86, smile: true });
    if (u > tK) necktie(548, GY - 520, 0.4, 0.3, clamp((u - tK) / 0.5) * 0.8, CELT);
    bigNum("PRETTY REALISTIC...", 540, 290, 110, C.white, u, {});
    if (u > tK)
      bigNum("FOR A KID WHO CAN'T TIE A TIE", 540, 440, 72, GOLDL, u - tK, { glow: GOLDL });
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
      g.fillStyle = "rgba(0,0,0,0.55)";
      g.fillRect(0, 1500, W, 420);
      bigNum("WHAT DID A TEACHER TELL YOU?", 540, 1750, 80, GOLDL, u - tq, { glow: GOLDL });
      txt("COMMENT ↓", 540, 1850, 56, C.white, { stroke: 7 });
    }
  };
  return [draw, t - SH[i][0], i];
};
