/* 進站開場動畫：歡迎來到航運王國＋網站功能簡介（約 20 秒，中／英／日，可跳過）
   旁白是預先用 edge-tts（微軟神經語音）產生的音檔，放在 voice/；瀏覽器不允許自動出聲，要點「開啟旁白」才有聲音 */
(function () {
  "use strict";
  if (window.top !== window) return;
  var SCENE = 4, COUNT = 5, TAU = Math.PI * 2;
  var TEXT = {
    zh: { label: "中", voice: "zh-TW", on: "🔊 開啟旁白", off: "🔇 關閉聲音", skip: "跳過 ▶▶", note: "僅供研究參考，不構成投資建議",
      scenes: [
        { head: "歡迎來到航運王國", sub: "貨櫃三雄情報戰情室", say: "嗨，歡迎來到航運王國。" },
        { head: "即時行情", sub: "長榮・陽明・萬海與全球大盤", say: "長榮、陽明、萬海的行情，這裡看得到。" },
        { head: "買賣區間", sub: "便宜、合理，還是偏貴？", say: "現在股價算便宜，還是偏貴？" },
        { head: "研究工具", sub: "獲利試算・新聞情緒・技術籌碼・產業供需", say: "還有獲利試算和新聞分析。" },
        { head: "放鬆一下，再出航", sub: "右下角有航海小遊戲", say: "看累了就玩個遊戲。我們出航囉！" }],
      cards: ["長榮", "陽明", "萬海"], zones: ["便宜", "合理", "偏貴"], tools: ["獲利試算", "新聞情緒", "技術籌碼", "產業供需"] },
    en: { label: "EN", voice: "en-US", on: "🔊 Turn on voice", off: "🔇 Mute", skip: "Skip ▶▶", note: "For research only. Not investment advice.",
      scenes: [
        { head: "Welcome to the Shipping Kingdom", sub: "Taiwan Container Shipping War Room", say: "Hi there! Welcome to the Shipping Kingdom!" },
        { head: "Live Market", sub: "Evergreen · Yang Ming · Wan Hai · Global indices", say: "Follow the three container carriers live." },
        { head: "Price Zones", sub: "Cheap, fair, or expensive?", say: "See whether a price is cheap, fair, or expensive." },
        { head: "Research Tools", sub: "Profit scenarios · News · Technicals · Industry", say: "Plus profit scenarios, news and industry data." },
        { head: "Relax, then set sail", sub: "Sea games at the bottom right", say: "Take a game break. Let's set sail!" }],
      cards: ["Evergreen", "Yang Ming", "Wan Hai"], zones: ["Cheap", "Fair", "High"], tools: ["Scenarios", "News", "Technicals", "Industry"] },
    ja: { label: "日本語", voice: "ja-JP", on: "🔊 音声をオン", off: "🔇 ミュート", skip: "スキップ ▶▶", note: "研究用の情報であり、投資助言ではありません",
      scenes: [
        { head: "海運王国へようこそ", sub: "台湾コンテナ海運3社 情報室", say: "やっほー！海運王国へようこそ！" },
        { head: "リアルタイム相場", sub: "長栄・陽明・万海と世界の株価指数", say: "海運3社の相場が、リアルタイムで見られるよ！" },
        { head: "売買ゾーン", sub: "割安？適正？割高？", say: "割安？割高？ひと目でわかっちゃう！" },
        { head: "分析ツール", sub: "利益試算・ニュース・テクニカル・業界動向", say: "利益試算やニュース分析もあるんだよ！" },
        { head: "ひと休みして出航", sub: "右下に航海ミニゲーム", say: "疲れたらゲームしてね。さあ、出航だー！" }],
      cards: ["長栄", "陽明", "万海"], zones: ["割安", "適正", "割高"], tools: ["利益試算", "ニュース", "テクニカル", "業界動向"] }
  };
  var lang = "zh";
  try { var kept = localStorage.getItem("introLang"); if (TEXT[kept]) lang = kept; } catch (e) { /* 無痕模式 */ }
  var root = document.createElement("div");
  root.id = "intro"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "歡迎來到航運王國開場動畫");
  root.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#06243f;transition:opacity .7s";
  var cv = document.createElement("canvas"); cv.style.cssText = "width:100%;height:100%;display:block";
  root.appendChild(cv);
  function button(text, css) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = text;
    b.style.cssText = "position:absolute;" + css + "padding:9px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(10,40,75,.55);box-shadow:0 6px 18px rgba(2,12,30,.28);backdrop-filter:blur(8px);color:#fff;font:700 14px 'Microsoft JhengHei',sans-serif;cursor:pointer";
    root.appendChild(b); return b;
  }
  var skip = button("", "top:16px;right:16px;"), sound = button("", "left:16px;top:16px;");
  var bar = document.createElement("div"); bar.style.cssText = "position:absolute;left:0;right:0;bottom:26px;display:flex;gap:8px;justify-content:center"; root.appendChild(bar);
  var langButtons = Object.keys(TEXT).map(function (k) {
    var b = button(TEXT[k].label, ""); b.style.position = "static"; b.lang = TEXT[k].voice; bar.appendChild(b);
    b.onclick = function () { lang = k; try { localStorage.setItem("introLang", k); } catch (e) { /* 無痕模式 */ } labels(); restart(); };
    return { key: k, el: b };
  });
  document.body.appendChild(root);
  var oldOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";

  var g = cv.getContext("2d"), W = 0, H = 0, u = 1, time = 0, last = 0, done = false, scene = 0, st = 0, speaking = false, line = 0;
  function resize() {
    var r = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight; u = Math.min(W / 640, H / 600);
    cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
  }

  /* ---------- 音樂 ---------- */
  var ac = null, timer = 0, step = 0, next = 0, narrator = new Audio();
  var TUNE = [72, 76, 79, 76, 81, 79, 76, 74, 72, 76, 79, 84, 83, 79, 81, 79], BASS = [48, 43, 45, 41];
  function note(n, at, vol, dur, type) {
    var o = ac.createOscillator(), a = ac.createGain();
    o.type = type; o.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
    a.gain.setValueAtTime(0.0001, at); a.gain.exponentialRampToValueAtTime(vol, at + 0.01); a.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(a); a.connect(ac.destination); o.start(at); o.stop(at + dur + 0.05);
  }
  function play() {
    if (next < ac.currentTime) next = ac.currentTime + 0.05;
    while (next < ac.currentTime + 0.2) {
      note(TUNE[step % 16], next, 0.05, 0.28, "triangle");
      if (step % 4 === 0) note(BASS[(step / 4) % 4], next, 0.06, 0.7, "sine");
      next += 0.25; step++;
    }
  }
  function stopMusic() { clearInterval(timer); timer = 0; if (ac) { ac.close(); ac = null; } narrator.pause(); speaking = false; }
  function speak() {
    if (!ac) return;
    var id = ++line;
    function end() { if (id === line) speaking = false; }
    speaking = true; narrator.onended = narrator.onerror = end;
    narrator.src = "voice/" + lang + scene + ".mp3?v=2";
    var p = narrator.play(); if (p) p.catch(end);
  }
  function labels() {
    var T = TEXT[lang];
    sound.textContent = ac ? T.off : T.on; skip.textContent = T.skip; root.lang = T.voice;
    langButtons.forEach(function (b) { b.el.style.background = b.key === lang ? "linear-gradient(180deg,#fcd34d,#e0a52a)" : "rgba(10,40,75,.55)"; b.el.style.color = b.key === lang ? "#3b2300" : "#fff"; b.el.setAttribute("aria-pressed", b.key === lang); });
  }
  function restart() { scene = 0; st = 0; time = 0; speak(); }
  sound.onclick = function () {
    if (ac) { stopMusic(); labels(); return; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* 舊版瀏覽器略過 */ }
    ac = new AC(); ac.resume(); next = 0; timer = setInterval(play, 60); labels(); restart();
  };

  function close() {
    if (done) return; done = true; stopMusic();
    document.documentElement.style.overflow = oldOverflow;
    removeEventListener("resize", resize); removeEventListener("keydown", onKey);
    root.style.opacity = "0"; root.style.pointerEvents = "none";
    setTimeout(function () { root.remove(); }, 750);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  skip.onclick = close;

  /* ---------- 繪圖 ---------- */
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { v = clamp(v); return v * v * (3 - 2 * v); }
  function mix(a, b, k) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    function c(s) { return Math.round(((x >> s) & 255) * (1 - k) + ((y >> s) & 255) * k); }
    return "rgb(" + c(16) + "," + c(8) + "," + c(0) + ")";
  }
  function poly(pts, fill) { g.beginPath(); pts.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); }
  function disc(x, y, r, fill) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); }
  function linear(x0, y0, x1, y1, stops) { var q = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (c, i) { q.addColorStop(i / (stops.length - 1), c); }); return q; }
  function round(x, y, w, h, r, fill) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
  }
  // 平滑的海浪：曲線、上淺下深、浪頭一道柔光
  function wave(y, amp, speed, top, bottom) {
    function crest(x) { return y + (Math.sin(x / (110 * u) + time * speed) + Math.sin(x / (47 * u) - time * speed * 0.7) * 0.35) * amp * u; }
    g.beginPath(); g.moveTo(0, H); for (var x = 0; x <= W + 8; x += 8) g.lineTo(x, crest(x)); g.lineTo(W, H); g.closePath();
    g.fillStyle = linear(0, y - amp * u, 0, y + 130 * u, [top, bottom]); g.fill();
    g.beginPath(); for (x = 0; x <= W + 8; x += 8) { if (x) g.lineTo(x, crest(x)); else g.moveTo(x, crest(x)); }
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 2 * u; g.stroke();
    for (var i = 0; i < 9; i++) {
      var sx = ((i * 0.137 * W + time * 22 * speed) % (W + 80)) - 40, sy = crest(sx) + (14 + (i % 3) * 9) * u;
      g.globalAlpha = 0.16 + 0.14 * Math.sin(time * 2 + i); round(sx, sy, (22 + (i % 4) * 8) * u, 2.5 * u, 2 * u, "#fff"); g.globalAlpha = 1;
    }
  }
  function cloud(x, y, s) {
    g.save(); g.translate(x, y); g.scale(s * u, s * u);
    g.beginPath(); g.moveTo(-52, 14);
    g.bezierCurveTo(-74, 12, -68, -14, -42, -10); g.bezierCurveTo(-38, -36, -2, -40, 8, -20);
    g.bezierCurveTo(26, -34, 52, -18, 46, -4); g.bezierCurveTo(72, -6, 72, 16, 48, 16); g.closePath();
    g.fillStyle = linear(0, -34, 0, 16, ["rgba(255,255,255,.92)", "rgba(255,255,255,.28)"]); g.fill(); g.restore();
  }
  function sun(x, y, r, core, halo) {
    var q = g.createRadialGradient(x, y, r * 0.4, x, y, r * 3.6);
    q.addColorStop(0, halo); q.addColorStop(1, "rgba(255,220,150,0)"); disc(x, y, r * 3.6, q);
    disc(x, y, r, linear(x, y - r, x, y + r, ["#fff7d6", core]));
  }
  // 貨櫃輪：弧形船首、球形艏、圓角貨櫃、駕駛艙、倒影與浪花
  function ship(x, y, s, hull, name) {
    g.save(); g.translate(x, y + Math.sin(time * 2 + x / 200) * 3 * u); g.scale(s * u, s * u); g.rotate(Math.sin(time * 1.4 + x / 150) * 0.008);
    var shadow = g.createRadialGradient(0, 30, 10, 0, 30, 185);
    shadow.addColorStop(0, "rgba(2,20,45,.45)"); shadow.addColorStop(1, "rgba(2,20,45,0)");
    g.save(); g.translate(0, 30); g.scale(1, 0.16); g.translate(0, -30); disc(0, 30, 185, shadow); g.restore();
    var colors = [["#4ade80", "#15803d"], ["#fcd34d", "#d97706"], ["#60a5fa", "#1d4ed8"], ["#fb7185", "#be123c"], ["#a78bfa", "#6d28d9"], ["#38bdf8", "#0369a1"]];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6 - r; c++) {
      var bx = -122 + c * 35 + r * 17, by = -50 - r * 21, col = colors[(c + r * 2) % 6];
      round(bx, by, 33, 20, 3, linear(0, by, 0, by + 20, col));
      for (var k = 6; k < 31; k += 6) round(bx + k, by + 3, 1.6, 14, 1, "rgba(255,255,255,.28)");
      round(bx + 1, by + 1, 31, 2, 1, "rgba(255,255,255,.45)");
    }
    // 駕駛艙與煙囪
    round(104, -92, 40, 66, 7, linear(104, 0, 144, 0, ["#ffffff", "#cbd5e1"]));
    for (var f = 0; f < 3; f++) round(109, -84 + f * 14, 30, 6, 3, "#0c4a6e");
    round(98, -96, 52, 7, 3.5, "#e2e8f0"); round(116, -116, 17, 22, 5, linear(116, 0, 133, 0, ["#f87171", "#b91c1c"])); round(116, -110, 17, 4, 1, "#fff");
    for (var p = 0; p < 3; p++) { var q = (time * 0.45 + p / 3) % 1; disc(124 + q * 46, -122 - q * 30, 4 + q * 11, "rgba(255,255,255," + 0.45 * (1 - q) + ")"); }
    // 船身
    g.beginPath(); g.moveTo(-150, -28); g.quadraticCurveTo(-176, -32, -178, -20); g.bezierCurveTo(-162, -14, -158, 12, -128, 22);
    g.lineTo(122, 22); g.bezierCurveTo(146, 20, 158, 4, 164, -28); g.closePath();
    g.fillStyle = linear(0, -30, 0, 24, [hull, hull, "#111827"]); g.fill();
    g.save(); g.clip();
    round(-190, 8, 380, 20, 0, "#991b1b"); round(-190, 7, 380, 2.5, 0, "rgba(255,255,255,.85)");
    g.fillStyle = linear(0, -28, 0, -4, ["rgba(255,255,255,.35)", "rgba(255,255,255,0)"]); g.fillRect(-190, -30, 380, 24);
    g.restore();
    round(-150, -31, 314, 4, 2, "#e2e8f0");
    disc(-152, -14, 3.4, "#e2e8f0");
    if (name) { g.fillStyle = "#fff"; g.font = "900 23px 'Microsoft JhengHei', sans-serif"; g.textAlign = "center"; g.fillText(name, -6, 0); }
    // 船首浪花
    for (var w = 0; w < 7; w++) { var z = (time * 1.3 + w / 7) % 1; disc(-168 + z * 40 + w * 3, 20 - Math.sin(z * Math.PI) * 9, 6 * (1 - z) + 2, "rgba(255,255,255," + 0.75 * (1 - z) + ")"); }
    g.restore();
  }
  function crane(x, y, s) {
    g.save(); g.translate(x, y); g.scale(s * u, s * u); g.lineCap = "round"; g.lineJoin = "round";
    var steel = linear(-40, -215, 40, 0, ["#fbbf24", "#d97706"]);
    g.strokeStyle = steel; g.lineWidth = 8;
    g.beginPath(); g.moveTo(-34, 0); g.lineTo(-18, -170); g.moveTo(34, 0); g.lineTo(18, -170); g.moveTo(-62, -170); g.lineTo(112, -170); g.stroke();
    g.lineWidth = 2.5; g.beginPath();
    for (var i = 0; i < 5; i++) { var a = -i * 34, b = -(i + 1) * 34, wa = 34 - i * 3.2, wb = 34 - (i + 1) * 3.2; g.moveTo(-wa, a); g.lineTo(wb, b); g.moveTo(wa, a); g.lineTo(-wb, b); }
    g.moveTo(0, -170); g.lineTo(0, -218); g.lineTo(108, -172); g.moveTo(0, -218); g.lineTo(-58, -172); g.stroke();
    round(-12, -186, 24, 17, 4, "#f8fafc"); round(-8, -182, 16, 6, 2, "#0c4a6e"); disc(0, -218, 4, "#ef4444");
    var drop = 42 + Math.sin(time * 1.5 + x) * 24;
    g.strokeStyle = "#475569"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(68, -168); g.lineTo(68, -168 + drop); g.lineTo(58, -162 + drop); g.moveTo(68, -168 + drop); g.lineTo(96, -162 + drop); g.stroke();
    round(54, -162 + drop, 46, 24, 4, linear(0, -162 + drop, 0, -138 + drop, ["#60a5fa", "#1d4ed8"]));
    for (var k = 61; k < 98; k += 7) round(k, -158 + drop, 2, 16, 1, "rgba(255,255,255,.3)");
    g.restore();
  }
  function dolphin(x, y, s, a) {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s * u, s * u);
    var skin = linear(0, -20, 0, 16, ["#475569", "#94a3b8"]);
    g.beginPath(); g.moveTo(54, 2); g.bezierCurveTo(36, -2, 30, -18, 4, -16); g.quadraticCurveTo(2, -34, -14, -32); g.quadraticCurveTo(-6, -24, -12, -13);
    g.bezierCurveTo(-24, -9, -34, -3, -42, -2); g.quadraticCurveTo(-50, -16, -60, -16); g.quadraticCurveTo(-52, -2, -56, 0); g.quadraticCurveTo(-52, 4, -60, 16); g.quadraticCurveTo(-48, 14, -42, 4);
    g.bezierCurveTo(-18, 18, 20, 18, 34, 8); g.quadraticCurveTo(44, 8, 54, 2); g.closePath(); g.fillStyle = skin; g.fill();
    g.beginPath(); g.moveTo(40, 6); g.bezierCurveTo(20, 16, -12, 16, -34, 5); g.quadraticCurveTo(4, 6, 40, 6); g.fillStyle = "#f1f5f9"; g.fill();
    g.beginPath(); g.moveTo(4, 8); g.quadraticCurveTo(-2, 28, -18, 28); g.quadraticCurveTo(-8, 18, -8, 9); g.fillStyle = "#475569"; g.fill();
    disc(28, -3, 2.8, "#0f172a"); disc(29, -4, 1, "#fff"); g.restore();
  }
  function font(px) { g.font = "900 " + px + "px 'Microsoft JhengHei', 'PingFang TC', 'Yu Gothic', sans-serif"; }
  // 字幕：依寬度換行，中日文逐字、英文逐詞
  function subtitle(text, alpha) {
    var size = Math.max(15, Math.min(22 * u, 24)), max = Math.min(W * 0.86, 640);
    font(size);
    var parts = lang === "en" ? text.split(/(?<= )/) : text.split(""), lines = [""];
    parts.forEach(function (c) { var n = lines.length - 1; if (lines[n] && g.measureText(lines[n] + c).width > max) lines.push(c); else lines[n] += c; });
    var lh = size * 1.45, top = H - 100 - lines.length * lh, wide = Math.max.apply(null, lines.map(function (l) { return g.measureText(l).width; })) + 30;
    g.globalAlpha = alpha; round(W / 2 - wide / 2 - 6, top - 8, wide + 12, lines.length * lh + 14, 16, "rgba(3,20,42,.68)");
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
    lines.forEach(function (l, i) { g.fillText(l.trim(), W / 2, top + lh * (i + 0.5)); });
    g.textBaseline = "alphabetic"; g.globalAlpha = 1;
  }
  function words(text, x, y, size, max, color, alpha) {
    font(size);
    var w = g.measureText(text).width; if (w > max) font(size * max / w);
    g.globalAlpha = alpha == null ? 1 : alpha; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
    g.save(); g.shadowColor = "rgba(4,20,45,.55)"; g.shadowBlur = size * 0.35; g.shadowOffsetY = size * 0.08;
    g.lineWidth = Math.max(2, size * 0.09); g.strokeStyle = "rgba(8,38,70,.75)"; g.strokeText(text, x, y); g.restore();
    g.fillStyle = !color || color === "#fde68a" ? linear(0, y - size, 0, y, ["#fffbe6", "#fbbf24"]) : color; g.fillText(text, x, y); g.globalAlpha = 1;
  }
  function panel(x, y, w, h) {
    g.save(); g.shadowColor = "rgba(3,18,40,.35)"; g.shadowBlur = 22 * u; g.shadowOffsetY = 10 * u;
    round(x, y, w, h, 20 * u, linear(0, y, 0, y + h, ["rgba(30,72,116,.92)", "rgba(8,34,66,.94)"])); g.restore();
    round(x, y, w, h, 20 * u); g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 1.5; g.stroke();
  }

  /* 中段的功能示意動畫 */
  function cards(T, k) {
    var w = Math.min(W * 0.29, 190 * u), h = w * 0.86, gap = w * 0.08, x0 = W / 2 - w * 1.5 - gap, y = H * 0.36;
    ["#22c55e", "#f97316", "#38bdf8"].forEach(function (col, i) {
      var p = ease(k * 2.4 - i * 0.35), x = x0 + i * (w + gap), yy = y + (1 - p) * 80 * u;
      if (!p) return;
      g.globalAlpha = p; panel(x, yy, w, h); words(T.cards[i], x + w / 2, yy + h * 0.26, w * 0.17, w * 0.9, "#fff", p);
      g.strokeStyle = col; g.lineWidth = 3.5 * u; g.lineCap = g.lineJoin = "round"; g.beginPath();
      var n = Math.floor(2 + clamp(k * 1.3) * 18);
      for (var j = 0; j < n; j++) { var px = x + w * 0.1 + j * w * 0.8 / 19, py = yy + h * 0.68 - Math.sin(j * 0.7 + i * 2) * h * 0.12 - j * h * 0.008; if (j) g.lineTo(px, py); else g.moveTo(px, py); }
      g.stroke(); disc(px, py, 4 * u, col); g.globalAlpha = 1;
    });
  }
  function zones(T, k) {
    var w = Math.min(W * 0.86, 520 * u), x = W / 2 - w / 2, y = H * 0.46, h = 46 * u;
    panel(x - 14 * u, y - 52 * u, w + 28 * u, h + 98 * u);
    [["#4ade80", "#15803d"], ["#fde047", "#d97706"], ["#fb7185", "#be123c"]].forEach(function (col, i) {
      var full = w / 3 - 6 * u; round(x + i * w / 3 + 3 * u, y, full * ease(k * 3 - i * 0.6), h, h / 2, linear(0, y, 0, y + h, col));
      words(T.zones[i], x + w / 6 + i * w / 3, y + h + 28 * u, 22 * u, w / 3.2, "#fff");
    });
    var at = x + w * (0.5 - 0.36 * Math.cos(clamp(k) * Math.PI * 2.2));
    disc(at, y - 20 * u, 12 * u, "#fff"); poly([[at - 7 * u, y - 11 * u], [at + 7 * u, y - 11 * u], [at, y - 1 * u]], "#fff"); disc(at, y - 20 * u, 5 * u, "#f59e0b");
  }
  function icon(i, x, y, s) {
    disc(x, y, s * 1.12, "rgba(253,224,71,.14)"); g.strokeStyle = "#fde68a"; g.fillStyle = "#fde68a"; g.lineWidth = 3 * u; g.lineCap = g.lineJoin = "round";
    if (i === 0) { round(x - s * 0.6, y - s * 0.75, s * 1.2, s * 1.5, s * 0.2); g.stroke(); g.fillStyle = "#fde68a"; g.fillRect(x - s * 0.4, y - s * 0.55, s * 0.8, s * 0.35); for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++) g.fillRect(x - s * 0.4 + c * s * 0.31, y + r * s * 0.35, s * 0.18, s * 0.18); }
    else if (i === 1) { round(x - s * 0.75, y - s * 0.6, s * 1.5, s * 1.2, s * 0.18); g.stroke(); g.fillStyle = "#fde68a"; g.fillRect(x - s * 0.55, y - s * 0.4, s * 0.5, s * 0.4); for (var l = 0; l < 4; l++) g.fillRect(x + s * 0.08, y - s * 0.4 + l * s * 0.24, s * 0.48, s * 0.09); g.fillRect(x - s * 0.55, y + s * 0.2, s * 0.5, s * 0.09); }
    else if (i === 2) [0.5, 0.9, 0.65, 1.3].forEach(function (v, c) { var bx = x - s * 0.66 + c * s * 0.4; g.fillRect(bx, y + s * 0.6 - v * s, s * 0.22, v * s); });
    else { g.beginPath(); g.arc(x, y, s * 0.7, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(x, y, s * 0.3, s * 0.7, 0, 0, TAU); g.moveTo(x - s * 0.7, y); g.lineTo(x + s * 0.7, y); g.stroke(); }
  }
  function tools(T, k) {
    var narrow = W < H, cols = narrow ? 2 : 4, w = Math.min(W * (narrow ? 0.4 : 0.21), 150 * u * (narrow ? 1.3 : 1)), h = w * 0.82, gap = w * 0.12;
    T.tools.forEach(function (name, i) {
      var p = ease(k * 3 - i * 0.4); if (!p) return;
      var x = W / 2 - (cols * w + (cols - 1) * gap) / 2 + (i % cols) * (w + gap), y = H * 0.34 + Math.floor(i / cols) * (h + gap);
      g.save(); g.translate(x + w / 2, y + h / 2); g.scale(p, p); panel(-w / 2, -h / 2, w, h); icon(i, 0, -h * 0.12, w * 0.22); words(name, 0, h * 0.36, w * 0.14, w * 0.9, "#fff"); g.restore();
    });
  }

  function draw() {
    var T = TEXT[lang], k = clamp(st / SCENE), sea = Math.min(H * 0.72, H - 100 - 125 * u);
    var day = ease((time - 2) / 4), dusk = scene === COUNT - 1 ? ease(st / 1.5) : 0;
    var sky = linear(0, 0, 0, sea, [mix("#1e1b4b", "#1d8fe0", day), mix("#7c3f8f", "#7cd0f7", day), mix("#fdba74", "#eef9ff", day)]);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (dusk) { var d = g.createLinearGradient(0, 0, 0, sea); d.addColorStop(0, "rgba(76,29,149," + dusk * 0.75 + ")"); d.addColorStop(1, "rgba(251,146,60," + dusk * 0.7 + ")"); g.fillStyle = d; g.fillRect(0, 0, W, sea + 20); }
    sun(W * 0.86, H * (0.2 + dusk * 0.3), 30 * u, dusk ? "#fb923c" : "#fcd34d", dusk ? "rgba(251,146,60,.55)" : "rgba(254,240,138,.55)");
    for (var c = 0; c < 4; c++) { var cx = ((c * 0.31 * W + time * (9 + c * 3)) % (W + 240)) - 120; cloud(cx, H * (0.11 + (c % 2) * 0.1), c % 2 ? 0.6 : 0.85); }
    // 遠方島嶼
    g.beginPath(); g.moveTo(0, sea); g.bezierCurveTo(W * 0.1, sea - 60 * u, W * 0.18, sea - 18 * u, W * 0.3, sea); g.moveTo(W * 0.62, sea); g.bezierCurveTo(W * 0.74, sea - 46 * u, W * 0.84, sea - 30 * u, W, sea - 12 * u); g.lineTo(W, sea);
    g.fillStyle = dusk ? "rgba(76,29,149,.35)" : "rgba(30,100,150,.28)"; g.fill();
    wave(sea - 8 * u, 6, 1.2, "#38bdf8", "#0369a1");
    if (scene === COUNT - 1) { crane(W * 0.1, sea, 0.8); crane(W * 0.85, sea, 0.8); }
    if (scene === 0 || scene === COUNT - 1) {
      var p = ease(st / 2.4);
      ship(-200 * u + p * (W * 0.2 + 200 * u), sea + 8 * u, 0.48, "#15803d", T.cards[0]);
      ship(W + 200 * u - p * (W * 0.2 + 200 * u), sea + 18 * u, 0.48, "#c2410c", T.cards[1]);
      ship(W / 2, sea + 52 * u + (1 - p) * 60 * u, 0.8, "#1d4ed8", T.cards[2]);
    } else ship(-180 * u + ((time * 70 * u) % (W + 360 * u)), sea + 20 * u, 0.5, "#1d4ed8", "");
    wave(sea + 70 * u, 9, 1.8, "rgba(14,140,200,.93)", "#075985");
    var jump = (time % 5) / 1.6;
    if (jump < 1) dolphin(W * 0.15 + jump * 130 * u, sea + 90 * u - Math.sin(jump * Math.PI) * 100 * u, 0.75, (jump - 0.5) * 1.4);
    wave(sea + 112 * u, 11, 2.4, "rgba(7,100,150,.95)", "#06243f");
    if (scene === 1) cards(T, k); else if (scene === 2) zones(T, k); else if (scene === 3) tools(T, k);
    var s = T.scenes[scene], a = ease(st / 0.6), size = Math.min(54 * u, H * 0.085);
    words(s.head, W / 2, H * 0.19 + (1 - a) * 20 * u, size, W * 0.9, "#fde68a", a);
    words(s.sub, W / 2, H * 0.27, size * 0.48, W * 0.9, "#fff", ease((st - 0.4) / 0.6));
    subtitle(s.say, ease(st / 0.4));
    words(T.note, W / 2, H - 76, 13, W * 0.92, "#e0f2fe", 0.9);
    round(16, H - 12, W - 32, 5, 3, "rgba(255,255,255,.2)");
    round(16, H - 12, Math.max(5, (W - 32) * clamp((scene + k) / COUNT)), 5, 3, linear(0, 0, W, 0, ["#fde68a", "#f59e0b"]));
  }
  function loop(now) {
    if (done) return;
    var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now; time += dt; st += dt;
    // 旁白還沒講完就多停一下（最多 9 秒，避免語音事件沒回報時卡住）
    if (st >= SCENE && (!speaking || st > 9)) {
      if (scene === COUNT - 1) { close(); return; }
      scene++; st = 0; speak();
    }
    draw(); requestAnimationFrame(loop);
  }
  addEventListener("resize", resize); addEventListener("keydown", onKey);
  labels(); resize(); skip.focus(); requestAnimationFrame(loop);
})();
