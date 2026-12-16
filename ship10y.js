/* 近10年航運三雄股價波動（月收盤價，Yahoo Finance 圖表 API，2017-01 至 2026-12；未還原股利）*/
(function () {
  var D = {"2603":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[30.01,33.85,33.04,30.94,35.13,35.94,38.5,53.51,40.71,41.99,39.71,38.53,40.65,36.41,35.7,35.59,35.0,30.64,32.64,32.29,31.67,28.3,28.92,29.54,29.66,30.9,29.66,33.63,30.04,30.9,35.74,31.9,32.27,31.03,31.0,31.0,29.38,28.88,23.12,27.75,27.25,26.88,27.5,43.5,39.62,47.25,61.75,101.75,78.0,94.88,113.75,197.5,246.5,492.5,330.0,340.0,315.0,248.75,311.25,356.25,282.5,358.75,337.5,362.5,351.25,211.5,238.75,220.75,146.0,137.5,163.0,163.0,152.0,157.0,158.5,161.5,153.0,93.5,104.0,106.5,116.0,107.5,112.0,143.5,150.5,165.5,175.0,189.5,210.5,193.0,170.5,188.0,201.0,205.5,217.0,225.0,204.5,216.0,220.5,206.5,244.5,199.0,198.0,185.5,179.0,193.5,179.5,190.0,186.0,197.0,199.5,202.0,213.0,184.5,204.0,233.5,239.5,271.5,254.5,247.0,243.5]},"2609":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[11.75,14.59,14.69,12.93,12.72,12.33,13.21,16.45,12.6,12.35,12.0,11.5,11.6,10.4,10.55,10.3,9.49,9.0,9.18,8.84,8.73,8.54,9.04,8.8,8.94,9.23,8.65,8.77,8.13,8.16,8.73,7.96,7.8,7.58,7.29,7.21,6.77,6.93,5.08,6.77,6.5,6.5,6.31,10.1,9.7,11.5,13.25,29.25,19.75,29.0,37.7,79.8,102.5,182.5,117.0,133.5,119.5,96.5,115.5,121.0,98.6,115.5,124.5,126.0,124.5,82.3,89.6,78.9,61.5,60.2,66.1,65.5,62.5,64.6,64.3,63.1,60.8,63.0,46.5,42.25,45.45,42.1,42.0,51.3,47.85,49.85,44.4,52.2,71.5,74.6,63.4,64.5,69.0,66.4,73.2,75.7,67.8,72.9,74.4,68.0,79.6,71.1,60.8,57.7,53.0,57.5,52.0,55.7,53.4,57.4,52.0,49.15,52.7,52.0,50.8,59.5,59.4,63.5,55.7,56.5,55.7]},"2615":{"labels":["2017-01","2017-02","2017-03","2017-04","2017-05","2017-06","2017-07","2017-08","2017-09","2017-10","2017-11","2017-12","2018-01","2018-02","2018-03","2018-04","2018-05","2018-06","2018-07","2018-08","2018-09","2018-10","2018-11","2018-12","2019-01","2019-02","2019-03","2019-04","2019-05","2019-06","2019-07","2019-08","2019-09","2019-10","2019-11","2019-12","2020-01","2020-02","2020-03","2020-04","2020-05","2020-06","2020-07","2020-08","2020-09","2020-10","2020-11","2020-12","2021-01","2021-02","2021-03","2021-04","2021-05","2021-06","2021-07","2021-08","2021-09","2021-10","2021-11","2021-12","2022-01","2022-02","2022-03","2022-04","2022-05","2022-06","2022-07","2022-08","2022-09","2022-10","2022-11","2022-12","2023-01","2023-02","2023-03","2023-04","2023-05","2023-06","2023-07","2023-08","2023-09","2023-10","2023-11","2023-12","2024-01","2024-02","2024-03","2024-04","2024-05","2024-06","2024-07","2024-08","2024-09","2024-10","2024-11","2024-12","2025-01","2025-02","2025-03","2025-04","2025-05","2025-06","2025-07","2025-08","2025-09","2025-10","2025-11","2025-12","2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11","2026-12","2026-12"],"close":[13.75,14.9,13.91,13.2,13.44,13.56,13.68,16.6,14.62,14.43,14.98,15.22,14.7,14.47,14.19,13.56,13.16,13.36,13.12,13.28,13.2,11.94,12.57,12.61,12.45,12.61,12.69,12.89,14.9,14.31,16.4,15.02,14.43,14.35,14.35,14.62,13.44,13.72,10.87,13.36,12.89,13.0,13.75,16.76,16.8,20.71,34.55,41.82,33.83,37.91,43.56,74.86,114.62,253.75,176.68,196.05,176.96,139.13,136.09,172.61,128.26,162.61,137.83,126.96,136.52,103.48,107.0,86.8,66.8,67.7,76.1,80.1,75.9,79.6,68.5,65.0,58.0,59.0,50.4,45.3,48.3,46.2,46.7,55.0,48.9,50.4,44.25,50.7,79.7,88.6,77.9,82.9,98.0,85.7,83.0,81.1,76.1,84.0,78.2,82.5,108.0,89.0,88.7,82.8,74.3,82.1,80.6,78.8,73.5,76.4,77.1,74.6,82.0,79.2,84.7,114.0,114.0,120.0,97.0,97.9,93.0]}};
  var G = [0.13,0.13,0.05,-0.02,-0.18,0.06,0.06,0.35,0.51,0.75,0.78,0.64,0.54,0.03,0.41,0.49,0.35,0.4,0.42,0.51,0.45,0.51,0.44,0.44,0.5,0.12,0.2,-0.0,-0.63,-0.48,-0.47,-0.31,0.1,0.05,0.12,0.02,0.05,1.2,2.61,3.38,2.6,2.26,2.91,1.44,0.59,0.08,0.72,1.66,1.32,1.94,2.25,2.73,3.0,2.74,2.93,3.31,3.37,3.92,4.35,4.43,3.72,2.8,2.85,3.52,2.74,2.44,1.85,1.54,1.05,1.15,1.28,1.34,1.07,-0.24,-1.18,-1.32,-1.56,-1.09,-0.92,-1.08,-0.65,-0.38,0.16,-0.16,-0.35,-0.2,-0.37,-0.97,-0.6,-0.36,-0.06,0.2,0.1,-0.38,-0.3,-0.29,-0.19,-0.03,-0.2,-0.26,0.27,0.07,0.01,-0.09,-0.03,-0.08,-0.15,0.55,0.43,0.53,0.64,1.8,1.8,1.2,0.94,1.25,1.34,1.24,1.08,null,null]; /* 紐約聯儲全球供應鏈壓力指數 GSCPI（月，2017-01 起；缺值為 null） */
  var REV = [17.7,3.9,16.4,16.9,19.2,20.6,28.3,27.1,17.3,13.7,0.7,2.5,-0.4,15.9,1.6,6.4,-1.4,5.8,5.0,6.5,13.5,18.4,26.4,28.8,22.9,8.7,23.9,21.0,17.7,20.9,8.6,3.5,3.5,0.6,-3.9,-5.9,4.2,-7.5,-3.7,-8.7,-16.6,-14.0,-2.0,10.1,14.4,26.8,28.0,53.5,67.4,127.0,112.0,112.9,150.0,157.9,170.0,179.4,170.5,159.7,148.0,108.4,100.1,78.9,83.0,83.0,59.4,49.5,29.1,5.9,-10.5,-23.8,-36.6,-48.5,-61.2,-66.8,-63.9,-64.8,-63.7,-65.6,-65.1,-59.8,-53.6,-49.4,-38.5,-25.2,6.5,42.9,26.6,37.0,41.9,86.3,131.9,116.3,80.8,73.4,58.6,63.7,44.4,11.8,6.1,-5.2,-17.5,-29.5,-38.5,-41.0,-33.6,-33.6,-23.6,-19.7,-21.9,-15.8,-13.7,8.5,27.2,28.1,42.4,53.8,72.9,98.9,85.6,null,null]; /* 長榮＋陽明＋萬海三家合計月營收年增率（%），資料：FinMind（台灣證交所月營收）；缺值為 null */
  var REVM = [[2015, 12, 244.9], [2016, 1, 248.5], [2016, 2, 228.2], [2016, 3, 220.9], [2016, 4, 219.9], [2016, 5, 255.6], [2016, 6, 243.2], [2016, 7, 247.1], [2016, 8, 249.4], [2016, 9, 253.5], [2016, 10, 249.2], [2016, 11, 279.3], [2016, 12, 278.1], [2017, 1, 292.5], [2017, 2, 237.1], [2017, 3, 257.1], [2017, 4, 257.2], [2017, 5, 304.6], [2017, 6, 293.3], [2017, 7, 317.0], [2017, 8, 316.9], [2017, 9, 297.3], [2017, 10, 283.3], [2017, 11, 281.2], [2017, 12, 285.1], [2018, 1, 291.2], [2018, 2, 274.8], [2018, 3, 261.2], [2018, 4, 273.7], [2018, 5, 300.3], [2018, 6, 310.3], [2018, 7, 332.9], [2018, 8, 337.5], [2018, 9, 337.5], [2018, 10, 335.4], [2018, 11, 355.4], [2018, 12, 367.4], [2019, 1, 357.8], [2019, 2, 298.8], [2019, 3, 323.6], [2019, 4, 331.1], [2019, 5, 353.4], [2019, 6, 374.9], [2019, 7, 361.5], [2019, 8, 349.4], [2019, 9, 349.3], [2019, 10, 337.4], [2019, 11, 341.6], [2019, 12, 345.6], [2020, 1, 373.0], [2020, 2, 276.3], [2020, 3, 311.5], [2020, 4, 302.4], [2020, 5, 294.6], [2020, 6, 322.5], [2020, 7, 354.1], [2020, 8, 384.6], [2020, 9, 399.8], [2020, 10, 427.8], [2020, 11, 437.2], [2020, 12, 530.6], [2021, 1, 624.3], [2021, 2, 627.2], [2021, 3, 660.4], [2021, 4, 643.9], [2021, 5, 736.7], [2021, 6, 831.6], [2021, 7, 956.3], [2021, 8, 1074.7], [2021, 9, 1081.2], [2021, 10, 1111.1], [2021, 11, 1084.2], [2021, 12, 1105.8], [2022, 1, 1249.4], [2022, 2, 1122.4], [2022, 3, 1208.5], [2022, 4, 1178.1], [2022, 5, 1174.2], [2022, 6, 1243.6], [2022, 7, 1234.5], [2022, 8, 1138.5], [2022, 9, 967.9], [2022, 10, 846.3], [2022, 11, 686.9], [2022, 12, 569.6], [2023, 1, 484.5], [2023, 2, 373.0], [2023, 3, 435.7], [2023, 4, 415.1], [2023, 5, 426.7], [2023, 6, 427.2], [2023, 7, 431.2], [2023, 8, 457.2], [2023, 9, 449.3], [2023, 10, 428.4], [2023, 11, 422.4], [2023, 12, 426.4], [2024, 1, 516.0], [2024, 2, 532.9], [2024, 3, 551.6], [2024, 4, 568.7], [2024, 5, 605.4], [2024, 6, 796.1], [2024, 7, 999.6], [2024, 8, 989.2], [2024, 9, 812.2], [2024, 10, 743.0], [2024, 11, 670.0], [2024, 12, 697.7], [2025, 1, 745.1], [2025, 2, 595.6], [2025, 3, 585.3], [2025, 4, 539.4], [2025, 5, 499.6], [2025, 6, 561.2], [2025, 7, 615.1], [2025, 8, 583.9], [2025, 9, 539.1], [2025, 10, 493.1], [2025, 11, 512.0], [2025, 12, 560.2], [2026, 1, 582.0], [2026, 2, 501.6], [2026, 3, 505.0], [2026, 4, 585.2], [2026, 5, 635.6], [2026, 6, 719.0], [2026, 7, 875.5], [2026, 8, 898.0], [2026, 9, 931.9], [2026, 10, 980.9], [2026, 11, 950.3]]; /* 三家合計月營收（億元）：[年, 月, 金額]，2015-12 起 */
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
  function devSeries() {
    var codes = ['2603', '2609', '2615'], n = D['2603'].close.length, out = [];
    for (var i = 0; i < n; i++) {
      if (i < 5) { out.push(null); continue; }
      var sum = 0; codes.forEach(function (c) { var w = D[c].close.slice(Math.max(0, i - 11), i + 1), m = w.reduce(function (a, b) { return a + b; }, 0) / w.length; sum += (D[c].close[i] / m - 1) * 100; });
      out.push(Math.round(sum / 3 * 10) / 10);
    }
    return out;
  }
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
  function macroText() {
    var lab = D['2603'].labels, rv = REV.filter(function (x) { return x !== null; }), ri = REV.indexOf(Math.max.apply(null, rv)), rl = REV.indexOf(Math.min.apply(null, rv)),
      gv = G.filter(function (x) { return x !== null; }), gi = G.indexOf(Math.max.apply(null, gv));
    var xs = [], ys = []; for (var i = 0; i < lab.length; i++) { if (REV[i] !== null && G[i] !== null) { xs.push(REV[i]); ys.push(G[i]); } }
    var mx = xs.reduce(function (a, b) { return a + b; }, 0) / xs.length, my = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length, sxy = 0, sxx = 0, syy = 0;
    for (var k = 0; k < xs.length; k++) { sxy += (xs[k] - mx) * (ys[k] - my); sxx += (xs[k] - mx) * (xs[k] - mx); syy += (ys[k] - my) * (ys[k] - my); }
    return '<b>怎麼讀這張圖</b><br>' +
      '① 兩條線大致同向：三家合計營收年增率的高點在 ' + lab[ri].replace('-', '/') + '（+' + f1(REV[ri]) + '%），供應鏈壓力指數的高點在 ' + lab[gi].replace('-', '/') + '（' + G[gi] + '），晚約 ' + (gi - ri) + ' 個月；營收年增率最低在 ' + lab[rl].replace('-', '/') + '（' + f1(REV[rl]) + '%）。同月相關係數約 ' + (Math.round(sxy / Math.sqrt(sxx * syy) * 100) / 100) + '（1 為完全同向），是「中度到偏高」，不是一對一。<br>' +
      '② 疫情初期（②）壓力指數先升，但航運營收年增率還沒起來；到需求回補、塞港後（③）兩條線才一起往上，這就是你參考圖裡「供給緊、需求也緊，才造就航運大行情」的意思。<br>' +
      '③ 營收年增率是「跟去年同月比」，基期高的時候（2022 年起）就算運價仍高，年增率也會轉負，所以 2023 年初的 −67% 不代表營收崩到沒有，而是對 2022 年高基期的比較。<br>' +
      '④ 限制：營收只有三家公司合計（FinMind 取自證交所月營收），不是全台航運業；我沒有放參考圖中的「全球製造業週期指數」（MacroMicro 的自編指標，無公開資料）。';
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

  function median(a) { var b = a.slice().sort(function (x, y) { return x - y; }), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; }
  function monthStats(code) {
    var cl = D[code].close, lab = D[code].labels, by = {}, i, m, out = [];
    for (i = 1; i < lab.length; i++) { if (lab[i] >= '2026-12' || lab[i] === lab[i - 1]) continue; m = parseInt(lab[i].slice(5), 10); (by[m] = by[m] || []).push((cl[i] / cl[i - 1] - 1) * 100); }
    for (m = 1; m <= 12; m++) { var a = by[m] || []; out.push({ m: m, n: a.length, mean: a.reduce(function (x, y) { return x + y; }, 0) / a.length, med: median(a), win: a.filter(function (x) { return x > 0; }).length }); }
    return out;
  }
  function revSeason() {
    var by = {}, tot = {}, y, m, out = [];
    REVM.forEach(function (r) { by[r[0] + '-' + r[1]] = r[2]; });
    var idx = {}; for (m = 1; m <= 12; m++) idx[m] = [];
    for (y = 2017; y <= 2025; y++) { var s = 0, ok = true; for (m = 1; m <= 12; m++) { var v = by[y + '-' + m]; if (v === undefined) ok = false; else s += v; }
      if (!ok) continue; for (m = 1; m <= 12; m++) idx[m].push(by[y + '-' + m] / (s / 12) * 100); }
    for (m = 1; m <= 12; m++) out.push({ m: m, med: median(idx[m]), min: Math.min.apply(null, idx[m]), max: Math.max.apply(null, idx[m]), n: idx[m].length });
    return out;
  }
  function renderMonth(elId, focus) {
    var el = document.getElementById(elId + '-v2'); if (!el) return;
    var codes = ['2603', '2609', '2615'], S = {}, RS = revSeason(), mn = function (m) { return m + ' 月'; };
    codes.forEach(function (c) { S[c] = monthStats(c); });
    var th = 'padding:4px 6px;text-align:right;border-bottom:1px solid #cbd5e1;white-space:nowrap;font-weight:700', td = 'padding:4px 6px;text-align:right;border-bottom:1px solid #e2e8f0;white-space:nowrap';
    var best = {}, worst = {};
    codes.forEach(function (c) { var a = S[c].slice().sort(function (x, y) { return y.med - x.med; }); best[c] = a[0]; worst[c] = a[a.length - 1]; });
    var rb = RS.slice().sort(function (x, y) { return y.med - x.med; });
    var html = '<div style="color:#0f2a3d" class="space-y-3">' +
      '<div style="font-weight:900;font-size:16px">月份規律：一年 12 個月，哪幾個月比較容易漲或跌？</div>' +
      '<div style="font-size:12px;opacity:.85">把 2017–2026 年每年同一個月份的「月報酬」放在一起看（例如 10 年來每個 3 月的漲跌）。長條是各月份的<b>中位數</b>（比平均值不受 2020–2021 年暴漲影響）。每個月份只有約 9–10 個年度的樣本，例如 2026 年 12 月尚未結束，不計入。</div>' +
      '<div style="position:relative;height:280px"><canvas id="' + elId + '-m1"></canvas></div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;min-width:640px;width:100%"><thead><tr><th style="' + th + ';text-align:left">月份</th>' +
      codes.map(function (c) { return '<th style="' + th + ';color:' + COL[c] + '" colspan="3">' + NAME[c] + '（中位數／平均／上漲年數）</th>'; }).join('') + '</tr></thead><tbody>' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) {
        return '<tr><td style="' + td + ';text-align:left;font-weight:800">' + mn(m) + '</td>' + codes.map(function (c) { var r = S[c][m - 1], bg = (c === focus) ? 'background:rgba(251,191,36,.18);' : '';
          return '<td style="' + td + ';' + bg + 'color:' + cc(r.med) + '">' + sg(r.med) + '</td><td style="' + td + ';' + bg + 'color:' + cc(r.mean) + '">' + sg(r.mean) + '</td><td style="' + td + ';' + bg + '">' + r.win + '／' + r.n + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div style="font-weight:800;font-size:13px">營收的季節性：三家合計月營收 ÷ 當年 12 個月平均（2017–2025 各年的中位數；100 ＝ 平均）</div>' +
      '<div style="position:relative;height:240px"><canvas id="' + elId + '-m2"></canvas></div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.35);border-radius:10px;padding:10px 12px"><b>白話讀法</b><br>' +
      '① 股價月報酬中位數最高的月份：' + codes.map(function (c) { return NAME[c] + ' ' + mn(best[c].m) + '（' + sg(best[c].med) + '，' + best[c].win + '／' + best[c].n + ' 年上漲）'; }).join('；') + '；最低的月份：' + codes.map(function (c) { return NAME[c] + ' ' + mn(worst[c].m) + '（' + sg(worst[c].med) + '，' + worst[c].win + '／' + worst[c].n + ' 年上漲）'; }).join('；') + '。<br>' +
      '② 營收季節指數最高的是 ' + mn(rb[0].m) + '（' + f1(rb[0].med) + '）、' + mn(rb[1].m) + '（' + f1(rb[1].med) + '）、' + mn(rb[2].m) + '（' + f1(rb[2].med) + '），最低的是 ' + mn(rb[11].m) + '（' + f1(rb[11].med) + '）。2 月最低，可能與農曆年前後工作天數較少有關（一般推測，沒有逐年驗證）。但單一年度的運價循環（2021 年暴漲、2023 年崩落）比季節影響更大，所以各年的最小與最大值（虛線）差很多。<br>' +
      '③ <b>怎麼用：</b>這是「過去 10 年同月份的統計」，不是預測。樣本只有約 10 個，一次極端事件（疫情、紅海）就會改變某個月份的排序；請把它當成「有沒有季節性」的參考，不要當作買賣月份的依據。</div>' +
      '<div style="font-size:11px;opacity:.7">限制：月報酬用月收盤價（Yahoo Finance），不含股利；月營收來自證交所月營收（FinMind 整理），為長榮＋陽明＋萬海合計；上漲年數＝該月份報酬大於 0 的年數。</div></div>';
    el.innerHTML = html;
    if (typeof Chart === 'undefined') return;
    var c1 = document.getElementById(elId + '-m1'), c2 = document.getElementById(elId + '-m2');
    if (c1) { if (c1._chart) c1._chart.destroy(); c1._chart = new Chart(c1, { type: 'bar', data: { labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(mn), datasets: codes.map(function (c) { return { label: NAME[c] + ' ' + c + '（月報酬中位數 %）', data: S[c].map(function (r) { return Math.round(r.med * 10) / 10; }), backgroundColor: COL[c], borderWidth: c === focus ? 2 : 0, borderColor: '#d97706' }; }) }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { title: { display: true, text: '%' } } }, plugins: { legend: { position: 'bottom' } } } }); }
    if (c2) { if (c2._chart) c2._chart.destroy(); c2._chart = new Chart(c2, { type: 'line', data: { labels: RS.map(function (r) { return mn(r.m); }), datasets: [
      { label: '中位數', data: RS.map(function (r) { return Math.round(r.med * 10) / 10; }), borderColor: '#dc2626', backgroundColor: '#dc2626', borderWidth: 2.2, pointRadius: 3 },
      { label: '各年最大', data: RS.map(function (r) { return Math.round(r.max * 10) / 10; }), borderColor: 'rgba(220,38,38,.35)', borderDash: [4, 3], borderWidth: 1, pointRadius: 0 },
      { label: '各年最小', data: RS.map(function (r) { return Math.round(r.min * 10) / 10; }), borderColor: 'rgba(220,38,38,.35)', borderDash: [4, 3], borderWidth: 1, pointRadius: 0 }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { title: { display: true, text: '指數（100＝當年月平均）' } } }, plugins: { legend: { position: 'bottom' } } } }); }
  }

  function renderYears(elId, focus) {
    var el = document.getElementById(elId + '-v3'); if (!el) return;
    var codes = ['2603', '2609', '2615'], YS = [2024, 2025, 2026], YC = { 2024: '#94a3b8', 2025: '#0284c7', 2026: '#dc2626' }, i, m;
    var closeBy = {}; codes.forEach(function (c) { closeBy[c] = {}; D[c].labels.forEach(function (l, k) { if (l < '2026-12' && closeBy[c][l] === undefined) closeBy[c][l] = D[c].close[k]; }); });
    var key = function (y, mm) { return y + '-' + (mm < 10 ? '0' : '') + mm; };
    var ret = function (c, y, mm) { var a = closeBy[c][key(y, mm)], b = mm === 1 ? closeBy[c][key(y - 1, 12)] : closeBy[c][key(y, mm - 1)]; return (a !== undefined && b !== undefined) ? (a / b - 1) * 100 : null; };
    var cum = function (c, y, mm) { var a = closeBy[c][key(y, mm)], b = closeBy[c][key(y - 1, 12)]; return (a !== undefined && b !== undefined) ? Math.round((a / b - 1) * 1000) / 10 : null; };
    var th = 'padding:4px 6px;text-align:right;border-bottom:1px solid #cbd5e1;white-space:nowrap;font-weight:700', td = 'padding:4px 6px;text-align:right;border-bottom:1px solid #e2e8f0;white-space:nowrap';
    var cells = function (v) { return v === null ? '<td style="' + td + ';opacity:.5">—</td>' : '<td style="' + td + ';color:' + cc(v) + '">' + sg(v) + '</td>'; };
    var rm = {}; REVM.forEach(function (r) { rm[r[0] + '-' + r[1]] = r[2]; });
    var html = '<div style="color:#0f2a3d" class="space-y-3">' +
      '<div style="font-weight:900;font-size:16px">近 3 年逐月（2024、2025、2026 年）</div>' +
      '<div style="font-size:12px;opacity:.85">不做多年統計，直接把最近三年每個月攤開看。折線＝當年「累計報酬」（以前一年 12 月底收盤為 0）；2026 年只到 11 月（12 月尚未結束）。</div>' +
      codes.map(function (c) { return '<div style="font-weight:800;font-size:13px;color:' + COL[c] + '">' + NAME[c] + ' ' + c + (c === focus ? '（本站）' : '') + '：當年累計報酬（%）</div><div style="position:relative;height:190px"><canvas id="' + elId + '-y' + c + '"></canvas></div>'; }).join('') +
      '<div style="font-weight:800;font-size:13px">每月報酬明細（月底對上月底）</div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;min-width:760px;width:100%"><thead><tr><th style="' + th + ';text-align:left" rowspan="2">月份</th>' + codes.map(function (c) { return '<th style="' + th + ';text-align:center;color:' + COL[c] + '" colspan="3">' + NAME[c] + '</th>'; }).join('') + '</tr><tr>' + codes.map(function () { return YS.map(function (y) { return '<th style="' + th + '">' + y + '</th>'; }).join(''); }).join('') + '</tr></thead><tbody>' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (mm) { return '<tr><td style="' + td + ';text-align:left;font-weight:800">' + mm + ' 月</td>' + codes.map(function (c) { return YS.map(function (y) { return cells(ret(c, y, mm)); }).join(''); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' +
      '<div style="font-weight:800;font-size:13px">三家合計月營收（億元）：2024、2025、2026 年逐月</div>' +
      '<div style="position:relative;height:220px"><canvas id="' + elId + '-yrev"></canvas></div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.35);border-radius:10px;padding:10px 12px"><b>白話讀法</b><br>' +
      codes.map(function (c) { return NAME[c] + '：' + YS.map(function (y) { var last = y === 2026 ? 11 : 12, v = cum(c, y, last); return y + ' 年' + (y === 2026 ? '到 11 月' : '全年') + ' ' + (v === null ? '—' : sg(v)); }).join('，'); }).join('<br>') +
      '<br>這三年的走勢與月份並不重複：同一個月在不同年份常常一年漲、一年跌，要看的是當年的運價與供需，而不是月份。月營收則是 2024 年 7–8 月衝高，2025 年逐步走低，2026 年再回升（見圖）。</div>' +
      '<div style="font-size:11px;opacity:.7">限制：月報酬用月收盤價，不含股利；月營收為長榮＋陽明＋萬海合計（證交所月營收，FinMind 整理）；三年只是很短的樣本。</div></div>';
    el.innerHTML = html;
    if (typeof Chart === 'undefined') return;
    codes.forEach(function (c) {
      var cv = document.getElementById(elId + '-y' + c); if (!cv) return; if (cv._chart) cv._chart.destroy();
      cv._chart = new Chart(cv, { type: 'line', data: { labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (x) { return x + ' 月'; }), datasets: YS.map(function (y) { var arr = []; for (m = 1; m <= 12; m++) arr.push(cum(c, y, m)); return { label: y + ' 年', data: arr, borderColor: YC[y], backgroundColor: YC[y], borderWidth: y === 2026 ? 2.6 : 1.8, pointRadius: 2, tension: .15, spanGaps: false }; }) },
        options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, scales: { y: { title: { display: true, text: '%' } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } } });
    });
    var cr = document.getElementById(elId + '-yrev');
    if (cr) { if (cr._chart) cr._chart.destroy(); cr._chart = new Chart(cr, { type: 'line', data: { labels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (x) { return x + ' 月'; }), datasets: YS.map(function (y) { var arr = []; for (m = 1; m <= 12; m++) arr.push(rm[y + '-' + m] === undefined ? null : rm[y + '-' + m]); return { label: y + ' 年', data: arr, borderColor: YC[y], backgroundColor: YC[y], borderWidth: y === 2026 ? 2.6 : 1.8, pointRadius: 2, tension: .15 }; }) }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { title: { display: true, text: '億元' } } }, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } } }); }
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
            '<div style="font-size:12px;line-height:1.65;border-top:1px dashed #cbd5e1;padding-top:6px">' + PH.map(function (p) { return '<div><b>' + p.n + ' ' + p.t + '：</b>' + p.d + '</div>'; }).join('') + '<div style="opacity:.7">階段劃分是依 10 年股價高低點與公開的產業事件（疫情、塞港、新船交付、紅海繞道）做的人工歸納，不是統計檢定；底色區間以月份為單位。</div></div>' +
            '<div style="font-weight:800;font-size:13px">運價面的先行指標：供應鏈壓力指數 vs 航運營收年增率</div>' +
      '<div style="font-size:12px;opacity:.85">仿 MacroMicro 的做法：橘線＝紐約聯儲全球供應鏈壓力指數 GSCPI（左軸；0 ＝ 歷史平均，越高代表塞港、缺櫃、交期越長），紅線＝長榮＋陽明＋萬海三家合計月營收年增率（右軸）。</div>' +
      '<div style="position:relative;height:260px"><canvas id="' + elId + '-cv3"></canvas></div>' +
      '<div style="font-size:13px;line-height:1.7;background:rgba(245,158,11,.10);border:1px solid rgba(245,158,11,.5);border-radius:10px;padding:10px 12px">' + macroText() + '</div>' +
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
    var bs = 'padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid #0284c7;';
    el.innerHTML = '<div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap"><button type="button" id="' + elId + '-b1" style="' + bs + 'background:#0284c7;color:#fff">近 10 年走勢</button><button type="button" id="' + elId + '-b2" style="' + bs + 'background:#fff;color:#0284c7">月份規律（1–12 月）</button><button type="button" id="' + elId + '-b3" style="' + bs + 'background:#fff;color:#0284c7">近 3 年逐月（2024–2026）</button></div>' +
      '<div id="' + elId + '-v1">' + html + '</div><div id="' + elId + '-v2" style="display:none"></div><div id="' + elId + '-v3" style="display:none"></div>';
    var b1 = document.getElementById(elId + '-b1'), b2 = document.getElementById(elId + '-b2'), b3 = document.getElementById(elId + '-b3'), v1 = document.getElementById(elId + '-v1'), v2 = document.getElementById(elId + '-v2'), v3 = document.getElementById(elId + '-v3');
    var on = 'background:#0284c7;color:#fff', off = 'background:#fff;color:#0284c7';
    var show = function (k) { v1.style.display = k === 1 ? '' : 'none'; v2.style.display = k === 2 ? '' : 'none'; v3.style.display = k === 3 ? '' : 'none'; b1.style.cssText = bs + (k === 1 ? on : off); b2.style.cssText = bs + (k === 2 ? on : off); b3.style.cssText = bs + (k === 3 ? on : off); };
    b1.onclick = function () { show(1); };
    b2.onclick = function () { show(2); renderMonth(elId, focus); };
    b3.onclick = function () { show(3); renderYears(elId, focus); };
    if (window._shipvolMode && window._shipvolMode[elId] === 2) { b2.onclick(); return; }
    if (typeof Chart === 'undefined') return;
    var cv = document.getElementById(elId + '-cv'); if (!cv) return;
    if (cv._chart) cv._chart.destroy();
    var dev = devSeries();
    var cv2 = document.getElementById(elId + '-cv2');
    if (cv2) { if (cv2._chart) cv2._chart.destroy(); cv2._chart = new Chart(cv2, { type: 'line', plugins: [bandPlugin, peakPlugin], data: { labels: D['2603'].labels, datasets: [{ label: '三檔平均：現價相對 12 個月均價（%）', data: dev, borderColor: '#0f2a3d', backgroundColor: 'rgba(15,42,61,.12)', fill: true, borderWidth: 1.6, pointRadius: 0, tension: .2, spanGaps: true }] }, options: { responsive: true, maintainAspectRatio: false, scales: { y: { title: { display: true, text: '%' }, grid: { color: function (c) { return c.tick.value === 0 ? '#0f2a3d' : 'rgba(0,0,0,.08)'; } } }, x: { ticks: { maxTicksLimit: 11 } } }, plugins: { legend: { display: false } } } }); }
    var cv3 = document.getElementById(elId + '-cv3');
    if (cv3) { if (cv3._chart) cv3._chart.destroy(); cv3._chart = new Chart(cv3, { type: 'line', plugins: [bandPlugin, peakPlugin], data: { labels: D['2603'].labels, datasets: [
      { label: '紐約聯儲 GSCPI（左軸）', data: G, yAxisID: 'yg', borderColor: '#f59e0b', backgroundColor: '#f59e0b', borderWidth: 1.8, pointRadius: 0, tension: .2, spanGaps: true },
      { label: '三家合計月營收年增率 %（右軸）', data: REV, yAxisID: 'yr', borderColor: '#dc2626', backgroundColor: '#dc2626', borderWidth: 1.8, pointRadius: 0, tension: .2, spanGaps: true }] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, scales: { yg: { position: 'left', min: -3, max: 6, title: { display: true, text: 'GSCPI（標準差）' } }, yr: { position: 'right', min: -100, max: 250, grid: { drawOnChartArea: false }, title: { display: true, text: '營收年增率（%）' } }, x: { ticks: { maxTicksLimit: 11 } } } } }); }
    cv._chart = new Chart(cv, { type: 'line', plugins: [bandPlugin, peakPlugin], data: { labels: D['2603'].labels,
      datasets: codes.map(function (c) { var base = D[c].close[0]; return { label: NAME[c] + ' ' + c, data: D[c].close.map(function (p) { return Math.round(p / base * 1000) / 10; }),
        yAxisID: 'y', borderColor: COL[c], backgroundColor: COL[c], borderWidth: c === focus ? 3 : 1.6, pointRadius: 0, tension: .15 }; }) },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        scales: { y: { type: 'logarithmic', title: { display: true, text: '指數（2017/01 = 100）' }, ticks: { callback: function (v) { return [10, 20, 50, 100, 200, 500, 1000, 2000].indexOf(v) >= 0 ? v : ''; } } },
          x: { ticks: { maxTicksLimit: 11 } } },
        plugins: { tooltip: { callbacks: { label: function (c) { var code = codes[c.datasetIndex]; return c.dataset.label + '：指數 ' + c.parsed.y + '（股價 ' + D[code].close[c.dataIndex] + ' 元）'; } } } } } });
  }
  window.ShipVol2 = null;
  window.ShipVol = { render: render, calc: calc };
})();
