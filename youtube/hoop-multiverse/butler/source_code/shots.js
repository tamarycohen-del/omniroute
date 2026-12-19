// ---------- Jimmy Butler "You Gotta Go" shots (timings from lines.json / words.json) ----------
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
const buildShots = () => {
  const S = [];
  // 0 HOOK: night, door open, 13-year-old walks out; mom (silhouette, no face) in the doorway; door slams on "go"
  S.push((u, d) => {
    const tS = wt(0, /^i$/, 0, 0.05),
      tG = wt(0, /^go$/, 0, 2.1),
      tW = wt(0, /^those$/, 0, 3.2),
      tK = wt(0, /^kicked$/, 0, 6.6),
      t13 = wt(0, /^13$/, 0, 8.1);
    const k = u < tG ? 1 : 1 - clamp((u - tG) / 0.25);
    house(true, k);
    if (u < tG + 0.1) {
      g.save();
      g.filter = "brightness(0.12)";
      ch("mom", 555, P.stand, { h: 64, serious: true });
      g.restore();
    }
    const x = lerp(720, 800, ease(clamp(u / Math.max(1, tG + 0.8))));
    const still = u < tS || u > tW;
    ch("jbk", x, still ? P.stand : walk(u, 6), { h: 92, serious: true, flip: !still || u < tS });
    if (u > tS && u < tW) bubble("I DON'T LIKE THE LOOK OF YOU.", 540, 520, 56, u - tS);
    if (u > tG) {
      bigNum("YOU GOTTA GO.", 540, 700, 120, RED, u - tG, { glow: RED });
      shotFlash(u - tG, 0.15, 0.35);
    }
    if (u > tW && u < t13) bigNum("HIS MOM'S LAST WORDS", 540, 520, 62, C.white, u - tW, {});
    if (u > tK && u < t13) bigNum("KICKED OUT", 540, 1740, 110, RED, u - tK, {});
    if (u > t13) {
      bigNum("AGE 13", 540, 400, 170, GOLDL, u - t13, { glow: GOLDL });
      shotFlash(u - t13, 0.15, 0.35);
    }
    vign(0.5);
  });
  // 1 (new) dad left when he was a baby; now homeless, broke and alone (dad = faceless silhouette walking away)
  S.push((u, d) => {
    const tF = wt(1, /^father/, 0, 0.4),
      tH = wt(1, /^homeless/, 0, 2.6),
      tB = wt(1, /^broke/, 0, 3.4),
      tA = wt(1, /^alone/, 0, 4.2);
    sky("#0b1028", "#2b2440");
    stars(70);
    g.fillStyle = "#3a3030";
    g.fillRect(0, GY, W, H - GY);
    g.fillStyle = "#555";
    g.fillRect(180, GY - 900, 18, 900);
    glow(190, GY - 900, 420, "255,210,140", 0.35);
    if (u < tH + 0.5) {
      const k = clamp((u - tF) / 2.2);
      g.save();
      g.globalAlpha = 1 - k;
      g.filter = "brightness(0.12)";
      ch("mom", lerp(330, 60, k), walk(u, 4), { h: 70, serious: true, flip: false });
      g.restore();
      if (u > tF) bigNum("DAD LEFT", 540, 380, 110, C.white, u - tF, {});
    }
    ch("jbk", 640, P.stand, { h: 92, serious: true });
    if (u > tH) bigNum("HOMELESS", 540, 360, 130, RED, u - tH, { glow: RED });
    if (u > tB) bigNum("BROKE", 540, 520, 130, RED, u - tB, { glow: RED });
    if (u > tA) {
      bigNum("ALONE.", 540, 680, 150, C.white, u - tA, {});
      shotFlash(u - tA, 0.15, 0.35);
    }
    vign(0.55);
  });
  // 1 no home: a different couch every few seconds
  S.push((u, d) => {
    const tT = wt(2, /^tomball/, 0, 3.6),
      tD = wt(2, /^days/, 0, 5.4),
      tW = wt(2, /^weeks/, 0, 6.6);
    const cols = ["#7a4b3a", "#3f6a8a", "#6a7a3f", "#8a3f6a"],
      idx = Math.min(3, Math.floor(u / 1.9));
    sky("#141a30", "#2c2848");
    g.fillStyle = "#3a3040";
    g.fillRect(0, GY, W, H - GY);
    glow(540, 1100, 500, "255,200,140", 0.18);
    couch(540, GY - 125, cols[idx]);
    ch("jbk", 540, POSE_SIT, { h: 56, serious: true });
    bigNum("COUCH TO COUCH", 540, 300, 110, C.white, u, {});
    if (u > tT) bigNum("TOMBALL, TEXAS", 540, 450, 90, GOLDL, u - tT, { glow: GOLDL });
    if (u > tD)
      bigNum(
        u < tW ? "A FEW DAYS..." : "A FEW WEEKS...",
        540,
        1700,
        90,
        C.white,
        u - (u < tW ? tD : tW),
        {}
      );
    vign(0.5);
  });
  // 2 best friend: Jordan Leslie
  S.push((u, d) => {
    const tJ = wt(3, /^jordan/, 0, 3.4);
    stage(u);
    cam(1, 540, 1100);
    hoop(900, GY, 0.62, 9);
    const ph = (u * 0.8) % 1;
    ch("jbh", 360, ph < 0.4 ? POSE_WIND : POSE_FWD, { h: 70, smile: true });
    if (ph > 0.4) {
      const q = (ph - 0.4) / 0.6;
      ball(lerp(400, RIMX, q), lerp(GY - 860, RIMY, q) - 260 * Math.sin(Math.PI * q), 22, T * 6);
    }
    g.save();
    g.filter = "brightness(0.35)";
    ch("boy", 600, u > tJ ? POSE_RAISE : P.stand, { h: 68, flip: true });
    g.restore();
    bigNum("HIGH SCHOOL", 540, 300, 110, C.white, u, {});
    if (u > tJ) bigNum("BEST FRIEND: JORDAN", 540, 450, 80, GOLDL, u - tJ, { glow: GOLDL });
    vign(0.35);
  });
  // 3 Jordan's mom had six kids; she let Jimmy move in anyway (family shown faceless)
  S.push((u, d) => {
    const tSx = wt(4, /^six/, 0, 1.2),
      tM = wt(4, /^(move|stay)/, 0, 3.4);
    house(false, 1, 0.9);
    const cols = ["#e05a5a", "#5a9ae0", "#e0c05a", "#7ac05a", "#b05ae0", "#e08a3a"];
    for (let i = 0; i < 6; i++) {
      const kk = clamp((u - tSx - i * 0.12) / 0.3);
      if (kk > 0) person(150 + i * 70, GY, 0.9 * back(kk), cols[i]);
    }
    if (u > tM) {
      const x = lerp(1100, 760, ease(clamp((u - tM) / 0.8)));
      ch("jbh", x, u - tM < 0.8 ? walk(u, 7) : POSE_RAISE, { h: 62, smile: true, flip: true });
    }
    bigNum("SHE HAD 6 KIDS", 540, 300, 110, C.white, u, {});
    if (u > tM) bigNum("+1", 540, 470, 170, GOLDL, u - tM, { glow: GOLDL });
    if (u > tM) shotFlash(u - tM, 0.1, 0.3);
    vign(0.3);
  });
  // 4 no big colleges -> junior college -> Marquette called
  S.push((u, d) => {
    const tJ = wt(5, /^junior/, 0, 2.6),
      tM = wt(5, /^marquette/, 0, 5.6);
    if (u < tM) {
      stage(u);
      cam(1, 540, 1100);
      ch("jbh", 540, u < tJ ? POSE_HEADDOWN : P.dribA, { h: 70, serious: true });
      if (u >= tJ) ball(610, GY - 40 - Math.abs(Math.sin(T * 6)) * 160, 22, T * 6);
      bigNum("0 BIG OFFERS", 540, 300, 120, RED, u, { glow: RED });
      if (u > tJ) bigNum("JUNIOR COLLEGE", 540, 460, 100, C.white, u - tJ, {});
      vign(0.45);
      return;
    }
    stage(u);
    cam(lerp(1.1, 1.0, clamp((u - tM) / 0.6)), 540, 1100);
    ch("jbm", 540, POSE_THUMB, { h: 74, smile: true });
    confetti(u - tM, 50);
    bigNum("MARQUETTE", 540, 320, 140, GOLDL, u - tM, { glow: GOLDL });
    bigNum("CALLED", 540, 480, 110, C.white, u - tM - 0.15, {});
    shotFlash(u - tM, 0.12, 0.4);
    vign(0.35);
  });
  // 5 2011 draft: pick 30, last pick of the first round
  S.push((u, d) => {
    const tT = wt(6, /^(thirty|30th)/, 0, 1.7),
      tB = wt(6, /^butler/, 0, 8.8),
      tL = wt(6, /^last/, 0, 10);
    draftStage("2011");
    cam(lerp(0.92, 1.0, clamp(u / 2)), 540, 1150);
    ch("jbs", 540, u > tB ? POSE_THUMB : P.stand, { h: 76, smile: u > tB });
    if (u > tB) shotFlash(u - tB, 0.12, 0.4);
    if (u > tB) bigNum("JIMMY BUTLER", 540, 780, 100, C.white, u - tB, {});
    if (u > tT) {
      bigNum("PICK #30", 540, 620, 150, GOLDL, u - tT, { glow: GOLDL });
      shotFlash(u - tT, 0.12, 0.4);
    }
    if (u > tL) txt("LAST PICK OF ROUND 1", 540, 900, 60, C.white, { stroke: 8 });
    vign(0.4);
  });
  // 6 rookie: barely played (bench) -> worked every night (empty gym)
  S.push((u, d) => {
    const tW = wt(7, /^worked/, 0, 2.4);
    if (u < tW) {
      stage(u);
      cam(1, 540, 1100);
      g.fillStyle = "#3a2a20";
      rrect(200, GY - 205, 680, 40, 10);
      g.fill();
      g.fillRect(230, GY - 170, 24, 170);
      g.fillRect(826, GY - 170, 24, 170);
      g.fill();
      ch("jbbs", 540, POSE_SIT, { h: 72, serious: true });
      bigNum("ROOKIE", 540, 300, 120, C.white, u, {});
      bigNum("BARELY PLAYED", 540, 450, 100, RED, u - 0.6, { glow: RED });
      vign(0.4);
      return;
    }
    darkGym(u, 480);
    hoop(900, GY, 0.62, 9);
    const ph = ((u - tW) * 1.1) % 1;
    ch("jbb", 400, ph < 0.4 ? POSE_WIND : POSE_FWD, { h: 72, serious: true });
    if (ph > 0.4) {
      const q = (ph - 0.4) / 0.6;
      ball(lerp(440, RIMX, q), lerp(GY - 900, RIMY, q) - 260 * Math.sin(Math.PI * q), 22, T * 6);
    }
    bigNum("EVERY NIGHT.", 540, 360, 120, GOLDL, u - tW, { glow: GOLDL });
    txt(String(1 + (Math.floor((u - tW) * 6) % 12)) + ":00 AM", 540, 520, 64, C.white, {
      stroke: 8,
    });
    vign(0.55);
  });
  // 7 Most Improved, 6x All-Star (he shoots and scores), reached 2 NBA Finals with Miami (won the East twice:
  // Bob Cousy Trophy = silver ball on three posts, black/gold base; he famously would not hold it in 2023, so it stands beside him)
  S.push((u, d) => {
    const tA = wt(8, /^all-star/, 0, 1.6),
      tF = wt(8, /^finals/, 0, 3.0),
      tE = wt(8, /^eighth/, 0, 5.2);
    stage(u);
    cam(1, 540, 1100);
    if (u < tF) {
      const P_ = 1.3, ph = (u % P_) / P_;
      const sw = ph > 0.72 ? clamp((ph - 0.72) / 0.12) : 0;
      hoop(900, GY, 0.62, sw > 0 && sw < 1 ? sw * 9 : 9);
      ch("jbx", 380, ph < 0.3 ? POSE_WIND : POSE_FWD, { h: 74, serious: ph < 0.72, smile: ph >= 0.72 });
      if (ph > 0.3 && ph <= 0.72) {
        const q = (ph - 0.3) / 0.42;
        ball(lerp(420, RIMX + 52, q), lerp(GY - 880, RIMY - 30, q) - 170 * Math.sin(Math.PI * q), 22, T * 6);
      } else if (ph > 0.72) ball(RIMX + 52, RIMY - 30 + 220 * clamp((ph - 0.72) / 0.2), 22, T * 3);
      if (ph > 0.74 && ph < 0.9) txt("SWISH!", RIMX, RIMY - 150, 64, GOLDL, { stroke: 8 });
      bigNum("MOST IMPROVED", 540, 260, 96, C.white, u, {});
      if (u > tA) bigNum("6x ALL-STAR", 540, 390, 110, GOLDL, u - tA, { glow: GOLDL });
    } else {
      confetti(u, 50);
      ch("jbx", 380, POSE_RAISE, { h: 78, smile: true });
      cousy(770, GY - 380, 2.0, u - tF);
      txt("EAST CHAMPS", 770, GY + 60, 50, C.white, { stroke: 7 });
      bigNum("REACHED 2 NBA FINALS", 540, 260, 92, C.white, u - tF, {});
      if (u > tE) {
        bigNum("ONE AS AN 8th SEED", 540, 390, 86, "#ff5d7e", u - tE, { glow: "#ff5d7e" });
        shotFlash(u - tE, 0.1, 0.3);
      }
    }
    vign(0.4);
  });
  // 8 "you gotta go" -> "you can stay" (loops back to the door)
  S.push((u, d) => {
    const tS = wt(9, /^stay/, 0, 4.6),
      tF = wt(9, /^found/, 0, 2.4);
    house(u > tF ? false : true, 1, 0.95);
    const x = lerp(950, 620, ease(clamp(u / 3)));
    ch(u > tF ? "jbx" : "jbk", x, u < 3 ? walk(u, 6) : POSE_RAISE, {
      h: u > tF ? 70 : 56,
      smile: u > tF,
      flip: true,
    });
    const cols = ["#e05a5a", "#5a9ae0", "#e0c05a", "#7ac05a", "#b05ae0", "#e08a3a"];
    if (u > tF)
      for (let i = 0; i < 6; i++)
        person(150 + i * 60, GY, 0.85 * back(clamp((u - tF - i * 0.08) / 0.3)), cols[i]);
    bigNum("YOU GOTTA GO.", 540, 320, 110, u > tF ? "rgba(255,59,74,0.45)" : RED, u, {});
    if (u > tF) {
      g.strokeStyle = C.white;
      g.lineWidth = 10;
      const k = clamp((u - tF) / 0.4);
      g.beginPath();
      g.moveTo(140, 300);
      g.lineTo(lerp(140, 940, k), 300);
      g.stroke();
    }
    if (u > tS) {
      bigNum("YOU CAN STAY.", 540, 500, 120, GOLDL, u - tS, { glow: GOLDL });
      shotFlash(u - tS, 0.12, 0.45);
    }
    vign(0.4);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i];
};
