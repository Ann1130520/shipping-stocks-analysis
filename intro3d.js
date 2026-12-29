/* 進站開場動畫（3D 版，首頁使用；裝置不支援 WebGL 時改載入 2D 版 intro.js）
   ：歡迎來到航運王國＋網站功能簡介（約 20 秒，中／英／日，可跳過）
   旁白是預先用 edge-tts（微軟神經語音）產生的音檔，放在 voice/；瀏覽器不允許自動出聲，要點「開啟旁白」才有聲音 */
(function () {
  "use strict";
  if (window.top !== window) return;
  function fallback() { var s = document.createElement("script"); s.src = "intro.js?v=6"; document.body.appendChild(s); }
  try { var probe = document.createElement("canvas"); if (!window.THREE || !(probe.getContext("webgl2") || probe.getContext("webgl"))) { fallback(); return; } } catch (e) { fallback(); return; }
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
  var gl = document.createElement("canvas"), cv = document.createElement("canvas");
  gl.style.cssText = cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  root.appendChild(gl); root.appendChild(cv);
  function button(text, css) {
    var b = document.createElement("button"); b.type = "button"; b.textContent = text;
    b.style.cssText = "position:absolute;" + css + "padding:9px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:rgba(10,40,75,.55);box-shadow:0 6px 18px rgba(2,12,30,.28);backdrop-filter:blur(8px);color:#fff;font:700 14px 'Microsoft JhengHei',sans-serif;cursor:pointer";
    root.appendChild(b); return b;
  }
  var skip = button("", "top:16px;right:16px;"), sound = button("", "left:16px;top:16px;");
  var bar = document.createElement("div"); bar.style.cssText = "position:absolute;left:0;right:0;bottom:26px;display:flex;gap:8px;justify-content:center"; root.appendChild(bar);
  var langButtons = Object.keys(TEXT).map(function (k) {
    var b = button(TEXT[k].label, ""); b.style.position = "static"; b.lang = TEXT[k].voice; bar.appendChild(b);
    b.onclick = function () { lang = k; try { localStorage.setItem("introLang", k); } catch (e) { /* 無痕模式 */ } labels(); nameShips(); restart(); };
    return { key: k, el: b };
  });
  document.body.appendChild(root);
  // 播放期間不繪製背後的首頁（版面尺寸保留），把效能留給開場
  var hide = document.createElement("style"); hide.textContent = "body > *:not(#intro) { visibility: hidden !important; }"; document.head.appendChild(hide);
  var oldOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";

  var g = cv.getContext("2d"), W = 0, H = 0, u = 1, time = 0, last = 0, done = false, scene = 0, st = 0, speaking = false, line = 0;
  function resize() {
    var r = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight; u = Math.min(W / 640, H / 600);
    cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    if (R) { R.setPixelRatio(Math.min(r, quality)); R.setSize(W, H, false); cam.aspect = W / H; cam.fov = 42; cam.updateProjectionMatrix(); }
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
    if (done) return; done = true; stopMusic(); hide.remove();
    document.documentElement.style.overflow = oldOverflow;
    removeEventListener("resize", resize); removeEventListener("keydown", onKey);
    root.style.opacity = "0"; root.style.pointerEvents = "none";
    setTimeout(function () { root.remove(); if (R) { R.dispose(); R.forceContextLoss(); } }, 750);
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
  /* ---------- 3D 場景（Three.js r128） ---------- */
  var R = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: false });
  R.outputEncoding = THREE.sRGBEncoding; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  var quality = 1.5, frames = 0, since = 0;
  var world = new THREE.Scene(), cam = new THREE.PerspectiveCamera(42, 1, 0.5, 3000);
  function col(h) { return new THREE.Color(h); }
  var U = {
    time: { value: 0 }, top: { value: col("#1d6fd6") }, mid: { value: col("#79c4f2") }, low: { value: col("#e8f6ff") },
    sunDir: { value: new THREE.Vector3(0.45, 0.35, -0.82).normalize() }, sunCol: { value: col("#fff1c4") },
    deep: { value: col("#06355f") }, shallow: { value: col("#12a3bd") }
  };
  var SKY = "uniform vec3 top,mid,low,sunDir,sunCol; vec3 sky(vec3 d){ float h=max(d.y,0.0); vec3 c=mix(low,mid,smoothstep(0.0,0.14,h)); c=mix(c,top,smoothstep(0.1,0.6,h)); float s=max(dot(d,sunDir),0.0); c+=sunCol*(pow(s,900.0)*3.0+pow(s,24.0)*0.35+pow(s,4.0)*0.08); return c; }";
  world.add(new THREE.Mesh(new THREE.SphereGeometry(1500, 32, 16), new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, toneMapped: false,
    vertexShader: "varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
    fragmentShader: SKY + "varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.0); }"
  })));
  // 海面：頂點起伏＋反射天空、太陽波光、浪尖泡沫
  var WAVE = "uniform float time; float wv(vec2 p){ return sin(p.x*0.09+time*1.1)*0.45+sin(p.y*0.13+time*1.4)*0.35+sin((p.x+p.y)*0.21+time*2.0)*0.18; }";
  var seaGeo = new THREE.PlaneGeometry(3200, 3200, 220, 220); seaGeo.rotateX(-Math.PI / 2);
  world.add(new THREE.Mesh(seaGeo, new THREE.ShaderMaterial({
    uniforms: U, toneMapped: false,
    vertexShader: WAVE + "varying vec3 wp; void main(){ vec3 p=position; p.y+=wv(p.xz); wp=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0); }",
    fragmentShader: SKY + WAVE + "uniform vec3 deep,shallow; varying vec3 wp;" +
      "float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }" +
      "float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hs(i),hs(i+vec2(1.0,0.0)),f.x), mix(hs(i+vec2(0.0,1.0)),hs(i+vec2(1.0,1.0)),f.x), f.y); }" +
      "float rip(vec2 p){ return (ns(p*0.55+vec2(time*0.7,time*0.4))-0.5)*0.34 + (ns(p*1.35-vec2(time*0.5,time*0.9))-0.5)*0.15 + (ns(p*0.21+vec2(-time*0.3,time*0.2))-0.5)*0.55; }" +
      "float h(vec2 p,float f){ return wv(p)+rip(p)*f; }" +
      "void main(){ float dist=length(cameraPosition-wp); float f=1.0-smoothstep(40.0,380.0,dist); vec2 e=vec2(0.35,0.0);" +
      "vec3 n=normalize(vec3(h(wp.xz-e.xy,f)-h(wp.xz+e.xy,f), 0.7, h(wp.xz-e.yx,f)-h(wp.xz+e.yx,f)));" +
      "vec3 v=normalize(cameraPosition-wp); float fr=0.03+0.97*pow(1.0-max(dot(n,v),0.0),4.0); vec3 rd=reflect(-v,n); rd.y=abs(rd.y);" +
      "vec3 water=mix(deep,shallow,clamp(wv(wp.xz)*0.45+0.35+dot(n,v)*0.15,0.0,1.0)); vec3 c=mix(water,sky(rd),clamp(fr,0.0,0.85));" +
      "c+=sunCol*pow(max(dot(rd,sunDir),0.0),220.0)*1.6; c+=vec3(1.0)*smoothstep(0.78,1.02,wv(wp.xz)+rip(wp.xz))*ns(wp.xz*2.6+time)*0.5*f;" +
      "c=mix(c,low,smoothstep(350.0,1300.0,dist)); gl_FragColor=vec4(c,1.0); }"
  })));
  function seaY(x, z) { var t = U.time.value; return Math.sin(x * 0.09 + t * 1.1) * 0.45 + Math.sin(z * 0.13 + t * 1.4) * 0.35 + Math.sin((x + z) * 0.21 + t * 2.0) * 0.18; }

  var hemi = new THREE.HemisphereLight(0xcfe9ff, 0x1b3a55, 0.75); world.add(hemi);
  var key = new THREE.DirectionalLight(0xfff0d0, 1.25); key.position.set(40, 60, 35); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0006;
  var sc = key.shadow.camera; sc.left = sc.bottom = -60; sc.right = sc.top = 60; sc.far = 200; world.add(key);

  function canvasTex(w, h, paint) {
    var c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    var t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = R.capabilities.getMaxAnisotropy(); return t;
  }
  function mat(color, extra) { var o = { color: col(color).convertSRGBToLinear(), roughness: 0.55, metalness: 0.12 }; for (var k in extra) o[k] = extra[k]; return new THREE.MeshStandardMaterial(o); }
  function mesh(geo, m, x, y, z, parent) { var o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; }
  function box(w, h, d, m, x, y, z, parent) { return mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, parent); }
  // 貨櫃側面的浪板紋、邊框與鎖桿
  var ridge = canvasTex(256, 128, function (c, w, h) {
    c.fillStyle = "#fff"; c.fillRect(0, 0, w, h);
    for (var i = 8; i < w - 8; i += 14) { c.fillStyle = "rgba(0,0,0,.20)"; c.fillRect(i, 8, 6, h - 16); c.fillStyle = "rgba(255,255,255,.9)"; c.fillRect(i + 6, 8, 2, h - 16); }
    c.strokeStyle = "rgba(0,0,0,.42)"; c.lineWidth = 9; c.strokeRect(2, 2, w - 4, h - 4);
  });
  var boxGeo = new THREE.BoxGeometry(2.9, 1.3, 1.34);
  var boxMats = ["#e0463c", "#f2a516", "#1f8f5f", "#2f6fd6", "#8a55c9", "#19a7c4", "#d9d4c7", "#c25a22"].map(function (c) { return mat(c, { map: ridge, roughness: 0.6 }); });
  // 窗格
  var glass = canvasTex(256, 256, function (c, w) {
    c.fillStyle = "#eef2f6"; c.fillRect(0, 0, w, w);
    for (var r = 0; r < 4; r++) { c.fillStyle = "#0b3550"; c.fillRect(10, 18 + r * 62, w - 20, 26); for (var i = 0; i < 8; i++) { c.fillStyle = "rgba(150,220,255,.55)"; c.fillRect(16 + i * 29, 21 + r * 62, 18, 9); } c.fillStyle = "#cbd5e1"; c.fillRect(0, 52 + r * 62, w, 5); }
  });
  var foamTex = canvasTex(256, 64, function (c, w, h) {
    for (var i = 0; i < 520; i++) { var x = Math.pow((i * 0.6180339) % 1, 1.3) * w, spread = 4 + x / w * 26, y = h / 2 + Math.sin(i * 12.9898) * spread; c.fillStyle = "rgba(255,255,255," + (0.75 * (1 - x / w)) + ")"; c.beginPath(); c.arc(x, y, 1.5 + ((i * 7) % 5), 0, TAU); c.fill(); }
  });
  function hullShape(len, beam) {
    var s = new THREE.Shape(), a = len / 2, b = beam / 2;
    s.moveTo(-a, -b * 0.82); s.quadraticCurveTo(-a - 0.6, 0, -a, b * 0.82); s.lineTo(-a + 2, b); s.lineTo(a * 0.55, b);
    s.quadraticCurveTo(a * 0.95, b * 0.7, a + 2.2, 0); s.quadraticCurveTo(a * 0.95, -b * 0.7, a * 0.55, -b); s.lineTo(-a + 2, -b); s.closePath(); return s;
  }
  function slab(shape, y0, h, m, parent, bevel) {
    var g3 = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: !!bevel, bevelSize: bevel || 0, bevelThickness: bevel || 0, bevelSegments: 3, curveSegments: 24 });
    g3.rotateX(-Math.PI / 2); return mesh(g3, m, 0, y0, 0, parent);
  }
  var names = [];
  function makeShip(hullColor, seed) {
    var s = new THREE.Group(), outline = hullShape(26, 6);
    slab(hullShape(25.4, 5.5), -0.9, 1.2, mat("#8f1d22"), s, 0.25);
    slab(outline, 0.42, 1.9, mat(hullColor, { roughness: 0.35, metalness: 0.25 }), s, 0.18);
    slab(hullShape(26.15, 6.12), 0.4, 0.14, mat("#f4f6f8"), s);
    slab(hullShape(26.1, 6.1), 2.42, 0.16, mat("#e8edf2"), s);
    slab(hullShape(25.4, 5.4), 2.55, 0.08, mat("#5b6b78", { roughness: 0.9 }), s);
    var bulb = mesh(new THREE.SphereGeometry(1, 24, 16), mat("#8f1d22"), 14.3, -0.15, 0, s); bulb.scale.set(2, 0.75, 0.75);
    var n = seed, stacks = boxMats.map(function () { return []; });
    for (var bay = 0; bay < 6; bay++) for (var row = 0; row < 4; row++) {
      var high = 2 + ((bay * 3 + row * 5 + seed) % 3) - (bay === 5 ? 1 : 0);
      for (var t = 0; t < high; t++) { n = (n * 7 + 3) % 97; stacks[n % boxMats.length].push([-5.6 + bay * 3.08, 3.3 + t * 1.33, -2.1 + row * 1.4]); }
    }
    stacks.forEach(function (list, ci_) { if (!list.length) return; var im = new THREE.InstancedMesh(boxGeo, boxMats[ci_], list.length), m4 = new THREE.Matrix4(); list.forEach(function (p, i) { m4.setPosition(p[0], p[1], p[2]); im.setMatrixAt(i, m4); }); im.castShadow = im.receiveShadow = true; s.add(im); });
    var white = mat("#f8fafc"), win = mat("#ffffff", { map: glass });
    box(3.4, 1.2, 5.4, white, -9.6, 3.2, 0, s);
    box(2.8, 4.6, 4.2, [win, win, white, white, win, win], -9.6, 6.1, 0, s);
    box(3.2, 0.3, 6.6, white, -9.4, 8.55, 0, s);
    box(2.2, 0.95, 4.4, [win, win, white, white, win, win], -9.3, 9.15, 0, s);
    mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.6, 8), white, -9.3, 10.8, 0, s);
    mesh(new THREE.CylinderGeometry(0.75, 0.95, 3, 24), mat(hullColor), -12, 4.1, 0, s);
    mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.55, 24), white, -12, 5.2, 0, s);
    mesh(new THREE.CylinderGeometry(0.6, 0.72, 0.6, 24), mat("#111827"), -12, 5.9, 0, s);
    // 欄杆
    var rail = mat("#dbe4ec");
    [-2.9, 2.9].forEach(function (z) { box(19, 0.07, 0.07, rail, -2, 3.25, z, s); for (var x = -11.4; x < 7.6; x += 1.2) box(0.07, 0.65, 0.07, rail, x, 2.95, z, s).castShadow = false; });
    // 船名（兩舷）
    var label = canvasTex(512, 128, function () {}), lm = new THREE.MeshBasicMaterial({ map: label, transparent: true, toneMapped: false, depthWrite: false });
    [1, -1].forEach(function (side) { var p = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.75), lm); p.position.set(1.5, 1.45, side * 3.22); if (side < 0) p.rotation.y = Math.PI; s.add(p); });
    names.push(label);
    var smoke = [];
    for (var i = 0; i < 9; i++) { var puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, transparent: true, depthWrite: false })); s.add(puff); smoke.push(puff); }
    var wake = [];
    [[-22, 0, 20, 5.2, Math.PI], [9, 4.1, 12, 2.6, Math.PI + 0.22], [9, -4.1, 12, 2.6, Math.PI - 0.22]].forEach(function (w) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w[2], w[3]), new THREE.MeshBasicMaterial({ map: foamTex, transparent: true, depthWrite: false, toneMapped: false }));
      m.rotation.set(-Math.PI / 2, 0, w[4]); m.position.set(w[0], 0.75, w[1]); s.add(m); wake.push(m);
    });
    s.userData = { smoke: smoke, seed: seed }; world.add(s); return s;
  }
  var puffTex = canvasTex(128, 128, function (c) { var q = c.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, "rgba(255,255,255,.85)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(0, 0, 128, 128); });
  var fleet = [makeShip("#0f6b3f", 1), makeShip("#c2500f", 4), makeShip("#1646b8", 8)];
  function nameShips() {
    TEXT[lang].cards.forEach(function (name, i) {
      var t = names[i], c = t.image.getContext("2d"); c.clearRect(0, 0, 512, 128); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
      c.font = "900 84px 'Microsoft JhengHei','Yu Gothic',sans-serif"; c.fillText(name.toUpperCase(), 256, 68, 500); t.needsUpdate = true;
    });
  }
  // 雲
  var cloudTex = canvasTex(512, 256, function (c) {
    for (var i = 0; i < 46; i++) { var x = 90 + ((i * 0.6180339) % 1) * 330, y = 170 - Math.abs(Math.sin(i * 2.7)) * 80 * (1 - Math.abs(x - 256) / 260), r = 30 + ((i * 13) % 34); var q = c.createRadialGradient(x, y - 8, 2, x, y, r); q.addColorStop(0, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  });
  var clouds = [];
  for (var ci = 0; ci < 16; ci++) {
    var cl = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: 0.9 }));
    var ang = ci / 16 * TAU + (ci % 3) * 0.2; cl.position.set(Math.cos(ang) * 800, 70 + (ci * 37) % 130, Math.sin(ang) * 800); cl.scale.set(230, 115, 1); world.add(cl); clouds.push(cl);
  }
  // 遠山
  var hillMats = [0x6f9dc0, 0x86b1cd].map(function (c) { return new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); });
  for (var mi = 0; mi < 90; mi++) {
    var ma = mi / 90 * TAU + 0.05 * (mi % 3), mr = 760 + (mi % 2) * 90;
    var hill = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 8, 0, TAU, 0, Math.PI / 2), hillMats[mi % 2]);
    hill.scale.set(45 + (mi * 29) % 55, 9 + (mi * 17) % 30, 40); hill.position.set(Math.cos(ma) * mr, -1, Math.sin(ma) * mr); hill.rotation.y = -ma + Math.PI / 2; world.add(hill);
  }
  // 港口橋式起重機（最後一幕）
  var port = new THREE.Group(); world.add(port);
  function beam(a, b, t, m, parent) { var d = new THREE.Vector3().subVectors(b, a), o = box(t, d.length(), t, m, 0, 0, 0, parent); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return o; }
  function V(x, y, z) { return new THREE.Vector3(x, y, z); }
  var loads = [];
  [-34, -12, 14, 36].forEach(function (x, i) {
    var cr = new THREE.Group(), steel = mat("#f4a814", { metalness: 0.35 }); cr.position.set(x, 0, -24);
    [-4, 4].forEach(function (dx) { [-3, 3].forEach(function (dz) { beam(V(dx, 0, dz), V(dx * 0.8, 20, dz), 0.7, steel, cr); }); beam(V(dx, 7, -3), V(dx, 7, 3), 0.4, steel, cr); beam(V(dx, 7, -3), V(dx * 0.85, 15, 3), 0.25, steel, cr); });
    beam(V(0, 20, -9), V(0, 20, 20), 1.1, steel, cr); beam(V(-3.2, 20, 0), V(3.2, 20, 0), 1, steel, cr); beam(V(0, 20, 0), V(0, 28, 0), 0.6, steel, cr); beam(V(0, 28, 0), V(0, 20.5, 19), 0.18, steel, cr); beam(V(0, 28, 0), V(0, 20.5, -8.5), 0.18, steel, cr);
    box(2.4, 1.6, 2.4, mat("#f8fafc"), 0, 18.6, 4, cr); mesh(new THREE.SphereGeometry(0.35, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 }), 0, 28.6, 0, cr);
    var load = new THREE.Group(); beam(V(0, 0, 0), V(0, -1, 0), 0.08, mat("#334155"), load); var cargo = mesh(boxGeo, boxMats[(i * 3) % 8], 0, 0, 0, cr); load.position.set(0, 19.5, 12); cargo.position.set(0, 12, 12); cr.add(load);
    loads.push({ line: load, box: cargo, phase: i * 1.7 }); port.add(cr);
  });
  box(100, 2.4, 14, mat("#7b8794", { roughness: 0.95 }), 1, 0.2, -30, port);
  for (var yi = 0; yi < 70; yi++) mesh(boxGeo, boxMats[(yi * 5) % 8], -42 + (yi % 24) * 3.6, 2.1 + Math.floor(yi / 48) * 1.33, -34 + Math.floor(yi / 24) % 2 * 3, port);
  // 海豚
  var pod = [];
  for (var di = 0; di < 3; di++) {
    var dp = new THREE.Group(), skin = mat("#5b6f85", { roughness: 0.28 });
    var pts = [[0.02, -2.2], [0.14, -1.9], [0.34, -1.2], [0.56, -0.3], [0.58, 0.4], [0.42, 1.1], [0.2, 1.45], [0.11, 1.9], [0.01, 2.05]].map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    var bg = new THREE.LatheGeometry(pts, 20); bg.rotateZ(-Math.PI / 2); mesh(bg, skin, 0, 0, 0, dp);
    var fin = new THREE.Shape(); fin.moveTo(-0.5, 0); fin.quadraticCurveTo(-0.3, 0.8, -0.75, 1); fin.quadraticCurveTo(0.1, 0.75, 0.45, 0);
    mesh(new THREE.ExtrudeGeometry(fin, { depth: 0.1, bevelEnabled: false }), skin, 0, 0.45, -0.05, dp);
    var tail = mesh(new THREE.SphereGeometry(0.6, 12, 8), skin, -2.3, 0, 0, dp); tail.scale.set(0.55, 0.12, 1.25);
    world.add(dp); pod.push(dp);
  }
  // 海鷗
  var gulls = [];
  for (var gi = 0; gi < 7; gi++) {
    var bird = new THREE.Group(), wm = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false });
    var wings = [1, -1].map(function (side) { var wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute([0.35, 0, 0, -0.35, 0, 0, -0.25, 0, side * 1.7], 3)); var w = new THREE.Mesh(wg, wm); bird.add(w); return w; });
    world.add(bird); gulls.push({ o: bird, wings: wings });
  }

  // 天色：清晨 → 白天 → 最後一幕黃昏
  var PAL = {
    dawn: { top: "#27307a", mid: "#9d6fb0", low: "#ffc48a", sun: "#ffb066", deep: "#0b2a52", shallow: "#2b7f9d", y: 0.12, light: "#ffd0a0" },
    day: { top: "#1463c9", mid: "#6fc0f4", low: "#e4f5ff", sun: "#fff1c4", deep: "#05406e", shallow: "#0fa6bd", y: 0.38, light: "#fff2d8" },
    dusk: { top: "#22205e", mid: "#a4477f", low: "#ffa25c", sun: "#ff8a3c", deep: "#14244f", shallow: "#7a5a86", y: 0.07, light: "#ffb477" }
  };
  function blend(u_, a, b, k) { u_.value.set(a).lerp(col(b), k); }
  function skyTime(day, dusk) {
    var a = PAL.dawn, b = PAL.day, c = PAL.dusk;
    ["top", "mid", "low", "deep", "shallow"].forEach(function (n) { blend(U[n], a[n], b[n], day); U[n].value.lerp(col(c[n]), dusk); });
    blend(U.sunCol, a.sun, b.sun, day); U.sunCol.value.lerp(col(c.sun), dusk);
    var sy = (a.y + (b.y - a.y) * day) * (1 - dusk) + c.y * dusk; U.sunDir.value.set(0.42, sy, -0.82).normalize();
    key.color.set(a.light).lerp(col(b.light), day).lerp(col(c.light), dusk); key.position.set(30, 25 + sy * 100, 45);
  }
  function place(s, x, z, turn) {
    var y = seaY(x, z) * 0.45; s.position.set(x, y, z); s.rotation.set(Math.sin(time * 1.3 + z) * 0.012, turn || 0, Math.sin(time * 1.1 + x * 0.1) * 0.01);
    s.userData.smoke.forEach(function (p, i) { var q = (time * 0.22 + i / 9) % 1; p.position.set(-12 - q * 11, 6.4 + q * 4.5, Math.sin(i * 3 + time) * q); var size = 0.8 + q * 3.6; p.scale.set(size, size, 1); p.material.opacity = 0.55 * (1 - q); });
  }
  // 每一幕的鏡頭：[起點x,y,z, 終點x,y,z, 看向x,y,z]
  var SHOTS = [
    [52, 9, 52, 34, 12, 62, 1, 8, 0],
    [-36, 13, 56, 4, 12, 62, -3, 10, 0],
    [30, 30, 38, 8, 24, 45, -1, 8, 0],
    [-46, 13, 22, -30, 16, 38, -3, 9, 0],
    [-14, 12, 58, 8, 19, 74, 0, 12, -10]
  ];
  function render3d(k, dusk, dayness) {
    U.time.value = time; skyTime(dayness, dusk);
    var finale = scene === COUNT - 1, p = ease(st / 3.2);
    port.visible = finale;
    if (scene === 0 || finale) {
      place(fleet[2], -6 + p * 6 + (finale ? st * 0.8 : 0), 6);
      place(fleet[0], -40 + p * 18 + (finale ? st * 0.5 : 0), -9);
      place(fleet[1], 40 - p * 12 + (finale ? st * 0.5 : 0), -12);
    } else {
      var run = st * 1.6 - 3;
      place(fleet[2], run, 3); place(fleet[0], run - 22, -18); place(fleet[1], run + 16, -30);
    }
    pod.forEach(function (d, i) { var c = ((time + i * 0.45) % 3.4) / 1.5, up = c < 1 ? Math.sin(c * Math.PI) : -1; d.position.set(14 + c * 9 - i * 2.5, up * 2.8 - 0.4, 12 + i * 2); d.scale.setScalar(0.8); d.rotation.z = c < 1 ? Math.cos(c * Math.PI) * 0.9 : 0; d.visible = c < 1; });
    gulls.forEach(function (g_, i) { var a = time * 0.25 + i * 0.9; g_.o.position.set(Math.cos(a) * (20 + i * 3), 15 + (i % 3) * 3 + Math.sin(time + i), Math.sin(a) * (14 + i * 2) - 6); g_.o.rotation.y = -a - Math.PI / 2; var flap = Math.sin(time * 6 + i) * 0.5; g_.wings[0].rotation.x = -flap; g_.wings[1].rotation.x = flap; });
    loads.forEach(function (l) { var y = 11 + Math.sin(time * 0.9 + l.phase) * 5; l.box.position.y = y; l.line.scale.y = 19.5 - y - 0.65; });
    clouds.forEach(function (c, i) { c.material.color.set("#ffffff").lerp(U.low.value, 0.35 + dusk * 0.4); });
    var sh = SHOTS[scene], m = ease(k), far = Math.max(1, Math.min(2.1, 1.25 / cam.aspect));
    var tx = sh[6], ty = sh[7], tz = sh[8];
    cam.position.set(tx + (sh[0] + (sh[3] - sh[0]) * m - tx) * far, ty + (sh[1] + (sh[4] - sh[1]) * m - ty) * (1 + (far - 1) * 0.5), tz + (sh[2] + (sh[5] - sh[2]) * m - tz) * far);
    cam.lookAt(tx, ty, tz);
    R.render(world, cam);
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
    var T = TEXT[lang], k = clamp(st / SCENE);
    var day = ease((time - 2) / 4), dusk = scene === COUNT - 1 ? ease(st / 1.8) : 0;
    render3d(k, dusk, day);
    g.clearRect(0, 0, W, H);
    var veil = g.createLinearGradient(0, 0, 0, H);
    veil.addColorStop(0, "rgba(4,18,44,.38)"); veil.addColorStop(0.34, "rgba(4,18,44,0)"); veil.addColorStop(0.7, "rgba(4,18,44,0)"); veil.addColorStop(1, "rgba(4,18,44,.6)");
    g.fillStyle = veil; g.fillRect(0, 0, W, H);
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
    var dt = last ? Math.min(0.25, (now - last) / 1000) : 0; last = now; time += dt; st += dt;
    // 旁白還沒講完就多停一下（最多 9 秒，避免語音事件沒回報時卡住）
    if (st >= SCENE && (!speaking || st > 9)) {
      if (scene === COUNT - 1) { close(); return; }
      scene++; st = 0; speak();
    }
    if (!since) since = now;
    if (++frames >= 30) {
      var rate = frames * 1000 / (now - since); frames = 0; since = now;
      if (rate < 28 && quality > 0.75) { quality = Math.max(0.75, quality - 0.25); if (quality <= 1) key.castShadow = false; resize(); }
    }
    draw(); requestAnimationFrame(loop);
  }
  addEventListener("resize", resize); addEventListener("keydown", onKey);
  labels(); nameShips(); resize(); skip.focus(); requestAnimationFrame(loop);
})();
