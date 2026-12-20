// ---------- Kawhi Leonard "The Next Night" shots (timings from lines.json / words.json) ----------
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

const buildShots = () => {
  const S = [];
  // 0 HOOK: the night after his dad was killed, a 16-year-old walks onto the court and plays
  S.push((u, d) => {
    const tS = wt(0, /^sixteen/, 0, 2.5),
      tP = wt(0, /^played/, 0, 5.4);
    darkGym(u);
    g.save();
    cam(lerp(1.12, 1.0, clamp(u / 5)), 540, 1150);
    const x = lerp(250, 540, ease(clamp(u / 4)));
    ch("klk", x, u < tP ? P.dribA : POSE_FWD, { h: 70, serious: true });
    ball(x + 70, GY - 40 - Math.abs(Math.sin(T * 6)) * 160, 22, T * 6);
    g.restore();
    bigNum("THE NEXT NIGHT", 540, 360, 110, C.white, u, {});
    if (u > tS) bigNum("16 YEARS OLD", 540, 510, 90, GOLDL, u - tS, { glow: GOLDL });
    if (u > tP) {
      bigNum("HE PLAYED.", 540, 680, 120, C.white, u - tP, { glow: GOLDL });
      shotFlash(u - tP, 0.12, 0.35);
    }
    vign(0.5);
  });
  // 1 his dad owned a car wash in Compton
  S.push((u, d) => {
    const tC = wt(1, /^compton/, 0, 1.4);
    carWash(false);
    ch("dad", 380, POSE_THUMB, { h: 74, smile: true });
    ch("klt", 620, P.stand, { h: 60, smile: true, flip: true });
    bigNum("HIS DAD", 540, 330, 120, C.white, u, {});
    if (u > tC) bigNum("COMPTON, CA", 540, 480, 100, GOLDL, u - tC, { glow: GOLDL });
    vign(0.3);
  });
  // 2 Jan 2008: father killed at work (told in words only: empty car wash at night, flowers)
  S.push((u, d) => {
    const tK = wt(2, /^sixteen/, 0, 4.2);
    carWash(true);
    flowers(600, 1300);
    bigNum("JAN 18, 2008", 540, 340, 110, C.white, u, {});
    if (u > tK) bigNum("KAWHI WAS 16", 540, 500, 96, GOLDL, u - tK, { glow: GOLDL });
    vign(0.55);
  });
  // 3 the next night he played; after the game he broke down crying
  S.push((u, d) => {
    const tA = wt(3, /^after/, 0, 2.2);
    if (u < tA) {
      stage(u);
      g.save();
      cam(1.05, 540, 1100);
      ch("klk", 540, Math.sin(T * 5) > 0 ? P.dribA : P.stand, { h: 70, serious: true });
      ball(610, GY - 40 - Math.abs(Math.sin(T * 6)) * 160, 22, T * 6);
      g.restore();
      bigNum("HE PLAYED", 540, 360, 130, C.white, u, {});
      vign(0.4);
      return;
    }
    darkGym(u, 540);
    ch("klk", 540, POSE_HEADDOWN, { h: 70, serious: true });
    bigNum("AFTER THE GAME...", 540, 360, 90, C.white, u - tA, {});
    vign(0.55);
  });
  // 4 he barely talked, he just worked
  S.push((u, d) => {
    darkGym(u, 540);
    g.save();
    cam(1, 540, 1100);
    hoop(900, GY, 0.62, 9);
    const ph = (u * 0.9) % 1;
    ch("klt", 430, ph < 0.4 ? POSE_WIND : POSE_FWD, { h: 72, serious: true });
    if (ph > 0.4) {
      const q = (ph - 0.4) / 0.6;
      ball(lerp(470, RIMX, q), lerp(GY - 900, RIMY, q) - 260 * Math.sin(Math.PI * q), 22, T * 6);
    }
    g.restore();
    bigNum("NO TALKING.", 540, 330, 110, C.white, u, {});
    if (u > 1.2) bigNum("JUST WORK.", 540, 480, 110, GOLDL, u - 1.2, { glow: GOLDL });
    vign(0.5);
  });
  // 5 pick 15 in the 2011 draft (traded to the Spurs that night)
  S.push((u, d) => {
    const tF = wt(5, /^fifteen/, 0, 0.3);
    draftStage("2011");
    g.save();
    cam(lerp(0.92, 1.0, clamp(u / 2)), 540, 1150);
    ch("kls", 540, u > tF ? POSE_THUMB : P.stand, { h: 76, smile: u > tF });
    g.restore();
    if (u > tF) {
      bigNum("PICK #15", 540, 380, 150, GOLDL, u - tF, { glow: GOLDL });
      shotFlash(u - tF, 0.12, 0.4);
    }
    txt("TRADED TO THE SPURS THAT NIGHT", 540, 540, 52, C.white, { stroke: 8 });
    vign(0.4);
  });
  // 6 Finals MVP at 22 (2014)
  S.push((u, d) => {
    const tM = wt(6, /^mvp/, 0, 0.4),
      t2 = wt(6, /^twenty-two/, 0, 1.2);
    stage(u);
    g.save();
    cam(lerp(1.12, 1.0, clamp(u / 0.8)), 540, 1100);
    ch("kls", 540, POSE_TROPHY, { h: 76, serious: true });
    trophy(540, GY - 980, 1.0);
    g.restore();
    confetti(u);
    bigNum("2014", 540, 300, 90, C.white, u, {});
    if (u > tM - 0.1) bigNum("FINALS MVP", 540, 440, 130, GOLDL, u - tM + 0.1, { glow: GOLDL });
    if (u > t2) bigNum("AGE 22", 540, 590, 100, C.white, u - t2, {});
    shotFlash(u - tM, 0.12, 0.45);
    vign(0.4);
  });
  // 7 2019 Game 7: the shot bounces on the rim four times... in
  S.push((u, d) => {
    const tG = wt(7, /^game/, 0, 1.6),
      tBall = wt(7, /^ball/, 0, 2.8),
      tb = ["one", "two", "three", "four"].map((w, k) =>
        wt(7, new RegExp("^" + w), 0, 4.6 + k * 0.7)
      ),
      tIn = wt(7, /^in/, 0, 7.4),
      tF = wt(7, /^first/, 0, 8.2);
    const zoom = u > tb[0] - 0.3;
    stage(u);
    g.save();
    cam(zoom ? lerp(1, 1.15, clamp((u - tb[0] + 0.3) / 0.6)) : 1, 560, zoom ? RIMY + 380 : 1100);
    hoop(900, GY, 0.62, 9);
    ch("klr", 230, u < tBall - 0.4 ? P.dribA : u < tIn ? POSE_FWD : POSE_RAISE, {
      h: 76,
      serious: u < tIn,
      smile: u > tIn,
    });
    shotBall(u, tBall - 0.6, tb, tIn);
    g.restore();
    bigNum("2019", 540, 300, 90, C.white, u, {});
    if (u > tG) bigNum("GAME 7", 540, 430, 140, RAP, u - tG, { glow: RAP });
    for (let k = 0; k < 4; k++)
      if (u > tb[k] && u < (k < 3 ? tb[k + 1] : tIn))
        bigNum(String(k + 1), 540, 1200, 220, k === 3 ? GOLDL : C.white, u - tb[k], {});
    if (u > tIn) {
      confetti(u - tIn, 120);
      bigNum("IN!", 540, 1200, 230, GOLDL, u - tIn, { glow: GOLDL });
      shotFlash(u - tIn, 0.15, 0.7);
    }
    if (u > tF) {
      g.fillStyle = "rgba(0,0,0,0.5)";
      g.fillRect(0, 520, W, 230);
      bigNum("FIRST GAME 7", 540, 610, 90, C.white, u - tF, {});
      bigNum("BUZZER-BEATER EVER", 540, 710, 80, GOLDL, u - tF - 0.1, {});
    }
    vign(0.4);
  });
  // 8 two titles, two Finals MVPs
  S.push((u, d) => {
    const tM = wt(8, /^finals/, 0, 1.2);
    stage(u);
    g.save();
    cam(1, 540, 1100);
    ch("klr", 540, u > 39.86 - LINES[8].s ? P.stand : POSE_TROPHY, { h: 76, smile: true });
    trophy(300, GY - 300, 0.8);
    trophy(780, GY - 300, 0.8);
    g.restore();
    confetti(u, 60);
    bigNum("2 TITLES", 540, 340, 140, GOLDL, u, { glow: GOLDL });
    if (u > tM) bigNum("2x FINALS MVP", 540, 500, 110, C.white, u - tM, {});
    // owner's clips (clips.json): "I'm a fun guy" at 39.86 s, laugh at 41.65 s (shot starts at LINES[8].s)
    const tFun = 39.86 - LINES[8].s,
      tLau = 41.65 - LINES[8].s;
    if (u > tFun) {
      g.fillStyle = "rgba(0,0,0,0.55)";
      rrect(120, 1130, 840, 300, 40);
      g.fill();
      bigNum('"I\'M A FUN GUY."', 540, 1240, 84, C.white, u - tFun, {});
    }
    if (u > tLau) bigNum("HA. HA. HA.", 540, 1370, 90, GOLDL, u - tLau, { glow: GOLDL });
    vign(0.4);
  });
  // 9 years later his own sister got life in prison (2023); he kept going
  S.push((u, d) => {
    const tL = wt(9, /^life/, 0, 2.3),
      tK = wt(9, /^kept/, 0, 3.8);
    if (u < tK - 0.1) {
      g.fillStyle = "#07070f";
      g.fillRect(0, 0, W, H);
      glow(540, 900, 600, "120,130,170", 0.25);
      const k = ease(clamp((u - tL + 0.4) / 0.6));
      g.fillStyle = "#4a4f5e";
      for (let i = 0; i < 9; i++) {
        const x = lerp(i < 5 ? -80 - i * 60 : W + 80 + (8 - i) * 60, 100 + i * 110, k);
        g.fillRect(x - 14, 600, 28, 1000);
      }
      g.fillRect(lerp(-W, 60, k), 600, 960, 30);
      g.fillRect(lerp(-W, 60, k), 1570, 960, 30);
      bigNum("2023", 540, 300, 90, C.white, u, {});
      bigNum("HIS SISTER", 540, 430, 120, C.white, u - 0.3, {});
      if (u > tL) bigNum("LIFE IN PRISON", 540, 1100, 110, RED, u - tL, { glow: RED });
      shotFlash(u - tL, 0.1, 0.3);
      vign(0.6);
      return;
    }
    darkGym(u, lerp(300, 620, clamp((u - tK) / 1.2)));
    const x = lerp(300, 620, clamp((u - tK) / 1.2));
    ch("klr", x, walk(u, 7), { h: 76, serious: true });
    bigNum("HE KEPT GOING", 540, 380, 120, GOLDL, u - tK, { glow: GOLDL });
    vign(0.55);
  });
  // 9 for the dad who never got to see it (loops back to the dark gym)
  S.push((u, d) => {
    const tD = wt(10, /^dad/, 0, 0.3);
    darkGym(u);
    ch("klk", 540, POSE_UP, { h: 70, serious: true });
    ball(610, GY - 30, 22, 0);
    // dad's face, faint, smiling down from above
    if (window.DA && window.DA_M) {
      const m = window.DA_M,
        sc = 1.25;
      g.save();
      g.globalAlpha = 0.4 * clamp(u / 0.8);
      g.drawImage(window.DA, 540 - m.cx * sc, 560 - m.eye * sc + 6 * Math.sin(T * 1.5), m.w * sc, m.h * sc);
      g.restore();
      glow(540, 560, 380, "255,230,180", 0.15 * clamp(u / 0.8));
    }
    if (u > tD) bigNum("FOR DAD", 540, 300, 150, GOLDL, u - tD, { glow: GOLDL });
    vign(0.55);
  });
  SH = S.map((fn, i) => [i === 0 ? 0 : LINES[i].s, fn]);
  SH.dur = (i) => (i + 1 < SH.length ? LINES[i + 1].s : window.TOTAL) - SH[i][0];
};
const shotAt = (t) => {
  let i = 0;
  while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
  return [(u) => SH[i][1](u, SH.dur(i)), t - SH[i][0], i];
};
