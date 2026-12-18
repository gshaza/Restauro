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
    const cu = (y0, y1) => met(c, 130, y0, 390, y1, COPPER);
    c.lineCap = 'round';
    c.strokeStyle = cu(180, 400); c.lineWidth = 26; c.beginPath(); c.moveTo(372, 240); c.bezierCurveTo(450, 230, 450, 350, 360, 345); c.stroke();
    c.fillStyle = cu(200, 420); c.beginPath(); c.moveTo(150, 300); c.quadraticCurveTo(95, 270, 70, 205); c.lineTo(92, 198); c.quadraticCurveTo(125, 255, 175, 262); c.fill();
    c.fillStyle = cu(170, 430); c.beginPath(); c.ellipse(256, 300, 132, 110, 0, 0, 7); c.fill();
    c.fillStyle = '#7a3518'; c.beginPath(); c.ellipse(256, 402, 90, 14, 0, 0, 7); c.fill();
    c.fillStyle = cu(160, 230); c.beginPath(); c.ellipse(256, 196, 82, 22, 0, 0, 7); c.fill();
    c.fillStyle = cu(130, 190); c.beginPath(); c.ellipse(256, 180, 60, 26, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#3a2a22'; circle(c, 256, 146, 16);
    c.fillStyle = '#ffffff70'; c.beginPath(); c.ellipse(195, 262, 22, 46, -.5, 0, 7); c.fill();
    c.strokeStyle = '#7a3518'; c.lineWidth = 4; c.beginPath(); c.ellipse(256, 300, 110, 86, 0, .3, 2.8); c.stroke();
  }
  function car(c, b) {
    c.fillStyle = met(c, 0, 180, 0, 360, ['#ff6a55', '#d92c22', '#8e1612']); c.beginPath();
    c.moveTo(60, 330); c.lineTo(60, 280); c.quadraticCurveTo(62, 255, 110, 250); c.lineTo(165, 245); c.quadraticCurveTo(200, 180, 250, 176); c.lineTo(330, 176); c.quadraticCurveTo(370, 180, 395, 240); c.lineTo(430, 248); c.quadraticCurveTo(460, 255, 458, 290); c.lineTo(456, 330); c.closePath(); c.fill();
    c.fillStyle = '#bfe3f2'; c.beginPath(); c.moveTo(190, 246); c.quadraticCurveTo(215, 196, 250, 194); c.lineTo(280, 194); c.lineTo(280, 246); c.fill();
    c.beginPath(); c.moveTo(296, 194); c.lineTo(328, 194); c.quadraticCurveTo(358, 198, 375, 246); c.lineTo(296, 246); c.fill();
    c.fillStyle = '#ffffff90'; c.beginPath(); c.moveTo(210, 240); c.lineTo(240, 200); c.lineTo(252, 200); c.lineTo(222, 240); c.fill();
    const ch = met(c, 0, 318, 0, 342, CHROME);
    c.fillStyle = ch; c.beginPath(); c.roundRect(46, 318, 84, 22, 8); c.roundRect(388, 318, 82, 22, 8); c.fill();
    c.fillStyle = '#ffe58a'; circle(c, 446, 272, 12);
    for (const x of [140, 380]) { c.fillStyle = '#1d1d22'; circle(c, x, 334, 44); c.fillStyle = ch; circle(c, x, 334, 22); c.fillStyle = '#5c666e'; circle(c, x, 334, 6); }
    if (!b) { c.fillStyle = '#fff'; c.font = '800 28px Nunito'; c.textAlign = 'center'; c.fillText('7', 300, 300); }
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(300, 290, 24, 0, 7); c.stroke();
  }
  function robot(c) {
    const tin = met(c, 150, 0, 370, 0, ['#9fe0d6', '#3fa596', '#1d6b62', '#6cc7b9']);
    c.fillStyle = '#c33b2e'; c.fillRect(250, 50, 12, 50); circle(c, 256, 48, 14);
    c.fillStyle = tin; c.beginPath(); c.roundRect(176, 96, 160, 120, 22); c.fill();
    c.fillStyle = '#ffe58a'; circle(c, 222, 150, 22); circle(c, 290, 150, 22);
    c.fillStyle = '#3a2a22'; circle(c, 222, 150, 9); circle(c, 290, 150, 9);
    c.fillStyle = met(c, 0, 186, 0, 204, CHROME); c.beginPath(); c.roundRect(210, 186, 92, 16, 5); c.fill();
    c.fillStyle = '#1d1d22'; for (let i = 0; i < 6; i++) c.fillRect(220 + i * 14, 188, 3, 12);
    c.fillStyle = tin; c.beginPath(); c.roundRect(150, 226, 212, 160, 20); c.fill();
    c.fillStyle = '#f2e6c8'; c.beginPath(); c.roundRect(196, 256, 120, 70, 10); c.fill();
    c.fillStyle = '#c33b2e'; circle(c, 222, 290, 14); c.fillStyle = '#2f6fd0'; circle(c, 256, 290, 14); c.fillStyle = '#ffb000'; circle(c, 290, 290, 14);
    c.fillStyle = met(c, 0, 0, 0, 400, CHROME); c.beginPath(); c.roundRect(104, 236, 40, 120, 18); c.roundRect(368, 236, 40, 120, 18); c.fill();
    c.fillStyle = '#c33b2e'; c.beginPath(); c.roundRect(176, 392, 60, 70, 10); c.roundRect(276, 392, 60, 70, 10); c.fill();
    c.fillStyle = '#ffffff50'; c.beginPath(); c.roundRect(164, 236, 22, 130, 10); c.fill();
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
  function coin(c) {
    c.fillStyle = met(c, 120, 120, 400, 400, SILVER); circle(c, 256, 256, 170);
    c.fillStyle = met(c, 400, 400, 120, 120, SILVER); circle(c, 256, 256, 152);
    c.strokeStyle = '#7a848c'; c.lineWidth = 3; c.beginPath(); c.arc(256, 256, 140, 0, 7); c.stroke();
    c.fillStyle = '#7a848c'; for (let i = 0; i < 90; i++) { const a = i / 90 * 6.28; c.fillRect(256 + Math.cos(a) * 162 - 1.5, 256 + Math.sin(a) * 162 - 1.5, 3, 3); }
    // profil allégorique : une femme au bonnet
    c.fillStyle = met(c, 180, 150, 330, 360, ['#eef1f3', '#a9b2b9', '#d4dadf']);
    c.beginPath(); c.moveTo(220, 360); c.quadraticCurveTo(200, 300, 222, 250); c.quadraticCurveTo(206, 236, 216, 222); c.quadraticCurveTo(226, 214, 222, 200); c.quadraticCurveTo(236, 150, 290, 150); c.quadraticCurveTo(320, 156, 322, 190); c.quadraticCurveTo(330, 250, 300, 290); c.quadraticCurveTo(300, 330, 320, 360); c.closePath(); c.fill();
    c.fillStyle = '#8a949c'; c.beginPath(); c.moveTo(232, 196); c.quadraticCurveTo(250, 130, 330, 150); c.quadraticCurveTo(300, 170, 300, 196); c.closePath(); c.fill();
    c.fillStyle = '#5a636a'; c.font = '800 26px Nunito'; c.textAlign = 'center';
    c.font = '800 17px Nunito'; c.fillText('RÉPUBLIQUE FRANÇAISE', 256, 134); c.font = '800 22px Nunito'; c.fillText('1933', 256, 392);
  }
  function coinBack(c) {
    c.fillStyle = met(c, 120, 120, 400, 400, SILVER); circle(c, 256, 256, 170);
    c.fillStyle = met(c, 400, 400, 120, 120, SILVER); circle(c, 256, 256, 152);
    c.fillStyle = '#7a848c'; for (let i = 0; i < 90; i++) { const a = i / 90 * 6.28; c.fillRect(256 + Math.cos(a) * 162 - 1.5, 256 + Math.sin(a) * 162 - 1.5, 3, 3); }
    c.strokeStyle = '#8a949c'; c.lineWidth = 10; c.lineCap = 'round';
    for (const s of [-1, 1]) { c.beginPath(); c.arc(256, 300, 110, s < 0 ? 2.2 : .3, s < 0 ? 2.9 : .95); c.stroke(); for (let i = 0; i < 6; i++) { const a = s < 0 ? 2.25 + i * .12 : .35 + i * .12; c.fillStyle = '#8a949c'; c.beginPath(); c.ellipse(256 + Math.cos(a) * 110, 300 + Math.sin(a) * 110, 14, 6, a + 1, 0, 7); c.fill(); } }
    c.fillStyle = '#5a636a'; c.font = '800 120px Fraunces, serif'; c.textAlign = 'center'; c.fillText('5', 256, 290);
    c.font = '800 34px Nunito'; c.fillText('FRANCS', 256, 340);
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
    if (!b) { c.fillStyle = '#6a4410'; c.font = '700 26px Fraunces, serif'; c.textAlign = 'center'; c.fillText('LA MARIE-JEANNE', 256, 270); c.font = '800 20px Nunito'; c.fillText('PORT-MARIN · 1926', 256, 302); }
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
  window.RESTAURO_OBJECTS.push(...NEW_OBJECTS);
  window.RESTAURO_TIERS = [0, 3, 8, 15]; // réputation nécessaire par palier
})();
