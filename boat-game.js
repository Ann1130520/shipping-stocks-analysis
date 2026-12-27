(function () {
  "use strict";
  var W = 480, H = 720, TAU = Math.PI * 2;
  var $ = function (id) { return document.getElementById(id); };
  var cv = $("c"), g = cv.getContext("2d");
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * dpr; cv.height = H * dpr;

  /* ---------- 資料 ---------- */
  var GAMES = [
    { id: "voyage", icon: "🚢", name: "遠洋航行", desc: "閃避與收集，五種海景隨時間變換", stars: [30, 60, 100] },
    { id: "fishing", icon: "🎣", name: "海上釣魚", desc: "放鉤收線抓大魚，小心水母", stars: [30, 70, 110] },
    { id: "stack", icon: "🏗", name: "港口疊貨櫃", desc: "往上疊貨櫃，重心偏了會倒", stars: [25, 55, 90] },
    { id: "dock", icon: "⚓", name: "靠港停船", desc: "操舵解謎，慢慢停進五座港口", stars: [40, 110, 175] },
    { id: "whack", icon: "🔨", name: "海洋打地鼠", desc: "敲海洋生物，別敲到陸地動物", stars: [35, 80, 130] }
  ];
  var CAPTAINS = [
    { id: "hai", name: "阿海船長", desc: "跑船四十年的老手", skin: "#e8b08a", hair: "#e5e7eb", coat: "#1e3a8a", hat: "#f8fafc", beard: true },
    { id: "qing", name: "小晴船長", desc: "愛笑的年輕航海家", skin: "#f6c9a4", hair: "#7c2d12", coat: "#be123c", hat: "#f8fafc", long: true },
    { id: "hao", name: "阿豪船長", desc: "冷靜的領航高手", skin: "#c98d63", hair: "#111827", coat: "#065f46", hat: "#111827", glasses: true },
    { id: "mimi", name: "咪咪船長", desc: "最懂找寶物的橘貓", skin: "#fb923c", hair: "#c2410c", coat: "#1d4ed8", hat: "#f8fafc", cat: true }
  ];
  var SHIPS = [
    { id: "cargo", name: "貨櫃輪", desc: "基本款，穩重好開", price: 0, lives: 3, move: 270, hull: "#b91c1c" },
    { id: "sail", name: "三帆船", desc: "移動靈活 +15%", price: 500, lives: 3, move: 310, hull: "#92400e" },
    { id: "speed", name: "流線快艇", desc: "移動靈活 +40%", price: 900, lives: 3, move: 380, hull: "#f8fafc" },
    { id: "liner", name: "豪華郵輪", desc: "耐撞 +1", price: 1500, lives: 4, move: 290, hull: "#1e293b" }
  ];
  var GEAR = [
    { id: "engine", name: "渦輪引擎", desc: "船更快更好控制", price: 250, icon: "⚙️" },
    { id: "armor", name: "強化船殼", desc: "可多撞 1 次", price: 350, icon: "🛡" },
    { id: "magnet", name: "貨物磁鐵", desc: "航行吸寶物、釣魚鉤得更廣", price: 600, icon: "🧲" },
    { id: "radar", name: "尋寶雷達", desc: "金幣收入 ×1.5", price: 800, icon: "📡" }
  ];
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0] || list[0]; }

  /* ---------- 存檔（同一台電腦、同一個瀏覽器） ---------- */
  var KEY = "boatGameSave";
  var save = { coins: 0, captain: "hai", ship: "cargo", owned: ["cargo"], on: {}, stars: {}, best: {}, music: true, sfx: true, tab: "levels" };
  try {
    var old = JSON.parse(localStorage.getItem(KEY));
    if (old) Object.keys(save).forEach(function (k) { if (old[k] !== undefined) save[k] = old[k]; });
  } catch (e) { /* 無法讀取就用預設值 */ }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* 無痕模式 */ } }

  /* ---------- 音樂與音效（WebAudio 即時合成） ---------- */
  var ac = null, musicBus, sfxBus, noiseBuf, nextNote = 0, step = 0;
  function audioOn() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // iPhone：宣告為「媒體播放」，靜音開關開著時網頁合成的聲音才出得來
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* 舊版瀏覽器略過 */ }
    if (!ac) {
      ac = new AC();
      musicBus = ac.createGain();
      var soft = ac.createBiquadFilter(); soft.type = "lowpass"; soft.frequency.value = 5000;
      musicBus.connect(soft); soft.connect(ac.destination);
      sfxBus = ac.createGain(); sfxBus.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      setInterval(schedule, 60);
      applyVolume();
    }
    if (ac.state !== "running") ac.resume();   // 含 iOS 的 "interrupted"
  }
  // 手機瀏覽器要在手指點按的當下啟動音訊，並播一小段無聲才算解鎖
  function unlockAudio() {
    audioOn();
    if (!ac) return;
    var src = ac.createBufferSource();
    src.buffer = ac.createBuffer(1, 1, 22050); src.connect(ac.destination); src.start(0);
  }
  ["touchend", "pointerup", "click", "keydown"].forEach(function (name) { document.addEventListener(name, unlockAudio, true); });
  function applyVolume() {
    if (!ac) return;
    musicBus.gain.value = save.music ? 0.6 : 0;
    sfxBus.gain.value = save.sfx ? 0.8 : 0;
  }
  function tone(bus, type, freq, at, dur, vol, slideTo, attack) {
    var o = ac.createOscillator(), a = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, at);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
    a.gain.setValueAtTime(0.0001, at);
    a.gain.exponentialRampToValueAtTime(vol, at + (attack || 0.01));
    a.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(a); a.connect(bus); o.start(at); o.stop(at + dur + 0.05);
  }
  function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
  // 三首原創輕快曲，隨機輪流播放。每首 8 小節 × 8 個八分音符，0 = 休止
  var TRACKS = [
    { name: "陽光甲板", beat: 0.27, voice: [[1, 1], [2, 0.25], [3, 0.08]], decay: 0.30,
      chords: ["C", "G", "Am", "F", "C", "G", "F", "C"], melody: [
      76,0,79,0,81,79,76,0, 74,0,79,0,74,0,71,0, 72,0,76,0,81,0,79,76, 77,0,81,0,79,77,76,74,
      76,0,79,0,84,0,79,0, 83,0,79,0,74,76,79,0, 81,79,77,0,76,0,74,0, 72,0,76,0,72,0,0,0] },
    { name: "海豚跳跳", beat: 0.25, voice: [[1, 1], [4, 0.12]], decay: 0.22,
      chords: ["C", "F", "G", "C", "Am", "F", "G", "C"], melody: [
      72,76,79,0,76,0,79,0, 77,81,84,0,81,0,77,0, 79,83,86,0,83,0,79,0, 84,0,79,0,76,0,72,0,
      81,0,81,79,76,0,72,0, 77,0,77,76,74,0,69,0, 74,76,79,0,83,0,86,0, 84,0,0,0,84,0,0,0] },
    { name: "熱帶小島", beat: 0.26, voice: [[1, 1], [2, 0.35], [3.01, 0.1]], decay: 0.40,
      chords: ["F", "C", "Bb", "C", "F", "Dm", "C", "F"], melody: [
      81,0,77,81,0,84,0,81, 79,0,76,79,0,72,0,0, 77,0,74,77,0,82,0,81, 79,0,76,0,79,0,0,0,
      81,0,77,81,0,84,0,86, 89,0,86,0,81,0,77,0, 79,81,79,0,76,0,72,0, 77,0,0,0,77,0,0,0] }
  ];
  var CHORDS = { C: [48, 60, 64, 67], G: [43, 59, 62, 67], Am: [45, 60, 64, 69], F: [41, 60, 65, 69], Bb: [46, 58, 62, 65], Dm: [50, 62, 65, 69] };
  var current = Math.floor(Math.random() * TRACKS.length);
  function pluck(n, at, vol, voice, decay) {
    voice.forEach(function (h) { tone(musicBus, "sine", hz(n) * h[0], at, decay * 3, vol * h[1], 0, 0.006); });
  }
  function schedule() {
    if (!ac || ac.state !== "running" || !save.music) return;
    if (nextNote < ac.currentTime) nextNote = ac.currentTime + 0.05;
    while (nextNote < ac.currentTime + 0.25) {
      var track = TRACKS[current], pos = step % 8, chord = CHORDS[track.chords[Math.floor(step / 8) % 8]];
      if (pos === 0 || pos === 4) pluck(chord[0] + (pos ? 7 : 0), nextNote, 0.16, [[1, 1], [2, 0.2]], 0.35);
      if (pos === 2 || pos === 3 || pos === 6) chord.slice(1).forEach(function (n, i) { pluck(n, nextNote + i * 0.012, pos === 3 ? 0.035 : 0.055, track.voice, 0.18); });
      var m = track.melody[step % 64];
      if (m) pluck(m, nextNote, 0.13, track.voice, track.decay);
      nextNote += track.beat; step++;
      // 一首播兩輪後，隨機換另一首
      if (step >= 128) {
        current = (current + 1 + Math.floor(Math.random() * (TRACKS.length - 1))) % TRACKS.length;
        step = 0; nextNote += 0.6; soundLabels();
      }
    }
  }
  function coinSound() {
    if (!ac) return;
    var t0 = ac.currentTime;
    tone(sfxBus, "square", 988, t0, 0.09, 0.12);
    tone(sfxBus, "square", 1319, t0 + 0.08, 0.35, 0.12);
  }
  function boomSound() {
    if (!ac) return;
    var t0 = ac.currentTime, src = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain();
    src.buffer = noiseBuf; f.type = "lowpass";
    f.frequency.setValueAtTime(1800, t0); f.frequency.exponentialRampToValueAtTime(80, t0 + 0.5);
    a.gain.setValueAtTime(0.7, t0); a.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
    src.connect(f); f.connect(a); a.connect(sfxBus); src.start(t0); src.stop(t0 + 0.6);
    tone(sfxBus, "sine", 150, t0, 0.45, 0.9, 35);
  }

  /* ---------- 繪圖工具 ---------- */
  function path(c, pts, fill) {
    c.beginPath();
    pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); });
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function disc(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); }
  function box(c, x, y, w, h, r, fill) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function grad(c, x0, x1, a, b, d) {
    var q = c.createLinearGradient(x0, 0, x1, 0);
    q.addColorStop(0, a); q.addColorStop(0.5, b); q.addColorStop(1, d || a); return q;
  }

  // ---- 立體效果：光源固定在左上方 ----
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var ch = [n >> 16, (n >> 8) & 255, n & 255].map(function (v) { return Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)); });
    return "rgb(" + ch.join(",") + ")";
  }
  function ball(c, x, y, r, hex) {
    var q = c.createRadialGradient(x - r * 0.4, y - r * 0.45, r * 0.1, x, y, r * 1.1);
    q.addColorStop(0, shade(hex, 0.5)); q.addColorStop(0.55, hex); q.addColorStop(1, shade(hex, -0.45));
    disc(c, x, y, r, q);
  }
  // 把多邊形往下擠出成立體柱體
  function prism(c, pts, depth, top, side) {
    var area = 0;
    pts.forEach(function (a, i) { var b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; });
    var dir = area > 0 ? 1 : -1;
    pts.forEach(function (a, i) {
      var b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1], len = Math.hypot(ex, ey) || 1;
      var nx = ey / len * dir, ny = -ex / len * dir;
      if (ny <= 0.02 && Math.abs(nx) < 0.9) return;
      path(c, [a, b, [b[0], b[1] + depth], [a[0], a[1] + depth]], shade(side, -0.3 - nx * 0.25));
    });
    path(c, pts, top);
  }
  function block(c, x, y, w, h, depth, hex) {
    var q = c.createLinearGradient(x, y, x + w, y + h);
    q.addColorStop(0, shade(hex, 0.35)); q.addColorStop(1, shade(hex, -0.08));
    prism(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], depth, q, hex);
  }

  // 船長半身像，(0,0) 為臉中心，臉半徑 14
  function drawCaptain(c, cap, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    box(c, -16, 10, 32, 24, 9, grad(c, -16, 16, shade(cap.coat, -0.35), shade(cap.coat, 0.25), shade(cap.coat, -0.5)));
    path(c, [[-7, 11], [0, 22], [7, 11]], "#f8fafc");
    disc(c, -6, 23, 1.8, "#fbbf24"); disc(c, 6, 23, 1.8, "#fbbf24"); disc(c, -6, 29, 1.8, "#fbbf24"); disc(c, 6, 29, 1.8, "#fbbf24");
    if (cap.long) box(c, -17, -8, 34, 30, 12, cap.hair);
    if (cap.cat) { path(c, [[-15, -4], [-16, -23], [-3, -12]], cap.skin); path(c, [[15, -4], [16, -23], [3, -12]], cap.skin); }
    ball(c, 0, 0, 14, cap.skin);
    if (!cap.cat) { c.beginPath(); c.arc(0, -2, 14, Math.PI, TAU); c.fillStyle = cap.hair; c.fill(); }
    disc(c, -5, 0, 2, "#1f2937"); disc(c, 5, 0, 2, "#1f2937");
    disc(c, -4.4, -0.7, 0.7, "#fff"); disc(c, 5.6, -0.7, 0.7, "#fff");
    if (cap.cat) {
      disc(c, 0, 6, 6, "#ffedd5"); disc(c, 0, 4, 2, "#be185d");
      c.strokeStyle = "#7c2d12"; c.lineWidth = 0.8;
      [-1, 1].forEach(function (d) { for (var i = 0; i < 2; i++) { c.beginPath(); c.moveTo(d * 6, 5 + i * 3); c.lineTo(d * 18, 3 + i * 5); c.stroke(); } });
    } else {
      disc(c, -8, 5, 2.4, "rgba(244,63,94,.35)"); disc(c, 8, 5, 2.4, "rgba(244,63,94,.35)");
      if (cap.beard) { c.beginPath(); c.arc(0, 4, 11, 0, Math.PI); c.fillStyle = cap.hair; c.fill(); }
      c.beginPath(); c.arc(0, 5, 4, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = "#7f1d1d"; c.lineWidth = 1.5; c.stroke();
    }
    if (cap.glasses) { c.strokeStyle = "#111827"; c.lineWidth = 1.3; [-5, 5].forEach(function (ex) { c.beginPath(); c.arc(ex, 0, 4.2, 0, TAU); c.stroke(); }); }
    // 船長帽
    prism(c, [[-15, -10], [-17, -19], [0, -25], [17, -19], [15, -10]], 2,
      grad(c, -17, 17, shade(cap.hat, -0.12), shade(cap.hat, 0.2), shade(cap.hat, -0.3)), cap.hat);
    box(c, -14, -12, 28, 5, 2, "#0f172a");
    disc(c, 0, -16, 3.4, "#fbbf24");
    c.restore();
  }

  // 俯視船體，(0,0) 為中心，約 70×150
  function drawShip(c, ship, cap, x, y, s, tilt, time, gear) {
    c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s);
    var hull = [[0, -76], [20, -58], [32, -28], [32, 56], [22, 72], [-22, 72], [-32, 56], [-32, -28], [-20, -58]];
    c.save(); c.translate(16, 30); path(c, hull, "rgba(2,20,40,.32)"); c.restore();
    var light = ship.id === "speed";
    prism(c, hull, 18, grad(c, -32, 32, shade(ship.hull, 0.1), shade(ship.hull, 0.45), shade(ship.hull, -0.3)), ship.hull);
    c.save(); c.translate(0, 13); c.strokeStyle = light ? "#0ea5e9" : "rgba(255,255,255,.75)"; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-32, 56); c.lineTo(-22, 72); c.lineTo(22, 72); c.lineTo(32, 56); c.stroke(); c.restore();
    var deck = [[0, -66], [16, -52], [26, -26], [26, 54], [18, 65], [-18, 65], [-26, 54], [-26, -26], [-16, -52]];
    path(c, deck, grad(c, -26, 26, "#b08357", "#e3bd8b"));
    c.strokeStyle = "rgba(90,50,20,.3)"; c.lineWidth = 1;
    for (var px = -18; px <= 18; px += 9) { c.beginPath(); c.moveTo(px, -44); c.lineTo(px, 62); c.stroke(); }
    c.strokeStyle = "#f8fafc"; c.lineWidth = 1.6; c.beginPath();
    deck.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke();

    if (ship.id === "cargo") {
      ["#16a34a", "#f59e0b", "#2563eb", "#e11d48"].forEach(function (col, i) {
        var bx = i % 2 ? 1 : -21, by = i < 2 ? -40 : -19;
        block(c, bx, by - 9, 20, 18, 9, col);
        c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 1;
        for (var r = 5; r < 20; r += 5) { c.beginPath(); c.moveTo(bx + r, by - 7); c.lineTo(bx + r, by + 7); c.stroke(); }
      });
    } else if (ship.id === "sail") {
      [-36, -8].forEach(function (sy, i) {
        var puff = 8 + Math.sin(time * 2 + i) * 3;
        c.beginPath(); c.moveTo(-30, sy + 8); c.quadraticCurveTo(0, sy - puff - 10, 30, sy + 8); c.quadraticCurveTo(0, sy - puff + 4, -30, sy + 8);
        c.save(); c.shadowColor = "rgba(30,20,10,.45)"; c.shadowOffsetX = 9; c.shadowOffsetY = 14; c.shadowBlur = 6;
        c.fillStyle = grad(c, -30, 30, "#a8a29e", "#fffbeb", "#d6d3d1"); c.fill(); c.restore();
        box(c, -2.5, sy - 14, 5, 22, 2, "#78350f"); ball(c, 0, sy - 14, 4, "#b45309");
      });
    } else if (ship.id === "speed") {
      path(c, [[0, -58], [18, -18], [0, -26], [-18, -18]], "#0ea5e9");
      box(c, -16, -10, 32, 16, 8, "#0f172a"); box(c, -16, -18, 32, 16, 8, grad(c, -16, 16, "#0f172a", "#38bdf8", "#020617"));
    } else {
      block(c, -21, -48, 42, 42, 10, "#e2e8f0"); block(c, -15, -54, 30, 32, 8, "#f1f5f9");
      for (var wx = -8; wx <= 8; wx += 8) { disc(c, wx, -17, 2.6, "#0369a1"); disc(c, wx, -2, 2.6, "#0369a1"); }
      box(c, -7, -52, 14, 16, 5, grad(c, -7, 7, "#991b1b", "#f87171", "#7f1d1d")); disc(c, 0, -51, 5, "#111827");
    }
    if (gear.armor) { c.strokeStyle = "#94a3b8"; c.lineWidth = 5; c.beginPath(); c.moveTo(-31, 30); c.lineTo(-31, -28); c.lineTo(0, -74); c.lineTo(31, -28); c.lineTo(31, 30); c.stroke(); }
    if (gear.engine) { box(c, -19, 70, 12, 10, 3, "#475569"); box(c, 7, 70, 12, 10, 3, "#475569"); }
    if (gear.radar) { c.save(); c.translate(18, 56); c.rotate(time * 3); box(c, -9, -2, 18, 4, 2, "#e2e8f0"); c.restore(); disc(c, 18, 56, 3, "#ef4444"); }
    if (gear.magnet) { c.strokeStyle = "#dc2626"; c.lineWidth = 4; c.beginPath(); c.arc(-17, 56, 6, 0, Math.PI); c.stroke(); }
    c.fillStyle = "rgba(60,30,10,.3)"; c.beginPath(); c.ellipse(7, 63, 19, 8, 0, 0, TAU); c.fill();
    drawCaptain(c, cap, 0, 26, 1.2);
    c.restore();
  }

  function activeGear() {
    var o = {};
    GEAR.forEach(function (x) { o[x.id] = save.owned.indexOf(x.id) >= 0 && save.on[x.id] !== false; });
    return o;
  }

  /* ---------- 共用遊戲核心 ---------- */
  var state = "menu", game = GAMES[0], mode = null, ship, cap, gear;
  var parts = [], pops = [], keys = {};
  var earned = 0, lives = 3, hits = 0, elapsed = 0, hurt = 0, shake = 0, t = 0, scroll = 0, last = 0;
  var banner = { text: "", life: 0 };
  var pointer = { down: false, x: 0, y: 0 };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function axis(neg, neg2, pos, pos2) { return (keys[pos] || keys[pos2] ? 1 : 0) - (keys[neg] || keys[neg2] ? 1 : 0); }
  function say(text) { banner.text = text; banner.life = 2.4; }
  function burst(x, y, color, n, power) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * TAU, v = power * (0.3 + Math.random());
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 4, color: color, life: 1, decay: 1.8 });
    }
  }
  function pop(x, y, text, color) { pops.push({ x: clamp(x, 50, W - 50), y: y, text: text, color: color || "255,255,255", life: 1.2 }); }
  function earn(base, x, y, label) {
    var n = Math.max(1, Math.round(base * 0.5 * (gear.radar ? 1.5 : 1)));
    earned += n; save.coins += n; persist(); coinSound();
    pop(x, y, (label ? label + " " : "") + "+" + n, "253,224,71");
    burst(x, y, "253,224,71", 10, 90);
  }
  function crash(x, y, label) {
    hurt = 1.4; shake = 1; hits++; lives--; boomSound();
    burst(x, y, "251,146,60", 26, 190); burst(x, y, "255,255,255", 16, 130);
    pop(x, y, label || "蹦！");
  }

  function start(g_) {
    audioOn();
    game = g_; ship = find(SHIPS, save.ship); cap = find(CAPTAINS, save.captain); gear = activeGear();
    lives = ship.lives + (gear.armor ? 1 : 0); hits = 0; earned = 0; elapsed = 0; hurt = 0; shake = 0; scroll = 0;
    parts = []; pops = []; keys = {}; pointer.down = false; banner.life = 0;
    state = "play";
    mode = MODES[game.id]();
    $("home").hidden = $("dialog").hidden = true; $("pause").hidden = false;
    if (document.activeElement) document.activeElement.blur();
  }

  function dialog(title, msg, mainText, mainAction) {
    $("title").textContent = title; $("msg").textContent = msg;
    $("main").textContent = mainText; $("main").onclick = mainAction;
    $("dialog").hidden = false; $("home").hidden = true; $("pause").hidden = true;
  }
  function pause() {
    if (state !== "play") return;
    state = "pause"; keys = {}; pointer.down = false;
    dialog("⚓ 下錨休息", "本趟已賺 " + earned + " 金幣", "繼續遊戲", function () {
      audioOn(); state = "play"; $("dialog").hidden = true; $("pause").hidden = false; $("main").blur();
    });
  }
  function toHome() {
    state = "menu"; mode = null; keys = {}; parts = []; pops = []; shake = 0;
    $("dialog").hidden = true; $("pause").hidden = true; $("home").hidden = false;
    renderHome();
  }
  function finish(title, note) {
    if (state !== "play") return;
    state = "over";
    var stars = game.stars.filter(function (need) { return earned >= need; }).length, bonus = stars * 20;
    save.coins += bonus;
    save.stars[game.id] = Math.max(save.stars[game.id] || 0, stars);
    save.best[game.id] = Math.max(save.best[game.id] || 0, earned);
    persist();
    var again = game;
    dialog(title + " " + "★".repeat(stars) + "☆".repeat(3 - stars),
      (note ? note + "　" : "") + "本趟賺 " + earned + " 金幣" + (bonus ? "，星等獎金 " + bonus : "") + "。目前共有 " + save.coins + " 金幣。",
      "再玩一次", function () { start(again); });
  }

  var MODES = {};

  /* ---------- 場景動物（觀賞用，不會碰撞），(0,0) 為中心，面向右 ---------- */
  function egg(x, y, rx, ry, hex, rot) {
    g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(rx / 20, ry / 20); ball(g, 0, 0, 20, hex); g.restore();
  }
  function fin(pts, hex) {
    var q = g.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]);
    q.addColorStop(0, shade(hex, 0.25)); q.addColorStop(1, shade(hex, -0.4)); path(g, pts, q);
  }
  function eye(x, y, r) { disc(g, x, y, r, "#fff"); disc(g, x + r * 0.2, y, r * 0.6, "#0f172a"); }
  function ripple(y, r) { g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2.5; g.beginPath(); g.ellipse(0, y, r, r * 0.28, 0, 0, TAU); g.stroke(); }
  function floe(w) { prism(g, [[-w, 6], [-w * 0.6, -8], [w * 0.5, -10], [w, 4], [w * 0.55, 18], [-w * 0.6, 17]], 8, "#f0f9ff", "#7dd3fc"); }
  var CRITTERS = {
    dolphin: function (ph) {
      var hop = Math.sin(t * 2.4 + ph);
      ripple(22, 30);
      g.translate(0, -Math.max(0, hop) * 34); g.rotate(-Math.cos(t * 2.4 + ph) * 0.45);
      fin([[-30, 0], [-50, -15], [-46, 13]], "#3b82a6"); fin([[-6, -11], [4, -30], [14, -10]], "#3b82a6");
      egg(0, 0, 34, 14, "#5aa9c9"); egg(6, 6, 24, 7, "#e0f2fe"); egg(36, 2, 12, 4.5, "#5aa9c9"); fin([[4, 8], [-6, 24], [15, 11]], "#3b82a6"); eye(23, -3, 3);
    },
    flyingfish: function (ph) {
      var y = -Math.abs(Math.sin(t * 2 + ph)) * 26, flap = Math.sin(t * 22 + ph) * 6;
      ripple(16, 18); g.translate(0, y);
      [[-12, -18, -24], [10, 14, 0]].forEach(function (f, i) {
        for (var k = 0; k < 2; k++) {
          var x = k * 34 - 18, yy = k * 14;
          fin([[x, yy], [x - 14, yy - 7], [x - 14, yy + 7]], "#2563eb");
          fin([[x + 2, yy], [x - 8, yy + (i ? 20 + flap : -20 - flap)], [x + 12, yy]], "#bae6fd");
          if (i) { egg(x, yy, 15, 5.5, "#60a5fa"); eye(x + 9, yy - 1, 2.2); }
        }
      });
    },
    whale: function (ph) {
      ripple(16, 56);
      if (Math.sin(t * 1.3 + ph) > 0) { g.strokeStyle = "#e0f2fe"; g.lineWidth = 3; [-1, 0, 1].forEach(function (d) { g.beginPath(); g.moveTo(14, -22); g.quadraticCurveTo(14 + d * 4, -52, 14 + d * 17, -42); g.stroke(); }); }
      fin([[-38, 0], [-66, -24], [-60, 6]], "#334e8a"); egg(0, 0, 46, 24, "#4a6fb5"); egg(10, 11, 32, 11, "#cbd5e1"); eye(30, -3, 3.5);
    },
    gull: function (ph) {
      var f = Math.sin(t * 8 + ph) * 11;
      [-1, 1].forEach(function (d) { fin([[0, -3], [d * 30, -f - 4], [d * 9, 5]], "#e2e8f0"); });
      egg(0, 2, 8, 11, "#fff"); egg(0, -9, 6, 6, "#fff"); fin([[-3, -13], [0, -21], [3, -13]], "#f59e0b"); eye(3, -10, 1.6);
    },
    turtle: function (ph) {
      var f = Math.sin(t * 3 + ph) * 0.4;
      [[-18, -15, -1], [18, -15, 1], [-18, 15, 1], [18, 15, -1]].forEach(function (l) { egg(l[0], l[1], 13, 6, "#4d9a5b", f * l[2] + l[0] * l[1] / 500); });
      egg(31, 0, 11, 9, "#63b06f"); eye(35, -4, 2.5); egg(0, 0, 26, 21, "#3f7d46");
      [[-9, -6], [9, -6], [0, 8]].forEach(function (q) { egg(q[0], q[1], 8, 6, "#86a94a"); });
    },
    jelly: function (ph) {
      var pulse = 1 + Math.sin(t * 4 + ph) * 0.12;
      g.shadowColor = "#67e8f9"; g.shadowBlur = 18; egg(0, -4, 18 * pulse, 15 / pulse, "#a5f3fc"); g.shadowBlur = 0;
      g.strokeStyle = "rgba(165,243,252,.8)"; g.lineWidth = 2.5;
      for (var i = -12; i <= 12; i += 8) { g.beginPath(); g.moveTo(i, 7); g.quadraticCurveTo(i + Math.sin(t * 5 + i + ph) * 8, 20, i, 32); g.stroke(); }
    },
    sharkfin: function () {
      ripple(12, 30); fin([[-18, 12], [6, -26], [18, 12]], "#64748b"); fin([[-34, 12], [-40, -4], [-24, 12]], "#475569");
    },
    penguin: function (ph) {
      floe(36); g.translate(0, -18); g.rotate(Math.sin(t * 4 + ph) * 0.14);
      [-1, 1].forEach(function (d) { egg(d * 14, 2, 4.5, 14, "#1f2937", -d * (0.4 + Math.sin(t * 6 + ph) * 0.25)); egg(d * 6, 20, 7, 4, "#f59e0b"); });
      egg(0, 2, 15, 20, "#1f2937"); egg(0, 6, 10, 14, "#f8fafc"); egg(0, -17, 12, 12, "#1f2937"); eye(-4.5, -19, 3); eye(4.5, -19, 3); fin([[-4, -14], [0, -7], [4, -14]], "#f59e0b");
    },
    seal: function (ph) {
      floe(46); g.translate(0, -10);
      fin([[-26, 6], [-44, -4], [-40, 14]], "#78716c"); egg(-4, 4, 30, 14, "#a8a29e", -0.08); egg(10, 13, 14, 5, "#78716c", 0.3);
      var ny = Math.sin(t * 2 + ph) * 3;
      egg(21, -9 + ny, 15, 14, "#a8a29e"); egg(27, -4 + ny, 9, 6, "#d6d3d1"); disc(g, 30, -7 + ny, 2.6, "#1c1917"); eye(18, -13 + ny, 3); eye(27, -13 + ny, 3);
    },
    bear: function (ph) {
      floe(58); g.translate(0, -24);
      [-24, -8, 10, 24].forEach(function (x, i) { egg(x, 17 + (i % 2) * 2, 8, 12, "#e7e5e4"); });
      egg(-4, 0, 34, 21, "#f8fafc"); egg(-36, -4, 6, 6, "#f8fafc");
      var ny = Math.sin(t * 1.6 + ph) * 3;
      egg(21, -24 + ny, 6, 6, "#f1f5f9"); egg(39, -24 + ny, 6, 6, "#f1f5f9"); egg(31, -12 + ny, 17, 16, "#f8fafc"); egg(42, -7 + ny, 10, 8, "#e7e5e4");
      disc(g, 48, -9 + ny, 3.4, "#1c1917"); disc(g, 30, -15 + ny, 2.4, "#1c1917"); disc(g, 40, -16 + ny, 2.4, "#1c1917");
    }
  };
  function critter(kind, x, y, scale, dir, ph) {
    g.save(); g.translate(x, y); g.scale(scale * dir, scale); CRITTERS[kind](ph); g.restore();
  }

  /* ---------- 遊戲一：遠洋航行（閃避收集，場景隨時間變換） ---------- */
  var SCENES = [
    { name: "☀ 晴空港口", life: ["dolphin", "flyingfish"], top: "#38bdf8", bottom: "#075985", dark: 0, storm: 0, ice: 0 },
    { name: "🌇 夕陽海峽", life: ["whale", "gull"], top: "#fb923c", bottom: "#5b2a6e", dark: 0, storm: 0, ice: 0 },
    { name: "🌙 月夜航線", life: ["jelly", "turtle"], top: "#1e3a8a", bottom: "#020617", dark: 1, storm: 0, ice: 0 },
    { name: "⛈ 暴風外海", life: ["sharkfin", "whale"], top: "#64748b", bottom: "#0f2a3d", dark: 0, storm: 1, ice: 0 },
    { name: "❄ 極地冰海", life: ["penguin", "seal", "bear"], top: "#a5f3fc", bottom: "#155e75", dark: 0, storm: 0, ice: 1 }
  ];
  var SCENE_TIME = 8;
  function mix(a, b, k) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    return "rgb(" + [16, 8, 0].map(function (s) { return Math.round(((x >> s) & 255) * (1 - k) + ((y >> s) & 255) * k); }).join(",") + ")";
  }
  // 回傳目前場景，換景時用 4 秒漸變
  function sceneAt(time) {
    var i = Math.min(SCENES.length - 1, Math.floor(time / SCENE_TIME)), cur = SCENES[i], prev = SCENES[Math.max(0, i - 1)];
    var k = i ? clamp((time - i * SCENE_TIME) / 2, 0, 1) : 1;
    var lerp = function (key) { return prev[key] * (1 - k) + cur[key] * k; };
    return { index: i, name: cur.name, life: cur.life, top: mix(prev.top, cur.top, k), bottom: mix(prev.bottom, cur.bottom, k),
             dark: lerp("dark"), storm: lerp("storm"), ice: lerp("ice") };
  }
  function water(top, bottom, flow) {
    var sea = g.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, top); sea.addColorStop(1, bottom);
    g.fillStyle = sea; g.fillRect(-20, -20, W + 40, H + 40);
    g.lineCap = "round";
    var i, x, y;
    for (var layer = 0; layer < 2; layer++) {
      g.strokeStyle = "rgba(255,255,255," + (layer ? 0.22 : 0.09) + ")"; g.lineWidth = layer ? 2.5 : 7;
      for (i = 0; i < 22; i++) {
        x = (i * 137 + layer * 71) % W + Math.sin(t * 1.3 + i) * 9;
        y = (i * 97 + layer * 40 + flow * (layer ? 1 : 0.5) + t * 12) % (H + 80) - 40;
        g.beginPath(); g.moveTo(x - 22, y); g.quadraticCurveTo(x - 6, y - 9, x + 6, y); g.quadraticCurveTo(x + 16, y + 6, x + 28, y - 1); g.stroke();
      }
    }
    for (i = 0; i < 40; i++) {
      var tw = Math.sin(t * 3 + i * 2.3);
      if (tw > 0.6) disc(g, (i * 89) % W, (i * 151 + flow * 0.7) % H, (tw - 0.6) * 5, "rgba(255,255,255,.8)");
    }
  }

  function drawItem(o) {
    g.save(); g.translate(o.x, o.y + Math.sin(t * 3 + o.phase) * 3);
    g.fillStyle = "rgba(2,20,40,.3)"; g.beginPath(); g.ellipse(9, 20, 28, 12, 0, 0, TAU); g.fill();
    g.strokeStyle = "rgba(255,255,255,.4)"; g.lineWidth = 3;
    g.beginPath(); g.ellipse(0, 14, 32 + Math.sin(t * 4 + o.phase) * 3, 13, 0, 0, TAU); g.stroke();
    if (o.type === "coin") {
      var w = Math.abs(Math.cos(t * 3 + o.phase)) * 0.75 + 0.25;
      g.translate(0, -4); g.shadowColor = "#fde047"; g.shadowBlur = 16;
      for (var e = 6; e > 0; e -= 2) { g.save(); g.translate(e, 0); g.scale(w, 1); disc(g, 0, 0, 18, "#92400e"); g.restore(); }
      g.shadowBlur = 0; g.scale(w, 1); ball(g, 0, 0, 18, "#f59e0b"); ball(g, 0, 0, 12, "#fcd34d");
      g.fillStyle = "#92400e"; g.font = "bold 16px sans-serif"; g.textAlign = "center"; g.fillText("$", 0, 6);
    } else if (o.type === "crate") {
      g.rotate(Math.sin(t + o.phase) * 0.15);
      block(g, -20, -22, 40, 32, 14, "#c2701c");
      g.strokeStyle = "#fde68a"; g.lineWidth = 2.5; g.strokeRect(-15, -17, 30, 22);
      g.beginPath(); g.moveTo(-15, -17); g.lineTo(15, 5); g.moveTo(15, -17); g.lineTo(-15, 5); g.stroke();
    } else if (o.type === "chest") {
      g.shadowColor = "#fde047"; g.shadowBlur = 22; block(g, -23, -8, 46, 16, 14, "#8a3412"); g.shadowBlur = 0;
      box(g, -23, -26, 46, 20, 9, grad(g, -23, 23, "#7c2d12", "#c2410c", "#431407"));
      box(g, -23, -9, 46, 5, 1, "#fbbf24"); box(g, -16, -26, 5, 20, 1, "#fbbf24"); box(g, 11, -26, 5, 20, 1, "#fbbf24");
      ball(g, 0, -3, 6, "#fcd34d");
    } else if (o.type === "rock") {
      path(g, [[-34, 14], [-22, -18], [-4, -36], [10, -20], [22, -26], [34, 14], [8, 26], [-18, 24]], "#57534e");
      path(g, [[-34, 14], [-22, -18], [-4, -36], [-10, -6], [-18, 24]], "#8b857f");
      path(g, [[-22, -18], [-4, -36], [10, -20], [-10, -6]], "#d6d3d1");
      path(g, [[10, -20], [22, -26], [34, 14], [8, 26], [2, 2]], "#292524");
    } else if (o.type === "ice") {
      path(g, [[-36, 14], [-20, -30], [-6, -14], [12, -42], [34, 8], [14, 26], [-20, 26]], "#bae6fd");
      path(g, [[-36, 14], [-20, -30], [-10, -2], [-20, 26]], "#e0f2fe");
      path(g, [[12, -42], [34, 8], [14, 26], [2, -4]], "#38bdf8");
      path(g, [[-20, -30], [-6, -14], [-10, -2]], "#fff");
      path(g, [[12, -42], [-6, -14], [2, -4]], "#f0f9ff");
    } else {
      g.translate(0, -6); g.rotate(t + o.phase);
      for (var i = 0; i < 8; i++) { g.rotate(TAU / 8); box(g, -3, -27, 6, 12, 2, "#475569"); ball(g, 0, -26, 4, "#94a3b8"); }
      ball(g, 0, 0, 19, "#334155");
      disc(g, 0, 0, 4, Math.sin(t * 8) > 0 ? "#ef4444" : "#7f1d1d");
    }
    g.restore();
  }

  var VALUE = { coin: 5, crate: 10, chest: 40 };

  MODES.voyage = function () {
    var p = { x: W / 2, y: H - 150, tx: W / 2, ty: H - 150 }, items = [], spawn = 0.5, scene = sceneAt(0), seen = 0, drag = null, animals = [], born = 0, nextAnimal = 0;
    function addAnimal(y) {
      var side = born % 2 ? 1 : -1, kind = scene.life[born % scene.life.length];
      animals.push({ kind: kind, x: W / 2 + side * (130 + Math.random() * 55), y: y, dir: -side, ph: Math.random() * TAU,
                     vx: /dolphin|flyingfish|gull|sharkfin|turtle|whale/.test(kind) ? -side * (kind === "whale" ? 10 : 28) : 0 });
      born++;
    }
    function newScene() { animals = []; born = 0; addAnimal(240); addAnimal(430); nextAnimal = 1.6; }
    newScene();
    say(scene.name);
    return {
      down: function (q) { drag = q; },
      move: function (q) { if (drag) { p.tx += (q.x - drag.x) * 1.2; p.ty += (q.y - drag.y) * 1.2; drag = q; } },
      up: function () { drag = null; },
      hint: function () { return scene.name; },
      update: function (dt) {
        scene = sceneAt(elapsed);
        if (scene.index !== seen) { seen = scene.index; say(scene.name); newScene(); earn(30, W / 2, 200, "抵達新海域"); }
        var speed = 140 + scene.index * 28;
        scroll += speed * dt;
        var move = ship.move * (gear.engine ? 1.2 : 1);
        var kx = axis("arrowleft", "a", "arrowright", "d"), ky = axis("arrowup", "w", "arrowdown", "s"), len = Math.hypot(kx, ky) || 1;
        p.tx += kx / len * move * dt; p.ty += ky / len * move * dt;
        p.tx += Math.sin(elapsed * 0.9) * 75 * scene.storm * dt;
        p.tx = clamp(p.tx, 34, W - 34); p.ty = clamp(p.ty, 130, H - 80);
        var dx = p.tx - p.x, dy = p.ty - p.y, dist = Math.hypot(dx, dy), step = Math.min(dist, move * dt);
        if (dist > 0.1) { p.x += dx / dist * step; p.y += dy / dist * step; }

        nextAnimal -= dt;
        if (nextAnimal <= 0) { addAnimal(-60); nextAnimal = 1.8; }
        animals.forEach(function (a) { a.y += speed * 0.55 * dt; a.x += a.vx * dt; });
        animals = animals.filter(function (a) { return a.y < H + 90; });

        spawn -= dt;
        if (spawn <= 0) {
          var type, r = Math.random();
          if (Math.random() < 0.3 + scene.index * 0.04) type = scene.ice > 0.5 ? "ice" : r < 0.65 ? "rock" : "mine";
          else type = r < 0.62 ? "coin" : r < 0.92 ? "crate" : "chest";
          items.push({ type: type, x: 36 + Math.random() * (W - 72), y: -60, phase: Math.random() * TAU });
          spawn = (0.8 - scene.index * 0.06) * (0.6 + Math.random() * 0.8);
        }
        for (var i = 0; i < 2; i++) parts.push({ x: p.x + (Math.random() - 0.5) * 34, y: p.y + 70, vx: (Math.random() - 0.5) * 30, vy: speed * 0.8, r: 3 + Math.random() * 5, color: "255,255,255", life: 0.7, decay: 0.9 });

        items.forEach(function (o) {
          o.y += speed * dt;
          var good = VALUE[o.type];
          if (good && gear.magnet) {
            var mx = p.x - o.x, my = p.y - o.y, md = Math.hypot(mx, my);
            if (md < 150 && md > 1) { o.x += mx / md * 260 * dt; o.y += my / md * 260 * dt; }
          }
          var ex = (o.x - p.x) / 46, ey = (o.y - p.y) / (good ? 86 : 80);
          if (ex * ex + ey * ey > 1) return;
          if (good) { o.done = true; earn(good, o.x, o.y); }
          else if (hurt <= 0) { o.done = true; crash(o.x, o.y); }
        });
        items = items.filter(function (o) { return !o.done && o.y < H + 70; });
        if (lives <= 0) finish("🛟 返港維修", "航行到「" + scene.name + "」");
        else if (elapsed >= SCENE_TIME * SCENES.length) finish("🏆 環球航行完成", "");
      },
      draw: function () {
        var i, x, y;
        water(scene.top, scene.bottom, scroll);
        var showAnimals = function () { animals.forEach(function (a) { critter(a.kind, a.x, a.y, 1, a.dir, a.ph); }); };
        if (scene.dark < 0.5) showAnimals();
        drawParts();
        items.forEach(drawItem);
        if (!(hurt > 0 && Math.floor(hurt * 12) % 2)) drawShip(g, ship, cap, p.x, p.y + Math.sin(t * 2) * 2, 1, (p.tx - p.x) * 0.0025, t, gear);
        if (scene.dark > 0.01) {
          var lamp = g.createRadialGradient(p.x, p.y - 60, 80, p.x, p.y - 60, 330);
          lamp.addColorStop(0, "rgba(2,6,23,0)"); lamp.addColorStop(1, "rgba(2,6,23," + 0.93 * scene.dark + ")");
          g.fillStyle = lamp; g.fillRect(-20, -20, W + 40, H + 40);
        }
        if (scene.dark >= 0.5) { g.globalAlpha = 0.85; showAnimals(); g.globalAlpha = 1; }
        if (scene.storm > 0.01) {
          g.strokeStyle = "rgba(226,232,240," + 0.4 * scene.storm + ")"; g.lineWidth = 1.2; g.beginPath();
          for (i = 0; i < 80; i++) { x = (i * 61 + t * 90) % W; y = (i * 113 + t * 720) % H; g.moveTo(x, y); g.lineTo(x + 5, y + 18); }
          g.stroke();
          if (scene.storm > 0.9 && t % 7 < 0.12) { g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(-20, -20, W + 40, H + 40); }
        }
        if (scene.ice > 0.01) for (i = 0; i < 50; i++) disc(g, (i * 73 + Math.sin(t + i) * 30 + W) % W, (i * 131 + t * 60) % H, 1.8, "rgba(255,255,255," + 0.85 * scene.ice + ")");
        progress(elapsed / (SCENE_TIME * SCENES.length));
      }
    };
  };

  /* 側視場景用的天空：依進度由白天、黃昏到夜晚 */
  function sky(k, horizon) {
    var stops = [["#7dd3fc", "#e0f2fe"], ["#7c3aed", "#fdba74"], ["#020617", "#1e3a8a"]];
    var v = clamp(k, 0, 1) * 2, i = Math.min(1, Math.floor(v)), f = v - i;
    var q = g.createLinearGradient(0, 0, 0, horizon);
    q.addColorStop(0, mix(stops[i][0], stops[i + 1][0], f)); q.addColorStop(1, mix(stops[i][1], stops[i + 1][1], f));
    g.fillStyle = q; g.fillRect(-20, -20, W + 40, horizon + 20);
    if (v < 1.6) ball(g, 390, 90 + v * 90, 30, v < 0.7 ? "#fde047" : "#fb923c");
    else { ball(g, 390, 100, 24, "#e2e8f0"); for (var s = 0; s < 30; s++) disc(g, (s * 97) % W, (s * 53) % (horizon - 30), 1.3, "#fff"); }
  }

  /* ---------- 遊戲二：海上釣魚（放鉤、收線） ---------- */
  MODES.fishing = function () {
    var SEA = 210, LIMIT = 40, boat = W / 2, hook = SEA + 30, catchOf = null, holding = false, fish = [], spawn = 0;
    var KINDS = {
      small: { v: 8, r: 16, speed: 90, color: "#fb923c", depth: [260, 400] },
      mid: { v: 20, r: 24, speed: 70, color: "#38bdf8", depth: [380, 540] },
      gold: { v: 60, r: 20, speed: 160, color: "#facc15", depth: [500, 660] },
      chest: { v: 45, r: 22, speed: 0, color: "#92400e", depth: [670, 680] },
      jelly: { v: 0, r: 20, speed: 45, color: "#f472b6", depth: [320, 640] }
    };
    function add(name) {
      var k = KINDS[name], dir = Math.random() < 0.5 ? 1 : -1;
      fish.push({ kind: name, k: k, dir: dir, x: name === "chest" ? 40 + Math.random() * (W - 80) : dir > 0 ? -40 : W + 40,
                  y: k.depth[0] + Math.random() * (k.depth[1] - k.depth[0]), phase: Math.random() * TAU });
    }
    ["small", "small", "mid", "gold", "jelly", "chest"].forEach(function (n) { add(n); fish[fish.length - 1].x = 40 + Math.random() * (W - 80); });
    say("按住放魚鉤，放開收線");
    function drawFish(f) {
      var r = f.k.r;
      g.save(); g.translate(f.x, f.y + Math.sin(t * 3 + f.phase) * 3);
      if (f.kind === "jelly") {
        g.strokeStyle = "#f9a8d4"; g.lineWidth = 3;
        for (var i = -12; i <= 12; i += 8) { g.beginPath(); g.moveTo(i, 4); g.quadraticCurveTo(i + Math.sin(t * 5 + i) * 7, 18, i, 30); g.stroke(); }
        g.beginPath(); g.arc(0, 4, r, Math.PI, TAU); g.closePath(); g.fillStyle = "#f472b6"; g.fill();
        disc(g, -7, -7, 5, "rgba(255,255,255,.5)");
      } else if (f.kind === "chest") {
        block(g, -20, -6, 40, 18, 8, "#8a3412"); box(g, -20, -16, 40, 12, 6, "#c2410c"); ball(g, 0, -3, 5, "#fcd34d");
      } else {
        g.scale(f.dir, 1);
        path(g, [[-r, 0], [-r * 1.7, -r * 0.7], [-r * 1.7, r * 0.7]], shade(f.k.color, -0.25));
        var q = g.createLinearGradient(0, -r * 0.7, 0, r * 0.7);
        q.addColorStop(0, shade(f.k.color, -0.2)); q.addColorStop(0.45, f.k.color); q.addColorStop(1, shade(f.k.color, 0.6));
        g.fillStyle = q; g.beginPath(); g.ellipse(0, 0, r * 1.25, r * 0.72, 0, 0, TAU); g.fill();
        disc(g, r * 0.7, -r * 0.18, r * 0.2, "#fff"); disc(g, r * 0.76, -r * 0.18, r * 0.1, "#0f172a");
      }
      g.restore();
    }
    return {
      down: function (q) { holding = true; boat = clamp(q.x, 80, W - 80); },
      move: function (q) { if (holding) boat = clamp(q.x, 80, W - 80); },
      up: function () { holding = false; },
      hint: function () { return "剩 " + Math.max(0, Math.ceil(LIMIT - elapsed)) + " 秒"; },
      update: function (dt) {
        boat = clamp(boat + axis("arrowleft", "a", "arrowright", "d") * 190 * (gear.engine ? 1.3 : 1) * dt, 80, W - 80);
        var lower = holding || keys[" "] || keys.arrowdown || keys.s;
        hook = clamp(hook + (lower && !catchOf ? 280 : -(catchOf ? 230 : 320)) * dt, SEA + 30, H - 30);
        spawn -= dt;
        if (spawn <= 0) {
          var r = Math.random();
          add(r < 0.42 ? "small" : r < 0.65 ? "mid" : r < 0.77 ? "gold" : r < 0.85 ? "chest" : "jelly");
          if (fish.filter(function (f) { return f.kind === "chest"; }).length > 2) fish.pop();
          spawn = 0.75;
        }
        var reach = gear.magnet ? 20 : 4;
        fish.forEach(function (f) {
          f.x += f.dir * f.k.speed * dt;
          if (hurt > 0 || Math.hypot(f.x - boat, f.y - hook) > f.k.r + reach + 8) return;
          if (f.kind === "jelly") {
            f.done = true; catchOf = null; crash(boat, hook, "蹦！被水母電到");
          } else if (!catchOf) { f.done = true; catchOf = f; }
        });
        fish = fish.filter(function (f) { return !f.done && f.x > -60 && f.x < W + 60; });
        if (catchOf && hook <= SEA + 31) { earn(catchOf.k.v, boat, SEA - 70, "上鉤"); catchOf = null; }
        if (lives <= 0) finish("🛟 漁網破了", "");
        else if (elapsed >= LIMIT) finish("🎣 滿載而歸", "");
      },
      draw: function () {
        sky(elapsed / LIMIT, SEA);
        var sea = g.createLinearGradient(0, SEA, 0, H);
        sea.addColorStop(0, "#0ea5e9"); sea.addColorStop(1, "#04203a");
        g.fillStyle = sea; g.fillRect(-20, SEA, W + 40, H - SEA + 20);
        for (var i = 0; i < 4; i++) path(g, [[i * 140 + 20, SEA], [i * 140 + 60, SEA], [i * 140 - 10 + Math.sin(t + i) * 30, H], [i * 140 - 90, H]], "rgba(255,255,255,.05)");
        path(g, [[-10, H], [-10, H - 26], [110, H - 40], [230, H - 16], [360, H - 46], [W + 10, H - 20], [W + 10, H]], "#3f2d1f");
        fish.forEach(drawFish);
        var phase = Math.min(2, Math.floor(elapsed / (LIMIT / 3)));
        var glide = function (speed, offset) { return (t * speed + offset) % (W + 160) - 80; };
        if (phase === 0) {
          critter("dolphin", glide(45, 60), SEA - 6, 0.8, 1, 0); critter("flyingfish", W - glide(70, 330), SEA - 14, 0.8, -1, 1); critter("gull", glide(35, 200), 110, 0.8, 1, 2);
        } else if (phase === 1) {
          critter("whale", glide(16, 120), SEA - 8, 0.85, 1, 0); critter("gull", W - glide(45, 0), 100, 0.9, -1, 1); critter("gull", W - glide(45, 50), 130, 0.7, -1, 3);
        } else {
          critter("jelly", glide(12, 90), SEA - 22, 0.8, 1, 0); critter("jelly", W - glide(9, 300), SEA - 30, 0.65, 1, 2); critter("turtle", glide(24, 380), SEA + 2, 0.8, 1, 1);
        }
        // 側視漁船
        var by = SEA - 8 + Math.sin(t * 2) * 3;
        prism(g, [[boat - 80, by - 14], [boat + 66, by - 14], [boat + 46, by + 14], [boat - 62, by + 14]], 7,
          grad(g, boat - 80, boat + 66, shade(ship.hull, -0.15), shade(ship.hull, 0.35), shade(ship.hull, -0.3)), ship.hull);
        block(g, boat - 62, by - 52, 42, 32, 8, "#e2e8f0"); box(g, boat - 54, by - 45, 26, 13, 3, "#0369a1");
        drawCaptain(g, cap, boat + 2, by - 40, 1);
        g.strokeStyle = "#78350f"; g.lineWidth = 4; g.beginPath(); g.moveTo(boat + 14, by - 22); g.quadraticCurveTo(boat + 40, by - 70, boat + 62, by - 58); g.stroke();
        g.strokeStyle = "#f8fafc"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(boat + 62, by - 58); g.lineTo(boat, hook); g.stroke();
        g.strokeStyle = "#e2e8f0"; g.lineWidth = 3; g.beginPath(); g.arc(boat - 5, hook, 6, 0, Math.PI * 1.25); g.stroke();
        if (catchOf) { var sx = catchOf.x, sy = catchOf.y; catchOf.x = boat; catchOf.y = hook + 16; drawFish(catchOf); catchOf.x = sx; catchOf.y = sy; }
        drawParts();
        progress(elapsed / LIMIT);
      }
    };
  };

  /* ---------- 遊戲三：港口疊貨櫃（抓時機） ---------- */
  MODES.stack = function () {
    var LIMIT = 40, BH = 34, BW = 160, BASE = H - 120, COLORS = ["#16a34a", "#f59e0b", "#2563eb", "#e11d48", "#7c3aed", "#0891b2"];
    var tower = [{ x: W / 2 - 100, w: 200, color: "#475569" }], swing = 0, falling = null, camera = 0;
    var margin = 99, collapse = null, tipped = null;
    say("整疊重心不能偏出支撐範圍！");
    function topY(i) { return BASE - i * BH; }
    var cur = { x: 0, w: BW, color: COLORS[0] };
    function drop() { if (!falling && !collapse && !tipped) falling = { x: cur.x, w: cur.w, color: cur.color, y: 120 - camera, v: 0 }; }

    // 由上往下檢查每個接觸面：上方所有貨櫃的重心必須落在接觸範圍內
    function balance() {
      var sum = 0, mass = 0, worst = { margin: 999, at: 0, dir: 0, pivot: 0 };
      for (var i = tower.length - 1; i >= 1; i--) {
        var b = tower[i], under = tower[i - 1];
        sum += (b.x + b.w / 2) * b.w; mass += b.w;
        var com = sum / mass, left = Math.max(b.x, under.x), right = Math.min(b.x + b.w, under.x + under.w);
        var m = Math.min(com - left, right - com);
        if (m < worst.margin) worst = { margin: m, at: i, dir: com > right - m - 0.01 && com - left > right - com ? 1 : -1, pivot: com - left > right - com ? right : left };
      }
      return worst;
    }
    function land() {
      var prev = tower[tower.length - 1], y = topY(tower.length);
      var offset = falling.x + falling.w / 2 - (prev.x + prev.w / 2);
      // 這一箱自己就站不住：翻落海裡，扣一顆心
      if (Math.abs(offset) > prev.w / 2) {
        tipped = { x: falling.x, w: falling.w, color: falling.color, y: y, v: 0, angle: 0, dir: offset > 0 ? 1 : -1 };
        crash(falling.x + falling.w / 2, y + camera, "蹦！滑下去了");
        falling = null; return;
      }
      var perfect = Math.abs(falling.x - prev.x) <= 8;
      tower.push({ x: perfect && tower.length > 1 ? prev.x : falling.x, w: falling.w, color: falling.color });
      falling = null; cur.color = COLORS[tower.length % COLORS.length];
      var now = balance();
      margin = now.margin;
      if (margin < 0) {
        collapse = { at: now.at, dir: now.dir, pivot: now.pivot, angle: 0, v: 0, time: 0 };
        shake = 1; boomSound(); pop(W / 2, 260, "重心不穩，倒啦！", "253,164,175");
      } else {
        earn(perfect ? 16 : 10, cur.w / 2 + tower[tower.length - 1].x, y + camera - 20, perfect ? "完美！" : "");
      }
    }
    return {
      down: drop,
      key: function (k) { if (k === " " || k === "arrowdown" || k === "s") drop(); },
      hint: function () { return (tower.length - 1) + " 層・剩 " + Math.max(0, Math.ceil(LIMIT - elapsed)) + " 秒"; },
      update: function (dt) {
        swing += dt * (1.9 + Math.min(1.2, tower.length * 0.06) - (gear.engine ? 0.3 : 0));
        cur.x = (W - cur.w) / 2 + Math.sin(swing) * ((W - cur.w) / 2 - 24);
        camera += (Math.max(0, tower.length * BH - 280) - camera) * Math.min(1, dt * 4);
        if (tipped) { tipped.v += 900 * dt; tipped.y += tipped.v * dt; tipped.x += tipped.dir * 90 * dt; tipped.angle += tipped.dir * 2.5 * dt; if (tipped.y + camera > H + 60) tipped = null; }
        if (collapse) {
          collapse.time += dt; collapse.v += 2.2 * dt; collapse.angle += collapse.v * dt * collapse.dir;
          if (collapse.time > 1.6) finish("💥 貨櫃倒了", "疊到 " + (tower.length - 1) + " 層");
          return;
        }
        if (falling) {
          falling.v += 1500 * dt; falling.y += falling.v * dt;
          if (falling.y >= topY(tower.length)) land();
        }
        if (lives <= 0) finish("🛟 收工了", "疊了 " + (tower.length - 1) + " 層");
        else if (elapsed >= LIMIT && !collapse) finish("🏗 時間到", "穩穩疊了 " + (tower.length - 1) + " 層");
      },
      draw: function () {
        sky((tower.length - 1) / 12, H);
        for (var c = 0; c < 4; c++) { var cx = (c * 170 + t * 8) % (W + 160) - 80, cy = 170 + c * 90 + camera * 0.3; g.globalAlpha = 0.45; disc(g, cx, cy, 22, "#fff"); disc(g, cx + 24, cy + 6, 17, "#fff"); disc(g, cx - 24, cy + 7, 15, "#fff"); g.globalAlpha = 1; }
        var sea = g.createLinearGradient(0, H - 190, 0, H);
        sea.addColorStop(0, "#0ea5e9"); sea.addColorStop(1, "#082f49");
        g.fillStyle = sea; g.fillRect(-20, H - 190, W + 40, 210);
        var floor = tower.length - 1, swim = function (speed, offset) { return (t * speed + offset) % (W + 160) - 80; };
        if (floor < 4) {
          critter("dolphin", swim(40, 40), H - 160, 0.9, 1, 0); critter("flyingfish", W - swim(65, 250), H - 35, 0.9, -1, 1); critter("gull", swim(30, 300), 180, 0.8, 1, 2);
        } else if (floor < 9) {
          critter("whale", swim(18, 90), H - 150, 0.9, 1, 0); critter("turtle", W - swim(22, 200), H - 30, 0.9, -1, 1); critter("gull", W - swim(45, 0), 200, 0.9, -1, 2);
        } else {
          critter("jelly", swim(14, 30), H - 150, 0.9, 1, 0); critter("jelly", W - swim(10, 260), H - 55, 1, 1, 2); critter("turtle", swim(20, 400), H - 25, 0.8, 1, 1);
        }
        g.save(); g.translate(0, camera);
        prism(g, [[40, BASE + BH], [440, BASE + BH], [400, BASE + 84], [80, BASE + 84]], 10, grad(g, 40, 440, shade(ship.hull, -0.2), shade(ship.hull, 0.3), shade(ship.hull, -0.35)), ship.hull);
        drawCaptain(g, cap, 70, BASE + 4, 1.1);
        // 越接近倒塌晃得越厲害
        var wobble = collapse ? 0 : clamp((28 - margin) / 28, 0, 1);
        function crate(b, i) {
          var dx = Math.sin(t * 7) * wobble * 5 * (i / tower.length);
          if (!i) { block(g, b.x, topY(0), b.w, BH - 8, 8, b.color); return; }
          block(g, b.x + dx, topY(i), b.w, BH - 7, 7, b.color);
          g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 2;
          for (var r = 10; r < b.w - 4; r += 13) { g.beginPath(); g.moveTo(b.x + dx + r, topY(i) + 4); g.lineTo(b.x + dx + r, topY(i) + BH - 11); g.stroke(); }
        }
        tower.forEach(function (b, i) { if (!collapse || i < collapse.at) crate(b, i); });
        if (collapse) {
          var py = topY(collapse.at) + BH;
          g.save(); g.translate(collapse.pivot, py + collapse.time * collapse.time * 60); g.rotate(collapse.angle); g.translate(-collapse.pivot, -py);
          tower.forEach(function (b, i) { if (i >= collapse.at) crate(b, i); });
          g.restore();
        }
        if (tipped) { g.save(); g.translate(tipped.x + tipped.w / 2, tipped.y + BH / 2); g.rotate(tipped.angle); block(g, -tipped.w / 2, -BH / 2, tipped.w, BH - 7, 7, tipped.color); g.restore(); }
        if (falling) block(g, falling.x, falling.y, falling.w, BH - 7, 7, falling.color);
        g.restore();
        box(g, 0, 90, W, 9, 2, "#f59e0b");
        if (!falling && !collapse && state !== "over") {
          g.strokeStyle = "#1f2937"; g.lineWidth = 2; g.beginPath();
          g.moveTo(cur.x + cur.w / 2, 98); g.lineTo(cur.x + 8, 120); g.moveTo(cur.x + cur.w / 2, 98); g.lineTo(cur.x + cur.w - 8, 120); g.stroke();
          box(g, cur.x + cur.w / 2 - 14, 86, 28, 16, 4, "#1f2937");
          block(g, cur.x, 120, cur.w, BH - 7, 7, cur.color);
        }
        if (wobble > 0.3 && Math.floor(t * 4) % 2) {
          g.fillStyle = "#fecaca"; g.strokeStyle = "#7f1d1d"; g.lineWidth = 4; g.textAlign = "center"; g.font = "bold 22px 'Microsoft JhengHei', sans-serif";
          g.strokeText("⚠ 重心不穩", W / 2, 224); g.fillText("⚠ 重心不穩", W / 2, 224);
        }
        drawParts();
        progress(elapsed / LIMIT);
      }
    };
  };

  /* ---------- 遊戲四：靠港停船（慣性操舵解謎） ---------- */
  var HARBORS = [
    { start: [240, 610, 0], berth: [170, 110, 140, 190], walls: [], spots: [[70, 230], [410, 420], [85, 500]] },
    { start: [100, 620, 0], berth: [300, 100, 130, 190], walls: [[0, 380, 280, 34]], spots: [[110, 200], [400, 490], [250, 540]] },
    { start: [390, 620, 0], berth: [40, 100, 130, 190], walls: [[190, 0, 34, 330], [190, 440, 290, 34]], spots: [[350, 200], [90, 420], [110, 590]] },
    { start: [80, 630, 0], berth: [320, 470, 130, 190], walls: [[170, 260, 34, 460], [170, 260, 180, 34]], spots: [[90, 170], [380, 180], [285, 380]] },
    { start: [240, 640, 0], berth: [175, 100, 130, 180], walls: [[0, 450, 190, 30], [300, 450, 180, 30], [90, 300, 300, 30]], spots: [[80, 190], [400, 210], [250, 385]] }
  ];
  MODES.dock = function () {
    var level = 0, s, a, v, hold, timer, holding = false, aim = { x: 0, y: 0 };
    function load() {
      var h = HARBORS[level];
      s = { x: h.start[0], y: h.start[1] }; a = h.start[2]; v = 0; hold = 0; timer = 0; holding = false;
      say(SCENES[level].name + "・慢慢停進黃框");
    }
    load();
    // 船身以三個圓近似做碰撞判定
    function circles() { return [-30, 0, 30].map(function (d) { return { x: s.x + Math.sin(a) * d, y: s.y - Math.cos(a) * d, r: 21 }; }); }
    function blocked() {
      return circles().some(function (c) {
        if (c.x < c.r || c.x > W - c.r || c.y < c.r || c.y > H - c.r) return true;
        return HARBORS[level].walls.some(function (w) { return Math.hypot(c.x - clamp(c.x, w[0], w[0] + w[2]), c.y - clamp(c.y, w[1], w[1] + w[3])) < c.r; });
      });
    }
    return {
      down: function (q) { holding = true; aim = q; },
      move: function (q) { if (holding) aim = q; },
      up: function () { holding = false; },
      hint: function () { return "第 " + (level + 1) + " / " + HARBORS.length + " 港"; },
      update: function (dt) {
        timer += dt;
        var turn = axis("arrowleft", "a", "arrowright", "d"), thrust = axis("arrowdown", "s", "arrowup", "w");
        if (holding) {
          var dx = aim.x - s.x, dy = aim.y - s.y;
          var diff = Math.atan2(Math.sin(Math.atan2(dx, -dy) - a), Math.cos(Math.atan2(dx, -dy) - a));
          turn = clamp(diff * 2, -1, 1);
          thrust = Math.hypot(dx, dy) > 45 && Math.abs(diff) < 1.4 ? 1 : 0;
        }
        var max = gear.engine ? 150 : 125;
        v = clamp(v + thrust * 110 * dt, -70, max);
        v *= Math.pow(thrust ? 0.85 : 0.35, dt);
        var ox = s.x, oy = s.y, oa = a;
        a += turn * 1.9 * dt;
        s.x += Math.sin(a) * v * dt; s.y -= Math.cos(a) * v * dt;
        if (blocked()) {
          if (Math.abs(v) > 30 && hurt <= 0) crash(s.x, s.y); else if (hurt <= 0) { boomSound(); hurt = 0.6; }
          s.x = ox; s.y = oy; a = oa; v = -v * 0.4;
        }
        if (Math.abs(v) > 20) parts.push({ x: s.x - Math.sin(a) * 50, y: s.y + Math.cos(a) * 50, vx: 0, vy: 0, r: 3 + Math.random() * 5, color: "255,255,255", life: 0.7, decay: 0.8 });
        var b = HARBORS[level].berth;
        var inside = circles().every(function (c) { return c.x > b[0] && c.x < b[0] + b[2] && c.y > b[1] && c.y < b[1] + b[3]; });
        hold = inside && Math.abs(v) < 22 && Math.abs(Math.cos(a)) > 0.9 ? hold + dt : 0;
        if (hold >= 1) {
          earn(50 + Math.max(0, Math.round(40 - timer)), s.x, s.y - 60, "靠港成功");
          level++;
          if (level >= HARBORS.length) { level--; finish("⚓ 全部靠港完成", ""); } else load();
        }
        if (lives <= 0) finish("🛟 船殼受損", "到達第 " + (level + 1) + " 港");
      },
      draw: function () {
        var h = HARBORS[level], scene = SCENES[level];
        water(scene.top, scene.bottom, 0);
        var b = h.berth;
        box(g, b[0], b[1], b[2], b[3], 12, "rgba(253,224,71," + (0.15 + hold * 0.5) + ")");
        g.setLineDash([12, 8]); g.lineDashOffset = -t * 20; g.strokeStyle = "#fde047"; g.lineWidth = 4; g.strokeRect(b[0], b[1], b[2], b[3]); g.setLineDash([]);
        g.fillStyle = "#fef08a"; g.textAlign = "center"; g.font = "bold 40px sans-serif"; g.fillText("P", b[0] + b[2] / 2, b[1] + b[3] / 2 + 14);
        // 場景動物：純觀賞，在原地附近游動
        h.spots.forEach(function (q, i) {
          var drift = Math.sin(t * 0.5 + i * 2);
          critter(scene.life[i % scene.life.length], q[0] + drift * 18, q[1], 0.8, Math.cos(t * 0.5 + i * 2) > 0 ? 1 : -1, i * 2);
        });
        h.walls.forEach(function (w) {
          block(g, w[0], w[1], w[2], w[3] - 2, 14, "#a8a29e");
          for (var x = w[0] + 17; x < w[0] + w[2]; x += 44) for (var y = w[1] + 17; y < w[1] + w[3]; y += 44) ball(g, x, y, 6, "#57534e");
        });
        drawParts();
        if (!(hurt > 0 && Math.floor(hurt * 12) % 2)) drawShip(g, ship, cap, s.x, s.y, 0.68, a, t, gear);
        g.fillStyle = "#fff"; g.font = "bold 14px 'Microsoft JhengHei', sans-serif"; g.textAlign = "center";
        g.fillText("↑↓ 前進後退　←→ 轉向　或按住要去的方向", W / 2, H - 14);
      }
    };
  };

  /* ---------- 立體動物造型，(0,0) 為身體中心，約 90×100 ---------- */
  function eyes(dx, y, r) {
    [-dx, dx].forEach(function (x) { disc(g, x, y, r, "#fff"); disc(g, x, y + 1, r * 0.62, "#111827"); disc(g, x - r * 0.25, y - r * 0.2, r * 0.25, "#fff"); });
  }
  function smile(y, r) { g.strokeStyle = "#3f1d1d"; g.lineWidth = 2; g.beginPath(); g.arc(0, y, r, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
  function limb(pts, width, hex) {
    g.lineCap = "round";
    [[width, shade(hex, -0.3), 0], [width * 0.55, hex, -1.5], [width * 0.2, shade(hex, 0.4), -2.5]].forEach(function (l) {
      g.lineWidth = l[0]; g.strokeStyle = l[1]; g.beginPath();
      g.moveTo(pts[0], pts[1] + l[2]); g.quadraticCurveTo(pts[2], pts[3] + l[2], pts[4], pts[5] + l[2]); g.stroke();
    });
  }
  var SEA_LIFE = {
    octopus: function () {
      [-1, 1].forEach(function (d) { limb([d * 10, 18, d * 46, 26, d * 40, 46], 13, "#e8598b"); limb([d * 6, 22, d * 20, 46, d * 22, 50], 13, "#e8598b"); limb([d * 18, 8, d * 52, 6, d * 46, -10], 11, "#e8598b"); });
      egg(0, -8, 33, 36, "#f26d9b"); eyes(12, -6, 8); smile(6, 7);
      disc(g, -20, 6, 4, "rgba(190,24,93,.35)"); disc(g, 20, 6, 4, "rgba(190,24,93,.35)");
    },
    crab: function () {
      [-1, 1].forEach(function (d) {
        for (var i = 0; i < 3; i++) limb([d * 26, 12 + i * 7, d * 46, 12 + i * 10, d * 44, 28 + i * 10], 7, "#dc4a2f");
        limb([d * 24, 0, d * 46, -4, d * 40, -22], 9, "#dc4a2f"); egg(d * 40, -28, 14, 16, "#ef5a38"); path(g, [[d * 40, -28], [d * 33, -46], [d * 45, -45]], "#0c4a6e");
        limb([d * 10, -10, d * 12, -20, d * 12, -28], 6, "#dc4a2f");
      });
      egg(0, 10, 36, 26, "#ef5a38"); eyes(12, -30, 8); smile(10, 9);
    },
    puffer: function () {
      for (var i = 0; i < 14; i++) { var a = i / 14 * TAU; fin([[Math.cos(a - 0.14) * 32, Math.sin(a - 0.14) * 32], [Math.cos(a) * 47, Math.sin(a) * 47], [Math.cos(a + 0.14) * 32, Math.sin(a + 0.14) * 32]], "#ca8a04"); }
      egg(0, 0, 37, 36, "#facc15"); egg(0, 16, 26, 18, "#fef3c7"); eyes(14, -10, 9); egg(0, 9, 8, 6, "#f97316"); disc(g, 0, 9, 3, "#7c2d12");
    },
    shark: function () {
      fin([[-8, -30], [4, -58], [16, -26]], "#64748b");
      [-1, 1].forEach(function (d) { fin([[d * 26, 2], [d * 50, 28], [d * 24, 24]], "#64748b"); });
      egg(0, 4, 32, 44, "#7c93ad"); egg(0, 24, 23, 24, "#e2e8f0"); eyes(15, -14, 6);
      g.fillStyle = "#7f1d1d"; g.beginPath(); g.ellipse(0, 9, 17, 10, 0, 0, Math.PI); g.fill();
      for (var x = -15; x < 15; x += 6) path(g, [[x, 9], [x + 3, 14], [x + 6, 9]], "#fff");
    },
    whale: function () {
      g.strokeStyle = "#e0f2fe"; g.lineWidth = 3; g.lineCap = "round";
      [-1, 0, 1].forEach(function (d) { g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(d * 6, -52, d * 18, -46); g.stroke(); });
      [-1, 1].forEach(function (d) { egg(d * 38, 16, 16, 8, "#2563eb", d * 0.5); });
      egg(0, 6, 40, 36, "#3b82f6"); egg(0, 22, 30, 19, "#dbeafe"); eyes(20, -2, 6); smile(4, 14);
    }
  };
  function head(hex) { egg(0, 28, 27, 26, hex); [-1, 1].forEach(function (d) { egg(d * 15, 34, 9, 11, hex); }); egg(0, -6, 31, 29, hex); }
  var LAND = {
    dog: function () {
      head("#d9a066"); [-1, 1].forEach(function (d) { egg(d * 29, -10, 11, 24, "#8b5a2b", -d * 0.35); });
      egg(0, 4, 17, 13, "#fdf0dc"); eyes(11, -12, 6); egg(0, -1, 7, 5, "#3f2a20"); smile(5, 6); egg(0, 13, 5, 6, "#f472b6");
    },
    rabbit: function () {
      [-1, 1].forEach(function (d) { egg(d * 13, -40, 9, 26, "#f1f5f9", d * 0.18); egg(d * 13, -40, 4, 18, "#f9a8d4", d * 0.18); });
      head("#f1f5f9"); eyes(12, -10, 6); egg(0, 1, 5, 4, "#f472b6"); smile(4, 6); box(g, -5, 9, 10, 9, 2, "#fff");
    },
    panda: function () {
      [-1, 1].forEach(function (d) { egg(d * 23, -30, 12, 12, "#1f2937"); });
      head("#f8fafc"); [-1, 1].forEach(function (d) { egg(d * 15, 34, 9, 11, "#1f2937"); egg(d * 12, -9, 9, 12, "#1f2937", d * 0.5); });
      eyes(12, -10, 5); egg(0, 3, 6, 4, "#111827"); smile(7, 6);
    },
    pig: function () {
      [-1, 1].forEach(function (d) { fin([[d * 8, -30], [d * 30, -42], [d * 30, -12]], "#f48fb1"); });
      head("#f9a8c4"); eyes(13, -12, 6); egg(0, 3, 14, 10, "#f472a6"); disc(g, -5, 3, 2.6, "#9d174d"); disc(g, 5, 3, 2.6, "#9d174d"); smile(12, 6);
    },
    cow: function () {
      [-1, 1].forEach(function (d) { limb([d * 15, -30, d * 26, -36, d * 22, -46], 8, "#eab308"); egg(d * 34, -16, 13, 8, "#f8fafc", d * 0.3); });
      head("#f8fafc"); egg(-16, -18, 11, 10, "#374151"); egg(9, 30, 10, 12, "#374151");
      egg(0, 8, 22, 14, "#f9b4c0"); eyes(12, -12, 6); disc(g, -8, 8, 3, "#9f1239"); disc(g, 8, 8, 3, "#9f1239");
    },
    chick: function () {
      [-1, 1].forEach(function (d) { egg(d * 32, 18, 10, 18, "#f5b800", -d * 0.6); });
      egg(0, 16, 32, 32, "#fcd34d"); egg(0, -14, 26, 25, "#fde047");
      limb([0, -36, 4, -48, 10, -46], 4, "#f5b800"); eyes(11, -18, 6); fin([[-10, -8], [0, 4], [10, -8]], "#f97316");
    }
  };

  /* ---------- 遊戲五：海洋打地鼠（反應與辨認） ---------- */
  MODES.whack = function () {
    var LIMIT = 40;
    var holes = [], spawn = 0.6, hammer = { x: 0, y: 0, life: 0 };
    for (var i = 0; i < 9; i++) holes.push({ x: 90 + (i % 3) * 150, y: 290 + Math.floor(i / 3) * 150, who: null });
    say("敲海洋生物，陸地動物不能敲！");
    function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
    function hit(h) {
      hammer = { x: h.x, y: h.y - 30, life: 0.2 };
      var w = h.who;
      if (!w || w.done) return;
      if (w.sea) { w.done = true; w.age = Math.max(w.age, w.stay - 0.25); earn(8, h.x, h.y - 60); }
      else if (hurt <= 0) { w.done = true; w.age = Math.max(w.age, w.stay - 0.25); crash(h.x, h.y - 30, "蹦！牠是陸地動物"); hurt = 0.5; }
    }
    return {
      down: function (q) {
        holes.forEach(function (h) { if (Math.abs(q.x - h.x) < 70 && q.y > h.y - 110 && q.y < h.y + 35) hit(h); });
      },
      // 鍵盤：數字 1-9 對應九宮格（與九宮鍵盤相同，7 在左上）
      key: function (k) {
        var n = "789456123".indexOf(k);
        if (k.length === 1 && n >= 0) hit(holes[n]);
      },
      hint: function () { return "剩 " + Math.max(0, Math.ceil(LIMIT - elapsed)) + " 秒"; },
      update: function (dt) {
        hammer.life -= dt;
        holes.forEach(function (h) { if (h.who) { h.who.age += dt; if (h.who.age >= h.who.stay) h.who = null; } });
        spawn -= dt;
        if (spawn <= 0) {
          var free = holes.filter(function (h) { return !h.who; });
          if (free.length) {
            var sea = Math.random() < 0.7;
            pick(free).who = { sea: sea, face: pick(Object.keys(sea ? SEA_LIFE : LAND)), age: 0, stay: 1.7 - 0.6 * elapsed / LIMIT, done: false };
          }
          spawn = 0.75 - 0.3 * elapsed / LIMIT;
        }
        if (lives <= 0) finish("🛟 敲錯太多了", "");
        else if (elapsed >= LIMIT) finish("🔨 時間到", "");
      },
      draw: function () {
        var k = elapsed / LIMIT;
        water(mix("#22d3ee", "#312e81", k), mix("#0e7490", "#0b1026", k), 0);
        g.textAlign = "center"; g.textBaseline = "middle";
        holes.forEach(function (h) {
          g.fillStyle = "rgba(2,20,40,.55)"; g.beginPath(); g.ellipse(h.x, h.y, 58, 24, 0, 0, TAU); g.fill();
          var w = h.who;
          if (w) {
            // 冒出與縮回；裁切在洞口以上
            var up = clamp(Math.min(w.age, w.stay - w.age) / 0.2, 0, 1);
            g.save(); g.beginPath(); g.rect(h.x - 70, h.y - 150, 140, 152); g.clip();
            var y = h.y + 85 - up * 122;
            g.save(); g.translate(h.x, y - 8); (w.sea ? SEA_LIFE : LAND)[w.face](); g.restore();
            if (w.done) { g.font = "34px 'Segoe UI Emoji', sans-serif"; g.fillStyle = "#fde047"; g.fillText("💫", h.x + 30, y - 46); }
            g.restore();
          }
          g.lineWidth = 12; g.strokeStyle = "#e11d48"; g.beginPath(); g.ellipse(h.x, h.y, 58, 24, 0, 0, Math.PI); g.stroke();
          g.strokeStyle = "#f8fafc"; g.setLineDash([22, 24]); g.beginPath(); g.ellipse(h.x, h.y, 58, 24, 0, 0, Math.PI); g.stroke(); g.setLineDash([]);
        });
        if (hammer.life > 0) {
          g.save(); g.translate(hammer.x + 24, hammer.y - 10); g.rotate(-0.7);
          box(g, -5, 0, 10, 54, 4, "#92400e"); block(g, -28, -22, 56, 26, 8, "#d97706");
          g.restore();
        }
        g.textBaseline = "alphabetic";
        g.fillStyle = "#fff"; g.font = "bold 14px 'Microsoft JhengHei', sans-serif"; g.fillText("點一下敲打，或按數字鍵 1–9", W / 2, H - 30);
        drawCaptain(g, cap, W - 50, 118, 1.3);
        drawParts();
        progress(k);
      }
    };
  };

  /* ---------- 繪製共用 ---------- */
  function drawParts() {
    parts.forEach(function (q) { g.globalAlpha = clamp(q.life, 0, 1) * 0.8; disc(g, q.x, q.y, q.r, "rgb(" + q.color + ")"); });
    g.globalAlpha = 1;
  }
  function progress(k) {
    box(g, 12, H - 16, W - 24, 7, 3, "rgba(6,36,63,.6)");
    box(g, 12, H - 16, Math.max(7, (W - 24) * clamp(k, 0, 1)), 7, 3, "#fbbf24");
  }
  function stepParticles(dt) {
    parts.forEach(function (q) { q.x += q.vx * dt; q.y += q.vy * dt; q.life -= q.decay * dt; });
    parts = parts.filter(function (q) { return q.life > 0; });
    pops.forEach(function (q) { q.y -= 45 * dt; q.life -= dt; });
    pops = pops.filter(function (q) { return q.life > 0; });
    banner.life -= dt;
  }
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!mode) { water("#38bdf8", "#075985", scroll); return; }
    if (shake > 0) g.translate((Math.random() - 0.5) * 14 * shake, (Math.random() - 0.5) * 14 * shake);
    mode.draw();
    g.textAlign = "center"; g.lineWidth = 4; g.font = "bold 22px 'Microsoft JhengHei', sans-serif";
    pops.forEach(function (q) {
      var al = Math.min(1, q.life);
      g.strokeStyle = "rgba(15,23,42," + al + ")"; g.strokeText(q.text, q.x, q.y);
      g.fillStyle = "rgba(" + q.color + "," + al + ")"; g.fillText(q.text, q.x, q.y);
    });
    drawHud();
    if (banner.life > 0) {
      g.globalAlpha = Math.min(1, banner.life);
      box(g, 40, 150, W - 80, 46, 23, "rgba(6,36,63,.82)");
      g.fillStyle = "#fde68a"; g.textAlign = "center"; g.font = "bold 20px 'Microsoft JhengHei', sans-serif"; g.fillText(banner.text, W / 2, 180);
      g.globalAlpha = 1;
    }
  }
  function drawHud() {
    box(g, 10, 10, 250, 66, 16, "rgba(6,36,63,.78)");
    disc(g, 42, 43, 25, "#c9a24b"); disc(g, 42, 43, 22, "#0c4a6e");
    g.save(); g.beginPath(); g.arc(42, 43, 22, 0, TAU); g.clip(); drawCaptain(g, cap, 42, 45, 1); g.restore();
    g.textAlign = "left"; g.font = "bold 18px 'Microsoft JhengHei', sans-serif";
    g.fillStyle = "#fde68a"; g.fillText("🪙 " + save.coins, 76, 36);
    g.fillStyle = "#fda4af"; g.fillText("❤".repeat(Math.max(0, lives)), 76, 62);
    g.fillStyle = "#e0f2fe"; g.font = "bold 12px 'Microsoft JhengHei', sans-serif"; g.textAlign = "right"; g.fillText(mode.hint(), 252, 62);
  }

  /* ---------- 首頁 ---------- */
  var pv = $("preview"), pg = pv.getContext("2d");
  function drawPreview() {
    pg.setTransform(2, 0, 0, 2, 0, 0); pg.clearRect(0, 0, 150, 150);
    disc(pg, 75, 75, 72, "#c9a24b"); disc(pg, 75, 75, 68, "#0e7490");
    pg.strokeStyle = "rgba(255,255,255,.3)"; pg.lineWidth = 2;
    for (var i = 0; i < 4; i++) { pg.beginPath(); pg.arc(75, 75, 30 + (t * 12 + i * 10) % 38, 0, TAU); pg.stroke(); }
    drawShip(pg, find(SHIPS, save.ship), find(CAPTAINS, save.captain), 75, 68 + Math.sin(t * 2) * 2, 0.7, Math.sin(t) * 0.04, t, activeGear());
  }

  function card(title, desc, tag, on, action, paint) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "card" + (on ? " on" : "");
    if (paint) {
      var c = document.createElement("canvas"); c.width = c.height = 92;
      var x = c.getContext("2d"); x.scale(2, 2); paint(x); b.appendChild(c);
    }
    var mid = document.createElement("span");
    mid.innerHTML = "<b></b><small></small>";
    mid.firstChild.textContent = title; mid.lastChild.textContent = desc;
    var end = document.createElement("span"); end.className = "tag"; end.textContent = tag;
    b.appendChild(mid); b.appendChild(end);
    b.onclick = action;
    $("list").appendChild(b);
  }
  function heading(text) { var h = document.createElement("h3"); h.textContent = text; $("list").appendChild(h); }

  function buy(item) {
    if (save.coins < item.price) return false;
    save.coins -= item.price; save.owned.push(item.id); coinSound(); return true;
  }

  function renderHome() {
    var scrollTop = $("list").scrollTop;
    $("coins").textContent = "🪙 " + save.coins;
    $("list").textContent = "";
    Array.prototype.forEach.call(document.querySelectorAll("nav button"), function (b) { b.className = b.dataset.tab === save.tab ? "on" : ""; });
    if (save.tab === "levels") {
      GAMES.forEach(function (m) {
        var n = save.stars[m.id] || 0;
        card(m.icon + " " + m.name, m.desc + "・最高收入 " + (save.best[m.id] || 0), "★".repeat(n) + "☆".repeat(3 - n), false, function () { start(m); });
      });
      heading("五款遊戲賺的金幣，都能到造船廠使用");
    } else if (save.tab === "captains") {
      CAPTAINS.forEach(function (c) {
        var on = save.captain === c.id;
        card(c.name, c.desc, on ? "✔ 掌舵中" : "選擇", on, function () { audioOn(); save.captain = c.id; persist(); renderHome(); },
          function (x) { drawCaptain(x, c, 23, 22, 0.8); });
      });
    } else {
      heading("船隻（金幣靠出航賺取）");
      SHIPS.forEach(function (s) {
        var have = save.owned.indexOf(s.id) >= 0, on = save.ship === s.id;
        card(s.name, s.desc, on ? "✔ 使用中" : have ? "換上" : "🪙 " + s.price, on, function () {
          audioOn();
          if (!have && !buy(s)) return;
          save.ship = s.id; persist(); renderHome();
        }, function (x) { drawShip(x, s, find(CAPTAINS, save.captain), 23, 23, 0.29, 0, 0, {}); });
      });
      heading("配備（買了可隨時裝上或卸下）");
      GEAR.forEach(function (q) {
        var have = save.owned.indexOf(q.id) >= 0, on = activeGear()[q.id];
        card(q.icon + " " + q.name, q.desc, on ? "✔ 已裝上" : have ? "裝上" : "🪙 " + q.price, on, function () {
          audioOn();
          if (!have) { if (!buy(q)) return; save.on[q.id] = true; } else save.on[q.id] = !on;
          persist(); renderHome();
        });
      });
    }
    $("list").scrollTop = scrollTop;
  }

  function soundLabels() {
    Array.prototype.forEach.call(document.querySelectorAll(".music"), function (b) { b.textContent = save.music ? "🎵 " + TRACKS[current].name : "🎵 音樂：關"; });
    Array.prototype.forEach.call(document.querySelectorAll(".sfx"), function (b) { b.textContent = "🔔 音效：" + (save.sfx ? "開" : "關"); });
  }

  /* ---------- 輸入 ---------- */
  function canvasPoint(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  }
  function send(name, arg) { if (state === "play" && mode && mode[name]) mode[name](arg); }
  cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); send("down", canvasPoint(e)); });
  cv.addEventListener("pointermove", function (e) { send("move", canvasPoint(e)); });
  cv.addEventListener("pointerup", function () { send("up"); });
  cv.addEventListener("pointercancel", function () { send("up"); });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (state === "play") pause();
      else if (parent !== window) parent.postMessage("boat-game-close", "*");
      return;
    }
    var k = e.key.toLowerCase();
    if (state === "play" && (k.indexOf("arrow") === 0 || k === " ")) e.preventDefault();
    keys[k] = true;
    if (!e.repeat) send("key", k);
  });
  addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
  addEventListener("blur", pause);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { pause(); if (ac) ac.suspend(); } else if (ac) ac.resume();
  });
  Array.prototype.forEach.call(document.querySelectorAll("nav button"), function (b) {
    b.onclick = function () { audioOn(); save.tab = b.dataset.tab; persist(); $("list").scrollTop = 0; renderHome(); };
  });
  Array.prototype.forEach.call(document.querySelectorAll(".music, .sfx"), function (b) {
    b.onclick = function () {
      var k = b.classList.contains("music") ? "music" : "sfx";
      save[k] = !save[k];
      if (k === "music" && save.music) { current = Math.floor(Math.random() * TRACKS.length); step = 0; nextNote = 0; }
      persist(); audioOn(); applyVolume(); soundLabels();
    };
  });
  $("pause").onclick = pause;
  $("back").onclick = toHome;

  function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    if (state !== "pause") { t += dt; stepParticles(dt); }
    if (state === "play") {
      elapsed += dt; hurt = Math.max(0, hurt - dt); shake = Math.max(0, shake - dt * 2.5);
      mode.update(dt);
    }
    if (state === "menu") { scroll += 30 * dt; drawPreview(); }
    draw();
    requestAnimationFrame(loop);
  }

  soundLabels();
  renderHome();
  requestAnimationFrame(loop);
})();
