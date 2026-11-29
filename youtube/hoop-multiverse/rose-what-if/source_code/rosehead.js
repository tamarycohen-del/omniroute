// Derrick Rose head in the channel's flat cartoon style, traced in the coordinates of his front-on photo (590x689 px) and
// checked by overlaying it on that photo (image-to-svg skill: overlay + diff instead of eyeballing). roseHead() maps it into the rig.
const roseFacePx = (LK, smile) => {
  const sk = LK.skin, skD = LK.skinD, sh = 'rgba(80,42,22,', hairC = '#120b07', bd = '#1c110b';
  const P = (d) => new Path2D(d);
  // ears
  g.fillStyle = sk; g.fill(P('M 122 322 C 100 300 78 318 84 352 C 90 392 100 430 122 452 Z')); g.fill(P('M 488 306 C 506 292 520 310 514 342 C 508 380 500 420 484 440 Z'));
  g.fillStyle = sh + '0.4)'; g.fill(P('M 116 340 C 102 330 94 346 98 366 C 102 392 108 414 118 428 Z')); g.fill(P('M 492 326 C 504 318 508 332 505 350 C 502 374 498 398 490 412 Z'));
  // face
  const face = P('M 118 250 C 112 300 112 370 115 420 C 120 470 135 500 150 520 C 175 570 205 600 230 612 C 260 632 290 645 320 646 C 352 645 384 632 410 612 C 440 590 462 560 480 520 C 495 485 503 455 505 420 C 508 370 506 300 500 250 C 488 160 420 100 318 98 C 216 100 132 160 118 250 Z');
  g.fillStyle = sk; g.fill(face); g.save(); g.clip(face);
  let q = g.createLinearGradient(110, 0, 510, 0); q.addColorStop(0, sh + '0.3)'); q.addColorStop(0.22, 'rgba(0,0,0,0)'); q.addColorStop(0.8, 'rgba(0,0,0,0)'); q.addColorStop(1, sh + '0.3)'); g.fillStyle = q; g.fillRect(100, 80, 420, 580);
  g.fillStyle = 'rgba(230,180,140,0.22)'; g.beginPath(); g.ellipse(318, 170, 120, 42, 0, 0, 7); g.fill();                 // forehead light
  g.fillStyle = sh + '0.16)'; g.beginPath(); g.ellipse(232, 330, 46, 14, 0, 0, 7); g.ellipse(400, 328, 46, 14, 0, 0, 7); g.fill();    // under-eye
  q = g.createLinearGradient(0, 520, 0, 650); q.addColorStop(0, 'rgba(26,16,10,0)'); q.addColorStop(1, 'rgba(26,16,10,0.28)'); g.fillStyle = q; g.fillRect(100, 520, 420, 140);   // jaw stubble
  g.restore();
  // hair: rounded crown, straight line-up with rounded corners, sideburns
  const hp = P('M 104 318 C 96 270 98 200 120 150 C 150 92 220 48 318 42 C 410 48 470 92 492 158 C 504 210 502 270 496 318 L 480 312 C 482 260 480 210 470 172 C 462 130 440 108 410 104 L 226 104 C 192 108 166 130 154 172 C 140 214 128 262 124 314 Z');
  g.fillStyle = hairC; g.fill(hp); g.save(); g.clip(hp); g.fillStyle = '#2b1a10'; for (let i = 0; i < 420; i++) { g.beginPath(); g.arc(96 + hash(i * 7 + 2) * 410, 40 + hash(i * 11 + 5) * 280, 3 + hash(i) * 3, 0, 7); g.fill(); }
  q = g.createLinearGradient(0, 200, 0, 320); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(176,122,85,0.55)'); g.fillStyle = q; g.fillRect(96, 200, 40, 120); g.fillRect(468, 200, 40, 120); g.restore();
  // brows
  g.fillStyle = bd; g.fill(P('M 170 270 C 185 255 215 244 240 246 C 262 248 280 252 290 258 L 288 268 C 272 264 255 262 232 263 C 210 264 190 268 172 276 Z'));
  g.fill(P('M 344 258 C 360 248 385 240 408 240 C 430 241 448 246 460 256 L 458 266 C 444 259 428 256 408 256 C 385 256 365 261 346 268 Z'));
  // eyes
  const eye = (path, ix, iy) => { const p = P(path); g.fillStyle = '#f4ece2'; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#2a1308'; g.beginPath(); g.arc(ix, iy, 15, 0, 7); g.fill(); g.fillStyle = '#080402'; g.beginPath(); g.arc(ix, iy, 7, 0, 7); g.fill(); g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(ix - 60, iy - 22, 120, 9); g.restore(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ix - 5, iy - 3, 3, 0, 7); g.fill();
    g.strokeStyle = '#140904'; g.lineWidth = 5; g.lineCap = 'round'; g.stroke(p); };
  eye('M 190 307 C 205 290 222 285 238 287 C 252 290 262 298 268 307 C 252 318 238 320 225 319 C 210 318 198 313 190 307 Z', 231, 303);
  eye('M 360 307 C 368 296 382 287 398 285 C 416 284 430 292 440 303 C 428 313 414 317 400 317 C 384 317 370 313 360 307 Z', 398, 301);
  g.strokeStyle = sh + '0.45)'; g.lineWidth = 3; g.beginPath(); g.moveTo(198, 284); g.quadraticCurveTo(230, 268, 262, 282); g.moveTo(366, 280); g.quadraticCurveTo(400, 266, 434, 278); g.stroke();
  g.strokeStyle = sh + '0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(205, 330); g.quadraticCurveTo(232, 340, 262, 330); g.moveTo(368, 330); g.quadraticCurveTo(400, 340, 435, 328); g.stroke();
  // nose
  g.strokeStyle = sh + '0.3)'; g.lineWidth = 6; g.beginPath(); g.moveTo(302, 320); g.quadraticCurveTo(298, 360, 290, 392); g.moveTo(342, 320); g.quadraticCurveTo(348, 360, 360, 392); g.stroke();
  g.fillStyle = sh + '0.5)'; g.beginPath(); g.ellipse(287, 410, 20, 15, 0.2, 0, 7); g.ellipse(372, 410, 20, 15, -0.2, 0, 7); g.fill();
  g.fillStyle = 'rgba(205,150,110,0.6)'; g.beginPath(); g.ellipse(330, 398, 28, 20, 0, 0, 7); g.fill(); g.fillStyle = sk; g.beginPath(); g.ellipse(330, 405, 26, 18, 0, 0, 7); g.fill();
  g.fillStyle = '#2a1209'; g.fill(P('M 284 420 C 296 414 312 416 322 424 C 310 428 294 428 284 420 Z')); g.fill(P('M 340 424 C 350 416 366 414 378 420 C 368 428 352 428 340 424 Z'));
  // smile folds
  g.strokeStyle = sh + '0.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(262, 418); g.quadraticCurveTo(240, 450, 238, 486); g.moveTo(398, 418); g.quadraticCurveTo(428, 446, 438, 482); g.stroke();
  // moustache
  g.fillStyle = 'rgba(26,15,9,0.88)'; g.fill(P('M 250 466 C 262 450 290 440 318 441 C 330 441 342 441 352 441 C 384 440 420 446 442 466 L 436 472 C 414 458 384 452 352 452 C 340 452 330 452 318 452 C 292 452 268 458 254 474 Z'));
  if (smile) {
    const m = P('M 254 488 C 280 470 305 470 330 468 C 360 466 395 466 432 478 C 418 508 380 530 335 532 C 295 532 268 515 254 488 Z'); g.fillStyle = '#3a1410'; g.fill(m); g.save(); g.clip(m);
    g.fillStyle = '#fbf8f2'; g.fill(P('M 250 486 C 290 478 360 476 440 478 L 440 506 C 410 512 360 516 330 516 C 300 516 270 508 250 500 Z')); g.strokeStyle = 'rgba(0,0,0,0.13)'; g.lineWidth = 3; for (const x of [276, 300, 322, 344, 366, 390, 412]) { g.beginPath(); g.moveTo(x, 482); g.lineTo(x, 512); g.stroke(); } g.restore();
    g.fillStyle = '#7a4434'; g.fill(P('M 250 488 C 270 470 300 462 330 466 C 360 462 400 462 436 478 C 400 472 362 474 330 476 C 300 476 274 478 250 488 Z'));
    g.fillStyle = '#9a5c48'; g.fill(P('M 268 512 C 292 526 312 532 335 532 C 372 532 405 516 425 494 C 410 520 380 546 336 546 C 300 546 278 530 268 512 Z'));
  } else {
    g.fillStyle = '#7a4434'; g.fill(P('M 262 482 C 290 470 310 470 330 474 C 352 470 380 470 420 480 C 380 488 352 486 330 486 C 308 486 290 488 262 482 Z'));
    g.fillStyle = '#93563f'; g.fill(P('M 270 486 C 300 490 360 490 412 484 C 390 508 360 516 336 516 C 308 516 286 506 270 486 Z')); g.strokeStyle = '#3e1d12'; g.lineWidth = 3; g.beginPath(); g.moveTo(262, 483); g.quadraticCurveTo(336, 478, 420, 481); g.stroke();
  }
  // goatee: soul patch + chin strap from the mouth corners round the chin
  g.fillStyle = 'rgba(26,15,9,0.7)'; g.beginPath(); g.ellipse(336, smile ? 562 : 540, 18, 7, 0, 0, 7); g.fill();
  g.strokeStyle = 'rgba(26,15,9,0.72)'; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(244, 512); g.quadraticCurveTo(244, 572, 284, 612); g.quadraticCurveTo(310, 632, 334, 632); g.quadraticCurveTo(366, 630, 396, 608); g.quadraticCurveTo(428, 578, 434, 508); g.stroke();
};
const roseHead = (LK, o) => { if (window.ROSEFACE) { const F = window.ROSEFACE, M = window.ROSEFACE_M, k = 104 / M.faceW; g.drawImage(F, 4 - M.cx * k, -8 - M.eye * k - 4, M.w * k, M.h * k); return; } const k = 0.236; g.save(); g.scale(k, k); g.translate(-318, -307 - 8 / k - 20); roseFacePx(LK, o.smile ?? LK.smile); g.restore(); };
