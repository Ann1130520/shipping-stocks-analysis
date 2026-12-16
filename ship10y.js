/* 近10年航運三雄股價波動（月收盤價，Yahoo Finance 圖表 API，2017-01 至 2026-12；未還原股利）*/
(function () {
  var D = {"2603":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[30.01,33.85,33.04,30.94,35.13,35.94,38.5,53.51,40.71,41.99,39.71,38.53,40.65,36.41,35.7,35.59,35.0,30.64,32.64,32.29,31.67,28.3,28.92,29.54,29.66,30.9,29.66,33.63,30.04,30.9,35.74,31.9,32.27,31.03,31.0,31.0,29.38,28.88,23.12,27.75,27.25,26.88,27.5,43.5,39.62,47.25,61.75,101.75,78.0,94.88,113.75,197.5,246.5,492.5,330.0,340.0,315.0,248.75,311.25,356.25,282.5,358.75,337.5,362.5,351.25,211.5,238.75,220.75,146.0,137.5,163.0,163.0,152.0,157.0,158.5,161.5,153.0,93.5,104.0,106.5,116.0,107.5,112.0,143.5,150.5,165.5,175.0,189.5,210.5,193.0,170.5,188.0,201.0,205.5,217.0,225.0,204.5,216.0,220.5,206.5,244.5,199.0,198.0,185.5,179.0,193.5,179.5,190.0,186.0,197.0,199.5,202.0,213.0,184.5,204.0,233.5,239.5,271.5,254.5,247.0,243.5]},"2609":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[11.75,14.59,14.69,12.93,12.72,12.33,13.21,16.45,12.6,12.35,12.0,11.5,11.6,10.4,10.55,10.3,9.49,9.0,9.18,8.84,8.73,8.54,9.04,8.8,8.94,9.23,8.65,8.77,8.13,8.16,8.73,7.96,7.8,7.58,7.29,7.21,6.77,6.93,5.08,6.77,6.5,6.5,6.31,10.1,9.7,11.5,13.25,29.25,19.75,29.0,37.7,79.8,102.5,182.5,117.0,133.5,119.5,96.5,115.5,121.0,98.6,115.5,124.5,126.0,124.5,82.3,89.6,78.9,61.5,60.2,66.1,65.5,62.5,64.6,64.3,63.1,60.8,63.0,46.5,42.25,45.45,42.1,42.0,51.3,47.85,49.85,44.4,52.2,71.5,74.6,63.4,64.5,69.0,66.4,73.2,75.7,67.8,72.9,74.4,68.0,79.6,71.1,60.8,57.7,53.0,57.5,52.0,55.7,53.4,57.4,52.0,49.15,52.7,52.0,50.8,59.5,59.4,63.5,55.7,56.5,55.7]},"2615":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[13.75,14.9,13.91,13.2,13.44,13.56,13.68,16.6,14.62,14.43,14.98,15.22,14.7,14.47,14.19,13.56,13.16,13.36,13.12,13.28,13.2,11.94,12.57,12.61,12.45,12.61,12.69,12.89,14.9,14.31,16.4,15.02,14.43,14.35,14.35,14.62,13.44,13.72,10.87,13.36,12.89,13.0,13.75,16.76,16.8,20.71,34.55,41.82,33.83,37.91,43.56,74.86,114.62,253.75,176.68,196.05,176.96,139.13,136.09,172.61,128.26,162.61,137.83,126.96,136.52,103.48,107.0,86.8,66.8,67.7,76.1,80.1,75.9,79.6,68.5,65.0,58.0,59.0,50.4,45.3,48.3,46.2,46.7,55.0,48.9,50.4,44.25,50.7,79.7,88.6,77.9,82.9,98.0,85.7,83.0,81.1,76.1,84.0,78.2,82.5,108.0,89.0,88.7,82.8,74.3,82.1,80.6,78.8,73.5,76.4,77.1,74.6,82.0,79.2,84.7,114.0,114.0,120.0,97.0,97.9,93.0]}};
  var G = [0.13,0.13,0.05,-0.02,-0.18,0.06,0.06,0.35,0.51,0.75,0.78,0.64,0.54,0.03,0.41,0.49,0.35,0.4,0.42,0.51,0.45,0.51,0.44,0.44,0.5,0.12,0.2,-0.0,-0.63,-0.48,-0.47,-0.31,0.1,0.05,0.12,0.02,0.05,1.2,2.61,3.38,2.6,2.26,2.91,1.44,0.59,0.08,0.72,1.66,1.32,1.94,2.25,2.73,3.0,2.74,2.93,3.31,3.37,3.92,4.35,4.43,3.72,2.8,2.85,3.52,2.74,2.44,1.85,1.54,1.05,1.15,1.28,1.34,1.07,-0.24,-1.18,-1.32,-1.56,-1.09,-0.92,-1.08,-0.65,-0.38,0.16,-0.16,-0.35,-0.2,-0.37,-0.97,-0.6,-0.36,-0.06,0.2,0.1,-0.38,-0.3,-0.29,-0.19,-0.03,-0.2,-0.26,0.27,0.07,0.01,-0.09,-0.03,-0.08,-0.15,0.55,0.43,0.53,0.64,1.8,1.8,1.2,0.94,1.25,1.34,1.24,1.08,null,null]; /* 紐約聯儲全球供應鏈壓力指數 GSCPI（月，2017-01 起；缺值為 null） */
  var PK = ['2017-08', '2021-06', '2025-05']; /* 人工標出的三個景氣高峰月份 */
  var NAME = { '2603': '長榮', '2609': '陽明', '2615': '萬海' };
  var COL = { '2603': '#059669', '2609': '#2563eb', '2615': '#7c3aed' };
  function calc(code) {
    var cl = D[code].close, lab = D[code].labels, n = cl.length, i;
    var r = [], lr = [];
    for (i = 1; i < n; i++) { r.push(cl[i] / cl[i - 1] - 1); lr.push(Math.log(cl[i] / cl[i - 1])); }
    var m = lr.reduce(function (a, b) { return a + b; }, 0) / lr.length;
    var v = lr.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (lr.length - 1);
    var pk = 0, tr = 0; for (i = 0; i < n; i++) { if (cl[i] > cl[pk]) pk = i; if (cl[i] < cl[tr]) tr = i; }
    var peak = cl[0], mdd = 0; for (i = 0; i < n; i++) { if (cl[i] > peak) peak = cl[i]; if (cl[i] / peak - 1 < mdd) mdd = cl[i] / peak - 1; }
    var best = 0, worst = 0; for (i = 0; i < r.length; i++) { if (r[i] > r[best]) best = i; if (r[i] < r[worst]) worst = i; }
    var yr = {}, first = {}, ys = [];
    for (i = 0; i < n; i++) { var y = lab[i].slice(0, 4); if (!(y in yr)) { ys.push(y); first[y] = cl[i]; } yr[y] = cl[i]; }
    var yret = {}, prev = null; ys.forEach(function (y) { yret[y] = (yr[y] / (prev === null ? first[y] : prev) - 1) * 100; prev = yr[y]; });
    return { code: code, cl: cl, lab: lab, vol: Math.sqrt(v) * Math.sqrt(12) * 100, peak: [lab[pk], cl[pk]], trough: [lab[tr], cl[tr]],
      ratio: cl[pk] / cl[tr], fromPeak: (cl[n - 1] / cl[pk] - 1) * 100, mdd: mdd * 100,
      best: [lab[best + 1], r[best] * 100], worst: [lab[worst + 1], r[worst] * 100],
      up10: r.filter(function (x) { return x >= 0.1; }).length, dn10: r.filter(function (x) { return x <= -0.1; }).length, n: r.length,
      yret: yret, years: ys, now: cl[n - 1] };
  }
  var PH = [
    { n: '①', a: '2017-01', b: '2019-12', c: 'rgba(148,163,184,.18)', t: '盤整期（2017–2019）', d: '供需大致平衡，運價與股價小幅起伏；三檔股價多在低檔區間內來回。' },
    { n: '②', a: '2020-01', b: '2020-06', c: 'rgba(239,68,68,.20)', t: '疫情初期（2020 上半年）', d: '封城使需求驟降、航商大量停航減班，股價在 2020 年 3 月見到 10 年低點。' },
    { n: '③', a: '2020-07', b: '2021-09', c: 'rgba(251,191,36,.25)', t: '供需皆緊、運價暴漲（2020 下半年–2021 年 9 月）', d: '需求回補、塞港缺櫃、供應鏈壓力上升，運價飆升；股價在 2021 年 6 月到達 10 年高點。' },
    { n: '④', a: '2021-10', b: '2023-12', c: 'rgba(59,130,246,.15)', t: '運價崩落、股價回吐（2021 年 10 月–2023 年）', d: '塞港紓解、需求轉弱、新船陸續交付，運價與獲利大幅下滑；股價最大回檔都落在這段。' },
    { n: '⑤', a: '2024-01', b: '2026-12', c: 'rgba(16,185,129,.15)', t: '紅海繞道後的回升（2024 年起）', d: '紅海航線受阻、船隊繞道好望角，有效運力被吃掉，股價從低檔回升，但仍遠低於 2021 年高點。' }
  ];
  function zoneRange() {
    var codes = ['2603', '2609', '2615'], lab = D['2603'].labels, th = {}, idx = [];
    codes.forEach(function (c) { var q = D[c].close.slice().sort(function (a, b) { return a - b; }); th[c] = q[Math.floor(0.75 * (q.length - 1))]; });
    for (var i = 0; i < lab.length; i++) { if (codes.every(function (c) { return D[c].close[i] > th[c]; })) idx.push(i); }
    /* 取最長的連續區段 */
    var best = [], cur = [];
    idx.forEach(function (i) { if (cur.length && i === cur[cur.length - 1] + 1) cur.push(i); else cur = [i]; if (cur.length > best.length) best = cur.slice(); });
    return { a: best[0], b: best[best.length - 1], th: th, codes: codes };
  }
  function devSeries() {
    var codes = ['2603', '2609', '2615'], n = D['2603'].close.length, out = [];
    for (var i = 0; i < n; i++) {
      if (i < 5) { out.push(null); continue; }
      var sum = 0; codes.forEach(function (c) { var w = D[c].close.slice(Math.max(0, i - 11), i + 1), m = w.reduce(function (a, b) { return a + b; }, 0) / w.length; sum += (D[c].close[i] / m - 1) * 100; });
      out.push(Math.round(sum / 3 * 10) / 10);
    }
    return out;
  }
  var zonePlugin = { id: 'noChaseZone', beforeDatasetsDraw: function (chart) {
    var z = chart.options.plugins.noChaseZone; if (!z || !z.on) return;
    var ctx = chart.ctx, xs = chart.scales.x, ca = chart.chartArea, R = zoneRange();
    var x0 = xs.getPixelForValue(R.a), x1 = xs.getPixelForValue(R.b + 1);
    ctx.save(); ctx.fillStyle = 'rgba(220,38,38,.22)'; ctx.fillRect(x0, ca.top, x1 - x0, ca.bottom - ca.top);
    ctx.strokeStyle = '#dc2626'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.strokeRect(x0, ca.top, x1 - x0, ca.bottom - ca.top);
    ctx.setLineDash([]); ctx.fillStyle = '#b91c1c'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('禁區', (x0 + x1) / 2, ca.top + 34); ctx.restore();
  } };
  var peakPlugin = { id: 'peakLines', afterDatasetsDraw: function (chart) {
    var ctx = chart.ctx, xs = chart.scales.x, ca = chart.chartArea, lab = chart.data.labels, prev = null;
    PK.forEach(function (m, k) {
      var i = lab.indexOf(m); if (i < 0) return; var x = xs.getPixelForValue(i);
      ctx.save(); ctx.strokeStyle = '#7c2d12'; ctx.setLineDash([2, 3]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, ca.top); ctx.lineTo(x, ca.bottom); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#7c2d12'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('▲高峰 ' + m.replace('-', '/'), x, ca.bottom - 6);
      if (prev !== null) { var xm = (prev.x + x) / 2, yr = Math.round((i - prev.i) / 12 * 10) / 10; ctx.fillStyle = '#0f2a3d'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('相隔約 ' + yr + ' 年', xm, ca.top + 34); }
      ctx.restore(); prev = { x: x, i: i };
    });
  } };
  var bandPlugin = { id: 'phaseBands', beforeDatasetsDraw: function (chart) {
    var ctx = chart.ctx, xs = chart.scales.x, ca = chart.chartArea, lab = chart.data.labels;
    PH.forEach(function (p) {
      var i0 = lab.indexOf(p.a), i1 = lab.indexOf(p.b); if (i0 < 0 || i1 < 0) return;
      var x0 = xs.getPixelForValue(i0), x1 = xs.getPixelForValue(Math.min(i1 + 1, lab.length - 1)); if (i1 + 1 >= lab.length) x1 = ca.right;
      ctx.save(); ctx.fillStyle = p.c; ctx.fillRect(x0, ca.top, x1 - x0, ca.bottom - ca.top);
      ctx.fillStyle = '#0f2a3d'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(p.n, (x0 + x1) / 2, ca.top + 16); ctx.restore();
    });
  } };
  var f1 = function (x) { return (Math.round(x * 10) / 10).toFixed(1); };
  var sg = function (x) { return (x > 0 ? '+' : '') + f1(x) + '%'; };
  var cc = function (x) { return x > 0 ? '#dc2626' : x < 0 ? '#059669' : '#0f2a3d'; };
  function zoneText() {
    var R = zoneRange(), lab = D['2603'].labels, codes = R.codes, parts = [];
    codes.forEach(function (c) { var cl = D[c].close, lo = 1e9, hi = -1e9; for (var i = R.a; i <= R.b; i++) { var r = (cl[cl.length - 1] / cl[i] - 1) * 100; if (r < lo) lo = r; if (r > hi) hi = r; } parts.push(NAME[c] + ' ' + sg(lo) + ' ～ ' + sg(hi)); });
    return '<b>禁區：不要追高的時段（' + lab[R.a].replace('-', '/') + '–' + lab[R.b].replace('-', '/') + '）</b><br>' +
      '定義：三檔「同時」高於自己這 10 年月收盤價第 75 百分位（長榮 ' + f1(R.th['2603']) + '、陽明 ' + f1(R.th['2609']) + '、萬海 ' + f1(R.th['2615']) + ' 元以上）的最長連續期間。這是我自己訂的簡單規則，不是公開定義。<br>' +
      '結果：在禁區內任何一個月底買進、抱到現價（價差，不含股利）— ' + parts.join('；') + '。多數買點到今天仍沒有賺，因為這段是運價最好、獲利最亮眼的時候，股價已經先反映；此時進場等於把整段好消息買在最貴的位置。';
  }
  function cycleText() {
    var lab = D['2603'].labels, dev = devSeries(), gv = G.filter(function (x) { return x !== null; }), gi = G.indexOf(Math.max.apply(null, gv));
    var dv = PK.map(function (m) { var v = dev[lab.indexOf(m)]; return v === null ? '—' : (v > 0 ? '+' : '') + v + '%'; });
    var p24 = -1e9, m24 = ''; for (var i = 0; i < lab.length; i++) { if (lab[i] >= '2024-01' && lab[i] <= '2026-12' && dev[i] > p24) { p24 = dev[i]; m24 = lab[i]; } }
    return '<b>怎麼讀這張圖</b><br>' +
      '① 以「前後各 12 個月內最高」找股價的局部高點，三檔都落在 2017/8、2021/6、2025/5，間隔約 3.8 年與 3.9 年，所以高點的時間上<b>看得出接近 4 年一次的節奏</b>；低谷則在 2018/10 前後、2020/3、2023–2024 年。<br>' +
      '② 但下圖顯示：三個高峰當月「比 12 個月均價高多少」分別只有 ' + dv[0] + '、' + dv[1] + '、' + dv[2] + '；2021 年是唯一明顯的大波，2024–2026 年最高的是 ' + m24.replace('-', '/') + ' 的 +' + p24 + '%，比 2025/5 還高。只有 3 個高峰、2 個間隔，樣本太少，<b>不能說是固定的「4 年定律」</b>；幅度差這麼多，主因是外在事件（疫情塞港、紅海繞道），不是時間到了就會循環。<br>' +
      '③ 橘線 GSCPI 的高點在 ' + lab[gi].replace('-', '/') + '，比股價高點（2021/6）晚約半年：股價看的是「預期」，供應鏈壓力指數反映的是已經發生的塞港；2023/5 壓力指數降到 −1.56，對應股價回吐後的谷底區。';
  }
  function render(elId, focus) {
    var el = document.getElementById(elId); if (!el) return;
    var codes = ['2603', '2609', '2615'], S = {}; codes.forEach(function (c) { S[c] = calc(c); });
    var th = 'padding:4px 8px;text-align:right;border-bottom:1px solid #cbd5e1;white-space:nowrap;font-weight:700';
    var td = 'padding:4px 8px;text-align:right;border-bottom:1px solid #e2e8f0;white-space:nowrap';
    var html = '<div style="color:#0f2a3d" class="space-y-3">' +
      '<div style="font-weight:900;font-size:16px">近 10 年航運股波動（2017/01–2026/12，月收盤價）</div>' +
      '<div style="font-size:12px;opacity:.8">三檔都以 2017 年 1 月月底收盤價 = 100 比較（縱軸為對數刻度，漲跌幅度才看得清楚）。</div>' +
      '<div style="position:relative;height:320px"><canvas id="' + elId + '-cv"></canvas></div>' +
      '<div style="font-size:12px;opacity:.85">橘色細線 ＝ 紐約聯儲「全球供應鏈壓力指數」GSCPI（看右軸；0 ＝ 歷史平均，1 ＝ 比平均高 1 個標準差，越高代表塞港、缺櫃、交期拉長越嚴重）。紅色虛線方框的「禁區」見圖下說明。</div>' +
      '<div style="font-size:12px;line-height:1.65;border-top:1px dashed #cbd5e1;padding-top:6px">' + PH.map(function (p) { return '<div><b>' + p.n + ' ' + p.t + '：</b>' + p.d + '</div>'; }).join('') + '<div style="opacity:.7">階段劃分是依 10 年股價高低點與公開的產業事件（疫情、塞港、新船交付、紅海繞道）做的人工歸納，不是統計檢定；底色區間以月份為單位。</div></div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(220,38,38,.07);border:1px solid rgba(220,38,38,.45);border-radius:10px;padding:10px 12px">' + zoneText() + '</div>' +
      '<div style="font-weight:800;font-size:13px">有沒有每 4 年一次的循環？把「股價相對自己 12 個月均價」畫出來看</div>' +
      '<div style="font-size:12px;opacity:.85">上面的圖被 2021 年的暴漲壓住，2017、2025 年的高峰看起來很平。下面這張改看「三檔平均、現價比過去 12 個月平均高或低幾 %」，不論漲幅大小，高峰和低谷都看得到。</div>' +
      '<div style="position:relative;height:230px"><canvas id="' + elId + '-cv2"></canvas></div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.35);border-radius:10px;padding:10px 12px">' + cycleText() + '</div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;min-width:640px;width:100%"><thead><tr>' +
      ['公司', '10 年低點', '10 年高點', '高點 ÷ 低點', '現價距高點', '最大回檔', '年化波動', '單月最大漲', '單月最大跌', '單月漲跌逾 10% 次數'].map(function (h, i) { return '<th style="' + th + (i === 0 ? ';text-align:left' : '') + '">' + h + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      codes.map(function (c) { var s = S[c], b = c === focus ? 'font-weight:800;background:rgba(251,191,36,.18)' : '';
        return '<tr style="' + b + '"><td style="' + td + ';text-align:left;font-weight:800;color:' + COL[c] + '">' + NAME[c] + ' ' + c + '</td>' +
          '<td style="' + td + '">' + f1(s.trough[1]) + '（' + s.trough[0] + '）</td><td style="' + td + '">' + f1(s.peak[1]) + '（' + s.peak[0] + '）</td>' +
          '<td style="' + td + '">' + f1(s.ratio) + ' 倍</td><td style="' + td + ';color:' + cc(s.fromPeak) + '">' + sg(s.fromPeak) + '</td>' +
          '<td style="' + td + ';color:' + cc(s.mdd) + '">' + sg(s.mdd) + '</td><td style="' + td + '">' + f1(s.vol) + '%</td>' +
          '<td style="' + td + ';color:' + cc(1) + '">' + sg(s.best[1]) + '（' + s.best[0] + '）</td><td style="' + td + ';color:' + cc(-1) + '">' + sg(s.worst[1]) + '（' + s.worst[0] + '）</td>' +
          '<td style="' + td + '">漲 ' + s.up10 + '／跌 ' + s.dn10 + '（共 ' + s.n + ' 個月）</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div style="font-weight:800;font-size:13px">各年漲跌幅（年底對前一年年底）</div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;min-width:640px;width:100%"><thead><tr><th style="' + th + ';text-align:left">公司</th>' +
      S['2603'].years.map(function (y) { return '<th style="' + th + '">' + y + '</th>'; }).join('') + '</tr></thead><tbody>' +
      codes.map(function (c) { var s = S[c], b = c === focus ? 'font-weight:800;background:rgba(251,191,36,.18)' : '';
        return '<tr style="' + b + '"><td style="' + td + ';text-align:left;font-weight:800;color:' + COL[c] + '">' + NAME[c] + '</td>' +
          s.years.map(function (y) { return '<td style="' + td + ';color:' + cc(s.yret[y]) + '">' + sg(s.yret[y]) + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div style="font-size:12px;opacity:.75">2017 年從 1 月月底起算；2026 年到 12 月目前月收盤（現價）為止，尚未結束。漲紅跌綠。</div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.35);border-radius:10px;padding:10px 12px">' +
      '<b>白話讀法</b><br>' +
      '① 2017–2019 年三檔都在小區間盤整，2020 年 3 月是 10 年低點；之後疫情塞港、運價暴漲，到 2021 年 6 月高點，三檔從低點漲了約 ' + f1(Math.min(S['2603'].ratio, S['2609'].ratio, S['2615'].ratio)) + '–' + f1(Math.max(S['2603'].ratio, S['2609'].ratio, S['2615'].ratio)) + ' 倍。<br>' +
      '② 高點之後一路回落：現價距 10 年高點仍低約 ' + f1(Math.min(-S['2603'].fromPeak, -S['2609'].fromPeak, -S['2615'].fromPeak)) + '–' + f1(Math.max(-S['2603'].fromPeak, -S['2609'].fromPeak, -S['2615'].fromPeak)) + '%；最大回檔約 ' + f1(Math.min(-S['2603'].mdd, -S['2609'].mdd, -S['2615'].mdd)) + '–' + f1(Math.max(-S['2603'].mdd, -S['2609'].mdd, -S['2615'].mdd)) + '%，也就是從最高點買進、最慘時帳面只剩約兩成。<br>' +
      '③ 年化波動約 ' + f1(Math.min(S['2603'].vol, S['2609'].vol, S['2615'].vol)) + '–' + f1(Math.max(S['2603'].vol, S['2609'].vol, S['2615'].vol)) + '%，意思是一年內漲跌一半以上不稀奇。三檔走勢高度同步（同一個運價循環），分散買三家並不能分散運價風險。<br>' +
      '④ 這就是「景氣循環股」的樣子：高獲利時股價已先漲完，之後獲利還沒掉、股價就先跌；因此本站用自己的歷史淨值比位置，而不是只看漲幅或本益比。' +
      '</div>' +
      '<div style="font-size:11px;opacity:.7">限制：月收盤價不含盤中高低點，實際波動更大；價格未還原股利（長榮、陽明、萬海 2021–2022 年配息很高，含息報酬較價差好）；過去走勢不代表未來。資料：Yahoo Finance 圖表 API（月線）。</div></div>';
    el.innerHTML = html;
    if (typeof Chart === 'undefined') return;
    var cv = document.getElementById(elId + '-cv'); if (!cv) return;
    if (cv._chart) cv._chart.destroy();
    var dev = devSeries();
    var cv2 = document.getElementById(elId + '-cv2');
    if (cv2) { if (cv2._chart) cv2._chart.destroy(); cv2._chart = new Chart(cv2, { type: 'line', plugins: [bandPlugin, peakPlugin], data: { labels: D['2603'].labels, datasets: [{ label: '三檔平均：現價相對 12 個月均價（%）', data: dev, borderColor: '#0f2a3d', backgroundColor: 'rgba(15,42,61,.12)', fill: true, borderWidth: 1.6, pointRadius: 0, tension: .2, spanGaps: true }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { title: { display: true, text: '%' }, grid: { color: function (c) { return c.tick.value === 0 ? '#0f2a3d' : 'rgba(0,0,0,.08)'; } } }, x: { ticks: { maxTicksLimit: 11 } } }, plugins: { legend: { display: false } } } }); }
    cv._chart = new Chart(cv, { type: 'line', plugins: [bandPlugin, zonePlugin, peakPlugin], data: { labels: D['2603'].labels,
      datasets: codes.map(function (c) { var base = D[c].close[0]; return { label: NAME[c] + ' ' + c, data: D[c].close.map(function (p) { return Math.round(p / base * 1000) / 10; }),
        yAxisID: 'y', borderColor: COL[c], backgroundColor: COL[c], borderWidth: c === focus ? 3 : 1.6, pointRadius: 0, tension: .15 }; }).concat([{ label: '紐約聯儲供應鏈壓力指數 GSCPI（右軸）', data: G, yAxisID: 'y2', borderColor: '#f59e0b', backgroundColor: '#f59e0b', borderWidth: 1.4, pointRadius: 0, tension: .2, spanGaps: true }]) },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        scales: { y2: { position: 'right', min: -3, max: 6, grid: { drawOnChartArea: false }, title: { display: true, text: 'GSCPI（標準差）' } }, y: { type: 'logarithmic', title: { display: true, text: '指數（2017/01 = 100）' }, ticks: { callback: function (v) { return [10, 20, 50, 100, 200, 500, 1000, 2000].indexOf(v) >= 0 ? v : ''; } } },
          x: { ticks: { maxTicksLimit: 11 } } },
        plugins: { noChaseZone: { on: true }, tooltip: { callbacks: { label: function (c) { if (c.datasetIndex === 3) return c.dataset.label + '：' + c.parsed.y; var code = codes[c.datasetIndex]; return c.dataset.label + '：指數 ' + c.parsed.y + '（股價 ' + D[code].close[c.dataIndex] + ' 元）'; } } } } } });
  }
  window.ShipVol2 = null;
  window.ShipVol = { render: render, calc: calc };
})();
