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
    { id: "fishing", icon: "🎣", name: "海上釣魚", desc: "抓大魚別硬拉，線會斷；可縮放畫面", stars: [30, 70, 110] },
    { id: "stack", icon: "🏗", name: "港口疊貨櫃", desc: "往上疊貨櫃，重心偏了會倒", stars: [25, 55, 90] },
    { id: "dock", icon: "⚓", name: "靠港停船", desc: "操舵解謎，慢慢停進五座港口", stars: [40, 110, 175] },
    { id: "whack", icon: "🔨", name: "海洋打地鼠", desc: "敲海洋生物，別敲到陸地動物", stars: [35, 80, 130] }
  ];
  /* 船長造型：每一類第一個免費，其餘花金幣解鎖 */
  var LOOKS = {
    gender: { name: "性別", items: [{ id: "male", name: "男", price: 0 }, { id: "female", name: "女", price: 100 }] },
    animal: { name: "動物", items: [
      { id: "human", name: "人類", price: 0 }, { id: "cat", name: "橘貓", price: 200 }, { id: "dog", name: "柴犬", price: 200 },
      { id: "rabbit", name: "兔子", price: 220 }, { id: "bear", name: "棕熊", price: 250 }, { id: "penguin", name: "企鵝", price: 280 },
      { id: "panda", name: "熊貓", price: 300 }, { id: "frog", name: "青蛙", price: 250 }] },
    color: { name: "衣服顏色", items: [
      { id: "navy", name: "海軍藍", price: 0, hex: "#1e3a8a" }, { id: "red", name: "珊瑚紅", price: 80, hex: "#be123c" },
      { id: "green", name: "松石綠", price: 80, hex: "#047857" }, { id: "blue", name: "天空藍", price: 80, hex: "#0284c7" },
      { id: "orange", name: "夕陽橘", price: 100, hex: "#ea580c" }, { id: "purple", name: "葡萄紫", price: 100, hex: "#6d28d9" },
      { id: "pink", name: "櫻花粉", price: 100, hex: "#db2777" }, { id: "black", name: "夜空黑", price: 120, hex: "#1f2937" }] },
    outfit: { name: "衣服", items: [
      { id: "uniform", name: "船長制服", price: 0 }, { id: "sailor", name: "水手服", price: 150 }, { id: "rain", name: "防水雨衣", price: 180 },
      { id: "hawaii", name: "夏威夷衫", price: 220 }, { id: "suit", name: "紳士西裝", price: 300 }] },
    acc: { name: "配件（可複選）", multi: true, items: [
      { id: "glasses", name: "圓眼鏡", price: 100, eye: true }, { id: "shades", name: "墨鏡", price: 150, eye: true },
      { id: "patch", name: "眼罩", price: 150, eye: true }, { id: "beard", name: "大鬍子", price: 120 },
      { id: "scarf", name: "圍巾", price: 120 }, { id: "phones", name: "耳機", price: 180 }, { id: "flower", name: "小花", price: 90 }] }
  };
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
  var SHAPES = [
    { id: "std", name: "標準船身", price: 0, hull: [[0, -76], [20, -58], [32, -28], [32, 56], [22, 72], [-22, 72], [-32, 56], [-32, -28], [-20, -58]] },
    { id: "sharp", name: "尖頭船身", price: 250, hull: [[0, -88], [13, -60], [28, -12], [34, 60], [24, 72], [-24, 72], [-34, 60], [-28, -12], [-13, -60]] },
    { id: "round", name: "圓胖船身", price: 250, hull: [[0, -68], [28, -56], [42, -22], [42, 40], [28, 68], [-28, 68], [-42, 40], [-42, -22], [-28, -56]] },
    { id: "slim", name: "修長船身", price: 300, hull: [[0, -92], [16, -70], [24, -38], [24, 68], [14, 84], [-14, 84], [-24, 68], [-24, -38], [-16, -70]] },
    { id: "twin", name: "雙體船身", price: 450, hull: [[-22, -80], [-8, -48], [8, -48], [22, -80], [38, -38], [38, 66], [24, 76], [-24, 76], [-38, 66], [-38, -38]] }
  ];
  var PAINTS = [
    { id: "own", name: "原廠色", price: 0 }, { id: "white", name: "珍珠白", price: 150, hex: "#e2e8f0" }, { id: "red", name: "烈焰紅", price: 150, hex: "#dc2626" },
    { id: "blue", name: "深海藍", price: 150, hex: "#1d4ed8" }, { id: "teal", name: "薄荷綠", price: 150, hex: "#0d9488" }, { id: "pink", name: "蜜桃粉", price: 180, hex: "#ec4899" },
    { id: "purple", name: "星空紫", price: 180, hex: "#7c3aed" }, { id: "gold", name: "黃金", price: 600, hex: "#d4a017" }
  ];
  var PARTS = [
    { id: "flag", name: "旗幟", price: 80, icon: "🚩" }, { id: "ring", name: "救生圈", price: 80, icon: "🛟" },
    { id: "lamp", name: "船燈", price: 120, icon: "🏮" }, { id: "funnel", name: "煙囪", price: 150, icon: "💨" },
    { id: "oar", name: "船槳", price: 150, icon: "🛶" }, { id: "sails", name: "船帆", price: 250, icon: "⛵" },
    { id: "star", name: "金色船首", price: 300, icon: "⭐" }
  ];
  /* 難度：金幣收入、生命與各遊戲的速度參數 */
  var LEVELS = [
    { id: "easy", name: "簡單", price: 0, coin: 0.8, life: 1,
      pace: 0.8, hazard: -0.12, tension: 0.7, jelly: -0.06, swing: 0.75, block: 180, bump: 45, park: 30, wait: 0.7, stay: 1.35, sea: 0.8 },
    { id: "normal", name: "一般", price: 200, coin: 1, life: 0,
      pace: 1, hazard: 0, tension: 1, jelly: 0, swing: 1, block: 160, bump: 30, park: 22, wait: 1, stay: 1, sea: 0.7 },
    { id: "hard", name: "困難", price: 500, coin: 1.5, life: -1,
      pace: 1.25, hazard: 0.16, tension: 1.4, jelly: 0.08, swing: 1.35, block: 135, bump: 18, park: 16, wait: 1.4, stay: 0.72, sea: 0.58 }
  ];
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0] || list[0]; }

  /* ---------- 存檔（同一台電腦、同一個瀏覽器） ---------- */
  var KEY = "boatGameSave";
  var save = { coins: 0, captain: "hai", ship: "cargo", owned: ["cargo"], on: {}, stars: {}, best: {}, music: true, sfx: true, tab: "levels", look: null, boat: null, diff: null };
  try {
    var old = JSON.parse(localStorage.getItem(KEY));
    if (old) Object.keys(save).forEach(function (k) { if (old[k] !== undefined) save[k] = old[k]; });
  } catch (e) { /* 無法讀取就用預設值 */ }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* 無痕模式 */ } }
  if (!save.look) {
    // 舊版四位固定船長轉成可自由搭配的造型，目前使用的那一款直接送
    var presets = {
      hai: { gender: "male", animal: "human", color: "navy", outfit: "uniform", acc: { beard: true } },
      qing: { gender: "female", animal: "human", color: "red", outfit: "uniform", acc: {} },
      hao: { gender: "male", animal: "human", color: "green", outfit: "uniform", acc: { glasses: true } },
      mimi: { gender: "male", animal: "cat", color: "blue", outfit: "uniform", acc: {} }
    };
    var used = old ? presets[save.captain] || presets.hai : { gender: "male", animal: "human", color: "navy", outfit: "uniform", acc: {} };
    save.look = used;
    ["gender", "animal", "color", "outfit"].forEach(function (k) { if (find(LOOKS[k].items, used[k]).price) save.owned.push("look." + k + "." + used[k]); });
    Object.keys(used.acc).forEach(function (a) { save.owned.push("look.acc." + a); });
  }
  if (!save.boat) save.boat = { shape: "std", paint: "own", parts: {} };
  if (!save.diff) {
    // 加入難度前玩過的遊戲，直接送「一般」
    save.diff = {};
    GAMES.forEach(function (m) { if (save.best[m.id] !== undefined) { save.owned.push("diff." + m.id + ".normal"); save.diff[m.id] = "normal"; } });
  }
  function levelOf(id) { return find(LEVELS, save.diff[id]); }
  function recordKey(id, lv) { return lv === "normal" ? id : id + "." + lv; }
  function hullColor(sh) { return find(PAINTS, save.boat.paint).hex || sh.hull; }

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
  var FUR = { human: "#f0c09a", cat: "#fb923c", dog: "#d9954f", rabbit: "#f8fafc", bear: "#8b5a2b", penguin: "#1f2937", panda: "#f8fafc", frog: "#4ade80" };
  function drawCaptain(c, look, x, y, s) {
    var a = look.animal, female = look.gender === "female", acc = look.acc || {}, coat = find(LOOKS.color.items, look.color).hex;
    var fur = FUR[a], hair = female ? "#7c2d12" : "#3f2a1d", outfit = look.outfit;
    c.save(); c.translate(x, y); c.scale(s, s);
    // 身體與衣服
    box(c, -16, 10, 32, 24, 9, grad(c, -16, 16, shade(coat, -0.35), shade(coat, 0.25), shade(coat, -0.5)));
    if (outfit === "uniform") {
      path(c, [[-7, 11], [0, 22], [7, 11]], "#f8fafc");
      [-6, 6].forEach(function (bx) { disc(c, bx, 23, 1.8, "#fbbf24"); disc(c, bx, 29, 1.8, "#fbbf24"); });
    } else if (outfit === "sailor") {
      path(c, [[-13, 11], [0, 27], [13, 11], [7, 11], [0, 20], [-7, 11]], "#f8fafc"); path(c, [[-3, 24], [0, 32], [3, 24]], "#ef4444");
    } else if (outfit === "rain") {
      box(c, -1, 13, 2, 20, 1, "#0f172a"); [18, 24, 30].forEach(function (by) { box(c, -5, by, 10, 2.4, 1, "#fde047"); });
    } else if (outfit === "hawaii") {
      path(c, [[-6, 11], [0, 19], [6, 11]], fur);
      [[-10, 19], [8, 16], [-6, 29], [10, 28], [2, 24]].forEach(function (p) { disc(c, p[0], p[1], 3, "#fde047"); disc(c, p[0], p[1], 1.2, "#fff"); });
    } else {
      path(c, [[-8, 11], [0, 30], [8, 11]], "#f8fafc"); path(c, [[-2.5, 13], [0, 27], [2.5, 13]], "#0f172a"); box(c, -5, 11, 10, 3, 1, "#0f172a");
    }
    if (acc.scarf) { box(c, -13, 9, 26, 7, 3, "#ef4444"); box(c, 5, 13, 7, 15, 3, "#dc2626"); }
    // 耳朵與長髮（在頭後面）
    if (a === "human" && female) box(c, -17, -8, 34, 30, 12, hair);
    if (a === "cat" || a === "dog") [-1, 1].forEach(function (d) {
      if (a === "cat") { path(c, [[d * 15, -4], [d * 17, -25], [d * 3, -13]], fur); path(c, [[d * 13, -8], [d * 14, -20], [d * 6, -13]], "#fda4af"); }
      else { c.save(); c.translate(d * 14, -6); c.rotate(d * 0.5); c.beginPath(); c.ellipse(0, 0, 6, 12, 0, 0, TAU); c.fillStyle = "#a9622b"; c.fill(); c.restore(); }
    });
    if (a === "rabbit") [-1, 1].forEach(function (d) {
      c.beginPath(); c.ellipse(d * 10, -27, 5, 14, d * 0.25, 0, TAU); c.fillStyle = "#e2e8f0"; c.fill();
      c.beginPath(); c.ellipse(d * 10, -27, 2.2, 10, d * 0.25, 0, TAU); c.fillStyle = "#fda4af"; c.fill();
    });
    if (a === "bear" || a === "panda") [-1, 1].forEach(function (d) { disc(c, d * 13, -10, 7, a === "panda" ? "#111827" : fur); disc(c, d * 13, -10, 3, a === "panda" ? "#374151" : "#d6a877"); });
    // 頭
    ball(c, 0, 0, 14, fur);
    if (a === "penguin") { disc(c, -5, 1, 6.5, "#f8fafc"); disc(c, 5, 1, 6.5, "#f8fafc"); disc(c, 0, 6, 8, "#f8fafc"); }
    if (a === "panda") [-1, 1].forEach(function (d) { c.beginPath(); c.ellipse(d * 5.5, 0.5, 4.2, 5.2, d * 0.5, 0, TAU); c.fillStyle = "#111827"; c.fill(); disc(c, d * 5, 0, 2.6, "#fff"); });
    if (a === "frog") [-1, 1].forEach(function (d) { disc(c, d * 9, -9, 6, fur); disc(c, d * 9, -9, 4, "#fff"); });
    if (a === "human") { c.beginPath(); c.arc(0, -2, 14, Math.PI, TAU); c.fillStyle = hair; c.fill(); }
    var ey = a === "frog" ? -9 : 0, ex = a === "frog" ? 9 : 5;
    [-1, 1].forEach(function (d) {
      disc(c, d * ex, ey, 2, "#1f2937"); disc(c, d * ex + 0.6, ey - 0.7, 0.7, "#fff");
      if (female) { c.strokeStyle = "#1f2937"; c.lineWidth = 1; c.beginPath(); c.moveTo(d * (ex + 1.5), ey - 1.5); c.lineTo(d * (ex + 5), ey - 3.5); c.stroke(); }
    });
    // 鼻嘴
    if (a === "penguin") path(c, [[-4, 4], [4, 4], [0, 9]], "#f59e0b");
    else if (a === "cat" || a === "dog" || a === "rabbit" || a === "bear") {
      disc(c, 0, 6, 6, "#fff1e0"); disc(c, 0, 4, 2, a === "dog" || a === "bear" ? "#1f2937" : "#be185d");
      if (a === "rabbit") box(c, -2.2, 8, 4.4, 4, 1, "#fff");
      if (a === "cat") { c.strokeStyle = "#7c2d12"; c.lineWidth = 0.8;
        [-1, 1].forEach(function (d) { for (var i = 0; i < 2; i++) { c.beginPath(); c.moveTo(d * 6, 5 + i * 3); c.lineTo(d * 18, 3 + i * 5); c.stroke(); } }); }
    } else {
      if (a === "panda") disc(c, 0, 5, 2, "#1f2937");
      c.beginPath(); c.arc(0, a === "frog" ? 3 : 5, a === "frog" ? 7 : 4, 0.15 * Math.PI, 0.85 * Math.PI); c.strokeStyle = "#7f1d1d"; c.lineWidth = 1.5; c.stroke();
    }
    if (female || a === "human") { disc(c, -9, 5, 2.4, "rgba(244,63,94,.35)"); disc(c, 9, 5, 2.4, "rgba(244,63,94,.35)"); }
    // 配件
    if (acc.beard) { c.beginPath(); c.arc(0, 7, 9, 0, Math.PI); c.fillStyle = a === "human" ? hair : "#e5e7eb"; c.fill(); }
    if (acc.glasses) { c.strokeStyle = "#111827"; c.lineWidth = 1.3; [-ex, ex].forEach(function (gx) { c.beginPath(); c.arc(gx, ey, 4.4, 0, TAU); c.stroke(); }); }
    if (acc.shades) { box(c, -ex - 5, ey - 3.5, 9, 7, 3, "#0f172a"); box(c, ex - 4, ey - 3.5, 9, 7, 3, "#0f172a"); box(c, -ex + 2, ey - 2, ex * 2 - 4, 1.5, 0, "#0f172a"); }
    if (acc.patch) { c.strokeStyle = "#111827"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-13, ey - 7); c.lineTo(13, ey + 2); c.stroke(); disc(c, ex, ey, 4.4, "#111827"); }
    // 帽子（跟著衣服）
    if (outfit === "uniform") {
      prism(c, [[-15, -10], [-17, -19], [0, -25], [17, -19], [15, -10]], 2, grad(c, -17, 17, "#d1d5db", "#ffffff", "#9ca3af"), "#f8fafc");
      box(c, -14, -12, 28, 5, 2, "#0f172a"); disc(c, 0, -16, 3.4, "#fbbf24");
    } else if (outfit === "sailor") {
      box(c, -13, -19, 26, 10, 5, "#f8fafc"); box(c, -14, -12, 28, 4, 2, coat);
    } else if (outfit === "rain") {
      c.beginPath(); c.arc(0, -7, 15, Math.PI, TAU); c.fillStyle = coat; c.fill(); box(c, -19, -9, 38, 4, 2, shade(coat, 0.2));
    } else if (outfit === "hawaii") {
      box(c, -20, -12, 40, 5, 2.5, "#eab308"); box(c, -11, -21, 22, 11, 6, "#facc15"); box(c, -11, -14, 22, 3, 1, coat);
    } else {
      box(c, -18, -12, 36, 4, 2, "#0f172a"); box(c, -11, -28, 22, 17, 3, "#111827"); box(c, -11, -16, 22, 4, 0, coat);
    }
    if (acc.phones) { c.strokeStyle = "#334155"; c.lineWidth = 3; c.beginPath(); c.arc(0, -2, 17, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); box(c, -20, -5, 6, 12, 3, "#38bdf8"); box(c, 14, -5, 6, 12, 3, "#38bdf8"); }
    if (acc.flower) { for (var f = 0; f < 5; f++) disc(c, 14 + Math.cos(f * 1.256) * 3.6, -11 + Math.sin(f * 1.256) * 3.6, 2.8, "#f9a8d4"); disc(c, 14, -11, 2.2, "#fde047"); }
    c.restore();
  }

  // 俯視船體，(0,0) 為中心，約 70×150
  function drawShip(c, ship, cap, x, y, s, tilt, time, gear, boat) {
    boat = boat || save.boat;
    var parts_ = boat.parts || {}, color = find(PAINTS, boat.paint).hex || ship.hull, hull = find(SHAPES, boat.shape).hull;
    c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s);
    if (parts_.oar) [-1, 1].forEach(function (d) {
      var sw = Math.sin(time * 4) * 10;
      [-10, 30].forEach(function (oy) {
        c.strokeStyle = "#a16207"; c.lineWidth = 4; c.beginPath(); c.moveTo(d * 22, oy); c.lineTo(d * 58, oy + sw); c.stroke();
        c.save(); c.translate(d * 60, oy + sw); c.beginPath(); c.ellipse(0, 0, 9, 5, 0, 0, TAU); c.fillStyle = "#ca8a04"; c.fill(); c.restore();
      });
    });
    c.save(); c.translate(16, 30); path(c, hull, "rgba(2,20,40,.32)"); c.restore();
    prism(c, hull, 18, grad(c, -36, 36, shade(color, 0.1), shade(color, 0.45), shade(color, -0.3)), color);
    var deck = hull.map(function (p) { return [p[0] * 0.8, p[1] * 0.87]; });
    path(c, deck, grad(c, -26, 26, "#b08357", "#e3bd8b"));
    c.strokeStyle = "rgba(90,50,20,.3)"; c.lineWidth = 1;
    for (var px = -18; px <= 18; px += 9) { c.beginPath(); c.moveTo(px, -40); c.lineTo(px, 60); c.stroke(); }
    c.strokeStyle = "#f8fafc"; c.lineWidth = 1.6; c.beginPath();
    deck.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke();

    function sail(sy, i, w) {
      var puff = 8 + Math.sin(time * 2 + i) * 3;
      c.beginPath(); c.moveTo(-w, sy + 8); c.quadraticCurveTo(0, sy - puff - 10, w, sy + 8); c.quadraticCurveTo(0, sy - puff + 4, -w, sy + 8);
      c.save(); c.shadowColor = "rgba(30,20,10,.45)"; c.shadowOffsetX = 9; c.shadowOffsetY = 14; c.shadowBlur = 6;
      c.fillStyle = grad(c, -w, w, "#a8a29e", "#fffbeb", "#d6d3d1"); c.fill(); c.restore();
      box(c, -2.5, sy - 14, 5, 22, 2, "#78350f"); ball(c, 0, sy - 14, 4, "#b45309");
    }
    if (ship.id === "cargo") {
      ["#16a34a", "#f59e0b", "#2563eb", "#e11d48"].forEach(function (col, i) {
        var bx = i % 2 ? 1 : -21, by = i < 2 ? -40 : -19;
        block(c, bx, by - 9, 20, 18, 9, col);
        c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 1;
        for (var r = 5; r < 20; r += 5) { c.beginPath(); c.moveTo(bx + r, by - 7); c.lineTo(bx + r, by + 7); c.stroke(); }
      });
    } else if (ship.id === "sail") {
      [-36, -8].forEach(function (sy, i) { sail(sy, i, 30); });
    } else if (ship.id === "speed") {
      path(c, [[0, -58], [18, -18], [0, -26], [-18, -18]], "#0ea5e9");
      box(c, -16, -10, 32, 16, 8, "#0f172a"); box(c, -16, -18, 32, 16, 8, grad(c, -16, 16, "#0f172a", "#38bdf8", "#020617"));
    } else {
      block(c, -21, -48, 42, 42, 10, "#e2e8f0"); block(c, -15, -54, 30, 32, 8, "#f1f5f9");
      for (var wx = -8; wx <= 8; wx += 8) { disc(c, wx, -17, 2.6, "#0369a1"); disc(c, wx, -2, 2.6, "#0369a1"); }
      box(c, -7, -52, 14, 16, 5, grad(c, -7, 7, "#991b1b", "#f87171", "#7f1d1d")); disc(c, 0, -51, 5, "#111827");
    }
    if (parts_.sails) sail(-46, 2, 38);
    if (parts_.funnel) {
      box(c, -28, -4, 12, 20, 5, grad(c, -28, -16, "#991b1b", "#f87171", "#7f1d1d")); disc(c, -22, -3, 5, "#111827");
      for (var k = 0; k < 3; k++) { var pf = (time * 0.7 + k / 3) % 1; disc(c, -22 - pf * 14, -6 - pf * 26, 3 + pf * 7, "rgba(226,232,240," + (0.7 * (1 - pf)) + ")"); }
    }
    if (parts_.flag) { box(c, 20, -34, 2.5, 30, 1, "#e2e8f0"); path(c, [[22, -34], [44, -28 + Math.sin(time * 6) * 3], [22, -20]], "#ef4444"); }
    if (parts_.ring) [-1, 1].forEach(function (d) { c.strokeStyle = "#f8fafc"; c.lineWidth = 5; c.beginPath(); c.arc(d * 26, 16, 7, 0, TAU); c.stroke(); c.strokeStyle = "#ef4444"; c.setLineDash([5.5, 5.5]); c.stroke(); c.setLineDash([]); });
    if (parts_.lamp) { disc(c, 0, -62, 12, "rgba(253,224,71," + (0.25 + Math.sin(time * 3) * 0.1) + ")"); ball(c, 0, -62, 5, "#facc15"); }
    if (parts_.star) { var tip = hull.reduce(function (m, p) { return Math.min(m, p[1]); }, 0), pts = [];
      for (var q = 0; q < 10; q++) { var rr = q % 2 ? 4.5 : 11, an = q * Math.PI / 5 - Math.PI / 2, ox = boat.shape === "twin" ? 22 : 0; pts.push([ox + Math.cos(an) * rr, tip + 4 + Math.sin(an) * rr]); }
      path(c, pts, "#fbbf24"); }
    if (gear.armor) { c.strokeStyle = "#94a3b8"; c.lineWidth = 4; c.beginPath(); hull.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); }
    if (gear.engine) { box(c, -19, 70, 12, 10, 3, "#475569"); box(c, 7, 70, 12, 10, 3, "#475569"); }
    if (gear.radar) { c.save(); c.translate(18, 56); c.rotate(time * 3); box(c, -9, -2, 18, 4, 2, "#e2e8f0"); c.restore(); disc(c, 18, 56, 3, "#ef4444"); }
    if (gear.magnet) { c.strokeStyle = "#dc2626"; c.lineWidth = 4; c.beginPath(); c.arc(-17, 56, 6, 0, Math.PI); c.stroke(); }
    c.fillStyle = "rgba(60,30,10,.3)"; c.beginPath(); c.ellipse(7, 63, 19, 8, 0, 0, TAU); c.fill();
    if (cap) drawCaptain(c, cap, 0, 26, 1.2);
    c.restore();
  }

  // 側視漁船，(x, y) 為甲板中心
  function drawSideBoat(c, x, y, time) {
    var color = hullColor(ship), p = save.boat.parts, shape = save.boat.shape;
    var H_ = { std: [[-80, -14], [66, -14], [46, 14], [-62, 14]], sharp: [[-76, -14], [96, -16], [48, 14], [-60, 14]],
      round: [[-82, -14], [74, -14], [66, 8], [40, 20], [-54, 20], [-76, 6]], slim: [[-100, -12], [90, -12], [68, 10], [-84, 10]],
      twin: [[-82, -14], [72, -14], [62, 18], [30, 18], [20, 2], [-26, 2], [-36, 18], [-68, 18]] }[shape];
    if (p.sails) { box(c, x - 72, y - 140, 4, 128, 2, "#78350f"); path(c, [[x - 68, y - 136], [x - 68, y - 62], [x - 16 + Math.sin(time * 2) * 5, y - 68]], "#fffbeb"); }
    if (p.flag) { box(c, x - 44, y - 90, 3, 40, 1, "#e2e8f0"); path(c, [[x - 41, y - 90], [x - 14, y - 82 + Math.sin(time * 6) * 3], [x - 41, y - 74]], "#ef4444"); }
    if (p.funnel) { box(c, x - 34, y - 74, 14, 26, 4, "#dc2626"); for (var k = 0; k < 3; k++) { var f = (time * 0.7 + k / 3) % 1; disc(c, x - 27 - f * 20, y - 78 - f * 34, 3 + f * 8, "rgba(226,232,240," + (0.75 * (1 - f)) + ")"); } }
    prism(c, H_.map(function (q) { return [x + q[0], y + q[1]]; }), 7, grad(c, x - 80, x + 66, shade(color, -0.15), shade(color, 0.35), shade(color, -0.3)), color);
    block(c, x - 62, y - 52, 42, 32, 8, "#e2e8f0"); box(c, x - 54, y - 45, 26, 13, 3, "#0369a1");
    if (p.ring) { c.strokeStyle = "#f8fafc"; c.lineWidth = 5; c.beginPath(); c.arc(x - 34, y, 8, 0, TAU); c.stroke(); c.strokeStyle = "#ef4444"; c.setLineDash([6.3, 6.3]); c.stroke(); c.setLineDash([]); }
    if (p.oar) { var sw = Math.sin(time * 4) * 9; c.strokeStyle = "#a16207"; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 6, y - 8); c.lineTo(x - 34 + sw, y + 40); c.stroke(); disc(c, x - 35 + sw, y + 42, 7, "#ca8a04"); }
    if (p.lamp) { disc(c, x - 41, y - 64, 11, "rgba(253,224,71,.3)"); ball(c, x - 41, y - 64, 6, "#facc15"); }
    if (p.star) { var tip = H_[1], pts = []; for (var i = 0; i < 10; i++) { var r = i % 2 ? 4 : 10, a = i * Math.PI / 5 - Math.PI / 2; pts.push([x + tip[0] - 4 + Math.cos(a) * r, y + tip[1] - 2 + Math.sin(a) * r]); } path(c, pts, "#fbbf24"); }
  }

  function activeGear() {
    var o = {};
    GEAR.forEach(function (x) { o[x.id] = save.owned.indexOf(x.id) >= 0 && save.on[x.id] !== false; });
    return o;
  }

  /* ---------- 共用遊戲核心 ---------- */
  var state = "menu", game = GAMES[0], mode = null, ship, cap, gear, level_ = LEVELS[0];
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
    var n = Math.max(1, Math.round(base * 0.5 * (gear.radar ? 1.5 : 1) * level_.coin));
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
    game = g_; ship = find(SHIPS, save.ship); cap = save.look; gear = activeGear();
    level_ = levelOf(game.id);
    lives = Math.max(1, ship.lives + (gear.armor ? 1 : 0) + level_.life); hits = 0; earned = 0; elapsed = 0; hurt = 0; shake = 0; scroll = 0;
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
    var stars = game.stars.filter(function (need) { return earned >= need; }).length, bonus = Math.round(stars * 20 * level_.coin);
    save.coins += bonus;
    var key = recordKey(game.id, level_.id);
    save.stars[key] = Math.max(save.stars[key] || 0, stars);
    save.best[key] = Math.max(save.best[key] || 0, earned);
    persist();
    var again = game;
    dialog(title + "（" + level_.name + "）" + "★".repeat(stars) + "☆".repeat(3 - stars),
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
        var speed = (140 + scene.index * 28) * level_.pace;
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
          if (Math.random() < 0.3 + scene.index * 0.04 + level_.hazard) type = scene.ice > 0.5 ? "ice" : r < 0.65 ? "rock" : "mine";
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
      big: { v: 130, r: 40, speed: 55, color: "#475569", depth: [480, 620] },
      chest: { v: 45, r: 22, speed: 0, color: "#92400e", depth: [670, 680] },
      jelly: { v: 0, r: 20, speed: 45, color: "#f472b6", depth: [320, 640] }
    };
    function add(name) {
      var k = KINDS[name], dir = Math.random() < 0.5 ? 1 : -1;
      fish.push({ kind: name, k: k, dir: dir, x: name === "chest" ? 40 + Math.random() * (W - 80) : dir > 0 ? -40 : W + 40,
                  y: k.depth[0] + Math.random() * (k.depth[1] - k.depth[0]), phase: Math.random() * TAU });
    }
    ["small", "small", "mid", "gold", "jelly", "chest", "big"].forEach(function (n) { add(n); fish[fish.length - 1].x = 40 + Math.random() * (W - 80); });
    say("按住放魚鉤，放開收線");
    var tension = 0, surge = 0, calm = 1.2, zoom = 1, dragX = 0;
    function view() { return { x: clamp(boat, W / 2 / zoom, W - W / 2 / zoom), y: clamp((SEA - 60 + hook) / 2 + (hook - SEA) * (zoom - 1) * 0.2, H / 2 / zoom, H - H / 2 / zoom) }; }
    function screen(x, y) { var v = view(); return { x: (x - v.x) * zoom + W / 2, y: (y - v.y) * zoom + H / 2 }; }
    function setZoom(z) { zoom = clamp(z, 1, 2.4); }
    var ZOOM_BUTTONS = [{ x: W - 34, y: 132, t: "＋", k: 1.3 }, { x: W - 34, y: 182, t: "－", k: 1 / 1.3 }];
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
      down: function (q) {
        var btn = ZOOM_BUTTONS.filter(function (b) { return Math.hypot(q.x - b.x, q.y - b.y) < 24; })[0];
        if (btn) { setZoom(zoom * btn.k); return; }
        holding = true; dragX = q.x;
        if (zoom === 1 && !(catchOf && catchOf.kind === "big")) boat = clamp(q.x, 80, W - 80);
      },
      move: function (q) {
        if (!holding) return;
        boat = clamp(zoom === 1 ? q.x : boat + (q.x - dragX) / zoom, 80, W - 80); dragX = q.x;
      },
      up: function () { holding = false; },
      zoom: function (k) { setZoom(zoom * k); },
      key: function (k) { if (k === "+" || k === "=") setZoom(zoom * 1.3); else if (k === "-") setZoom(zoom / 1.3); },
      hint: function () { return "剩 " + Math.max(0, Math.ceil(LIMIT - elapsed)) + " 秒"; },
      update: function (dt) {
        boat = clamp(boat + axis("arrowleft", "a", "arrowright", "d") * 190 * (gear.engine ? 1.3 : 1) * dt, 80, W - 80);
        var lower = holding || keys[" "] || keys.arrowdown || keys.s;
        var fighting = catchOf && catchOf.kind === "big";
        if (fighting) {
          // 大魚掙扎：收線張力上升，按住放線才會下降；拉到滿就斷線
          if (surge > 0) surge -= dt; else { calm -= dt; if (calm <= 0) { surge = 0.9; calm = 1.1 + Math.random(); } }
          tension = clamp(tension + (lower ? -0.8 : (surge > 0 ? 0.6 : 0.22) * level_.tension) * dt, 0, 1);
          hook = clamp(hook + (lower ? (surge > 0 ? 110 : 45) : surge > 0 ? -20 : -105) * dt, SEA + 30, H - 30);
          boat = clamp(boat + Math.sin(t * 7) * (surge > 0 ? 70 : 20) * dt, 80, W - 80);
          if (tension >= 1) {
            var at = screen(boat, hook); catchOf = null; tension = 0; shake = 0.7; boomSound();
            pop(at.x, at.y, "啪！線斷了", "252,165,165");
          }
        } else hook = clamp(hook + (lower && !catchOf ? 280 : -(catchOf ? 230 : 320)) * dt, SEA + 30, H - 30);
        spawn -= dt;
        if (spawn <= 0) {
          var r = Math.random();
          add(r < 0.36 ? "small" : r < 0.58 ? "mid" : r < 0.69 ? "gold" : r < 0.77 ? "chest" : r < 0.87 - level_.jelly ? "big" : "jelly");
          if (fish.filter(function (f) { return f.kind === "big"; }).length > 2) fish.pop();
          if (fish.filter(function (f) { return f.kind === "chest"; }).length > 2) fish.pop();
          spawn = 0.75;
        }
        var reach = gear.magnet ? 20 : 4;
        fish.forEach(function (f) {
          f.x += f.dir * f.k.speed * level_.pace * dt;
          if (hurt > 0 || Math.hypot(f.x - boat, f.y - hook) > f.k.r + reach + 8) return;
          if (f.kind === "jelly") {
            var z = screen(boat, hook); f.done = true; catchOf = null; tension = 0; crash(z.x, z.y, "蹦！被水母電到");
          } else if (!catchOf) {
            f.done = true; catchOf = f;
            if (f.kind === "big") { tension = 0.15; surge = 0; calm = 1.2; say("大魚上鉤！太緊就按住放線"); }
          }
        });
        fish = fish.filter(function (f) { return !f.done && f.x > -60 && f.x < W + 60; });
        if (catchOf && hook <= SEA + 31) { var u = screen(boat, SEA - 70); earn(catchOf.k.v, u.x, u.y, catchOf.kind === "big" ? "大魚" : "上鉤"); catchOf = null; tension = 0; }
        if (lives <= 0) finish("🛟 漁網破了", "");
        else if (elapsed >= LIMIT) finish("🎣 滿載而歸", "");
      },
      draw: function () {
        var v = view();
        g.save(); g.translate(W / 2, H / 2); g.scale(zoom, zoom); g.translate(-v.x, -v.y);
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
        drawSideBoat(g, boat, by, t);
        drawCaptain(g, cap, boat + 2, by - 40, 1);
        g.strokeStyle = "#78350f"; g.lineWidth = 4; g.beginPath(); g.moveTo(boat + 14, by - 22); g.quadraticCurveTo(boat + 40, by - 70, boat + 62, by - 58); g.stroke();
        var tight = catchOf && catchOf.kind === "big" ? tension : 0;
        g.strokeStyle = tight > 0.7 ? "#f87171" : tight > 0.4 ? "#fde047" : "#f8fafc"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(boat + 62, by - 58); g.lineTo(boat, hook); g.stroke();
        g.strokeStyle = "#e2e8f0"; g.lineWidth = 3; g.beginPath(); g.arc(boat - 5, hook, 6, 0, Math.PI * 1.25); g.stroke();
        if (catchOf) { var sx = catchOf.x, sy = catchOf.y; catchOf.x = boat; catchOf.y = hook + 16; drawFish(catchOf); catchOf.x = sx; catchOf.y = sy; }
        g.restore();
        drawParts();
        ZOOM_BUTTONS.forEach(function (b) {
          disc(g, b.x, b.y, 21, "rgba(6,36,63,.75)");
          g.fillStyle = "#fef3c7"; g.textAlign = "center"; g.font = "bold 24px sans-serif"; g.fillText(b.t, b.x, b.y + 8);
        });
        if (catchOf && catchOf.kind === "big") {
          box(g, 90, H - 70, W - 180, 18, 9, "rgba(6,36,63,.85)");
          box(g, 93, H - 67, Math.max(12, (W - 186) * tension), 12, 6, tension > 0.7 ? "#ef4444" : tension > 0.4 ? "#facc15" : "#22c55e");
          g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 16px 'Microsoft JhengHei', sans-serif";
          g.fillText(surge > 0 ? "⚠ 大魚用力拉！按住放線" : "釣線張力（放開收線）", W / 2, H - 80);
        }
        progress(elapsed / LIMIT);
      }
    };
  };

  /* ---------- 遊戲三：港口疊貨櫃（抓時機） ---------- */
  MODES.stack = function () {
    var LIMIT = 40, BH = 34, BW = level_.block, BASE = H - 120, COLORS = ["#16a34a", "#f59e0b", "#2563eb", "#e11d48", "#7c3aed", "#0891b2"];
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
        swing += dt * (1.9 + Math.min(1.2, tower.length * 0.06) - (gear.engine ? 0.3 : 0)) * level_.swing;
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
        prism(g, [[40, BASE + BH], [440, BASE + BH], [400, BASE + 84], [80, BASE + 84]], 10, grad(g, 40, 440, shade(hullColor(ship), -0.2), shade(hullColor(ship), 0.3), shade(hullColor(ship), -0.35)), hullColor(ship));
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
          if (Math.abs(v) > level_.bump && hurt <= 0) crash(s.x, s.y); else if (hurt <= 0) { boomSound(); hurt = 0.6; }
          s.x = ox; s.y = oy; a = oa; v = -v * 0.4;
        }
        if (Math.abs(v) > 20) parts.push({ x: s.x - Math.sin(a) * 50, y: s.y + Math.cos(a) * 50, vx: 0, vy: 0, r: 3 + Math.random() * 5, color: "255,255,255", life: 0.7, decay: 0.8 });
        var b = HARBORS[level].berth;
        var inside = circles().every(function (c) { return c.x > b[0] && c.x < b[0] + b[2] && c.y > b[1] && c.y < b[1] + b[3]; });
        hold = inside && Math.abs(v) < level_.park && Math.abs(Math.cos(a)) > 0.9 ? hold + dt : 0;
        if (hold >= level_.wait) {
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
            var sea = Math.random() < level_.sea;
            pick(free).who = { sea: sea, face: pick(Object.keys(sea ? SEA_LIFE : LAND)), age: 0, stay: (1.7 - 0.6 * elapsed / LIMIT) * level_.stay, done: false };
          }
          spawn = (0.75 - 0.3 * elapsed / LIMIT) * level_.stay;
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
    g.fillStyle = "#e0f2fe"; g.font = "bold 12px 'Microsoft JhengHei', sans-serif"; g.textAlign = "right"; g.fillText(mode.hint(), 252, 62); g.fillStyle = "#fde68a"; g.fillText(level_.name, 252, 30);
  }

  /* ---------- 首頁 ---------- */
  var pv = $("preview"), pg = pv.getContext("2d");
  function drawPreview() {
    pg.setTransform(2, 0, 0, 2, 0, 0); pg.clearRect(0, 0, 150, 150);
    disc(pg, 75, 75, 72, "#c9a24b"); disc(pg, 75, 75, 68, "#0e7490");
    pg.strokeStyle = "rgba(255,255,255,.3)"; pg.lineWidth = 2;
    for (var i = 0; i < 4; i++) { pg.beginPath(); pg.arc(75, 75, 30 + (t * 12 + i * 10) % 38, 0, TAU); pg.stroke(); }
    if (save.tab === "captains") drawCaptain(pg, save.look, 75, 80 + Math.sin(t * 2) * 2, 2.15);
    else drawShip(pg, find(SHIPS, save.ship), save.look, 75, 72 + Math.sin(t * 2) * 2, 0.66, Math.sin(t) * 0.04, t, activeGear());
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

  var toastTimer = 0;
  function toast(text) {
    var el = $("toast"); el.textContent = text; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.hidden = true; }, 1600);
  }
  function buy(item, id) {
    if (save.coins < item.price) { toast("金幣不夠，還差 " + (item.price - save.coins)); return false; }
    save.coins -= item.price; save.owned.push(id || item.id); coinSound(); return true;
  }
  // 免費或已買過直接用，否則先扣金幣解鎖
  function unlock(item, id) { audioOn(); return !item.price || save.owned.indexOf(id) >= 0 || buy(item, id); }
  function tiles(title, items, prefix, isOn, use, paint) {
    heading(title);
    var wrap = document.createElement("div"); wrap.className = "tiles"; $("list").appendChild(wrap);
    items.forEach(function (item) {
      var id = prefix + item.id, have = !item.price || save.owned.indexOf(id) >= 0, on = isOn(item);
      var b = document.createElement("button"); b.type = "button"; b.className = "tile" + (on ? " on" : "");
      var c = document.createElement("canvas"); c.width = c.height = 108; var x = c.getContext("2d"); x.scale(2, 2); paint(x, item); b.appendChild(c);
      var name = document.createElement("b"); name.textContent = item.name; b.appendChild(name);
      var tag = document.createElement("small"); tag.textContent = on ? "✔ 使用中" : have ? "換上" : "🔒 🪙 " + item.price; b.appendChild(tag);
      b.onclick = function () { if (!unlock(item, id)) return; use(item, on); persist(); renderHome(); };
      wrap.appendChild(b);
    });
  }
  function withLook(key, value) { var o = JSON.parse(JSON.stringify(save.look)); if (key === "acc") { o.acc = {}; o.acc[value] = true; } else o[key] = value; return o; }
  function withBoat(key, value) { var o = JSON.parse(JSON.stringify(save.boat)); if (key === "parts") { o.parts = {}; o.parts[value] = true; } else o[key] = value; return o; }

  function renderHome() {
    var scrollTop = $("list").scrollTop;
    $("coins").textContent = "🪙 " + save.coins;
    $("list").textContent = "";
    Array.prototype.forEach.call(document.querySelectorAll("nav button"), function (b) { b.className = b.dataset.tab === save.tab ? "on" : ""; });
    if (save.tab === "levels") {
      GAMES.forEach(function (m) {
        var lv = levelOf(m.id), key = recordKey(m.id, lv.id), n = save.stars[key] || 0;
        card(m.icon + " " + m.name, m.desc + "・" + lv.name + "最高 " + (save.best[key] || 0), "★".repeat(n) + "☆".repeat(3 - n), false, function () { start(m); });
        var row = document.createElement("div"); row.className = "diffs"; $("list").appendChild(row);
        LEVELS.forEach(function (d) {
          var id = "diff." + m.id + "." + d.id, have = !d.price || save.owned.indexOf(id) >= 0;
          var b = document.createElement("button"); b.type = "button"; b.className = lv.id === d.id ? "on" : "";
          b.textContent = have ? d.name : d.name + " 🔒" + d.price;
          b.onclick = function () { if (!unlock(d, id)) return; save.diff[m.id] = d.id; persist(); renderHome(); };
          row.appendChild(b);
        });
      });
      heading("困難賺 1.5 倍、少 1 顆心；簡單賺 0.8 倍、多 1 顆心");
    } else if (save.tab === "captains") {
      Object.keys(LOOKS).forEach(function (key) {
        var group = LOOKS[key];
        tiles(group.name, group.items, "look." + key + ".",
          function (item) { return group.multi ? !!save.look.acc[item.id] : save.look[key] === item.id; },
          function (item, on) {
            if (!group.multi) { save.look[key] = item.id; return; }
            if (!on && item.eye) group.items.forEach(function (o) { if (o.eye) delete save.look.acc[o.id]; });
            if (on) delete save.look.acc[item.id]; else save.look.acc[item.id] = true;
          },
          function (x, item) { drawCaptain(x, withLook(key, item.id), 27, 28, 0.95); });
      });
    } else {
      heading("船隻（金幣靠出航賺取）");
      SHIPS.forEach(function (s) {
        var have = save.owned.indexOf(s.id) >= 0, on = save.ship === s.id;
        card(s.name, s.desc, on ? "✔ 使用中" : have ? "換上" : "🔒 🪙 " + s.price, on, function () {
          audioOn();
          if (!have && !buy(s)) return;
          save.ship = s.id; persist(); renderHome();
        }, function (x) { drawShip(x, s, save.look, 23, 23, 0.26, 0, 0, {}); });
      });
      var mine = find(SHIPS, save.ship);
      tiles("船身形狀", SHAPES, "shape.", function (i) { return save.boat.shape === i.id; }, function (i) { save.boat.shape = i.id; },
        function (x, i) { drawShip(x, mine, null, 27, 28, 0.31, 0, 0, {}, withBoat("shape", i.id)); });
      tiles("船身顏色", PAINTS, "paint.", function (i) { return save.boat.paint === i.id; }, function (i) { save.boat.paint = i.id; },
        function (x, i) { drawShip(x, mine, null, 27, 28, 0.31, 0, 0, {}, withBoat("paint", i.id)); });
      tiles("船上配件（可複選，再點一次卸下）", PARTS, "part.", function (i) { return !!save.boat.parts[i.id]; },
        function (i, on) { if (on) delete save.boat.parts[i.id]; else save.boat.parts[i.id] = true; },
        function (x, i) { x.textAlign = "center"; x.font = "30px sans-serif"; x.fillText(i.icon, 27, 38); });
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
  var touches = {}, pinch = 0;
  function spread() { var k = Object.keys(touches); return k.length < 2 ? 0 : Math.hypot(touches[k[0]].x - touches[k[1]].x, touches[k[0]].y - touches[k[1]].y); }
  cv.addEventListener("pointerdown", function (e) {
    cv.setPointerCapture(e.pointerId); var p = canvasPoint(e); touches[e.pointerId] = p;
    if (mode && mode.zoom && spread()) { pinch = spread(); send("up"); } else send("down", p);
  });
  cv.addEventListener("pointermove", function (e) {
    var p = canvasPoint(e); if (touches[e.pointerId]) touches[e.pointerId] = p;
    if (pinch) { var d = spread(); if (d) { send("zoom", d / pinch); pinch = d; } } else send("move", p);
  });
  function release(e) { delete touches[e.pointerId]; if (!spread()) pinch = 0; send("up"); }
  cv.addEventListener("pointerup", release);
  cv.addEventListener("pointercancel", release);
  cv.addEventListener("wheel", function (e) { if (state === "play" && mode && mode.zoom) { e.preventDefault(); send("zoom", e.deltaY < 0 ? 1.12 : 1 / 1.12); } }, { passive: false });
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
