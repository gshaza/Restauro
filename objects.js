// Restauro : catalogue des objets. Chaque objet se dessine sur un carré de 512 px.
// layers : quantité de chaque saleté (0 = absente). chip : couleur du métal ou bois mis à nu.
(function () {
  const met = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  const CHROME = ['#ffffff', '#b8c2ca', '#6d7880', '#d9e0e5'];
  const BRASS = ['#fff1b8', '#d9a740', '#8a5c18', '#e6bb5a'];
  const COPPER = ['#f4b27a', '#d0703a', '#9c4a22', '#d98149'];
  const circle = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

  function plaque(c) {
    c.fillStyle = '#e9e2cf'; c.beginPath(); c.roundRect(46, 130, 420, 252, 26); c.fill();
    c.fillStyle = met(c, 0, 140, 0, 370, ['#1f5fae', '#123f7a']); c.beginPath(); c.roundRect(62, 146, 388, 220, 18); c.fill();
    c.strokeStyle = '#e9e2cf'; c.lineWidth = 5; c.beginPath(); c.roundRect(76, 160, 360, 192, 12); c.stroke();
    c.fillStyle = '#c33b2e'; circle(c, 256, 205, 26);
    c.fillStyle = '#e9e2cf'; c.beginPath(); c.roundRect(240, 196, 30, 22, 4); c.fill(); c.lineWidth = 4; c.strokeStyle = '#e9e2cf'; c.beginPath(); c.arc(273, 206, 7, -1.4, 1.4); c.stroke();
    c.fillStyle = '#f5efe0'; c.textAlign = 'center'; c.font = '700 54px Fraunces, serif'; c.fillText('CAFÉ', 256, 290);
    c.font = '800 24px Nunito, sans-serif'; c.fillText('DU  PORT  ·  1952', 256, 330);
    c.fillStyle = '#9aa3ab'; for (const [x, y] of [[70, 152], [442, 152], [70, 360], [442, 360]]) circle(c, x, y, 7);
  }
  function teapot(c) {
    const cu = (x0, y0, x1, y1) => met(c, x0, y0, x1, y1, COPPER);
    c.lineCap = 'round';
    // anse en bois avec attaches cuivre
    c.strokeStyle = cu(360, 220, 440, 360); c.lineWidth = 12; c.beginPath(); c.moveTo(366, 236); c.lineTo(392, 232); c.moveTo(362, 340); c.lineTo(384, 344); c.stroke();
    c.strokeStyle = '#3a2214'; c.lineWidth = 26; c.beginPath(); c.moveTo(390, 232); c.bezierCurveTo(458, 228, 460, 346, 384, 344); c.stroke();
    c.strokeStyle = '#6a4228'; c.lineWidth = 8; c.beginPath(); c.moveTo(396, 238); c.bezierCurveTo(446, 238, 448, 300, 436, 312); c.stroke();
    // bec effilé
    c.fillStyle = cu(60, 190, 180, 320); c.beginPath(); c.moveTo(160, 330); c.bezierCurveTo(118, 318, 92, 262, 62, 206); c.quadraticCurveTo(64, 196, 80, 196); c.bezierCurveTo(112, 240, 138, 262, 180, 270); c.closePath(); c.fill(); c.strokeStyle = 'rgba(90,40,16,.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#5a2410'; c.beginPath(); c.ellipse(71, 201, 10, 5, -.6, 0, 7); c.fill();
    // corps renflé
    const bg = c.createRadialGradient(205, 250, 10, 256, 300, 150); bg.addColorStop(0, '#ffcfa0'); bg.addColorStop(.25, '#e88a4c'); bg.addColorStop(.7, '#b8582a'); bg.addColorStop(1, '#6a2a10');
    c.fillStyle = bg; c.beginPath(); c.moveTo(150, 360); c.bezierCurveTo(100, 310, 120, 210, 190, 200); c.lineTo(322, 200); c.bezierCurveTo(392, 210, 412, 310, 362, 360); c.quadraticCurveTo(256, 392, 150, 360); c.fill(); c.strokeStyle = 'rgba(90,40,16,.6)'; c.lineWidth = 2; c.stroke();
    // reflets de la pièce, ceinture martelée
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(186, 262, 16, 42, -.35, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(330, 270, 8, 30, .3, 0, 7); c.fill();
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 30 + (i * 37) % 95, x = 256 + Math.cos(a) * r, y = 286 + Math.sin(a) * r * .6; c.fillStyle = 'rgba(90,40,16,.08)'; circle(c, x + 1.5, y + 1.5, 5); c.fillStyle = 'rgba(255,220,180,.12)'; circle(c, x - 1, y - 1, 4); }
    c.strokeStyle = cu(130, 0, 390, 0); c.lineWidth = 10; c.beginPath(); c.moveTo(118, 300); c.quadraticCurveTo(256, 330, 394, 300); c.stroke();
    // pied
    c.fillStyle = cu(170, 360, 340, 400); c.beginPath(); c.moveTo(166, 366); c.lineTo(346, 366); c.lineTo(336, 392); c.lineTo(176, 392); c.closePath(); c.fill();
    c.fillStyle = '#6a2a10'; c.beginPath(); c.ellipse(256, 392, 82, 8, 0, 0, 7); c.fill();
    // couvercle
    c.fillStyle = cu(170, 180, 340, 210); c.beginPath(); c.ellipse(256, 202, 74, 16, 0, 0, 7); c.fill();
    const lgd = c.createRadialGradient(236, 160, 4, 256, 180, 70); lgd.addColorStop(0, '#ffd4a8'); lgd.addColorStop(1, '#a84c22');
    c.fillStyle = lgd; c.beginPath(); c.moveTo(196, 200); c.quadraticCurveTo(200, 160, 256, 154); c.quadraticCurveTo(312, 160, 316, 200); c.closePath(); c.fill();
    // bouton en bois
    c.fillStyle = cu(240, 140, 272, 156); c.fillRect(246, 140, 20, 16);
    const kg = c.createRadialGradient(250, 124, 2, 256, 130, 20); kg.addColorStop(0, '#8a5a3a'); kg.addColorStop(1, '#2a160a'); c.fillStyle = kg; c.beginPath(); c.ellipse(256, 130, 20, 15, 0, 0, 7); c.fill();
  }
  function car(c, b) {
    const red = met(c, 0, 170, 0, 345, ['#ff8a72', '#e0382a', '#b01e16', '#6e0e0a']);
    const ch = (y0, y1) => met(c, 0, y0, 0, y1, CHROME);
    // ombre de caisse
    // carrosserie : ailes arrondies, capot long
    c.fillStyle = red; c.beginPath();
    c.moveTo(58, 334); c.lineTo(56, 290); c.quadraticCurveTo(58, 258, 102, 252); c.lineTo(168, 246); c.bezierCurveTo(192, 196, 220, 178, 258, 176); c.lineTo(322, 176); c.bezierCurveTo(352, 178, 376, 204, 392, 244); c.lineTo(436, 252); c.quadraticCurveTo(466, 260, 464, 296); c.lineTo(462, 334);
    c.lineTo(430, 334); c.arc(384, 334, 50, 0, Math.PI, true); c.lineTo(186, 334); c.arc(140, 334, 50, 0, Math.PI, true); c.closePath(); c.fill(); c.strokeStyle = 'rgba(60,8,4,.6)'; c.lineWidth = 2.5; c.stroke();
    // passages de roue ombrés
    c.fillStyle = '#3a0806'; for (const x of [140, 384]) { c.beginPath(); c.arc(x, 334, 50, Math.PI, 0); c.lineTo(x + 44, 334); c.arc(x, 334, 44, 0, Math.PI, true); c.fill(); }
    // vitres avec montants chromés
    c.fillStyle = met(c, 0, 190, 0, 246, ['#e6f6ff', '#9ccbe0', '#6aa2bc']);
    c.beginPath(); c.moveTo(192, 246); c.bezierCurveTo(212, 204, 232, 194, 256, 192); c.lineTo(282, 192); c.lineTo(282, 246); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(298, 192); c.lineTo(322, 192); c.bezierCurveTo(346, 196, 362, 214, 374, 246); c.lineTo(298, 246); c.closePath(); c.fill();
    c.strokeStyle = ch(190, 250); c.lineWidth = 5; c.beginPath(); c.moveTo(190, 248); c.bezierCurveTo(210, 202, 232, 190, 256, 189); c.lineTo(322, 189); c.bezierCurveTo(348, 193, 364, 212, 377, 248); c.closePath(); c.moveTo(290, 190); c.lineTo(290, 248); c.stroke();
    // petit pilote en tôle
    c.fillStyle = '#2b3a34'; c.beginPath(); c.arc(330, 226, 13, Math.PI, 0); c.lineTo(343, 246); c.lineTo(317, 246); c.fill(); c.fillStyle = '#f2c9a0'; circle(c, 330, 222, 8); c.fillStyle = '#c8301e'; c.beginPath(); c.arc(330, 218, 9, Math.PI, 0); c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(212, 240); c.lineTo(238, 202); c.lineTo(250, 202); c.lineTo(224, 240); c.fill();
    // joints de tôle, portière, poignée, filet blanc
    c.strokeStyle = 'rgba(70,10,6,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(196, 252); c.lineTo(196, 322); c.moveTo(290, 252); c.lineTo(290, 322); c.moveTo(392, 250); c.quadraticCurveTo(400, 276, 398, 300); c.stroke();
    c.fillStyle = ch(266, 272); c.beginPath(); c.roundRect(258, 264, 22, 6, 3); c.fill();
    c.strokeStyle = '#fff3e0'; c.lineWidth = 4; c.beginPath(); c.moveTo(70, 292); c.lineTo(452, 292); c.stroke();
    // phares, feux, pare-chocs
    c.fillStyle = ch(254, 290); circle(c, 446, 270, 15); const hg = c.createRadialGradient(443, 266, 2, 446, 270, 12); hg.addColorStop(0, '#fffbe0'); hg.addColorStop(1, '#f0c84a'); c.fillStyle = hg; circle(c, 446, 270, 11);
    c.fillStyle = '#ff5a3a'; c.beginPath(); c.roundRect(58, 266, 10, 18, 3); c.fill();
    c.fillStyle = ch(320, 344); c.beginPath(); c.roundRect(36, 322, 90, 20, 9); c.fill(); c.beginPath(); c.roundRect(398, 322, 82, 20, 9); c.fill();
    c.fillStyle = ch(244, 256); c.fillRect(176, 244, 4, 10);
    // roues : pneu, flanc blanc, enjoliveur embouti
    for (const x of [140, 384]) {
      c.fillStyle = '#1a1a1e'; circle(c, x, 334, 40); c.fillStyle = '#f2eee6'; circle(c, x, 334, 27);
      c.fillStyle = met(c, x - 20, 314, x + 20, 354, CHROME); circle(c, x, 334, 20); c.fillStyle = 'rgba(0,0,0,.3)'; for (let i = 0; i < 6; i++) { const a = i * 1.047; circle(c, x + Math.cos(a) * 12, 334 + Math.sin(a) * 12, 2.5); } c.fillStyle = '#c8301e'; circle(c, x, 334, 6);
      c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; c.beginPath(); c.arc(x, 334, 36, 3.6, 4.6); c.stroke();
    }
    // numéro de course
    if (!b) { c.fillStyle = '#fff3e0'; circle(c, 240, 290, 26); c.strokeStyle = '#2b3a34'; c.lineWidth = 3; c.beginPath(); c.arc(240, 290, 26, 0, 7); c.stroke(); c.fillStyle = '#2b3a34'; c.font = '800 30px Fraunces, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('7', 240, 292); c.textBaseline = 'alphabetic'; }
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(140, 262, 40, 4, -.05, 0, 7); c.fill();
  }
  function robot(c) {
    const tin = met(c, 150, 0, 370, 0, ['#b8f0e6', '#52b8a8', '#2a8070', '#1a5a50', '#6cc7b9']);
    const ch = (x0, x1) => met(c, x0, 0, x1, 0, CHROME);
    const rivets = (pts) => pts.forEach(([x, y]) => { c.fillStyle = 'rgba(0,0,0,.35)'; circle(c, x + 1, y + 1, 4); c.fillStyle = ch(x - 4, x + 4); circle(c, x, y, 4); });
    // antenne à ressort
    c.strokeStyle = ch(246, 266); c.lineWidth = 4; c.beginPath(); for (let y = 100; y > 56; y -= 6) { c.lineTo(250, y); c.lineTo(262, y - 3); } c.stroke();
    const bg = c.createRadialGradient(252, 44, 2, 256, 48, 16); bg.addColorStop(0, '#ffb0a0'); bg.addColorStop(1, '#a81e12'); c.fillStyle = bg; circle(c, 256, 48, 14);
    // tête
    c.fillStyle = tin; c.beginPath(); c.roundRect(172, 96, 168, 124, 26); c.fill(); c.strokeStyle = 'rgba(10,40,36,.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = ch(150, 176); c.beginPath(); c.roundRect(152, 130, 22, 50, 8); c.fill(); c.fillStyle = ch(338, 362); c.beginPath(); c.roundRect(338, 130, 22, 50, 8); c.fill();
    c.fillStyle = '#1a3a36'; for (const y of [140, 152, 164]) { c.fillRect(156, y, 14, 3); c.fillRect(342, y, 14, 3); }
    // yeux à hublot
    for (const x of [218, 294]) { c.fillStyle = ch(x - 26, x + 26); circle(c, x, 150, 26); const eg = c.createRadialGradient(x - 6, 144, 2, x, 150, 20); eg.addColorStop(0, '#fff8c8'); eg.addColorStop(.6, '#ffd24a'); eg.addColorStop(1, '#d08a10'); c.fillStyle = eg; circle(c, x, 150, 19); c.fillStyle = '#2a1a10'; circle(c, x, 152, 8); c.fillStyle = '#fff'; circle(c, x - 6, 143, 4); }
    // bouche grille
    c.fillStyle = ch(208, 304); c.beginPath(); c.roundRect(206, 186, 100, 20, 6); c.fill(); c.fillStyle = '#1a1a1e'; for (let i = 0; i < 7; i++) c.fillRect(214 + i * 13, 189, 4, 14);
    rivets([[186, 110], [326, 110], [186, 206], [326, 206]]);
    // cou
    c.fillStyle = ch(226, 286); c.fillRect(228, 218, 56, 12); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(228, 222, 56, 2);
    // corps
    c.fillStyle = tin; c.beginPath(); c.roundRect(148, 228, 216, 164, 22); c.fill(); c.strokeStyle = 'rgba(10,40,36,.6)'; c.lineWidth = 2; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(160, 380); c.lineTo(160, 248); c.quadraticCurveTo(162, 238, 174, 238); c.lineTo(340, 238); c.stroke();
    // tableau de bord lithographié
    c.fillStyle = '#f2e6c8'; c.beginPath(); c.roundRect(186, 252, 140, 86, 12); c.fill(); c.strokeStyle = '#a89870'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff'; circle(c, 222, 290, 22); c.strokeStyle = '#2b2b30'; c.lineWidth = 2; c.beginPath(); c.arc(222, 290, 22, 0, 7); c.stroke();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (.8 + i * .175); c.beginPath(); c.moveTo(222 + Math.cos(a) * 16, 290 + Math.sin(a) * 16); c.lineTo(222 + Math.cos(a) * 20, 290 + Math.sin(a) * 20); c.stroke(); }
    c.strokeStyle = '#c33b2e'; c.lineWidth = 3; c.beginPath(); c.moveTo(222, 290); c.lineTo(236, 278); c.stroke();
    for (const [x, col] of [[270, '#c33b2e'], [296, '#2f6fd0'], [270, '#ffb000'], [296, '#2f8f6b']].map((v, i) => [v[0], v[1], i])) {}
    [[270, 276, '#c33b2e'], [298, 276, '#2f6fd0'], [270, 304, '#ffb000'], [298, 304, '#2f8f6b']].forEach(([x, y, col]) => { c.fillStyle = 'rgba(0,0,0,.3)'; circle(c, x + 1, y + 2, 9); c.fillStyle = col; circle(c, x, y, 9); c.fillStyle = 'rgba(255,255,255,.6)'; circle(c, x - 3, y - 3, 3); });
    c.fillStyle = '#2b2b30'; for (let i = 0; i < 5; i++) c.fillRect(200 + i * 22, 324, 14, 4);
    rivets([[164, 244], [348, 244], [164, 376], [348, 376]]);
    // bras articulés et pinces
    for (const [x, s] of [[118, -1], [394, 1]]) {
      c.fillStyle = ch(x - 18, x + 18); circle(c, x, 252, 20);
      c.fillStyle = ch(x - 14, x + 14); c.beginPath(); c.roundRect(x - 13, 254, 26, 84, 10); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 270; y < 330; y += 12) c.fillRect(x - 13, y, 26, 2);
      c.strokeStyle = ch(x - 20, x + 20); c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 10, 340); c.quadraticCurveTo(x - 20, 362, x - 6, 372); c.moveTo(x + 10, 340); c.quadraticCurveTo(x + 20, 362, x + 6, 372); c.stroke();
    }
    // jambes et pieds rouges
    c.fillStyle = ch(190, 320); c.fillRect(196, 390, 30, 16); c.fillRect(286, 390, 30, 16);
    for (const x of [174, 270]) { c.fillStyle = met(c, x, 0, x + 68, 0, ['#ff8a72', '#c8301e', '#7a1008']); c.beginPath(); c.roundRect(x, 404, 68, 58, 12); c.fill(); c.strokeStyle = 'rgba(60,8,4,.55)'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 8, 412, 8, 40); }
  }
  function clock(c) {
    c.fillStyle = met(c, 0, 60, 0, 160, CHROME);
    c.beginPath(); c.arc(170, 130, 58, Math.PI, 0); c.fill(); c.beginPath(); c.arc(342, 130, 58, Math.PI, 0); c.fill();
    c.fillStyle = '#6d7880'; c.fillRect(250, 74, 12, 40); circle(c, 256, 72, 12);
    c.strokeStyle = met(c, 0, 380, 0, 460, CHROME); c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(180, 400); c.lineTo(150, 460); c.moveTo(332, 400); c.lineTo(362, 460); c.stroke();
    c.fillStyle = met(c, 100, 120, 400, 420, ['#ff6a55', '#d92c22', '#8e1612']); circle(c, 256, 280, 160);
    c.fillStyle = met(c, 0, 140, 0, 420, CHROME); circle(c, 256, 280, 136);
    c.fillStyle = '#fbf6ea'; circle(c, 256, 280, 122);
    c.fillStyle = '#1d1d22'; c.font = '800 30px Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; c.fillText(i, 256 + Math.cos(a) * 96, 282 + Math.sin(a) * 96); }
    c.strokeStyle = '#1d1d22'; c.lineWidth = 8; c.beginPath(); c.moveTo(256, 280); c.lineTo(256, 210); c.moveTo(256, 280); c.lineTo(310, 300); c.stroke();
    c.strokeStyle = '#c33b2e'; c.lineWidth = 3; c.beginPath(); c.moveTo(256, 280); c.lineTo(200, 200); c.stroke();
    c.fillStyle = '#1d1d22'; circle(c, 256, 280, 9);
    c.fillStyle = '#ffffff60'; c.beginPath(); c.ellipse(200, 210, 30, 60, .7, 0, 7); c.fill();
  }
  function lantern(c) {
    const green = met(c, 140, 0, 370, 0, ['#7cc08a', '#2f7a46', '#174a2a', '#4fa066']);
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 9; c.beginPath(); c.arc(256, 120, 92, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    c.fillStyle = green; c.beginPath(); c.moveTo(186, 140); c.lineTo(326, 140); c.lineTo(300, 100); c.lineTo(212, 100); c.closePath(); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 40, CHROME); circle(c, 256, 92, 14);
    c.fillStyle = '#fff4c9'; c.beginPath(); c.ellipse(256, 250, 84, 108, 0, 0, 7); c.fill();
    c.fillStyle = '#ffd27a'; c.beginPath(); c.ellipse(256, 268, 16, 34, 0, 0, 7); c.fill();
    c.fillStyle = '#ffffff90'; c.beginPath(); c.ellipse(222, 220, 16, 50, -.2, 0, 7); c.fill();
    c.strokeStyle = green; c.lineWidth = 10; c.beginPath(); c.moveTo(256, 140); c.lineTo(256, 360); c.moveTo(196, 160); c.quadraticCurveTo(150, 250, 196, 344); c.moveTo(316, 160); c.quadraticCurveTo(362, 250, 316, 344); c.stroke();
    c.fillStyle = green; c.beginPath(); c.roundRect(150, 350, 212, 80, 18); c.fill();
    c.fillStyle = met(c, 0, 0, 512, 0, BRASS); circle(c, 330, 390, 14);
    c.fillStyle = '#ffffff40'; c.fillRect(166, 360, 180, 10);
  }
  function radio(c) {
    const wood = met(c, 0, 90, 0, 440, ['#c58a52', '#8a5428', '#5a3416']);
    c.fillStyle = wood; c.beginPath(); c.moveTo(70, 430); c.lineTo(70, 200); c.quadraticCurveTo(70, 90, 256, 86); c.quadraticCurveTo(442, 90, 442, 200); c.lineTo(442, 430); c.closePath(); c.fill();
    c.fillStyle = '#e8d6ae'; c.beginPath(); c.moveTo(110, 300); c.lineTo(110, 210); c.quadraticCurveTo(112, 130, 256, 126); c.quadraticCurveTo(400, 130, 402, 210); c.lineTo(402, 300); c.closePath(); c.fill();
    c.strokeStyle = '#a88a5e'; c.lineWidth = 3; for (let x = 130; x < 400; x += 12) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 150 + Math.abs(x - 256) * .35); c.stroke(); }
    c.strokeStyle = '#5a3416'; c.lineWidth = 10; for (const x of [190, 256, 322]) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 140 + Math.abs(x - 256) * .2); c.stroke(); }
    c.fillStyle = '#f6e7b8'; c.beginPath(); c.roundRect(130, 320, 252, 40, 8); c.fill();
    c.fillStyle = '#5a3416'; c.font = '700 16px Nunito'; c.textAlign = 'center'; c.fillText('LW   MW   SW   FM', 256, 346);
    c.fillStyle = '#c33b2e'; c.fillRect(230, 322, 4, 36);
    c.fillStyle = met(c, 0, 370, 0, 420, BRASS); circle(c, 160, 396, 22); circle(c, 352, 396, 22);
    c.fillStyle = '#ffffff30'; c.fillRect(84, 200, 14, 220);
  }
  function camera(c) {
    c.fillStyle = met(c, 0, 140, 0, 190, CHROME); c.beginPath(); c.moveTo(80, 190); c.lineTo(80, 160); c.lineTo(200, 160); c.lineTo(220, 120); c.lineTo(300, 120); c.lineTo(320, 160); c.lineTo(432, 160); c.lineTo(432, 190); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 60, CHROME); c.beginPath(); c.roundRect(110, 140, 50, 22, 6); c.fill(); circle(c, 380, 150, 16);
    c.fillStyle = '#26262b'; c.beginPath(); c.roundRect(70, 186, 372, 190, 22); c.fill();
    c.fillStyle = '#3a3a40'; for (let y = 196; y < 370; y += 8) for (let x = 80 + (y % 16); x < 434; x += 16) c.fillRect(x, y, 4, 4);
    c.fillStyle = met(c, 0, 186, 0, 376, CHROME); c.fillRect(70, 186, 372, 14); c.fillRect(70, 362, 372, 14);
    c.fillStyle = met(c, 180, 200, 330, 360, CHROME); circle(c, 256, 282, 92);
    c.fillStyle = '#1d1d22'; circle(c, 256, 282, 70);
    c.fillStyle = met(c, 200, 220, 310, 340, ['#5a7cc8', '#1a2a5a', '#0b1020']); circle(c, 256, 282, 50);
    c.fillStyle = '#ffffffa0'; circle(c, 236, 262, 12); c.fillStyle = '#ffffff50'; circle(c, 274, 300, 6);
    c.fillStyle = '#c33b2e'; circle(c, 400, 222, 8);
  }
  function helmet(c) {
    const br = (a, b) => met(c, a, 80, b, 440, BRASS);
    c.fillStyle = br(120, 400); c.beginPath(); c.moveTo(90, 440); c.quadraticCurveTo(256, 390, 422, 440); c.lineTo(400, 470); c.quadraticCurveTo(256, 430, 112, 470); c.fill();
    c.fillStyle = br(110, 410); c.beginPath(); c.arc(256, 250, 170, 0, 7); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 512, COPPER); c.beginPath(); c.ellipse(256, 410, 150, 30, 0, 0, 7); c.fill();
    c.fillStyle = '#8a5c18'; for (let a = 0; a < 12; a++) { const x = 256 + Math.cos(a / 12 * 6.28) * 140, y = 410 + Math.sin(a / 12 * 6.28) * 26; circle(c, x, y, 7); }
    c.fillStyle = br(160, 350); circle(c, 256, 250, 86);
    c.fillStyle = met(c, 190, 190, 330, 330, ['#9ed4f0', '#2a5a80', '#0b1a2a']); circle(c, 256, 250, 66);
    c.strokeStyle = '#8a5c18'; c.lineWidth = 8; c.beginPath(); c.moveTo(190, 250); c.lineTo(322, 250); c.moveTo(256, 184); c.lineTo(256, 316); c.stroke();
    c.fillStyle = br(80, 140); circle(c, 120, 230, 36); circle(c, 392, 230, 36);
    c.fillStyle = '#2a5a80'; circle(c, 120, 230, 22); circle(c, 392, 230, 22);
    c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(190, 140, 40, 18, -.6, 0, 7); c.fill();
    c.fillStyle = '#ffffffa0'; circle(c, 236, 228, 10);
  }
  function gramophone(c) {
    c.fillStyle = met(c, 0, 330, 0, 460, ['#c58a52', '#8a5428', '#5a3416']); c.beginPath(); c.roundRect(90, 340, 260, 110, 10); c.fill();
    c.fillStyle = '#5a3416'; c.fillRect(90, 440, 260, 14);
    c.fillStyle = '#1d1d22'; c.beginPath(); c.ellipse(220, 336, 120, 18, 0, 0, 7); c.fill();
    c.fillStyle = '#c33b2e'; c.beginPath(); c.ellipse(220, 334, 30, 5, 0, 0, 7); c.fill();
    c.strokeStyle = met(c, 0, 0, 0, 512, CHROME); c.lineWidth = 8; c.beginPath(); c.moveTo(350, 400); c.lineTo(400, 400); c.lineTo(400, 370); c.stroke();
    c.fillStyle = met(c, 0, 0, 0, 512, BRASS); circle(c, 400, 366, 10);
    c.strokeStyle = met(c, 260, 0, 320, 0, BRASS); c.lineWidth = 14; c.beginPath(); c.moveTo(300, 330); c.quadraticCurveTo(320, 260, 270, 220); c.stroke();
    const bell = met(c, 60, 40, 300, 300, ['#fff1b8', '#e3b24a', '#9a6a1c', '#f0c86a', '#b07e22']);
    c.fillStyle = bell; c.beginPath(); c.moveTo(270, 230); c.quadraticCurveTo(200, 170, 70, 60); c.quadraticCurveTo(40, 170, 120, 260); c.quadraticCurveTo(200, 250, 270, 230); c.fill();
    c.fillStyle = '#7a4e12'; c.beginPath(); c.ellipse(96, 160, 30, 102, .55, 0, 7); c.fill();
    c.fillStyle = '#5a3810'; c.beginPath(); c.ellipse(100, 160, 18, 70, .55, 0, 7); c.fill();
    c.strokeStyle = '#ffffff60'; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 220); c.quadraticCurveTo(180, 170, 92, 76); c.stroke();
  }

  // ---------- versos ----------
  function stamp(c, x, y, w, txt, col) {
    c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, w, w * .42, 0, 0, 7); c.stroke();
    c.font = `800 ${Math.round(w * .2)}px Nunito, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt[0], x, y - w * .1); c.font = `700 ${Math.round(w * .14)}px Nunito, sans-serif`; c.fillText(txt[1], x, y + w * .16); c.restore();
  }
  function mirrorBack(front, stampTxt) {
    return c => {
      c.save(); c.translate(512, 0); c.scale(-1, 1); front(c, true); c.restore();
      c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(40,30,20,.22)'; c.fillRect(0, 0, 512, 512); c.restore();
      c.save(); c.globalCompositeOperation = 'source-atop'; stamp(c, 256, 300, 70, stampTxt, 'rgba(255,240,210,.55)'); c.restore();
    };
  }
  function plaqueBack(c) {
    c.fillStyle = met(c, 0, 130, 0, 380, ['#c9ced2', '#8e969c', '#b4bbc0']); c.beginPath(); c.roundRect(46, 130, 420, 252, 26); c.fill();
    c.strokeStyle = '#7a8288'; c.lineWidth = 4; c.beginPath(); c.roundRect(62, 146, 388, 220, 18); c.stroke();
    c.fillStyle = '#6d7880'; for (const [x, y] of [[70, 152], [442, 152], [70, 360], [442, 360]]) circle(c, x, y, 7);
    c.strokeStyle = '#5a6268'; c.lineWidth = 6; c.beginPath(); c.arc(256, 170, 20, Math.PI, 0); c.stroke();
    stamp(c, 256, 270, 110, ['ÉMAILLERIE', 'DE PORT-MARIN · 1952'], '#4d555a');
  }
  function clockBack(c) {
    c.fillStyle = met(c, 0, 60, 0, 160, CHROME);
    c.beginPath(); c.arc(170, 130, 58, Math.PI, 0); c.fill(); c.beginPath(); c.arc(342, 130, 58, Math.PI, 0); c.fill();
    c.fillStyle = '#6d7880'; c.fillRect(250, 74, 12, 40); circle(c, 256, 72, 12);
    c.strokeStyle = met(c, 0, 380, 0, 460, CHROME); c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(180, 400); c.lineTo(150, 460); c.moveTo(332, 400); c.lineTo(362, 460); c.stroke();
    c.fillStyle = met(c, 100, 120, 400, 420, ['#e05a48', '#b52a20', '#7e1410']); circle(c, 256, 280, 160);
    c.fillStyle = met(c, 120, 140, 400, 420, ['#d9e0e5', '#9aa5ad', '#c3ccd2']); circle(c, 256, 280, 138);
    c.strokeStyle = '#8a959c'; c.lineWidth = 3; for (let r = 30; r < 130; r += 22) { c.beginPath(); c.arc(256, 280, r, 0, 7); c.stroke(); }
    for (const [x, y] of [[200, 240], [312, 240]]) { c.fillStyle = met(c, x - 20, y - 20, x + 20, y + 20, BRASS); circle(c, x, y, 22); c.fillStyle = '#7a5a1a'; c.fillRect(x - 14, y - 3, 28, 6); }
    c.fillStyle = '#4d555a'; c.font = '800 20px Nunito'; c.textAlign = 'center'; c.fillText('HEURE        RÉVEIL', 256, 284);
    stamp(c, 256, 350, 70, ['HORLOGERIE', 'MOREL'], '#4d555a');
  }
  function radioBack(c) {
    c.fillStyle = met(c, 0, 90, 0, 440, ['#b07a46', '#7a4a22', '#4a2a10']); c.beginPath(); c.moveTo(70, 430); c.lineTo(70, 200); c.quadraticCurveTo(70, 90, 256, 86); c.quadraticCurveTo(442, 90, 442, 200); c.lineTo(442, 430); c.closePath(); c.fill();
    c.fillStyle = '#3a2a1c'; c.beginPath(); c.roundRect(100, 150, 312, 260, 10); c.fill();
    c.fillStyle = '#5a4430'; for (let y = 170; y < 300; y += 18) c.fillRect(120, y, 272, 8);
    for (const x of [170, 230, 290, 350]) { c.fillStyle = '#c9a26a55'; c.beginPath(); c.ellipse(x, 350, 16, 34, 0, 0, 7); c.fill(); c.fillStyle = '#ffd27a33'; circle(c, x, 360, 8); }
    c.fillStyle = '#e8d6ae'; c.fillRect(300, 116, 100, 26); c.fillStyle = '#3a2a1c'; c.font = '800 13px Nunito'; c.textAlign = 'center'; c.fillText('TYPE 38 · 110 V', 350, 134);
  }
  function cameraBack(c) {
    c.fillStyle = met(c, 0, 140, 0, 190, CHROME); c.beginPath(); c.moveTo(80, 190); c.lineTo(80, 160); c.lineTo(200, 160); c.lineTo(220, 120); c.lineTo(300, 120); c.lineTo(320, 160); c.lineTo(432, 160); c.lineTo(432, 190); c.fill();
    c.fillStyle = '#26262b'; c.beginPath(); c.roundRect(70, 186, 372, 190, 22); c.fill();
    c.fillStyle = '#3a3a40'; for (let y = 196; y < 370; y += 8) for (let x = 80 + (y % 16); x < 434; x += 16) c.fillRect(x, y, 4, 4);
    c.fillStyle = met(c, 0, 186, 0, 376, CHROME); c.fillRect(70, 186, 372, 14); c.fillRect(70, 362, 372, 14);
    c.fillStyle = '#1d1d22'; c.beginPath(); c.roundRect(300, 210, 70, 44, 8); c.fill(); c.fillStyle = '#5a7cc8'; c.beginPath(); c.roundRect(312, 220, 46, 24, 4); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 512, CHROME); circle(c, 140, 230, 22); c.fillStyle = '#1d1d22'; c.font = '800 16px Nunito'; c.textAlign = 'center'; c.fillText('24', 140, 236);
    c.strokeStyle = '#55555c'; c.lineWidth = 3; c.beginPath(); c.roundRect(110, 270, 290, 80, 10); c.stroke();
  }
  function robotBack(c) {
    c.save(); c.translate(512, 0); c.scale(-1, 1); robot(c); c.restore();
    c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = met(c, 150, 0, 370, 0, ['#8fd0c6', '#3a9a8c', '#1d6b62', '#62bcae']); c.fillRect(150, 96, 212, 290); c.restore();
    c.fillStyle = '#f2e6c8'; c.beginPath(); c.roundRect(206, 250, 100, 60, 8); c.fill();
    c.fillStyle = '#3a2a22'; c.font = '800 14px Nunito'; c.textAlign = 'center'; c.fillText('GASTON', 256, 274); c.fillText('MADE IN FRANCE', 256, 296);
    c.fillStyle = met(c, 0, 320, 0, 370, BRASS); c.fillRect(250, 320, 12, 30); c.beginPath(); c.ellipse(256, 362, 30, 14, 0, 0, 7); c.fill();
  }
  // ---------- objets ajoutés (v5) ----------
  const SILVER = ['#ffffff', '#c9d0d6', '#8a949c', '#e6ebee', '#9aa4ab'];
  // texte en arc (légende de pièce, médaille)
  function arcText(c, txt, cx, cy, r, mid, size, col, inside = false) {
    c.save(); c.font = `800 ${size}px Fraunces, serif`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = [...txt].map(ch => c.measureText(ch).width + size * .08), tot = w.reduce((a, b) => a + b, 0);
    let a = mid - (inside ? -1 : 1) * tot / r / 2;
    [...txt].forEach((ch, i) => { const da = w[i] / r * (inside ? -1 : 1); a += da / 2; c.save(); c.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r); c.rotate(a + (inside ? -Math.PI / 2 : Math.PI / 2)); c.fillText(ch, 0, 0); c.restore(); a += da / 2; });
    c.restore();
  }
  // relief frappé : ombre en bas à droite, lumière en haut à gauche, puis la forme
  function relief(c, path, fill, d = 2.5) {
    c.save(); c.translate(d, d); path(); c.fillStyle = 'rgba(40,46,52,.55)'; c.fill(); c.restore();
    c.save(); c.translate(-d * .7, -d * .7); path(); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill(); c.restore();
    path(); c.fillStyle = fill; c.fill();
  }
  function coinBase(c) {
    // tranche cannelée (la pièce posée, vue un peu de dessus)
    c.fillStyle = '#6d777f'; c.beginPath(); c.ellipse(256, 270, 172, 168, 0, 0, 7); c.fill();
    c.strokeStyle = '#4e575e'; c.lineWidth = 2; for (let i = 0; i < 70; i++) { const a = Math.PI * (i / 69); const x = 256 + Math.cos(a) * 170; c.beginPath(); c.moveTo(x, 256 + Math.sin(a) * 166); c.lineTo(x, 270 + Math.sin(a) * 166); c.stroke(); }
    c.fillStyle = met(c, 110, 100, 400, 420, SILVER); circle(c, 256, 256, 170);
    // champ légèrement creusé
    const g = c.createRadialGradient(220, 210, 20, 256, 256, 160); g.addColorStop(0, '#f4f6f8'); g.addColorStop(.7, '#c3cad0'); g.addColorStop(1, '#9aa3aa'); c.fillStyle = g; circle(c, 256, 256, 150);
    c.strokeStyle = 'rgba(60,66,72,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(256, 256, 151, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.arc(256, 256, 168, Math.PI * .9, Math.PI * 1.6); c.stroke();
    // grènetis
    for (let i = 0; i < 110; i++) { const a = i / 110 * 6.283; c.fillStyle = 'rgba(70,78,86,.7)'; circle(c, 256 + Math.cos(a) * 160, 256 + Math.sin(a) * 160, 2.2); c.fillStyle = 'rgba(255,255,255,.7)'; circle(c, 255 + Math.cos(a) * 160, 255 + Math.sin(a) * 160, 1); }
  }
  function coin(c, b) {
    coinBase(c);
    const ink = '#c9d0d6';
    // vagues
    relief(c, () => { c.beginPath(); c.moveTo(130, 318); for (let x = 130; x <= 382; x += 21) c.quadraticCurveTo(x + 10, 304, x + 21, 318); c.lineTo(382, 334); c.quadraticCurveTo(256, 350, 130, 334); c.closePath(); }, ink);
    // coque du voilier
    relief(c, () => { c.beginPath(); c.moveTo(160, 282); c.lineTo(352, 282); c.quadraticCurveTo(344, 312, 316, 316); c.lineTo(196, 316); c.quadraticCurveTo(170, 310, 160, 282); c.closePath(); }, ink);
    // mâts et voiles gonflées
    for (const [mx, top, w] of [[208, 168, 42], [256, 146, 50], [304, 172, 40]]) {
      relief(c, () => { c.beginPath(); c.rect(mx - 2.5, top, 5, 282 - top); }, ink, 1.5);
      for (const [y0, y1, k] of [[top + 12, top + 58, .8], [top + 66, top + 118, 1], [top + 126, 272, .9]]) {
        if (y0 > 268) continue;
        relief(c, () => { c.beginPath(); c.moveTo(mx - w * k, y0); c.quadraticCurveTo(mx, y0 - 6, mx + w * k, y0); c.quadraticCurveTo(mx + w * k + 10, (y0 + y1) / 2, mx + w * k, Math.min(y1, 270)); c.quadraticCurveTo(mx, Math.min(y1, 270) - 6, mx - w * k, Math.min(y1, 270)); c.quadraticCurveTo(mx - w * k + 8, (y0 + y1) / 2, mx - w * k, y0); c.closePath(); }, '#d6dce1', 2);
      }
    }
    relief(c, () => { c.beginPath(); c.moveTo(256, 130); c.lineTo(278, 137); c.lineTo(256, 144); c.closePath(); }, ink, 1.5);
    if (!b) { arcText(c, 'RÉPUBLIQUE FRANÇAISE', 256, 256, 128, -Math.PI / 2, 21, '#59626a'); arcText(c, '1933', 256, 256, 128, Math.PI / 2, 22, '#59626a', true); }
    c.fillStyle = '#59626a'; for (const a of [Math.PI * .78, Math.PI * .22]) { c.save(); c.translate(256 + Math.cos(a) * 128, 256 + Math.sin(a) * 128); c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 3 : 7, q = i * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(q) * r, Math.sin(q) * r); } c.fill(); c.restore(); }
  }
  function coinBack(c) {
    coinBase(c);
    const ink = '#cdd3d8';
    // rameaux d'olivier
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) {
      const a = Math.PI / 2 + s * (.5 + i * .17), x = 256 + Math.cos(a) * 112, y = 250 + Math.sin(a) * 112;
      relief(c, () => { c.beginPath(); c.ellipse(x, y, 15, 6, a + s * 1.1, 0, 7); }, ink, 1.5);
    }
    relief(c, () => { c.beginPath(); c.arc(256, 250, 112, Math.PI / 2 + .45, Math.PI / 2 + 1.7); c.arc(256, 250, 106, Math.PI / 2 + 1.7, Math.PI / 2 + .45, true); c.closePath(); }, ink, 1.2);
    relief(c, () => { c.beginPath(); c.arc(256, 250, 112, Math.PI / 2 - 1.7, Math.PI / 2 - .45); c.arc(256, 250, 106, Math.PI / 2 - .45, Math.PI / 2 - 1.7, true); c.closePath(); }, ink, 1.2);
    // valeur en relief
    for (const [d, col] of [[3, 'rgba(40,46,52,.55)'], [-2, 'rgba(255,255,255,.9)'], [0, ink]]) { c.fillStyle = col; c.font = '800 128px Fraunces, serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('5', 256 + d, 280 + d); c.font = '800 30px Fraunces, serif'; c.fillText('FRANCS', 256 + d, 326 + d); }
    arcText(c, 'LIBERTÉ · ÉGALITÉ · FRATERNITÉ', 256, 256, 132, -Math.PI / 2, 15, '#59626a');
  }
  function watch(c) {
    const g = BRASS;
    c.strokeStyle = met(c, 0, 0, 0, 120, g); c.lineWidth = 14; c.beginPath(); c.arc(256, 70, 30, 0, 7); c.stroke();
    c.fillStyle = met(c, 0, 90, 0, 130, g); c.beginPath(); c.roundRect(234, 92, 44, 38, 8); c.fill();
    c.fillStyle = met(c, 100, 120, 420, 440, g); circle(c, 256, 290, 160);
    c.fillStyle = met(c, 400, 420, 120, 150, g); circle(c, 256, 290, 142);
    c.fillStyle = '#fbf6ea'; circle(c, 256, 290, 126);
    c.fillStyle = '#2b2b30'; c.font = '700 26px Fraunces, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => { const a = i / 12 * 6.28 - 1.57; c.fillText(t, 256 + Math.cos(a) * 100, 292 + Math.sin(a) * 100); });
    c.strokeStyle = '#ece4d2'; c.lineWidth = 2; c.beginPath(); c.arc(256, 350, 22, 0, 7); c.stroke();
    c.strokeStyle = '#2b2b30'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(256, 290); c.lineTo(256, 215); c.moveTo(256, 290); c.lineTo(205, 318); c.stroke();
    c.fillStyle = '#2b2b30'; circle(c, 256, 290, 8);
    c.fillStyle = '#ffffff55'; c.beginPath(); c.ellipse(205, 220, 24, 56, .7, 0, 7); c.fill();
  }
  function watchBack(c) {
    c.strokeStyle = met(c, 0, 0, 0, 120, BRASS); c.lineWidth = 14; c.beginPath(); c.arc(256, 70, 30, 0, 7); c.stroke();
    c.fillStyle = met(c, 0, 90, 0, 130, BRASS); c.beginPath(); c.roundRect(234, 92, 44, 38, 8); c.fill();
    c.fillStyle = met(c, 100, 120, 420, 440, BRASS); circle(c, 256, 290, 160);
    c.strokeStyle = '#a07a2a'; c.lineWidth = 2; for (let r = 20; r < 140; r += 8) { c.beginPath(); c.arc(256, 290, r, 0, 7); c.stroke(); }
    c.fillStyle = met(c, 180, 230, 330, 350, ['#fff1b8', '#d9a740', '#e6bb5a']); c.beginPath(); c.ellipse(256, 290, 70, 48, 0, 0, 7); c.fill();
    c.fillStyle = '#6a4a10'; c.font = 'italic 700 40px Fraunces, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('R. M.', 256, 292);
  }
  function medal(c) {
    c.fillStyle = '#1f5fae'; c.beginPath(); c.moveTo(196, 40); c.lineTo(316, 40); c.lineTo(300, 200); c.lineTo(212, 200); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(236, 40, 40, 160); c.fillStyle = '#c33b2e'; c.fillRect(248, 40, 16, 160);
    c.fillStyle = met(c, 0, 190, 0, 220, BRASS); c.beginPath(); c.roundRect(206, 196, 100, 24, 6); c.fill();
    c.fillStyle = met(c, 140, 230, 380, 470, BRASS); circle(c, 256, 340, 118);
    c.fillStyle = met(c, 380, 470, 140, 230, BRASS); circle(c, 256, 340, 100);
    // bouée et ancre
    c.strokeStyle = '#8a5c18'; c.lineWidth = 12; c.beginPath(); c.arc(256, 340, 56, 0, 7); c.stroke();
    c.lineWidth = 9; c.beginPath(); c.moveTo(256, 296); c.lineTo(256, 392); c.moveTo(232, 312); c.lineTo(280, 312); c.stroke();
    c.beginPath(); c.arc(256, 370, 26, .3, 2.84); c.stroke();
  }
  function medalBack(c) {
    c.fillStyle = '#17487f'; c.beginPath(); c.moveTo(196, 40); c.lineTo(316, 40); c.lineTo(300, 200); c.lineTo(212, 200); c.closePath(); c.fill();
    c.fillStyle = met(c, 0, 190, 0, 220, BRASS); c.beginPath(); c.roundRect(206, 196, 100, 24, 6); c.fill();
    c.fillStyle = met(c, 140, 230, 380, 470, BRASS); circle(c, 256, 340, 118);
    c.fillStyle = '#6a4a10'; c.font = 'italic 700 24px Fraunces, serif'; c.textAlign = 'center';
    c.fillText('à Yvonne Le Bihan', 256, 320); c.fillText('Port-Marin', 256, 352); c.font = '700 20px Nunito'; c.fillText('12 août 1947', 256, 384);
  }
  function bell(c, b) {
    c.fillStyle = met(c, 0, 0, 512, 0, BRASS);
    c.beginPath(); c.roundRect(236, 50, 40, 60, 10); c.fill(); c.strokeStyle = met(c, 0, 0, 512, 0, BRASS); c.lineWidth = 14; c.beginPath(); c.arc(256, 56, 26, Math.PI, 0); c.stroke();
    c.fillStyle = met(c, 120, 0, 400, 0, ['#fff1b8', '#d9a740', '#8a5c18', '#c99a3a', '#6a4410']);
    c.beginPath(); c.moveTo(196, 110); c.quadraticCurveTo(256, 90, 316, 110); c.quadraticCurveTo(340, 200, 350, 330); c.quadraticCurveTo(380, 360, 400, 380); c.lineTo(112, 380); c.quadraticCurveTo(132, 360, 162, 330); c.quadraticCurveTo(172, 200, 196, 110); c.fill();
    c.fillStyle = met(c, 0, 370, 0, 400, BRASS); c.beginPath(); c.ellipse(256, 384, 146, 18, 0, 0, 7); c.fill();
    c.fillStyle = '#6a4410'; circle(c, 256, 420, 18); c.fillRect(252, 380, 8, 30);
    // cordons coulés dans le bronze
    for (const [y, w0] of [[150, 64], [168, 68], [336, 104]]) { c.fillStyle = 'rgba(90,56,12,.55)'; c.beginPath(); c.ellipse(256, y + 2, w0, 6, 0, 0, Math.PI); c.lineTo(256 - w0, y + 2); c.fill(); c.fillStyle = 'rgba(255,236,170,.6)'; c.beginPath(); c.ellipse(256, y - 1, w0, 5, 0, 0, Math.PI); c.lineTo(256 - w0, y - 1); c.fill(); }
    if (!b) for (const [d, col] of [[1.5, 'rgba(255,236,170,.7)'], [-1, 'rgba(70,42,8,.8)'], [0, '#a87822']]) { c.fillStyle = col; c.textAlign = 'center'; c.font = '700 21px Fraunces, serif'; c.fillText('LA MARIE-JEANNE', 256 + d, 262 + d); c.font = '700 15px Fraunces, serif'; c.fillText('PORT-MARIN · 1926', 256 + d, 288 + d); }
    c.fillStyle = '#ffffff60'; c.beginPath(); c.ellipse(205, 210, 14, 70, .12, 0, 7); c.fill();
  }
  function compass(c) {
    c.fillStyle = met(c, 0, 400, 0, 470, ['#c58a52', '#8a5428', '#5a3416']); c.beginPath(); c.roundRect(76, 76, 360, 360, 30); c.fill();
    c.fillStyle = met(c, 140, 140, 380, 380, BRASS); circle(c, 256, 256, 150);
    c.fillStyle = '#f6efdd'; circle(c, 256, 256, 128);
    c.strokeStyle = '#2b2b30'; c.lineWidth = 2; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.28, r1 = i % 8 ? 112 : 100; c.beginPath(); c.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1); c.lineTo(256 + Math.cos(a) * 126, 256 + Math.sin(a) * 126); c.stroke(); }
    c.fillStyle = '#2b2b30'; c.font = '800 24px Fraunces, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    [['N', 0, -82], ['E', 82, 0], ['S', 0, 82], ['O', -82, 0]].forEach(([t, x, y]) => c.fillText(t, 256 + x, 256 + y));
    c.fillStyle = '#c33b2e'; c.beginPath(); c.moveTo(256, 170); c.lineTo(272, 256); c.lineTo(240, 256); c.fill();
    c.fillStyle = '#2b3a5a'; c.beginPath(); c.moveTo(256, 342); c.lineTo(272, 256); c.lineTo(240, 256); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 512, BRASS); circle(c, 256, 256, 9);
    c.fillStyle = '#ffffff50'; c.beginPath(); c.ellipse(210, 200, 30, 70, .7, 0, 7); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 512, BRASS); for (const [x, y] of [[100, 100], [412, 100], [100, 412], [412, 412]]) circle(c, x, y, 9);
  }
  function compassBack(c) {
    c.fillStyle = met(c, 0, 76, 0, 436, ['#b07a46', '#7a4a22', '#4a2a10']); c.beginPath(); c.roundRect(76, 76, 360, 360, 30); c.fill();
    c.strokeStyle = '#5a3416'; c.lineWidth = 3; for (let y = 110; y < 420; y += 34) { c.beginPath(); c.moveTo(90, y); c.bezierCurveTo(200, y - 6, 300, y + 6, 422, y); c.stroke(); }
    c.fillStyle = met(c, 0, 0, 512, 0, BRASS); for (const [x, y] of [[100, 100], [412, 100], [100, 412], [412, 412]]) circle(c, x, y, 9);
    c.fillStyle = met(c, 150, 210, 360, 300, ['#fff1b8', '#d9a740', '#e6bb5a']); c.beginPath(); c.roundRect(156, 216, 200, 80, 10); c.fill();
    c.fillStyle = '#6a4a10'; c.font = '700 22px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Chalutier Ar Mor', 256, 250); c.font = '800 16px Nunito'; c.fillText('ATELIERS LE GOFF', 256, 278);
  }
  function grinder(c, b) {
    c.fillStyle = met(c, 0, 260, 0, 460, ['#c58a52', '#8a5428', '#5a3416']); c.beginPath(); c.roundRect(136, 250, 240, 200, 12); c.fill();
    c.fillStyle = '#4a2a10'; c.beginPath(); c.roundRect(176, 380, 160, 50, 6); c.fill(); c.fillStyle = met(c, 0, 0, 512, 0, BRASS); circle(c, 256, 405, 10);
    c.fillStyle = met(c, 150, 0, 360, 0, ['#9aa4ab', '#5a636a', '#c9d0d6', '#6d7880']); c.beginPath(); c.moveTo(150, 250); c.lineTo(362, 250); c.lineTo(330, 180); c.lineTo(182, 180); c.closePath(); c.fill();
    c.fillStyle = '#3a3a40'; c.beginPath(); c.ellipse(256, 180, 74, 16, 0, 0, 7); c.fill();
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(256, 170); c.lineTo(256, 130); c.lineTo(380, 100); c.stroke();
    c.fillStyle = met(c, 0, 60, 0, 120, ['#c58a52', '#5a3416']); c.beginPath(); c.ellipse(384, 84, 16, 26, 0, 0, 7); c.fill();
    c.fillStyle = met(c, 0, 0, 0, 512, CHROME); circle(c, 256, 130, 12);
    if (!b) { c.fillStyle = '#e8d6ae'; c.beginPath(); c.roundRect(186, 286, 140, 56, 8); c.fill(); c.fillStyle = '#5a3416'; c.font = '700 22px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Café', 256, 312); c.font = '800 13px Nunito'; c.fillText('MOULIN MARIN', 256, 332); }
  }
  function iron(c, b) {
    c.fillStyle = met(c, 0, 220, 0, 420, ['#6d7880', '#2e3338', '#4a5258']);
    c.beginPath(); c.moveTo(80, 400); c.lineTo(110, 300); c.quadraticCurveTo(200, 230, 400, 250); c.quadraticCurveTo(450, 300, 440, 400); c.closePath(); c.fill();
    c.fillStyle = met(c, 0, 390, 0, 420, CHROME); c.beginPath(); c.moveTo(70, 400); c.lineTo(450, 400); c.lineTo(446, 420); c.lineTo(76, 420); c.fill();
    c.fillStyle = '#2e3338'; c.fillRect(170, 190, 16, 70); c.fillRect(360, 200, 16, 60);
    c.fillStyle = met(c, 0, 140, 0, 200, ['#c58a52', '#8a5428', '#5a3416']); c.beginPath(); c.roundRect(150, 140, 250, 56, 28); c.fill();
    c.fillStyle = '#ffffff30'; c.beginPath(); c.ellipse(260, 290, 120, 18, -.08, 0, 7); c.fill();
    if (!b) { c.fillStyle = '#9aa4ab'; c.font = '800 22px Nunito'; c.textAlign = 'center'; c.fillText('N° 6', 300, 350); }
  }
  function jug(c) {
    const en = met(c, 140, 0, 380, 0, ['#ffffff', '#f3efe6', '#d9d3c6']);
    c.strokeStyle = '#f0ebe0'; c.lineWidth = 26; c.beginPath(); c.moveTo(352, 180); c.bezierCurveTo(440, 170, 440, 330, 350, 330); c.stroke();
    c.strokeStyle = '#1f3f7a'; c.lineWidth = 4; c.beginPath(); c.moveTo(352, 167); c.bezierCurveTo(452, 158, 452, 342, 350, 343); c.stroke();
    c.fillStyle = en; c.beginPath(); c.moveTo(150, 130); c.lineTo(340, 130); c.lineTo(370, 110); c.lineTo(350, 160); c.quadraticCurveTo(400, 300, 360, 440); c.lineTo(152, 440); c.quadraticCurveTo(112, 300, 162, 160); c.closePath(); c.fill();
    c.strokeStyle = '#1f3f7a'; c.lineWidth = 8; c.beginPath(); c.moveTo(150, 130); c.lineTo(340, 130); c.lineTo(370, 110); c.stroke(); c.beginPath(); c.moveTo(152, 440); c.lineTo(360, 440); c.stroke();
    c.fillStyle = '#2f6fd0'; for (const [x, y] of [[200, 260], [256, 300], [312, 260], [228, 350], [284, 350]]) { for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; c.beginPath(); c.ellipse(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 9, 6, a, 0, 7); c.fill(); } c.fillStyle = '#e0a92e'; circle(c, x, y, 6); c.fillStyle = '#2f6fd0'; }
  }
  const NEW_OBJECTS = [
    { id: 'coin', name: 'Pièce de 5 francs', era: 'Monnaie d\'argent, 1933', draw: coin, back: coinBack, price: 12, tier: 0, layers: { tarnish: 1, dirt: .7 }, chip: '#8a949c', find: 'Une date rare : frappée seulement en 1933', story: 'Elle a dormi 80 ans dans une fente du parquet de la boulangerie Kervella. Le boulanger la gardait « pour porter chance » à côté de la caisse.' },
    { id: 'jug', name: 'Pichet émaillé', era: 'Pichet de ferme, 1925', draw: jug, back: mirrorBack(jug, ['ÉMAILLERIE', 'DE PORT-MARIN']), price: 25, tier: 0, layers: { dust: .9, chips: .7 }, chip: '#4a4a50', find: 'Un bouchon de liège marqué « Cidre Le Bihan »', story: 'Le pichet du cidre de la ferme Le Bihan. Il passait de table en table pendant la fête des moissons.' },
    { id: 'iron', name: 'Fer à repasser', era: 'Fer de blanchisseuse, 1910', draw: iron, back: mirrorBack(iron, ['FONDERIE', 'N° 6']), price: 45, tier: 1, layers: { rust: 1, dust: .6 }, chip: '#2e3338', find: 'Un ruban de dentelle coincé sous la poignée', story: 'Le fer de Germaine, la blanchisseuse du port. On le chauffait sur le poêle, et elle repassait les coiffes de dentelle pour les jours de fête.' },
    { id: 'grinder', name: 'Moulin à café', era: 'Moulin de cuisine, 1935', draw: grinder, back: mirrorBack(grinder, ['MOULIN', 'MARIN']), price: 55, tier: 1, layers: { grease: .7, dust: .8, rust: .4 }, chip: '#8a5428', find: 'Trois grains de café, torréfiés en 1960', story: 'Tous les matins à 6 h, le bruit de ce moulin réveillait la maison Morel. Personne n\'a jamais réussi à le régler plus fin.' },
    { id: 'compass', name: 'Boussole de marin', era: 'Compas de chalutier, 1948', draw: compass, back: compassBack, price: 65, tier: 1, layers: { tarnish: .9, dirt: .8 }, chip: '#8a5428', find: 'Un cap noté au crayon : 270°, « le banc aux maquereaux »', story: 'La boussole du chalutier Ar Mor. Le capitaine Kervella jurait qu\'elle indiquait toujours le meilleur banc de poissons.' },
    { id: 'watch', name: 'Montre à gousset', era: 'Montre de cheminot, 1912', draw: watch, back: watchBack, price: 120, tier: 2, layers: { tarnish: 1, dust: .5 }, chip: '#8a5c18', find: 'Une photo minuscule cachée dans le boîtier', story: 'Gravée « R. M. » : René Morel, le conducteur du premier train. C\'est son père qui la lui avait donnée le jour de sa titularisation.' },
    { id: 'bell', name: 'Cloche de bateau', era: 'Cloche de la Marie-Jeanne, 1926', draw: bell, back: mirrorBack(bell, ['FONDERIE', 'DU PORT']), price: 160, tier: 2, layers: { tarnish: 1, dirt: .9 }, chip: '#8a5c18', find: 'Un ex-voto glissé à l\'intérieur', story: 'La cloche de la Marie-Jeanne, le plus vieux bateau du port. Elle sonnait le retour de pêche, et tout le village descendait sur le quai.' },
    { id: 'medal', name: 'Médaille de sauvetage', era: 'Remise en 1947', draw: medal, back: medalBack, price: 260, tier: 3, layers: { tarnish: 1, dust: .7, grease: .4 }, chip: '#8a5c18', find: 'Une coupure de journal pliée en quatre', story: 'Yvonne Le Bihan, 17 ans, a ramené à la nage deux pêcheurs tombés à l\'eau pendant la tempête du 12 août 1947. Elle n\'en a jamais parlé.' },
  ];
  // ---------- objets spectaculaires (v6) ----------
  const ol = (c, w = 3, col = 'rgba(30,24,20,.55)') => { c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
  const hl = (c, x, y, w, h, a = .5, r = 0) => { c.fillStyle = `rgba(255,255,255,${a})`; c.beginPath(); c.ellipse(x, y, w, h, r, 0, 7); c.fill(); };
  function jukebox(c, b) {
    const wood = met(c, 90, 0, 420, 0, ['#5a2a10', '#a8582a', '#d98a4a', '#a8582a', '#5a2a10']);
    c.fillStyle = wood; c.beginPath(); c.moveTo(96, 470); c.lineTo(96, 210); c.bezierCurveTo(96, 60, 416, 60, 416, 210); c.lineTo(416, 470); c.closePath(); c.fill(); ol(c, 4);
    // arche lumineuse
    const neon = met(c, 0, 80, 0, 300, ['#ffe28a', '#ff9a3a', '#ff4f6a', '#a95cff']);
    c.strokeStyle = neon; c.lineWidth = 18; c.beginPath(); c.moveTo(124, 300); c.lineTo(124, 210); c.bezierCurveTo(124, 92, 388, 92, 388, 210); c.lineTo(388, 300); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(118, 300); c.lineTo(118, 210); c.bezierCurveTo(118, 86, 394, 86, 394, 210); c.stroke();
    // vitre et disques
    c.fillStyle = met(c, 0, 120, 0, 260, ['#2a1a3a', '#4a2a5a', '#1a1020']); c.beginPath(); c.moveTo(148, 260); c.lineTo(148, 214); c.bezierCurveTo(148, 118, 364, 118, 364, 214); c.lineTo(364, 260); c.closePath(); c.fill();
    for (let i = 0; i < 5; i++) { c.fillStyle = '#111'; c.beginPath(); c.ellipse(186 + i * 35, 222, 26, 8, 0, 0, 7); c.fill(); c.fillStyle = '#c33b2e'; c.beginPath(); c.ellipse(186 + i * 35, 222, 7, 2.5, 0, 0, 7); c.fill(); }
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 6; c.beginPath(); c.moveTo(256, 222); c.lineTo(300, 170); c.stroke();
    hl(c, 200, 160, 40, 10, .25, -.4);
    // grille de haut-parleur chromée
    c.fillStyle = met(c, 0, 270, 0, 400, CHROME); c.beginPath(); c.roundRect(140, 276, 232, 120, 16); c.fill(); ol(c, 3);
    c.fillStyle = '#3a2a3a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.roundRect(156 + i * 23, 288, 12, 96, 6); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 9; i++) c.fillRect(158 + i * 23, 290, 3, 90);
    // tubes colorés sur les côtés
    for (const sx of [104, 384]) { const tg = c.createLinearGradient(sx, 0, sx + 24, 0); tg.addColorStop(0, '#2ad1ff'); tg.addColorStop(.5, '#d8fbff'); tg.addColorStop(1, '#1a8ad8'); c.fillStyle = tg; c.beginPath(); c.roundRect(sx, 310, 24, 150, 12); c.fill(); }
    // boutons de sélection
    if (!b) { c.fillStyle = '#fbf6ea'; c.beginPath(); c.roundRect(150, 410, 212, 44, 8); c.fill(); ol(c, 2);
      c.fillStyle = '#c33b2e'; c.font = '800 14px Nunito'; c.textAlign = 'center'; c.fillText('A1  A2  B1  B2  C1  C2', 256, 438); }
    c.fillStyle = met(c, 0, 460, 0, 480, CHROME); c.beginPath(); c.roundRect(90, 462, 332, 16, 4); c.fill();
  }
  function jukeboxBack(c) {
    c.fillStyle = met(c, 90, 0, 420, 0, ['#4a220c', '#8a4820', '#b8743c', '#8a4820', '#4a220c']); c.beginPath(); c.moveTo(96, 470); c.lineTo(96, 210); c.bezierCurveTo(96, 60, 416, 60, 416, 210); c.lineTo(416, 470); c.closePath(); c.fill(); ol(c, 4);
    c.fillStyle = '#3a2412'; c.beginPath(); c.roundRect(140, 180, 232, 240, 10); c.fill();
    c.fillStyle = '#2a1a0c'; for (let y = 200; y < 400; y += 16) c.fillRect(156, y, 200, 7);
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); for (const [x, y] of [[150, 190], [362, 190], [150, 410], [362, 410]]) circle(c, x, y, 6);
    c.fillStyle = '#f3e6c8'; c.fillRect(196, 120, 120, 40); c.fillStyle = '#3a2412'; c.font = '800 13px Nunito'; c.textAlign = 'center'; c.fillText('MÉLODIA 100', 256, 138); c.fillText('110 V · 1956', 256, 154);
  }
  function scooter(c, b) {
    const paint = (x0, y0, x1, y1) => met(c, x0, y0, x1, y1, ['#d6f4ec', '#7fd0c0', '#3a9a8a', '#8ad8c8']);
    // roues
    for (const [wx, wy] of [[130, 400], [390, 400]]) {
      c.fillStyle = '#1d1d22'; circle(c, wx, wy, 56); c.fillStyle = '#2e2e34'; circle(c, wx, wy, 44);
      c.fillStyle = met(c, wx - 30, wy - 30, wx + 30, wy + 30, CHROME); circle(c, wx, wy, 30); c.fillStyle = '#5c666e'; circle(c, wx, wy, 8);
      c.strokeStyle = '#8a949c'; c.lineWidth = 3; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28; c.beginPath(); c.moveTo(wx + Math.cos(a) * 10, wy + Math.sin(a) * 10); c.lineTo(wx + Math.cos(a) * 26, wy + Math.sin(a) * 26); c.stroke(); }
    }
    // capot arrière bombé
    c.fillStyle = paint(250, 250, 470, 420); c.beginPath(); c.moveTo(240, 390); c.bezierCurveTo(250, 270, 330, 240, 420, 260); c.bezierCurveTo(480, 280, 480, 380, 450, 392); c.closePath(); c.fill(); ol(c);
    hl(c, 360, 285, 50, 14, .45, -.15);
    // plancher et tablier
    c.fillStyle = paint(150, 300, 260, 420); c.beginPath(); c.moveTo(150, 392); c.lineTo(250, 392); c.lineTo(250, 368); c.lineTo(176, 368); c.quadraticCurveTo(150, 300, 168, 160); c.lineTo(198, 150); c.quadraticCurveTo(190, 280, 210, 340); c.lineTo(150, 340); c.closePath(); c.fill(); ol(c);
    // garde-boue avant
    c.fillStyle = paint(80, 330, 180, 400); c.beginPath(); c.moveTo(78, 400); c.quadraticCurveTo(80, 330, 130, 328); c.quadraticCurveTo(180, 330, 182, 380); c.lineTo(160, 380); c.quadraticCurveTo(150, 350, 130, 350); c.quadraticCurveTo(104, 352, 100, 400); c.closePath(); c.fill(); ol(c);
    // fourche et guidon
    c.strokeStyle = met(c, 0, 0, 0, 512, CHROME); c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(130, 370); c.lineTo(178, 150); c.stroke();
    c.fillStyle = paint(140, 110, 240, 160); c.beginPath(); c.roundRect(140, 118, 96, 34, 14); c.fill(); ol(c, 2);
    c.strokeStyle = '#2b2b30'; c.lineWidth = 12; c.beginPath(); c.moveTo(120, 128); c.lineTo(146, 130); c.moveTo(232, 130); c.lineTo(262, 124); c.stroke();
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); circle(c, 188, 108, 22); c.fillStyle = '#fff6c8'; circle(c, 188, 108, 15); hl(c, 182, 102, 5, 4, .8);
    // selle
    c.fillStyle = met(c, 0, 230, 0, 270, ['#a8582a', '#6a3414']); c.beginPath(); c.moveTo(262, 262); c.quadraticCurveTo(300, 228, 390, 236); c.quadraticCurveTo(410, 246, 396, 262); c.closePath(); c.fill(); ol(c, 2);
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.beginPath(); c.roundRect(400, 240, 60, 10, 4); c.fill();
    if (!b) { c.fillStyle = '#fffdf8'; c.font = 'italic 700 22px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Marina', 370, 330); }
  }
  function guitar(c, b) {
    c.save(); c.translate(256, 256); c.scale(.86, .86); c.rotate(-.5); c.translate(-256, -226);
    // manche et tête
    c.fillStyle = met(c, 236, 0, 276, 0, ['#5a3416', '#8a5428', '#5a3416']); c.fillRect(240, 40, 32, 230);
    c.fillStyle = '#1d1d22'; c.beginPath(); c.moveTo(232, 44); c.lineTo(280, 44); c.lineTo(286, -10); c.lineTo(228, -10); c.closePath(); c.fill();
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); for (let i = 0; i < 3; i++) { circle(c, 222, 2 + i * 14, 6); circle(c, 290, 2 + i * 14, 6); }
    c.fillStyle = '#e8e0c8'; for (let y = 60; y < 260; y += 22) c.fillRect(240, y, 32, 2);
    c.fillStyle = '#fff'; for (const y of [104, 148, 192]) circle(c, 256, y - 10, 3);
    // corps sunburst
    const body = c.createRadialGradient(256, 360, 20, 256, 360, 150); body.addColorStop(0, '#ffd04a'); body.addColorStop(.55, '#e8701a'); body.addColorStop(.9, '#5a1a08'); body.addColorStop(1, '#2a0a04');
    c.fillStyle = body; c.beginPath(); c.moveTo(256, 250); c.bezierCurveTo(330, 230, 380, 260, 360, 320); c.bezierCurveTo(350, 350, 400, 380, 390, 430); c.bezierCurveTo(380, 500, 132, 500, 122, 430); c.bezierCurveTo(112, 380, 162, 350, 152, 320); c.bezierCurveTo(132, 260, 182, 230, 256, 250); c.fill();
    c.strokeStyle = '#f6efdd'; c.lineWidth = 5; c.stroke();
    // plaque, micros, chevalet
    c.fillStyle = '#f6efdd'; c.beginPath(); c.moveTo(270, 280); c.quadraticCurveTo(330, 290, 330, 360); c.lineTo(290, 420); c.lineTo(270, 330); c.closePath(); c.fill();
    for (const y of [318, 370]) { c.fillStyle = met(c, 0, y, 0, y + 20, CHROME); c.beginPath(); c.roundRect(222, y, 68, 22, 4); c.fill(); c.fillStyle = '#5c666e'; for (let i = 0; i < 6; i++) circle(c, 230 + i * 10.5, y + 11, 2.5); }
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.fillRect(226, 412, 60, 10);
    c.strokeStyle = 'rgba(240,240,240,.9)'; c.lineWidth = 1.2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(247 + i * 3.6, 20); c.lineTo(234 + i * 8.8, 416); c.stroke(); }
    c.fillStyle = '#f6efdd'; for (const [x, y] of [[340, 400], [352, 430], [320, 440]]) circle(c, x, y, 7);
    hl(c, 190, 400, 22, 50, .25, .3);
    c.restore();
  }
  function guitarBack(c) {
    c.save(); c.translate(256, 256); c.scale(.86, .86); c.rotate(.5); c.translate(-256, -226);
    c.fillStyle = met(c, 236, 0, 276, 0, ['#5a3416', '#8a5428', '#5a3416']); c.fillRect(240, 40, 32, 230);
    c.fillStyle = '#1d1d22'; c.beginPath(); c.moveTo(232, 44); c.lineTo(280, 44); c.lineTo(286, -10); c.lineTo(228, -10); c.closePath(); c.fill();
    const body = c.createRadialGradient(256, 360, 20, 256, 360, 150); body.addColorStop(0, '#8a4a20'); body.addColorStop(1, '#3a1608');
    c.fillStyle = body; c.beginPath(); c.moveTo(256, 250); c.bezierCurveTo(330, 230, 380, 260, 360, 320); c.bezierCurveTo(350, 350, 400, 380, 390, 430); c.bezierCurveTo(380, 500, 132, 500, 122, 430); c.bezierCurveTo(112, 380, 162, 350, 152, 320); c.bezierCurveTo(132, 260, 182, 230, 256, 250); c.fill();
    c.strokeStyle = '#f6efdd'; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#2a0a04'; c.beginPath(); c.roundRect(200, 330, 112, 80, 8); c.fill(); c.fillStyle = met(c, 0, 0, 512, 0, CHROME); for (const [x, y] of [[208, 338], [304, 338], [208, 402], [304, 402]]) circle(c, x, y, 4);
    c.fillStyle = '#f3e6c8'; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.fillText('SÉRIE 59 · N° 0417', 256, 300);
    c.restore();
  }
  function phone(c, b) {
    const red = (y0, y1) => met(c, 0, y0, 0, y1, ['#ff7a6a', '#d32a1e', '#7a1008']);
    // combiné
    c.fillStyle = red(70, 160); c.beginPath(); c.moveTo(96, 150); c.quadraticCurveTo(80, 90, 130, 84); c.quadraticCurveTo(256, 60, 382, 84); c.quadraticCurveTo(432, 90, 416, 150); c.lineTo(370, 160); c.quadraticCurveTo(256, 130, 142, 160); c.closePath(); c.fill(); ol(c);
    hl(c, 200, 88, 60, 7, .45);
    // corps
    c.fillStyle = red(170, 440); c.beginPath(); c.moveTo(70, 440); c.lineTo(120, 200); c.quadraticCurveTo(256, 160, 392, 200); c.lineTo(442, 440); c.closePath(); c.fill(); ol(c);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(70, 430, 372, 12);
    hl(c, 150, 300, 14, 90, .3, .2);
    // cadran
    c.fillStyle = met(c, 180, 220, 330, 420, CHROME); circle(c, 256, 320, 102);
    c.fillStyle = '#fbf6ea'; circle(c, 256, 320, 84);
    c.fillStyle = met(c, 180, 230, 330, 410, ['#ffffffcc', '#dfe6ea88']); circle(c, 256, 320, 84);
    c.fillStyle = '#fbf6ea'; c.strokeStyle = '#8a949c'; c.lineWidth = 3;
    for (let i = 0; i < 10; i++) { const a = -1.2 - i * .5; const hx = 256 + Math.cos(a) * 62, hy = 320 + Math.sin(a) * 62; c.fillStyle = '#d32a1e'; circle(c, hx, hy, 15); c.fillStyle = '#fbf6ea'; circle(c, hx, hy, 12); c.fillStyle = '#2b2b30'; c.font = '800 13px Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String((i + 1) % 10), hx, hy + 1); }
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); circle(c, 256, 320, 26);
    if (!b) { c.fillStyle = '#2b2b30'; c.font = '800 11px Nunito'; c.fillText('PORT-MARIN 27', 256, 321); }
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 5; c.beginPath(); c.moveTo(330, 240); c.lineTo(352, 222); c.stroke();
  }
  function phoneBack(c) {
    c.fillStyle = met(c, 0, 70, 0, 160, ['#c8443a', '#8a1a10']); c.beginPath(); c.moveTo(96, 150); c.quadraticCurveTo(80, 90, 130, 84); c.quadraticCurveTo(256, 60, 382, 84); c.quadraticCurveTo(432, 90, 416, 150); c.lineTo(370, 160); c.quadraticCurveTo(256, 130, 142, 160); c.closePath(); c.fill(); ol(c);
    c.fillStyle = met(c, 0, 170, 0, 440, ['#c8443a', '#8a1a10', '#5a0a04']); c.beginPath(); c.moveTo(70, 440); c.lineTo(120, 200); c.quadraticCurveTo(256, 160, 392, 200); c.lineTo(442, 440); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#5a0a04'; for (let y = 260; y < 400; y += 14) c.fillRect(180, y, 152, 6);
    c.strokeStyle = '#2b2b30'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(256, 430); c.bezierCurveTo(256, 470, 340, 470, 360, 500); c.stroke();
    c.fillStyle = '#f3e6c8'; c.fillRect(206, 210, 100, 30); c.fillStyle = '#5a0a04'; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.fillText('PTT · MODÈLE 1955', 256, 230);
  }
  function typewriter(c, b) {
    const body = (y0, y1) => met(c, 0, y0, 0, y1, ['#5a6a5a', '#2e3a32', '#1d2620']);
    // chariot et rouleau
    c.fillStyle = met(c, 0, 100, 0, 150, ['#3a3a40', '#111', '#3a3a40']); c.beginPath(); c.roundRect(70, 108, 372, 40, 20); c.fill();
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.beginPath(); c.roundRect(52, 116, 26, 24, 8); c.roundRect(434, 116, 26, 24, 8); c.fill();
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 6; c.beginPath(); c.moveTo(60, 116); c.lineTo(30, 80); c.stroke();
    // feuille
    c.fillStyle = '#fffdf6'; c.beginPath(); c.moveTo(170, 112); c.lineTo(180, 30); c.lineTo(332, 30); c.lineTo(342, 112); c.fill(); ol(c, 1.5, '#cfc6b4');
    if (!b) { c.fillStyle = '#2b2b30'; c.font = '700 11px Courier New, monospace'; c.textAlign = 'left'; c.fillText('Chère Simone,', 192, 52); c.fillText('le port est en fête...', 192, 68); }
    // corps
    c.fillStyle = body(150, 420); c.beginPath(); c.moveTo(90, 420); c.lineTo(110, 160); c.lineTo(402, 160); c.lineTo(422, 420); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#c9a246'; c.fillRect(150, 176, 212, 4);
    hl(c, 160, 210, 50, 8, .25);
    // corbeille de barres à caractères
    c.fillStyle = '#111'; c.beginPath(); c.ellipse(256, 210, 90, 34, 0, Math.PI, 0); c.fill();
    c.strokeStyle = '#8a949c'; c.lineWidth = 2; for (let i = 0; i < 18; i++) { const a = Math.PI + (i + .5) / 18 * Math.PI; c.beginPath(); c.moveTo(256 + Math.cos(a) * 30, 210 + Math.sin(a) * 10); c.lineTo(256 + Math.cos(a) * 84, 210 + Math.sin(a) * 30); c.stroke(); }
    // clavier
    const rows = [11, 11, 10, 9];
    rows.forEach((n, r) => { for (let i = 0; i < n; i++) { const kx = 256 + (i - (n - 1) / 2) * 27 + r * 4, ky = 262 + r * 30; c.fillStyle = met(c, 0, 0, 512, 0, CHROME); circle(c, kx, ky, 12); c.fillStyle = '#1d1d22'; circle(c, kx, ky, 10); if (!b) { c.fillStyle = '#f3efe6'; c.font = '800 10px Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AZERTYUIOPQSDFGHJKLMWXCVBN'[(r * 9 + i) % 26], kx, ky + 1); } } });
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.beginPath(); c.roundRect(176, 384, 160, 16, 8); c.fill();
    if (!b) { c.fillStyle = '#c9a246'; c.font = 'italic 700 18px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Olympe', 256, 152); }
  }
  function microphone(c, b) {
    // pied
    c.fillStyle = met(c, 0, 440, 0, 480, CHROME); c.beginPath(); c.ellipse(256, 460, 110, 22, 0, 0, 7); c.fill(); ol(c, 2);
    c.strokeStyle = met(c, 240, 0, 272, 0, CHROME); c.lineWidth = 16; c.beginPath(); c.moveTo(256, 450); c.lineTo(256, 330); c.stroke();
    // étrier
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 12; c.beginPath(); c.arc(256, 210, 118, .4, Math.PI - .4); c.stroke();
    c.fillStyle = '#2b2b30'; circle(c, 148, 258, 12); circle(c, 364, 258, 12);
    // capsule : grille ovale à lamelles
    const cap = met(c, 160, 0, 352, 0, ['#8a949c', '#ffffff', '#c9d0d6', '#6d7880', '#e6ebee']);
    c.fillStyle = cap; c.beginPath(); c.ellipse(256, 200, 96, 140, 0, 0, 7); c.fill(); ol(c, 4);
    c.save(); c.beginPath(); c.ellipse(256, 200, 80, 124, 0, 0, 7); c.clip();
    c.fillStyle = '#3a3a40'; c.fillRect(150, 60, 212, 280);
    for (let y = 72; y < 330; y += 12) { c.fillStyle = met(c, 0, y, 0, y + 8, CHROME); c.fillRect(150, y, 212, 7); }
    c.restore();
    c.fillStyle = met(c, 0, 190, 0, 212, BRASS); c.fillRect(158, 192, 196, 18);
    if (!b) { c.fillStyle = '#5a3a10'; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('RADIO PORT-MARIN', 256, 202); }
    hl(c, 214, 130, 14, 50, .45, .2);
  }
  const COOL_OBJECTS = [
    { id: 'phone', name: 'Téléphone à cadran', era: 'Téléphone de la poste, 1955', draw: phone, back: phoneBack, price: 90, tier: 1, layers: { dust: .9, grease: .5, chips: .5 }, chip: '#e8e0d0', find: 'Un numéro griffonné sous le socle : 27, Port-Marin', story: 'Le seul téléphone du village pendant dix ans, au bureau de poste. On venait de loin pour appeler les marins en mer par radio.' },
    { id: 'typewriter', name: 'Machine à écrire', era: 'Machine de journaliste, 1952', draw: typewriter, back: mirrorBack(typewriter, ['OLYMPE', 'PARIS']), price: 130, tier: 2, layers: { dust: 1, grease: .6, rust: .5 }, chip: '#9aa3ab', find: 'Une lettre jamais envoyée, encore dans le rouleau', story: 'La machine de Simone, la photographe du journal. Elle tapait ses articles la nuit, fenêtre ouverte sur le port.' },
    { id: 'microphone', name: 'Micro de radio', era: 'Micro de Radio Port-Marin, 1949', draw: microphone, back: mirrorBack(microphone, ['RADIO', 'PORT-MARIN']), price: 150, tier: 2, layers: { tarnish: .9, dust: .8 }, chip: '#8a949c', find: 'Une carte de programme : « Le bal du samedi en direct »', story: 'Le micro de la petite radio locale. Chaque samedi soir, il retransmettait le bal de l\'hôtel de la Plage dans toutes les cuisines du village.' },
    { id: 'guitar', name: 'Guitare électrique', era: 'Guitare « Série 59 », 1959', draw: guitar, back: guitarBack, price: 220, tier: 3, layers: { dust: .9, chips: .7, tarnish: .6 }, chip: '#e8c890', find: 'Un médiator gravé « Les Mouettes »', story: 'La guitare du groupe Les Mouettes, qui a fait danser tout le port l\'été 1963. Le guitariste est devenu pêcheur, mais ne l\'a jamais vendue.' },
    { id: 'scooter', name: 'Scooter Marina', era: 'Scooter de livraison, 1961', draw: scooter, back: mirrorBack(scooter, ['MARINA', '125 CM³']), price: 340, tier: 3, layers: { dirt: 1, rust: .8, chips: .7, grease: .5 }, chip: '#9aa3ab', find: 'Les clés, avec un porte-clés de la boulangerie', story: 'Le scooter du livreur de la boulangerie Kervella. Il faisait le tour du village à 6 h, et on l\'entendait arriver de loin.' },
    { id: 'jukebox', name: 'Juke-box', era: 'Juke-box du café du port, 1956', draw: jukebox, back: jukeboxBack, price: 480, tier: 3, layers: { dust: 1, grease: .7, tarnish: .7, chips: .5 }, chip: '#d9b48a', find: 'Un 45 tours rare coincé dans le mécanisme', story: 'Le juke-box du Café du Port. Pour une pièce, il jouait trois chansons, et Marcel le débranchait toujours à minuit pile.' },
  ];
  // ---------- objets ajoutés (v8) ----------
  const WOOD = ['#c98a50', '#8a5428', '#5a3416', '#a8683a'];
  function tin(c, b) {
    // corps de la boîte
    c.fillStyle = met(c, 100, 0, 412, 0, ['#7a1810', '#d8402c', '#ff8a6a', '#c8301e', '#6a120a']); c.beginPath(); c.moveTo(100, 250); c.lineTo(100, 400); c.ellipse(256, 400, 156, 52, 0, Math.PI, 0, true); c.lineTo(412, 250); c.closePath(); c.fill(); ol(c);
    c.fillStyle = met(c, 100, 0, 412, 0, BRASS); c.fillRect(100, 372, 312, 12); c.beginPath(); c.ellipse(256, 384, 156, 52, 0, 0, Math.PI); c.lineTo(100, 384); c.fill();
    c.fillStyle = '#fff3d6'; for (let i = 0; i < 9; i++) { const a = Math.PI * (.12 + i * .095), x = 256 - Math.cos(a) * 150, y = 318 + Math.sin(a) * 30; c.beginPath(); c.moveTo(x - 14, y + 8); c.lineTo(x + 14, y + 8); c.lineTo(x + 8, y + 18); c.lineTo(x - 8, y + 18); c.fill(); c.fillRect(x - 1, y - 18, 2, 26); c.beginPath(); c.moveTo(x + 1, y - 18); c.lineTo(x + 12, y + 2); c.lineTo(x + 1, y + 2); c.fill(); }
    // couvercle
    c.fillStyle = met(c, 100, 0, 412, 0, BRASS); c.beginPath(); c.ellipse(256, 252, 162, 56, 0, 0, 7); c.fill(); ol(c);
    c.fillStyle = met(c, 0, 196, 0, 300, ['#3a78b8', '#1f4a80']); c.beginPath(); c.ellipse(256, 244, 146, 46, 0, 0, 7); c.fill();
    // phare peint sur le couvercle
    c.fillStyle = '#f6efdd'; c.beginPath(); c.moveTo(240, 268); c.lineTo(272, 268); c.lineTo(266, 214); c.lineTo(246, 214); c.fill();
    c.fillStyle = '#d8402c'; c.fillRect(244, 232, 24, 8); c.fillRect(246, 250, 21, 8); c.fillStyle = '#ffd27a'; c.fillRect(248, 204, 16, 10); c.fillStyle = '#2b3a34'; c.beginPath(); c.moveTo(244, 204); c.lineTo(268, 204); c.lineTo(256, 194); c.fill();
    c.strokeStyle = 'rgba(255,230,150,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(266, 208); c.lineTo(330, 196); c.moveTo(246, 208); c.lineTo(182, 196); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(150 + i * 60, 272); c.quadraticCurveTo(165 + i * 60, 264, 180 + i * 60, 272); c.stroke(); }
    if (!b) { c.fillStyle = '#ffe9a8'; c.font = '800 15px Fraunces, serif'; c.textAlign = 'center'; c.fillText('BISCUITS DE PORT-MARIN', 256, 352); }
    hl(c, 170, 230, 40, 10, .35, -.2);
  }
  function wheel(c, b) {
    c.save(); c.translate(256, 256);
    for (let i = 0; i < 8; i++) {
      c.save(); c.rotate(i * Math.PI / 4);
      c.fillStyle = met(c, -12, 0, 12, 0, WOOD); c.beginPath(); c.roundRect(-9, -232, 18, 190, 6); c.fill(); ol(c, 2);
      c.beginPath(); c.moveTo(-12, -236); c.quadraticCurveTo(-20, -214, -12, -196); c.lineTo(12, -196); c.quadraticCurveTo(20, -214, 12, -236); c.quadraticCurveTo(0, -246, -12, -236); c.fill(); ol(c, 2);
      c.fillStyle = met(c, -12, 0, 12, 0, BRASS); c.fillRect(-11, -194, 22, 8);
      c.restore();
    }
    c.lineWidth = 34; c.strokeStyle = met(c, -170, -170, 170, 170, WOOD); c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke();
    c.lineWidth = 3; c.strokeStyle = 'rgba(30,20,10,.55)'; c.beginPath(); c.arc(0, 0, 167, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 133, 0, 7); c.stroke();
    c.lineWidth = 8; c.strokeStyle = met(c, -150, -150, 150, 150, BRASS); c.beginPath(); c.arc(0, 0, 150, 0, 7); c.stroke();
    c.fillStyle = met(c, -60, -60, 60, 60, BRASS); circle(c, 0, 0, 52); c.beginPath(); c.arc(0, 0, 52, 0, 7); ol(c);
    c.fillStyle = met(c, -40, -40, 40, 40, WOOD); circle(c, 0, 0, 32); c.fillStyle = met(c, -14, -14, 14, 14, BRASS); circle(c, 0, 0, 12);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 150, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
    c.restore();
  }
  function fresnel(c, b) {
    // socle
    c.fillStyle = met(c, 140, 0, 372, 0, BRASS); c.beginPath(); c.moveTo(150, 470); c.lineTo(362, 470); c.lineTo(340, 420); c.lineTo(172, 420); c.closePath(); c.fill(); ol(c);
    c.fillStyle = '#5a3a10'; c.fillRect(146, 466, 220, 10);
    // verre : anneaux de prismes
    const gx = 156, gw = 200, gy = 110, gh = 310;
    c.fillStyle = met(c, gx, 0, gx + gw, 0, ['#8ab8c0', '#e8fbff', '#a8d8e0', '#ffffff', '#7aa8b0']); c.beginPath(); c.roundRect(gx, gy, gw, gh, 30); c.fill(); ol(c);
    for (let i = 0; i < 11; i++) { const y = gy + 16 + i * 27; c.fillStyle = i % 2 ? 'rgba(255,255,255,.45)' : 'rgba(60,110,120,.25)'; c.beginPath(); c.roundRect(gx + 6, y, gw - 12, 12, 6); c.fill(); }
    // lentille centrale
    const lg2 = c.createRadialGradient(256, 265, 4, 256, 265, 62); lg2.addColorStop(0, '#fff8d8'); lg2.addColorStop(.35, '#ffd27a'); lg2.addColorStop(1, 'rgba(255,190,90,.25)');
    c.fillStyle = lg2; circle(c, 256, 265, 62);
    c.strokeStyle = 'rgba(180,120,40,.6)'; c.lineWidth = 2; for (const r of [20, 36, 50, 62]) { c.beginPath(); c.arc(256, 265, r, 0, 7); c.stroke(); }
    // montants en laiton
    c.fillStyle = met(c, 0, 0, 512, 0, BRASS); for (const x of [gx - 4, gx + gw - 10, 251]) c.fillRect(x, gy, 14, gh);
    c.fillRect(gx - 8, gy + gh - 8, gw + 16, 16); c.fillRect(gx - 8, gy - 6, gw + 16, 16);
    // chapeau
    c.fillStyle = met(c, 160, 0, 352, 0, BRASS); c.beginPath(); c.moveTo(150, 104); c.quadraticCurveTo(256, 20, 362, 104); c.closePath(); c.fill(); ol(c);
    c.fillStyle = met(c, 236, 0, 276, 0, BRASS); circle(c, 256, 44, 16); c.fillRect(252, 22, 8, 14);
    hl(c, 190, 200, 10, 70, .45);
  }
  function sewing(c, b) {
    // plateau en bois
    c.fillStyle = met(c, 0, 380, 0, 440, WOOD); c.beginPath(); c.roundRect(60, 384, 392, 50, 8); c.fill(); ol(c);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(66, 388, 380, 6);
    // bâti noir
    const blk = met(c, 0, 150, 0, 390, ['#3a3a42', '#141418', '#26262c']);
    c.fillStyle = blk; c.beginPath(); c.moveTo(330, 388); c.lineTo(330, 200); c.quadraticCurveTo(330, 150, 290, 150); c.lineTo(150, 150); c.quadraticCurveTo(108, 150, 108, 190); c.lineTo(108, 320); c.lineTo(168, 320); c.lineTo(168, 214); c.lineTo(300, 214); c.lineTo(300, 300); c.quadraticCurveTo(300, 388, 260, 388); c.closePath(); c.fill(); ol(c);
    c.fillStyle = blk; c.beginPath(); c.roundRect(96, 356, 300, 32, 6); c.fill(); ol(c);
    // décors dorés
    c.strokeStyle = '#e0b54a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(180, 172); c.bezierCurveTo(200, 160, 220, 190, 240, 172); c.bezierCurveTo(260, 156, 280, 190, 300, 172); c.stroke();
    c.beginPath(); c.moveTo(312, 240); c.bezierCurveTo(300, 260, 324, 280, 312, 300); c.stroke();
    for (const [x, y] of [[190, 196], [230, 196], [270, 196]]) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.stroke(); }
    if (!b) { c.fillStyle = '#e0b54a'; c.font = 'italic 800 20px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Mouette', 240, 202); }
    // tête, barre d'aiguille, pied presseur
    c.fillStyle = met(c, 108, 0, 168, 0, CHROME); c.fillRect(110, 300, 56, 14);
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.fillRect(132, 314, 8, 40); c.fillRect(124, 350, 24, 6); c.fillStyle = '#c8ced4'; c.fillRect(135, 354, 2, 10);
    // volant
    c.fillStyle = met(c, 340, 180, 420, 260, CHROME); circle(c, 370, 220, 48); c.beginPath(); c.arc(370, 220, 48, 0, 7); ol(c);
    c.fillStyle = '#26262c'; circle(c, 370, 220, 34); c.fillStyle = met(c, 340, 180, 420, 260, CHROME); circle(c, 370, 220, 10);
    c.strokeStyle = met(c, 340, 180, 420, 260, CHROME); c.lineWidth = 6; for (let i = 0; i < 5; i++) { const a = i * 1.256; c.beginPath(); c.moveTo(370, 220); c.lineTo(370 + Math.cos(a) * 32, 220 + Math.sin(a) * 32); c.stroke(); }
    // bobine de fil
    c.fillStyle = '#6a4220'; c.fillRect(244, 120, 28, 6); c.fillRect(244, 140, 28, 6); c.fillStyle = '#c33b2e'; c.fillRect(248, 126, 20, 14); c.fillStyle = '#2b2b30'; c.fillRect(254, 146, 8, 6);
    hl(c, 220, 160, 60, 5, .25);
  }
  function accordion(c, b) {
    // soufflet
    for (let i = 0; i < 9; i++) { const x = 196 + i * 13; c.fillStyle = i % 2 ? '#1d1d22' : '#f2ece0'; c.beginPath(); c.moveTo(x, 150); c.lineTo(x + 13, 142); c.lineTo(x + 13, 410); c.lineTo(x, 402); c.closePath(); c.fill(); }
    c.strokeStyle = '#c33b2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(196, 150); c.lineTo(313, 142); c.moveTo(196, 402); c.lineTo(313, 410); c.stroke();
    // caisse gauche (boutons)
    const red = (x0, x1) => met(c, x0, 0, x1, 0, ['#7a1008', '#e04a36', '#ff9a7a', '#c8301e', '#6a0c06']);
    c.fillStyle = red(80, 200); c.beginPath(); c.roundRect(84, 130, 116, 296, 16); c.fill(); ol(c);
    c.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(110 + (i * 37) % 70, 170 + i * 42, 16, 5, .6, 0, 7); c.fill(); }
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.beginPath(); c.roundRect(98, 170, 88, 200, 10); c.fill();
    c.fillStyle = '#f6efdd'; for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) circle(c, 112 + k * 20 + (r % 2) * 8, 186 + r * 23, 6.5);
    // caisse droite (clavier)
    c.fillStyle = red(312, 432); c.beginPath(); c.roundRect(312, 130, 116, 296, 16); c.fill(); ol(c);
    c.fillStyle = '#fffdf6'; c.beginPath(); c.roundRect(388, 140, 36, 276, 6); c.fill(); ol(c, 2);
    c.strokeStyle = '#c8c0b0'; c.lineWidth = 1.5; for (let y = 156; y < 412; y += 16) { c.beginPath(); c.moveTo(388, y); c.lineTo(424, y); c.stroke(); }
    c.fillStyle = '#1d1d22'; for (let y = 150, k = 0; y < 404; y += 16, k++) if (k % 7 !== 2 && k % 7 !== 6) c.fillRect(388, y + 10, 20, 9);
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); c.beginPath(); c.roundRect(326, 170, 52, 220, 8); c.fill();
    c.fillStyle = '#26262c'; for (let y = 184; y < 380; y += 14) c.fillRect(334, y, 36, 5);
    if (!b) { c.fillStyle = '#ffe9a8'; c.font = 'italic 800 18px Fraunces, serif'; c.textAlign = 'center'; c.save(); c.translate(142, 404); c.fillText('Le Bihan', 0, 0); c.restore(); }
    // sangles
    c.strokeStyle = '#6a3a1a'; c.lineWidth = 8; c.beginPath(); c.moveTo(110, 130); c.quadraticCurveTo(142, 90, 174, 130); c.stroke(); c.beginPath(); c.moveTo(338, 130); c.quadraticCurveTo(370, 90, 402, 130); c.stroke();
    hl(c, 120, 150, 20, 6, .4); hl(c, 350, 150, 20, 6, .4);
  }
  function tv(c, b) {
    // pieds
    c.fillStyle = met(c, 0, 0, 512, 0, WOOD); for (const [x, d] of [[126, -14], [386, 14]]) { c.beginPath(); c.moveTo(x - 8, 396); c.lineTo(x + 8, 396); c.lineTo(x + 8 + d, 470); c.lineTo(x + d, 470); c.closePath(); c.fill(); ol(c, 2); }
    // antenne
    c.strokeStyle = met(c, 180, 0, 330, 0, CHROME); c.lineWidth = 5; c.beginPath(); c.moveTo(256, 126); c.lineTo(180, 30); c.moveTo(256, 126); c.lineTo(336, 40); c.stroke();
    c.fillStyle = '#26262c'; c.beginPath(); c.ellipse(256, 126, 30, 12, 0, Math.PI, 0); c.fill(); circle(c, 180, 30, 6); circle(c, 336, 40, 6);
    // caisse
    c.fillStyle = met(c, 0, 120, 0, 400, ['#c98a50', '#8a5428', '#6a3c1a']); c.beginPath(); c.roundRect(82, 124, 348, 276, 24); c.fill(); ol(c);
    c.strokeStyle = 'rgba(60,30,10,.25)'; c.lineWidth = 2; for (let y = 140; y < 392; y += 12) { c.beginPath(); c.moveTo(96, y); c.bezierCurveTo(200, y + 4, 300, y - 4, 416, y); c.stroke(); }
    // écran
    c.fillStyle = '#1d1d22'; c.beginPath(); c.roundRect(104, 146, 236, 232, 30); c.fill();
    const sg = c.createRadialGradient(212, 252, 10, 222, 262, 140); sg.addColorStop(0, '#9ab8b0'); sg.addColorStop(.7, '#4a6a64'); sg.addColorStop(1, '#22322f');
    c.fillStyle = sg; c.beginPath(); c.roundRect(118, 160, 208, 204, 36); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(178, 200, 44, 22, -.4, 0, 7); c.fill();
    if (!b) { c.fillStyle = 'rgba(230,255,245,.55)'; c.font = '800 22px Fraunces, serif'; c.textAlign = 'center'; c.fillText('ORTF', 222, 270); }
    // panneau de commandes
    c.fillStyle = '#e8dcc2'; c.beginPath(); c.roundRect(352, 146, 62, 232, 10); c.fill(); ol(c, 2);
    for (const y of [186, 250]) { c.fillStyle = met(c, 360, y - 20, 404, y + 20, ['#4a4a52', '#1d1d22']); circle(c, 383, y, 20); c.fillStyle = '#e0b54a'; c.fillRect(381, y - 18, 4, 10); }
    c.fillStyle = '#8a7a60'; for (let y = 290; y < 366; y += 9) c.fillRect(362, y, 42, 4);
    c.fillStyle = met(c, 0, 0, 512, 0, BRASS); c.fillRect(140, 384, 160, 8);
  }
  function tvBack(c) {
    c.fillStyle = met(c, 0, 0, 512, 0, WOOD); for (const [x, d] of [[126, -14], [386, 14]]) { c.beginPath(); c.moveTo(x - 8, 396); c.lineTo(x + 8, 396); c.lineTo(x + 8 + d, 470); c.lineTo(x + d, 470); c.closePath(); c.fill(); }
    c.fillStyle = met(c, 0, 120, 0, 400, ['#8a5428', '#5a3416']); c.beginPath(); c.roundRect(82, 124, 348, 276, 24); c.fill(); ol(c);
    c.fillStyle = '#3a2412'; c.beginPath(); c.roundRect(112, 150, 288, 224, 10); c.fill();
    c.fillStyle = '#1d140a'; for (let y = 168; y < 360; y += 16) for (let x = 130; x < 384; x += 42) c.fillRect(x, y, 30, 6);
    c.fillStyle = '#f3e6c8'; c.fillRect(196, 330, 120, 34); c.fillStyle = '#3a2412'; c.font = '800 12px Nunito'; c.textAlign = 'center'; c.fillText('TÉLÉ-MARINE 819 L', 256, 344); c.fillText('220 V · 1961', 256, 358);
  }
  const GRAND_OBJECTS = [
    { id: 'tin', name: 'Boîte à biscuits', era: 'Biscuiterie du port, 1936', draw: tin, back: mirrorBack(tin, ['BISCUITERIE', 'PORT-MARIN']), price: 25, tier: 0, layers: { dust: .9, rust: .7, chips: .5 }, chip: '#9aa3ab', find: 'Des boutons de nacre et une bague en laiton', story: 'Comme dans toutes les maisons du village, la boîte à biscuits vide est devenue la boîte à couture de Mamie Odette.' },
    { id: 'wheel', name: 'Barre de bateau', era: 'Chalutier « Marie-Jeanne », 1928', draw: wheel, back: mirrorBack(wheel, ['CHANTIER', 'KERVELLA']), price: 75, tier: 1, layers: { dirt: 1, grease: .5, tarnish: .7 }, chip: '#8a5428', find: 'Une encoche gravée à chaque tempête traversée : 41', story: 'La barre du Marie-Jeanne, le chalutier du port. Le patron Le Floc\'h y gravait une encoche après chaque tempête.' },
    { id: 'sewing', name: 'Machine à coudre', era: 'Machine « Mouette », 1924', draw: sewing, back: mirrorBack(sewing, ['MOUETTE', 'N° 24 117']), price: 170, tier: 2, layers: { dust: 1, grease: .7, rust: .5 }, chip: '#3a3a42', find: 'Un patron de robe de mariée, plié en huit', story: 'La machine de Mlle Le Bihan, couturière. Elle a cousu presque toutes les robes de mariée du village pendant quarante ans.' },
    { id: 'accordion', name: 'Accordéon', era: 'Accordéon du bal, 1950', draw: accordion, back: mirrorBack(accordion, ['MUSETTE', 'PORT-MARIN']), price: 160, tier: 2, layers: { dust: .9, chips: .6, tarnish: .6 }, chip: '#c8301e', find: 'Une liste de chansons écrite au crayon', story: 'Avant le juke-box, il y avait Jo Le Bihan et son accordéon. Il jouait sur le quai le soir du retour des bateaux.' },
    { id: 'tv', name: 'Téléviseur', era: 'Le premier poste du village, 1961', draw: tv, back: tvBack, price: 240, tier: 3, layers: { dust: 1, grease: .6, chips: .6 }, chip: '#c98a50', find: 'Le programme TV du 21 juillet 1969', story: 'Le premier téléviseur de Port-Marin, au Café du Port. Tout le village s\'y est entassé pour voir les premiers pas sur la Lune.' },
    { id: 'fresnel', name: 'Lentille de phare', era: 'Phare de la Pointe, 1898', draw: fresnel, back: mirrorBack(fresnel, ['PHARES', 'ET BALISES']), price: 520, tier: 3, layers: { dust: 1, tarnish: 1, grease: .5 }, chip: '#d9a740', find: 'Le carnet du gardien : 11 000 nuits sans panne', story: 'La lentille du phare de la Pointe, démontée quand le phare a été automatisé. Le gardien Yann l\'avait polie chaque matin pendant trente ans.' },
  ];
  // ---------- objets ajoutés (v9) ----------
  const ZINC = ['#f2f5f6', '#b9c2c6', '#8a9499', '#d4dadd', '#9aa4a8'];
  function wateringCan(c, b) {
    const z = (x0, x1) => met(c, x0, 0, x1, 0, ZINC);
    // bec long et pomme d'arrosoir
    c.fillStyle = z(60, 200); c.beginPath(); c.moveTo(160, 330); c.lineTo(78, 178); c.lineTo(96, 170); c.lineTo(186, 300); c.closePath(); c.fill(); c.strokeStyle = 'rgba(50,58,62,.6)'; c.lineWidth = 2; c.stroke();
    c.save(); c.translate(80, 168); c.rotate(-.55); c.fillStyle = z(-30, 30); c.beginPath(); c.ellipse(0, 0, 32, 14, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#7a8488'; c.beginPath(); c.ellipse(0, -2, 26, 9, 0, 0, 7); c.fill(); c.fillStyle = '#3a4246'; for (let i = 0; i < 14; i++) circle(c, Math.cos(i * 2.4) * (6 + i % 3 * 6), -2 + Math.sin(i * 2.4) * (2 + i % 3 * 2), 1.4); c.restore();
    // anse supérieure
    c.strokeStyle = z(180, 420); c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(196, 196); c.bezierCurveTo(220, 110, 380, 110, 404, 196); c.stroke(); c.strokeStyle = 'rgba(50,58,62,.4)'; c.lineWidth = 2; c.stroke();
    // corps ovale
    c.fillStyle = z(170, 420); c.beginPath(); c.moveTo(170, 200); c.lineTo(420, 200); c.lineTo(424, 420); c.quadraticCurveTo(296, 440, 166, 420); c.closePath(); c.fill(); c.strokeStyle = 'rgba(50,58,62,.6)'; c.lineWidth = 2; c.stroke();
    // cerclages rivetés
    for (const y of [214, 300, 404]) { c.fillStyle = z(170, 424); c.beginPath(); c.roundRect(164, y - 7, 262, 14, 5); c.fill(); c.strokeStyle = 'rgba(50,58,62,.5)'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#6a7478'; for (let x = 180; x < 420; x += 26) circle(c, x, y, 2.5); }
    // ouverture
    c.fillStyle = '#4a5458'; c.beginPath(); c.ellipse(296, 200, 126, 12, 0, 0, 7); c.fill(); c.fillStyle = '#2a3236'; c.beginPath(); c.ellipse(296, 202, 110, 8, 0, 0, 7); c.fill();
    // anse arrière
    c.strokeStyle = z(400, 470); c.lineWidth = 14; c.beginPath(); c.moveTo(422, 240); c.bezierCurveTo(476, 250, 476, 360, 422, 372); c.stroke();
    // marque estampée
    if (!b) { c.fillStyle = 'rgba(60,70,74,.6)'; c.beginPath(); c.ellipse(296, 352, 54, 22, 0, 0, 7); c.fill(); c.fillStyle = '#d4dadd'; c.font = '800 13px Nunito'; c.textAlign = 'center'; c.fillText('ZINGUERIE', 296, 350); c.font = '700 11px Nunito'; c.fillText('PORT-MARIN', 296, 364); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(196, 226, 18, 170);
  }
  function deskLamp(c, b) {
    // socle en laiton
    c.fillStyle = met(c, 130, 0, 382, 0, BRASS); c.beginPath(); c.ellipse(256, 440, 130, 26, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(80,50,10,.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = met(c, 140, 0, 372, 0, BRASS); c.beginPath(); c.moveTo(130, 440); c.lineTo(150, 410); c.quadraticCurveTo(256, 396, 362, 410); c.lineTo(382, 440); c.quadraticCurveTo(256, 470, 130, 440); c.fill(); c.stroke();
    // tirette
    c.strokeStyle = met(c, 0, 0, 512, 0, BRASS); c.lineWidth = 3; c.beginPath(); c.moveTo(340, 250); c.lineTo(340, 320); c.stroke(); c.fillStyle = met(c, 330, 0, 350, 0, BRASS); c.beginPath(); c.ellipse(340, 326, 7, 10, 0, 0, 7); c.fill();
    // tige ouvragée
    c.fillStyle = met(c, 244, 0, 268, 0, BRASS); c.fillRect(246, 250, 20, 160);
    for (const y of [280, 330, 380]) { c.fillStyle = met(c, 230, 0, 282, 0, BRASS); c.beginPath(); c.ellipse(256, y, 22, 9, 0, 0, 7); c.fill(); c.stroke(); }
    // abat-jour en verre vert opalin
    const gs = c.createLinearGradient(0, 150, 0, 260); gs.addColorStop(0, '#5ac08a'); gs.addColorStop(.5, '#1f7a4c'); gs.addColorStop(1, '#0e4a2c');
    c.fillStyle = gs; c.beginPath(); c.moveTo(110, 252); c.quadraticCurveTo(116, 160, 200, 148); c.lineTo(312, 148); c.quadraticCurveTo(396, 160, 402, 252); c.closePath(); c.fill(); c.strokeStyle = 'rgba(10,40,20,.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#fff6c8'; c.beginPath(); c.ellipse(256, 252, 146, 14, 0, 0, Math.PI); c.fill();
    const glow = c.createRadialGradient(256, 262, 4, 256, 262, 140); glow.addColorStop(0, 'rgba(255,240,180,.9)'); glow.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = glow; c.beginPath(); c.ellipse(256, 256, 146, 20, 0, 0, Math.PI); c.fill();
    c.fillStyle = met(c, 110, 0, 402, 0, BRASS); c.fillRect(106, 246, 300, 8); c.fillRect(196, 142, 120, 8);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(140, 236); c.quadraticCurveTo(146, 182, 196, 166); c.lineTo(204, 172); c.quadraticCurveTo(164, 190, 158, 236); c.fill();
    if (!b) { c.fillStyle = 'rgba(255,240,200,.35)'; c.font = 'italic 700 15px Fraunces, serif'; c.textAlign = 'center'; c.fillText('Notaire Morel', 256, 200); }
  }
  function locomotive(c, b) {
    const blk = (y0, y1) => met(c, 0, y0, 0, y1, ['#4a4a52', '#1d1d22', '#2e2e34']);
    const grn = (y0, y1) => met(c, 0, y0, 0, y1, ['#7ad0a0', '#2f8f5b', '#1a5a38']);
    // châssis
    c.fillStyle = '#c33b2e'; c.fillRect(56, 330, 400, 22); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(56, 346, 400, 6);
    // chaudière
    c.fillStyle = grn(220, 330); c.beginPath(); c.roundRect(60, 220, 260, 112, [50, 10, 10, 50]); c.fill(); c.strokeStyle = 'rgba(10,30,20,.6)'; c.lineWidth = 2; c.stroke();
    for (const x of [120, 190, 260]) { c.fillStyle = met(c, 0, 220, 0, 332, BRASS); c.fillRect(x, 220, 10, 112); }
    // façade de chaudière
    c.fillStyle = blk(220, 332); c.beginPath(); c.ellipse(64, 276, 22, 56, 0, 0, 7); c.fill(); c.fillStyle = met(c, 0, 0, 512, 0, BRASS); circle(c, 60, 276, 10);
    // cheminée, dôme, sifflet
    c.fillStyle = blk(140, 220); c.beginPath(); c.moveTo(96, 222); c.lineTo(102, 160); c.lineTo(86, 146); c.lineTo(150, 146); c.lineTo(134, 160); c.lineTo(140, 222); c.closePath(); c.fill();
    c.fillStyle = met(c, 180, 0, 240, 0, BRASS); c.beginPath(); c.moveTo(184, 222); c.quadraticCurveTo(184, 180, 210, 178); c.quadraticCurveTo(236, 180, 236, 222); c.fill();
    c.fillStyle = met(c, 270, 0, 290, 0, BRASS); c.fillRect(274, 196, 10, 26); circle(c, 279, 194, 7);
    // cabine
    c.fillStyle = grn(170, 332); c.beginPath(); c.roundRect(310, 180, 140, 152, 6); c.fill(); c.stroke();
    c.fillStyle = '#c33b2e'; c.beginPath(); c.roundRect(300, 164, 160, 20, 6); c.fill(); c.stroke();
    c.fillStyle = met(c, 0, 200, 0, 260, ['#ffe9a8', '#e0b54a']); c.beginPath(); c.roundRect(330, 204, 46, 52, 6); c.fill(); c.beginPath(); c.roundRect(390, 204, 46, 52, 6); c.fill();
    c.fillStyle = 'rgba(10,30,20,.6)'; c.fillRect(330, 228, 46, 3); c.fillRect(390, 228, 46, 3);
    if (!b) { c.fillStyle = '#ffe9a8'; c.font = '800 24px Fraunces, serif'; c.textAlign = 'center'; c.fillText('231', 380, 300); }
    // roues motrices et bielle
    for (const [x, r] of [[110, 30], [200, 44], [300, 44], [410, 30]]) {
      c.fillStyle = '#1d1d22'; circle(c, x, 380, r); c.fillStyle = '#c33b2e'; circle(c, x, 380, r - 6);
      c.strokeStyle = '#1d1d22'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.beginPath(); c.moveTo(x, 380); c.lineTo(x + Math.cos(a) * (r - 6), 380 + Math.sin(a) * (r - 6)); c.stroke(); }
      c.fillStyle = met(c, x - 8, 372, x + 8, 388, CHROME); circle(c, x, 380, 8);
    }
    c.strokeStyle = met(c, 0, 0, 512, 0, CHROME); c.lineWidth = 10; c.beginPath(); c.moveTo(200, 396); c.lineTo(300, 396); c.stroke(); c.fillStyle = '#5c666e'; circle(c, 200, 396, 5); circle(c, 300, 396, 5);
    // chasse-pierres
    c.fillStyle = blk(330, 400); c.beginPath(); c.moveTo(56, 340); c.lineTo(20, 400); c.lineTo(80, 400); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(80, 232, 220, 8);
  }
  function foghorn(c, b) {
    // pavillon conique en laiton
    c.fillStyle = met(c, 0, 120, 0, 400, ['#fff1b8', '#e0b54a', '#a8781e', '#6a4410', '#c99a3a']);
    c.beginPath(); c.moveTo(250, 236); c.lineTo(440, 110); c.quadraticCurveTo(480, 256, 440, 402); c.lineTo(250, 276); c.closePath(); c.fill(); c.strokeStyle = 'rgba(80,50,10,.6)'; c.lineWidth = 2; c.stroke();
    c.fillStyle = met(c, 420, 0, 470, 0, ['#8a5c18', '#3a2408']); c.beginPath(); c.ellipse(442, 256, 30, 146, 0, 0, 7); c.fill();
    c.strokeStyle = met(c, 0, 100, 0, 410, BRASS); c.lineWidth = 8; c.beginPath(); c.ellipse(442, 256, 30, 146, 0, 0, 7); c.stroke();
    c.fillStyle = '#1a1006'; c.beginPath(); c.ellipse(446, 256, 18, 120, 0, 0, 7); c.fill();
    // soufflet en cuir
    for (let i = 0; i < 7; i++) { const x = 90 + i * 18; c.fillStyle = i % 2 ? '#5a3416' : '#8a5428'; c.beginPath(); c.moveTo(x, 200 - i * 2); c.lineTo(x + 18, 196 - i * 2); c.lineTo(x + 18, 316 + i * 2); c.lineTo(x, 312 + i * 2); c.closePath(); c.fill(); }
    c.fillStyle = met(c, 0, 180, 0, 340, ['#c98a50', '#8a5428', '#5a3416']); c.beginPath(); c.roundRect(52, 180, 40, 152, 8); c.fill(); c.strokeStyle = 'rgba(40,20,8,.6)'; c.stroke();
    // poignée
    c.strokeStyle = met(c, 0, 0, 512, 0, BRASS); c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(56, 256); c.lineTo(20, 256); c.stroke(); c.fillStyle = '#3a2214'; c.beginPath(); c.roundRect(4, 232, 20, 48, 8); c.fill();
    // collier et anche
    c.fillStyle = met(c, 0, 220, 0, 292, BRASS); c.beginPath(); c.roundRect(214, 222, 42, 68, 8); c.fill(); c.stroke();
    c.fillStyle = met(c, 0, 0, 512, 0, CHROME); for (const y of [230, 282]) circle(c, 235, y, 4);
    if (!b) { c.fillStyle = 'rgba(80,50,10,.55)'; c.save(); c.translate(350, 256); c.font = '700 15px Fraunces, serif'; c.textAlign = 'center'; c.fillText('PHARES ET BALISES', 0, 6); c.restore(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.moveTo(270, 232); c.lineTo(430, 128); c.lineTo(434, 140); c.lineTo(276, 240); c.fill();
  }
  const MORE_OBJECTS = [
    { id: 'can', name: 'Arrosoir en zinc', era: 'Jardin du presbytère, 1931', draw: wateringCan, back: mirrorBack(wateringCan, ['ZINGUERIE', 'PORT-MARIN']), price: 28, tier: 0, layers: { dirt: 1, rust: .8 }, chip: '#9aa4a8', find: 'Un sachet de graines de capucines', story: 'L\'arrosoir du curé, qui faisait pousser les plus belles capucines du village contre le mur de l\'église.' },
    { id: 'lamp', name: 'Lampe de bureau', era: 'Étude du notaire Morel, 1932', draw: deskLamp, back: mirrorBack(deskLamp, ['LUMINAIRES', 'MOREL']), price: 85, tier: 1, layers: { dust: 1, tarnish: .8, grease: .4 }, chip: '#1f7a4c', find: 'Un testament oublié sous le socle', story: 'Sous cette lampe, le notaire Morel a lu les testaments de tout Port-Marin. Son petit-fils dit qu\'elle n\'a jamais été éteinte un jour de semaine.' },
    { id: 'loco', name: 'Locomotive', era: 'Jouet mécanique, 1951', draw: locomotive, back: mirrorBack(locomotive, ['JOUETS KERVEN', 'N° 231']), price: 120, tier: 2, layers: { dust: .9, rust: .7, chips: .6 }, chip: '#2f8f5b', find: 'Un petit billet « Port-Marin – Paris, aller simple »', story: 'Le cadeau de Noël de Lucien en 1951. Il a fait tourner ce train autour du sapin pendant dix hivers, puis il est devenu vrai conducteur de train.' },
    { id: 'foghorn', name: 'Corne de brume', era: 'Phare de la Pointe, 1912', draw: foghorn, back: mirrorBack(foghorn, ['PHARES', 'ET BALISES']), price: 260, tier: 3, layers: { tarnish: 1, grease: .6, dirt: .6 }, chip: '#a8781e', find: 'Une liste des bateaux sauvés par temps de brume', story: 'Les nuits de brume, le gardien soufflait dans cette corne toutes les trente secondes. Les marins disent qu\'on l\'entendait jusqu\'aux Roches Noires.' },
  ];
  // tier : débloqué selon la réputation du musée
  window.RESTAURO_OBJECTS = [
    { id: 'plaque', find: 'Une photo de mariage glissée derrière la plaque', story: "Marcel tenait le Café du Port. Chaque matin, il accrochait cette plaque avant d'ouvrir. Sa fille l'a gardée quand le café a fermé, en 1979.", name: 'Plaque émaillée', era: 'Café du port, 1952', draw: plaque, back: plaqueBack, price: 20, tier: 0, layers: { dirt: 1, rust: .6, chips: .6 }, chip: '#8f979e' },
    { id: 'car', find: 'Un petit pilote en plomb, coincé sous le siège', story: "Offerte pour les 7 ans de Lucien, d'où le numéro sur la portière. Il l'a fait rouler dans tous les couloirs de l'école du port.", name: 'Voiture en tôle', era: 'Jouet de course, 1958', draw: car, back: mirrorBack(car, ['JOUETS KERVEN', 'PORT-MARIN']), price: 30, tier: 0, layers: { dust: .8, rust: .7, chips: .6 }, chip: '#9aa3ab' },
    { id: 'teapot', find: 'Des initiales gravées : J. & A.', story: 'Un cadeau de mariage pour Jeanne et Antoine. Le thé du dimanche se servait toujours dans cette théière, même pendant la guerre.', name: 'Théière en cuivre', era: 'Atelier de dinanderie, 1930', draw: teapot, back: mirrorBack(teapot, ['DINANDERIE', 'DU PORT']), price: 35, tier: 0, layers: { grease: .8, tarnish: .9 }, chip: '#9c4a22' },
    { id: 'clock', find: 'Un ticket de train Port-Marin, Paris', story: 'Ce réveil a sonné à 4 h 10 tous les jours pendant 30 ans pour René, conducteur du premier train de la journée.', name: 'Réveil à cloches', era: 'Réveil de cheminot, 1949', draw: clock, back: clockBack, price: 50, tier: 1, layers: { dust: .9, rust: .6, tarnish: .5 }, chip: '#9aa3ab' },
    { id: 'robot', find: 'La clé du remontoir, perdue depuis 60 ans', story: "Le robot préféré de Sophie. Elle l'appelait Gaston, et il marchait encore jusqu'au jour où la clé a disparu sous le parquet.", name: 'Robot mécanique', era: 'Jouet à remontoir, 1962', draw: robot, back: robotBack, price: 60, tier: 1, layers: { grease: .8, rust: .8, chips: .6 }, chip: '#a9b1b8' },
    { id: 'lantern', find: 'Une allumette de la Ferme des Grèves', story: "Cette lanterne éclairait l'étable de la Ferme des Grèves les nuits de vêlage. Elle a aussi servi pendant la grande tempête de 1953.", name: 'Lanterne tempête', era: 'Lanterne de ferme, 1921', draw: lantern, back: mirrorBack(lantern, ['LANTERNES', 'MARIN N° 27']), price: 70, tier: 1, layers: { dirt: 1, grease: .7, rust: .7 }, chip: '#8f979e' },
    { id: 'radio', find: 'Un carnet des fréquences de Radio Port-Marin', story: 'Toute la rue venait écouter les matchs dans le salon des Morel. Le bouton du volume porte encore la marque du pouce de grand-père Morel.', name: 'Poste de radio', era: 'Radio de salon, 1938', draw: radio, back: radioBack, price: 110, tier: 2, layers: { dust: 1, chips: .8 }, chip: '#e2c38e' },
    { id: 'camera', find: 'Une pellicule jamais développée', story: "L'appareil de Simone, photographe du journal local. La pellicule retrouvée montre le port en fête le 14 juillet 1956.", name: 'Appareil photo', era: 'Télémètre, 1955', draw: camera, back: cameraBack, price: 140, tier: 2, layers: { dust: .7, tarnish: .7, grease: .6 }, chip: '#8f979e' },
    { id: 'gramophone', find: 'Un disque de valse, 78 tours', story: "Le gramophone du bal du samedi, à l'hôtel de la Plage. On dit que la moitié des couples du village s'y sont rencontrés.", name: 'Gramophone', era: 'Pavillon en laiton, 1910', draw: gramophone, back: mirrorBack(gramophone, ['DUVAL ET FILS', 'PARIS 1910']), price: 200, tier: 3, layers: { dust: 1, tarnish: .9, chips: .5 }, chip: '#e2c38e' },
    { id: 'helmet', find: 'Une plaque gravée : Scaphandrier Le Goff', story: "Yves Le Goff a remonté avec ce casque la cloche de l'ancienne église engloutie. Elle sonne aujourd'hui sur la place du port.", name: 'Casque de scaphandrier', era: 'Marine marchande, 1934', draw: helmet, back: mirrorBack(helmet, ['ATELIERS', 'LE GOFF']), price: 320, tier: 3, layers: { dirt: 1, tarnish: 1 }, chip: '#8a5c18' },
  ];
  window.RESTAURO_OBJECTS.push(...NEW_OBJECTS, ...COOL_OBJECTS, ...GRAND_OBJECTS, ...MORE_OBJECTS);
  window.RESTAURO_TIERS = [0, 3, 8, 15]; // réputation nécessaire par palier
})();
