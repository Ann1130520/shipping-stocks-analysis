/* 全球貨櫃航商運力排名（Alphaliner Top100，資料日 2026-12-16，經 El Estrecho Digital 轉載；聯盟欄取自維基百科 2026-04 版 Alphaliner 表） */
(function () {
  var ROWS = [
    ['MSC', '瑞士', 7550447, 21.6, 1035, 3437508, '獨立（不屬三大聯盟）'],
    ['Maersk 馬士基', '丹麥', 4708897, 13.5, 743, 2081658, 'Gemini'],
    ['CMA CGM 達飛', '法國', 4534627, 13.0, 731, 1928066, 'Ocean Alliance'],
    ['COSCO 中遠（含 OOCL）', '中國', 3736385, 10.7, 574, 2095330, 'Ocean Alliance'],
    ['Hapag-Lloyd 赫伯羅特', '德國', 2407958, 6.9, 291, 516494, 'Gemini'],
    ['ONE', '新加坡／日本*', 2210237, 6.3, 271, 717800, 'Premier Alliance'],
    ['Evergreen 長榮', '台灣', 2075697, 5.9, 245, 818792, 'Ocean Alliance'],
    ['HMM 現代商船', '南韓', 1034348, 3.0, 97, 327986, 'Premier Alliance'],
    ['Yang Ming 陽明', '台灣', 771280, 2.2, 99, 256660, 'Premier Alliance'],
    ['ZIM', '以色列', 698193, 2.0, 113, 272416, '獨立'],
    ['Wan Hai 萬海', '台灣', 619180, 1.8, 123, 495800, '獨立'],
    ['PIL', '新加坡', 485537, 1.4, 103, 324600, '獨立']
  ];
  var KEY = { '2603': 'Evergreen', '2609': 'Yang Ming', '2615': 'Wan Hai' };
  var CN = { '2603': '長榮', '2609': '陽明', '2615': '萬海' };
  var f1 = function (x) { return (Math.round(x * 10) / 10).toFixed(1); };
  var n0 = function (x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  function idxOf(code) { for (var i = 0; i < ROWS.length; i++) if (ROWS[i][0].indexOf(KEY[code]) === 0) return i; return -1; }
  function avgOb() { return ROWS.reduce(function (a, x) { return a + x[5]; }, 0) / ROWS.reduce(function (a, x) { return a + x[2]; }, 0) * 100; }
  function reading(code) {
    var i = idxOf(code), r = ROWS[i], ob = r[5] / r[2] * 100, up = ROWS[i - 1], top = ROWS[0];
    var s = CN[code] + '：全球第 ' + (i + 1) + '、占全球運力 ' + r[3] + '%（' + n0(r[2]) + ' TEU）；約為第一名 MSC 的 ' + f1(r[2] / top[2] * 100) + '%，為上一名 ' + up[0].split(' ')[0] + ' 的 ' + f1(r[2] / up[2] * 100) + '%。' +
      '在建與已訂新船占現有運力 ' + f1(ob) + '%（前 12 名合計 ' + f1(avgOb()) + '%）；聯盟：' + r[6] + '。';
    if (code === '2603') s += '同屬 Ocean Alliance 的夥伴 CMA CGM、COSCO，運力分別約為長榮的 ' + f1(ROWS[2][2] / r[2]) + ' 倍與 ' + f1(ROWS[3][2] / r[2]) + ' 倍；長榮是台灣航商裡最靠近第一梯隊的一家。';
    if (code === '2609') s += '同屬 Premier Alliance 的夥伴是 ONE 與 HMM；運力只有長榮的 ' + f1(r[2] / ROWS[6][2] * 100) + '%，規模劣勢是網站判斷「護城河弱」的背景之一。';
    if (code === '2615') s += '萬海不屬三大聯盟；新船訂單占現有運力的比例在前 12 名中最高，擴張最積極，也代表 2027 年起自己的運力增加壓力最大。';
    return s;
  }
  function render(elId, focus) {
    var el = document.getElementById(elId); if (!el) return;
    var th = 'padding:4px 8px;text-align:right;border-bottom:1px solid #cbd5e1;white-space:nowrap;font-weight:700';
    var td = 'padding:4px 8px;text-align:right;border-bottom:1px solid #e2e8f0;white-space:nowrap';
    var fi = focus ? idxOf(focus) : -1;
    var box = 'font-size:13px;line-height:1.7;background:rgba(14,165,233,.08);border:1px solid rgba(14,165,233,.35);border-radius:10px;padding:10px 12px';
    var html = '<div style="color:#0f2a3d" class="space-y-3">' +
      '<div style="font-weight:900;font-size:16px">全球競爭對手：貨櫃航商運力排名（前 12 名）</div>' +
      '<div style="font-size:12px;opacity:.8">資料：Alphaliner Top 100，資料日 2026/12/16。運力＝營運中貨櫃船隊（TEU）；占比＝占全球貨櫃船隊；新船訂單＝在建與已訂購（TEU）。橘色＝本站公司，藍色＝其他台灣航商。</div>' +
      '<div style="position:relative;height:340px"><canvas id="' + elId + '-cv"></canvas></div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;min-width:660px;width:100%"><thead><tr>' +
      ['名次', '航商', '國家', '運力 TEU', '占比', '船數', '新船訂單 TEU', '訂單 ÷ 運力', '聯盟'].map(function (h, i) { return '<th style="' + th + (i === 1 || i === 2 || i === 8 ? ';text-align:left' : '') + '">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      ROWS.map(function (r, i) {
        var tw = r[1] === '台灣', b = (i === fi) ? 'font-weight:800;background:rgba(251,191,36,.22)' : tw ? 'background:rgba(14,165,233,.07)' : '';
        return '<tr style="' + b + '"><td style="' + td + '">' + (i + 1) + '</td><td style="' + td + ';text-align:left;font-weight:700">' + r[0] + '</td><td style="' + td + ';text-align:left">' + r[1] + '</td><td style="' + td + '">' + n0(r[2]) + '</td><td style="' + td + '">' + r[3] + '%</td><td style="' + td + '">' + r[4] + '</td><td style="' + td + '">' + n0(r[5]) + '</td><td style="' + td + '">' + f1(r[5] / r[2] * 100) + '%</td><td style="' + td + ';text-align:left">' + r[6] + '</td></tr>';
      }).join('') +
      '</tbody></table></div>' +
      '<div style="' + box + '"><b>白話讀法</b><br>' + (focus ? reading(focus) : ['2603', '2609', '2615'].map(reading).join('<br>')) + '</div>' +
      '<div style="font-size:11px;opacity:.7">說明：＊ONE 註冊地兩個來源寫法不同（新加坡／日本）。聯盟欄取自維基百科（Alphaliner 2026 年 4 月版）；運力與訂單取自 2026/12/16 的 Alphaliner 轉載頁，兩個來源日期不同，數字略有差異。OOCL 併入 COSCO 計算；長榮含 Italia Marittima。運力大不等於獲利好，這裡只比規模與擴張程度。</div></div>';
    el.innerHTML = html;
    if (typeof Chart === 'undefined') return;
    var cv = document.getElementById(elId + '-cv'); if (!cv) return; if (cv._chart) cv._chart.destroy();
    var cols = ROWS.map(function (r, i) { return i === fi ? '#d97706' : r[1] === '台灣' ? '#0284c7' : '#94a3b8'; });
    cv._chart = new Chart(cv, {
      type: 'bar',
      data: { labels: ROWS.map(function (r, i) { return (i + 1) + '. ' + r[0].split(' ')[0]; }), datasets: [
        { label: '現有運力（萬 TEU）', data: ROWS.map(function (r) { return Math.round(r[2] / 100) / 100; }), backgroundColor: cols, stack: 's' },
        { label: '新船訂單（萬 TEU）', data: ROWS.map(function (r) { return Math.round(r[5] / 100) / 100; }), backgroundColor: 'rgba(15,42,61,.22)', stack: 's' }] },
      options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true, title: { display: true, text: '萬 TEU' } }, y: { stacked: true } }, plugins: { legend: { position: 'bottom' } } }
    });
  }
  window.ShipComp = { render: render };
})();
