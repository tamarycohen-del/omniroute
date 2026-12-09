// ---------- Dennis Rodman "The Janitor" shots (timings from lines.json / words.json) ----------
const PIS = "#1d42ba",
  BULL = "#ce1141";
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
// airport terminal at night: big windows, a plane outside, shiny floor
const terminal = (u) => {
  sky("#070b1c", "#141b36");
  stars(60, 0.8);
  // plane outside the window
  const px = 1300 - ((u * 120) % 1900);
  g.save();
  g.translate(px, 640);
  g.fillStyle = "#d8dde8";
  rrect(-260, -40, 520, 80, 40);
  g.fill();
  g.beginPath();
  g.moveTo(-40, 0);
  g.lineTo(80, 150);
  g.lineTo(150, 150);
  g.lineTo(70, 0);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(-230, -20);
  g.lineTo(-270, -120);
  g.lineTo(-200, -120);
  g.lineTo(-160, -20);
  g.closePath();
  g.fill();
  g.fillStyle = RED;
  g.beginPath();
  g.arc(-250, -110, 8 + 4 * Math.sin(T * 8), 0, 7);
  g.fill();
  g.restore();
  // window frames
  g.strokeStyle = "#2a3350";
  g.lineWidth = 22;
  for (let i = 0; i <= 4; i++) {
    g.beginPath();
    g.moveTo(i * 270, 260);
    g.lineTo(i * 270, 1050);
    g.stroke();
  }
  g.fillStyle = "#1c2440";
  g.fillRect(0, 0, W, 260);
  g.fillRect(0, 1050, W, 120);
  txt("GATE 12", 220, 160, 50, "#ffd84a", { stroke: 0 });
  // floor
  const f = g.createLinearGradient(0, 1170, 0, H);
  f.addColorStop(0, "#5b6378");
  f.addColorStop(1, "#262c3d");
  g.fillStyle = f;
  g.fillRect(0, 1170, W, H);
  g.strokeStyle = "rgba(255,255,255,0.12)";
  g.lineWidth = 3;
  for (let i = -6; i < 14; i++) {
    g.beginPath();
    g.moveTo(i * 120, 1170);
    g.lineTo(540 + (i * 120 - 540) * 2.4, H);
    g.stroke();
  }
};
const mop = (x, y, ph) => {
  const sw = Math.sin(ph) * 60;
  g.save();
  g.strokeStyle = "#a07444";
  g.lineWidth = 14;
  g.lineCap = "round";
  g.beginPath();
  g.moveTo(x - 40, y - 330);
  g.lineTo(x + sw, y);
  g.stroke();
  g.fillStyle = "#e8e2cf";
  for (let i = -5; i <= 5; i++) {
    g.beginPath();
    g.ellipse(x + sw + i * 9, y + 10, 8, 22, i * 0.1, 0, 7);
    g.fill();
  }
  g.fillStyle = "rgba(170,210,255,0.25)";
  g.beginPath();
  g.ellipse(x + sw, y + 30, 160, 26, 0, 0, 7);
  g.fill();
  g.restore();
};
const bucket = (x, y) => {
  g.fillStyle = "#f2c230";
  g.beginPath();
  g.moveTo(x - 60, y - 110);
  g.lineTo(x + 60, y - 110);
  g.lineTo(x + 48, y);
  g.lineTo(x - 48, y);
  g.closePath();
  g.fill();
  g.fillStyle = "#3b4256";
  g.fillRect(x - 70, y - 20, 140, 20);
};
const janitorScene = (u, d) => {
  terminal(u);
  bucket(800, GY);
  ch("rdj", 470, P.stand, { h: 62, serious: true });
  mop(560, GY, T * 3.2);
};
const darkOver = (a) => {
  g.fillStyle = `rgba(4,4,14,${a})`;
  g.fillRect(0, 0, W, H);
};
const ringIcon = (x, y, s, yr, k) => {
  g.save();
  g.globalAlpha = clamp(k);
  g.translate(x, y - 40 * (1 - ease(clamp(k))));
  g.scale(s, s);
  g.fillStyle = "#e9b93a";
  g.beginPath();
  g.ellipse(0, 0, 62, 70, 0, 0, 7);
  g.fill();
  g.fillStyle = "#1a1530";
  g.beginPath();
  g.ellipse(0, 6, 40, 46, 0, 0, 7);
  g.fill();
  g.fillStyle = "#ffffff";
  g.beginPath();
  g.moveTo(0, -96);
  g.lineTo(26, -70);
  g.lineTo(0, -46);
  g.lineTo(-26, -70);
  g.closePath();
  g.fill();
  g.restore();
  if (k > 0) txt(yr, x, y + 120, 40, C.white, { stroke: 6 });
};
const heightChart = (x, h) => {
  g.fillStyle = "#efe6cf";
  g.fillRect(x - 70, 300, 140, GY - 300);
  g.strokeStyle = "#6b5a3a";
  g.lineWidth = 4;
  g.fillStyle = "#6b5a3a";
  g.font = font(28, 800, "");
  g.textAlign = "left";
  for (let ft = 4; ft <= 7; ft++) {
    const y = GY - (ft - 3.4) * 300;
    g.beginPath();
    g.moveTo(x - 70, y);
    g.lineTo(x - 10, y);
    g.stroke();
    g.fillText(ft + "'", x + 6, y + 10);
  }
  // red mark at current height (feet)
  const y = GY - (h - 3.4) * 300;
  g.strokeStyle = RED;
  g.lineWidth = 10;
  g.beginPath();
  g.moveTo(x - 90, y);
  g.lineTo(x + 90, y);
  g.stroke();
};
const farm = () => {
  sky("#7fc6ff", "#fbe9b5");
  g.fillStyle = "#ffe48a";
  g.beginPath();
  g.arc(860, 360, 90, 0, 7);
  g.fill();
  g.fillStyle = "#c9b36a";
  g.fillRect(0, 1050, W, 200);
  for (let i = 0; i < 40; i++) {
    g.strokeStyle = "rgba(140,110,40,0.6)";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(i * 30, 1050);
    g.lineTo(i * 30 + 6 * Math.sin(T * 2 + i), 1010);
    g.stroke();
  }
  // farmhouse
  g.fillStyle = "#b8392b";
  g.fillRect(90, 760, 330, 290);
  g.fillStyle = "#7a2219";
  g.beginPath();
  g.moveTo(60, 770);
  g.lineTo(255, 600);
  g.lineTo(450, 770);
  g.closePath();
  g.fill();
  g.fillStyle = "#f6e7b8";
  g.fillRect(220, 900, 70, 150);
  g.fillRect(130, 820, 60, 50);
  g.fillRect(330, 820, 60, 50);
  g.fillStyle = "#7ea94a";
  g.fillRect(0, 1250, W, H);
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

const buildShots = () => {
  const S = [];
  // 0 HOOK: 5'11" janitor mopping the airport floor -> FLASH -> 5x champion with trophy
  S.push((u, d) => {
    const tE = wt(0, /^eleven/, 0, 0.9),
      tC = wt(0, /^cleaning/, 0, 1.7),
      tB = wt(0, /^became/, 0, 4.1),
      tF = wt(0, /^five-time/, 0, 4.6);
    if (u < tB) {
      janitorScene(u, d);
      bigNum(`5'11"`, 540, 380, 200, C.white, u, { glow: GOLDL });
      if (u > tC) bigNum("JANITOR", 540, 560, 100, GOLDL, u - tC, {});
      vign(0.45);
      return;
    }
    stage(u);
    g.save();
    cam(lerp(1.15, 1.0, clamp((u - tB) / 0.8)), 540, 1100);
    ch("rdb", 540, POSE_TROPHY, { h: 80, smile: true });
    trophy(540, GY - 1020, 1.1);
    g.restore();
    confetti(u - tB);
    shotFlash(u - tB, 0.15, 0.7);
    if (u > tF - 0.1) bigNum("5x CHAMPION", 540, 380, 120, GOLDL, u - tF + 0.1, { glow: GOLDL });
    vign(0.4);
  });
  // 1 poorest part of Dallas; dad left when he was 3
  S.push((u, d) => {
    const tL = wt(1, /^left/, 0, 3.9),
      tT = wt(1, /^three/, 0, 4.9);
    sky("#0b1028", "#2b2440");
    stars(70);
    g.fillStyle = "#151a2e";
    for (let i = 0; i < 6; i++)
      g.fillRect(i * 190 - 40, 900 - hash(i) * 200, 170, 400 + hash(i) * 200);
    // small house
    g.fillStyle = "#4a3b33";
    g.fillRect(240, 980, 600, 520);
    g.fillStyle = "#2e241f";
    g.beginPath();
    g.moveTo(200, 990);
    g.lineTo(540, 760);
    g.lineTo(880, 990);
    g.closePath();
    g.fill();
    g.fillStyle = "#ffcf73";
    g.fillRect(310, 1080, 140, 120);
    // door closes after "left"
    const k = clamp((u - tL) / 0.5);
    g.fillStyle = "#ffcf73";
    g.fillRect(600, 1180, 160, 320);
    g.fillStyle = "#1d1410";
    g.fillRect(600, 1180, 160 * k, 320);
    g.fillStyle = "#5a4a3a";
    g.fillRect(0, GY, W, H - GY);
    // walking-away silhouette
    if (u > tL - 0.4) {
      g.save();
      g.filter = "brightness(0.12)";
      ch("boy", 960 + (u - tL) * 120, walk(u, 7), { h: 70, flip: false, serious: true });
      g.restore();
    }
    bigNum("DALLAS", 540, 330, 130, C.white, u, {});
    if (u > tT) bigNum("AGE 3", 540, 500, 110, GOLDL, u - tT, { glow: GOLDL });
    shotFlash(u - tL, 0.1, 0.25);
    vign(0.5);
  });
  // 2 high school: misses a layup. Benched. Cut.
  S.push((u, d) => {
    const tL = wt(2, /^layup/, 0, 1.7),
      tB = wt(2, /^benched/, 0, 2.4),
      tC = wt(2, /^cut/, 0, 3.2);
    stage(u);
    g.save();
    cam(1, 540, 1100);
    hoop(900, GY, 0.62, 9);
    const k = clamp(u / Math.max(0.5, tL));
    ch("rdk", 380 + 260 * ease(k), k < 1 ? P.dribA : POSE_LEAP, { h: 56 });
    if (u < tL + 1.2) {
      // ball bounces off the rim
      const q = clamp((u - tL + 0.3) / 0.9);
      const bx = lerp(700, 820, clamp(q * 2)) + Math.max(0, q - 0.5) * 500,
        by = lerp(950, 680, clamp(q * 2)) + Math.max(0, q - 0.5) * 1200;
      ball(bx, by, 24, T * 6);
    }
    g.restore();
    bigNum("HIGH SCHOOL", 540, 300, 96, C.white, u, {});
    if (u > tL) bigNum("MISS", 540, 470, 120, RED, u - tL, { glow: RED });
    if (u > tB) {
      darkOver(0.5 * clamp((u - tB) / 0.3));
      bigNum("BENCHED", 540, 720, 130, C.white, u - tB, {});
    }
    if (u > tC) {
      g.save();
      g.translate(540, 980);
      g.rotate(-0.2);
      bigNum("CUT", 0, 0, 230, RED, u - tC, { glow: RED });
      g.restore();
      shotFlash(u - tC, 0.12, 0.5);
    }
    vign(0.45);
  });
  // 3 night shift janitor at the Dallas airport
  S.push((u, d) => {
    const tJ = wt(3, /^janitor/, 0, 2.2),
      tA = wt(3, /^airport/, 0, 3.4);
    janitorScene(u, d);
    bigNum("NIGHT SHIFT", 540, 330, 100, C.white, u, {});
    if (u > tJ) bigNum("JANITOR", 540, 480, 120, GOLDL, u - tJ, { glow: GOLDL });
    if (u > tA) {
      g.fillStyle = "rgba(0,0,0,0.55)";
      rrect(640, 1560, 380, 130, 20);
      g.fill();
      txt("3:00 AM", 830, 1650, 72, "#ff5050", { stroke: 0 });
    }
    vign(0.45);
  });
  // 4 out of nowhere he grew: 5'11" -> 6'7"
  S.push((u, d) => {
    const tG = wt(4, /^grew/, 0, 1.8),
      tS = wt(4, /^seven/, 0, 4.1);
    sky("#22284a", "#3a3f63");
    g.fillStyle = "#4c4560";
    g.fillRect(0, GY, W, H - GY);
    const k = ease(clamp((u - tG) / Math.max(0.6, tS - tG)));
    const hft = lerp(5 + 11 / 12, 6 + 7 / 12, k);
    heightChart(780, hft);
    ch("rdj", 470, k > 0.98 ? POSE_RAISE : P.stand, {
      h: lerp(62, 79, k),
      serious: k < 0.98,
      smile: k > 0.98,
    });
    const inch = Math.round(hft * 12),
      lbl = `${Math.floor(inch / 12)}'${inch % 12}"`;
    bigNum(lbl, 540, 360, 190, k > 0.98 ? GOLDL : C.white, u, {
      glow: k > 0.98 ? GOLDL : undefined,
    });
    if (u > tG) txt("+8 INCHES", 540, 520, 70, GOLDL, { stroke: 8 });
    if (u > tS) sparks(470, GY - 900, u - tS, 22);
    shotFlash(u - tS, 0.12, 0.5);
    vign(0.4);
  });
  // 5 tiny college in Oklahoma; helped a shy 13-year-old smile; the boy's family took him in
  S.push((u, d) => {
    const tO = wt(5, /^oklahoma/, 0, 2.4),
      tSm = wt(5, /^smile/, 0, 6.0),
      tF = wt(5, /^family/, 0, 7.5),
      tN = wt(5, /^son/, 0, 9.3);
    farm();
    hoop(930, GY, 0.55, 9);
    ch("rds", 520, Math.sin(T * 3) > 0 ? P.dribA : P.stand, { h: 78, smile: u > tSm });
    ch("boy", 760, u > tSm ? POSE_RAISE : POSE_HEADDOWN, { h: 46, smile: u > tSm, flip: true });
    ball(640, 1200 + Math.abs(Math.sin(T * 6)) * 180, 22, T * 5);
    bigNum("OKLAHOMA", 540, 300, 120, "#7a2219", u - tO + 0.4, {});
    if (u > tSm && u < tF) bigNum("A SHY 13-YEAR-OLD", 540, 460, 76, C.white, u - tSm, {});
    if (u > tF) {
      bigNum("A NEW FAMILY", 540, 460, 96, GOLDL, u - tF, { glow: GOLDL });
      g.save();
      g.globalAlpha = clamp((u - tF) / 0.5);
      g.fillStyle = "#ff7eb6";
      g.font = font(110, 900, "");
      g.textAlign = "center";
      g.fillText("❤", 640, 700 - 20 * Math.sin(T * 4));
      g.restore();
    }
    if (u > tN) txt("LIKE THEIR OWN SON", 540, 1720, 66, C.white, { stroke: 8 });
    vign(0.35);
  });
  // 6 1986 draft: Bad Boys Pistons, pick #27
  S.push((u, d) => {
    const tB = wt(6, /^bad/, 0, 1.3),
      tP = wt(6, /^twenty/, 0, 3.9);
    draftStage("1986");
    g.save();
    cam(lerp(0.92, 1.0, clamp(u / 2)), 540, 1150);
    ch("rdp", 540, u > tP ? POSE_RAISE : P.stand, { h: 79, smile: u > tP });
    if (u > tB) {
      ch("itp", 250, POSE_CROSS, { h: 70, serious: true });
      ch("lbp", 830, POSE_CROSS, { h: 82, serious: true, flip: true });
    }
    g.restore();
    if (u > tB) bigNum("BAD BOYS", 540, 340, 140, C.white, u - tB, { glow: PIS });
    if (u > tP) {
      bigNum("PICK #27", 540, 520, 130, GOLDL, u - tP, { glow: GOLDL });
      shotFlash(u - tP, 0.12, 0.45);
    }
    vign(0.4);
  });
  // 7 everybody wanted to score; Dennis wanted the ball nobody wanted: REBOUNDS
  S.push((u, d) => {
    const tN = wt(7, /^nobody/, 0, 2.7),
      tR = wt(7, /^rebounds/, 0, 3.8);
    stage(u);
    g.save();
    cam(lerp(1, 1.1, clamp((u - tN) / 1)), 600, 900);
    hoop(900, GY, 0.62, 9);
    const k = clamp((u - tN + 0.2) / 0.6);
    const jumpY = -Math.sin(Math.PI * clamp((u - tN) / 1.2)) * 260;
    ch("lbp", 360, POSE_FWD, { h: 82, serious: true });
    ch("rdp", 700, u > tN ? POSE_LEAP : P.stand, {
      h: 79,
      y: GY + jumpY,
      serious: u < tR,
      smile: u > tR,
    });
    // ball: shot clanks off the rim, then Rodman grabs it
    const bx = u < tN ? lerp(360, 820, clamp(u / tN)) : lerp(820, 720, k),
      by =
        u < tN
          ? lerp(900, 690, clamp(u / tN)) - 200 * Math.sin(Math.PI * clamp(u / tN))
          : lerp(690, 560 + jumpY, k);
    ball(bx, by, 24, T * 7);
    g.restore();
    bigNum("EVERYBODY: SCORE", 540, 300, 80, C.white, u, {});
    if (u > tN) bigNum("DENNIS: THE MISS", 540, 420, 80, GOLDL, u - tN, {});
    if (u > tR) {
      bigNum("REBOUNDS", 540, 640, 150, RED, u - tR, { glow: RED });
      shotFlash(u - tR, 0.12, 0.5);
    }
    vign(0.4);
  });
  // 8 seven straight rebounding titles; five championships; Hall of Fame
  S.push((u, d) => {
    const tC = wt(8, /^championships/, 0, 2.4),
      tH = wt(8, /^hall/, 0, 3.4);
    stage(u);
    if (u < tC - 0.1) {
      bigNum("7 STRAIGHT", 540, 380, 150, GOLDL, u, { glow: GOLDL });
      bigNum("REBOUNDING TITLES", 540, 540, 80, C.white, u - 0.2, {});
      for (let i = 0; i < 7; i++) {
        const k = clamp((u - 0.3 - i * 0.18) / 0.3);
        g.save();
        g.globalAlpha = k;
        ball(160 + i * 127, 1250 - 40 * (1 - k), 44, 0);
        g.restore();
        if (k > 0) txt(String(1992 + i), 160 + i * 127, 1340, 30, C.white, { stroke: 5 });
      }
      vign(0.4);
      return;
    }
    darkOver(0.45);
    const yrs = ["1989", "1990", "1996", "1997", "1998"];
    for (let i = 0; i < 5; i++)
      ringIcon(160 + i * 190, 880, 0.95, yrs[i], (u - tC - i * 0.12) / 0.3);
    bigNum("5 RINGS", 540, 380, 150, GOLDL, u - tC, { glow: GOLDL });
    if (u > tH) {
      bigNum("HALL OF FAME", 540, 1180, 110, C.white, u - tH, { glow: GOLDL });
      txt("2011", 540, 1300, 70, GOLDL, { stroke: 8 });
      shotFlash(u - tH, 0.12, 0.4);
    }
    vign(0.4);
  });
  // 9 not bad... for a janitor who was 5'11" (loops to the hook)
  S.push((u, d) => {
    const tJ = wt(9, /^janitor/, 0, 1.2),
      tE = wt(9, /^eleven/, 0, 2.3);
    janitorScene(u, d);
    bigNum("NOT BAD...", 540, 380, 140, C.white, u, {});
    if (u > tJ) bigNum("FOR A JANITOR", 540, 540, 100, GOLDL, u - tJ, { glow: GOLDL });
    if (u > tE) bigNum(`5'11"`, 540, 720, 150, C.white, u - tE, {});
    vign(0.45);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  // reference-video rule: a new picture every ~2 s -> punch-in / punch-out cut every 2 s inside long shots;
  // last shot: the debate question on screen (no end card)
  const draw = (u) => {
    const seg = Math.floor(u / 2), k = clamp((u - seg * 2) / 0.12);
    const z = seg === 0 ? 1 : seg % 2 ? lerp(1, 1.07, k) : lerp(1.07, 1, k);
    g.translate(W / 2, H * 0.55); g.scale(z, z); g.translate(-W / 2, -H * 0.55);
    SH[i][1](u, SH.dur(i));
    if (i === SH.length - 1 && u > 0.3) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      bigNum("BEST REBOUNDER EVER?", 540, 1770, 80, GOLDL, u - 0.3, { glow: GOLDL });
      txt("COMMENT \u2193", 540, 1860, 52, C.white, { stroke: 7 });
    }
  };
  return [draw, t - SH[i][0], i];
};
