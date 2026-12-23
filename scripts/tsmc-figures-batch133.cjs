/* Eighth group: order-flow lessons on real 2330 price levels, plus three figures that restate published studies.
   Prices come from dist/reading/tsmc-2330-daily.json; volumes, order types and quotes are assumptions. */
const kit = require('./tsmc-chart-kit.cjs');
const {data, day, span, n, t, line, box, css, source, frame, panel, chartFigure, size, round1} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';
const priceNote = '價位出自臺灣證券交易所公開的台積電日線；張數是假設';
const row = (y, cells, xs, style = '', fill) => [fill ? '<rect x="30" y="' + (y - 27) + '" width="580" height="40" rx="8" fill="' + fill + '"/>' : '', cells.map((cell, i) => t(xs[i], y, cell, 19, (i ? css.mid : '') + ' ' + style))];

{ // Resistance touched twice
  need(day('11-16').h === 2350 && day('12-02').h === 2350 && day('12-02').c === 2310 && day('12-03').h === 2330 && span('12-03', '12-22').every(bar => bar.h < 2350), 'resistance');
  const title = '量差 ＋60 但沒越過，後續兩種都要留';
  const svg = chartFigure({title, sub:'台積電 2026-11-16 至 12-08 日線，單位：元', desc:about + '阻力 2,350 是 11/16 的最高價。12/02 再到 2,350，收 2,310，12/03 最高 2,330。向上突破的虛線是本站假設。', height:380,
    chart:{bars:span('11-16', '12-08'), low:1930, high:2460, left:112, every:3, levels:[{p:2350, label:'阻力 2,350'}], tags:[{d:'11-16', at:'h', text:'高 2,350', dx:26}, {d:'12-02', at:'l', text:'收 2,310', dy:4}],
      draw:({py, px, at, dx}) => { const x = px(at('12-02')), y = py(2345); return ['<polyline points="' + x + ',' + y + ' ' + round1(x + dx * 1.6) + ',' + py(2385) + ' ' + round1(x + dx * 4) + ',' + py(2425) + '" fill="none" stroke="#9b4a12" stroke-width="3" stroke-dasharray="7 6"/>', t(round1(x + dx * .9), py(2418), '乙（假設）', 17, css.rust + ' ' + css.mid), t(round1(px(at('12-07'))), py(2075), '甲（真實）', 17, css.blue + ' ' + css.mid)]; }},
    rows:['12/02 觀察窗：成交 2,345 到 2,350，Delta ＋60 張（假設）。', ['甲：收 2,310，之後沒有回到 2,350，與吸收假說相容。', css.blue], ['乙：若突破並站上 2,350，記成假說的反例。', css.rust], ['日線看不到主動買賣，＋60 張是另外給的假設。', css.muted]]});
  add('flow-absorption-two-futures', svg, title, '台積電阻力 2,350。12/02 最高 2,350、收 2,310，之後沒有回到 2,350；另畫一條假設的向上突破。', '價格是台積電真實日線；成交量差與向上突破的虛線是本站假設。圖已揭露後續，不是當時就知道的結果。', {afterSection:2});
}
{ // One price level
  const title = '同一價位的成交：內盤與外盤';
  need(day('12-02').l <= 2345 && day('12-02').h >= 2345, 'price inside the bar');
  const xs = [46, 330, 510];
  const svg = frame(640, 420, title, '台積電 12/02 的 2,345 元：內盤（Bid 成交量）120 張，外盤（Ask 成交量）180 張。成交量差 180 減 120 等於 60 張，合計 300 張，外盤比 60%。張數是假設。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/02 的 2,345 元；張數是假設', 18, css.muted), box(22, 98, 596, 236),
    row(134, ['欄位', '張數', '怎麼讀'], xs, css.bold), row(178, ['Bid 成交量（內盤）', '120', '主動賣出'], xs), row(222, ['Ask 成交量（外盤）', '180', '主動買入'], xs, '', '#eef4f9'), row(266, ['成交量差 Delta', '＋60', '180 − 120'], xs, css.bold), row(310, ['合計', '300', '外盤比 60%'], xs, '', '#eef4f9'),
    t(30, 368, '＋60 張不是 60 張新買單留倉，也不預告下一棒。', 19, css.rust), t(30, 400, priceNote, 15, css.muted)]);
  add('flow-footprint-table', svg, title, '台積電 2,345 元：內盤 120 張、外盤 180 張，成交量差 ＋60 張，合計 300 張，外盤比 60%。', '2,345 元在 12/02 的真實高低之間；成交張數與方向是本站假設。', {afterSection:1});
}
{ // Same row, diagonal, small size
  need(day('12-21').h === 2200 && day('12-21').l <= 2190, 'diagonal prices');
  const title = '同列、對角與小量，分開算';
  const xs = [80, 260, 420];
  const svg = frame(640, 560, title, '台積電 12/21 價位：2,200 的 Bid 2、Ask 3；2,195 的 Bid 1、Ask 30；2,190 的 Bid 10、Ask 8。2,195 同列 30 除以 1 是 30 倍，對角 30 除以 10 是 3 倍。2,200 對角 3 除以 1 也是 3 倍，但兩邊都不到 5 張，略過。張數是假設。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/21 的三個價位；張數是假設', 18, css.muted), box(22, 98, 596, 196),
    row(134, ['價位', 'Bid 量', 'Ask 量'], xs, css.bold), row(178, ['2,200', '2', '3'], xs), row(222, ['2,195', '1', '30'], xs, '', '#eef4f9'), row(266, ['2,190', '10', '8'], xs),
    line(306, 254, 394, 226, '#9b4a12', 'stroke-width="3"'),
    t(30, 334, '同一列：2,195 的 30 ÷ 1 ＝ 30 倍', 19), t(30, 366, '對角：2,195 的 Ask 30 ÷ 2,190 的 Bid 10 ＝ 3 倍', 19, css.rust), t(30, 398, '2,200 的 Ask 3 ÷ 2,195 的 Bid 1 也是 3 倍，', 19), t(30, 428, '但兩邊都不到 5 張，依本例規則略過。', 19), t(30, 470, '3 倍是兩個張數的比，不是勝率。', 19, css.bold), t(30, 530, priceNote, 15, css.muted)]);
  add('flow-diagonal-comparison', svg, title, '2,195 同列 30 倍、對角 3 倍；2,200 的小量 3 倍依門檻略過。', '三個價位在台積電 12/21 的真實高低之間；張數、三倍與最低 5 張都是本站假設。', {afterSection:7});
}
{ // Recent volume column
  need(day('12-22').l === 2135 && day('12-22').h >= 2140, 'recent volume prices');
  const title = '同一價位，為什麼顯示 11 或 4';
  const step = (y, gap, shown, tone) => [box(22, y, 596, 124), t(42, y + 34, '離開 ' + gap + ' 毫秒', 19.5, css.bold), t(42, y + 68, '2,140 成交 7 張 → 到 2,135 → 回 2,140 成交 4 張', 18.5), t(42, y + 102, shown, 19.5, css[tone] + ' ' + css.bold)];
  const svg = frame(640, 470, title, '保留時間 2,000 毫秒。台積電 2,140 元先成交 7 張，離開 1,000 毫秒後返回成交 4 張，顯示 11；離開 3,000 毫秒後返回，重新累計，顯示 4。兩種情況都成交 11 張。張數與時間是假設。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '保留時間設 2,000 毫秒；張數與時間是假設', 18, css.muted), step(98, '1,000', '沒超過保留時間：7 ＋ 4，顯示 11', 'blue'), step(238, '3,000', '超過保留時間：重新累計，顯示 4', 'rust'),
    t(30, 400, '兩種情況在 2,140 都成交 11 張，差別只在統計窗口。', 19), t(30, 440, priceNote, 15, css.muted)]);
  add('flow-depth-recent-reset', svg, title, '台積電 2,140 元先成交 7 張、返回後再成交 4 張。離開 1,000 毫秒顯示 11，離開 3,000 毫秒顯示 4。', '兩個價位在台積電 12/22 的真實高低之間；張數與時間是本站假設。', {afterSection:5});
}
{ // Tails or bodies
  const pause = span('11-25', '11-27'), body = [Math.min(...pause.map(bar => Math.min(bar.o, bar.c))), Math.max(...pause.map(bar => Math.max(bar.o, bar.c)))];
  need(body[0] === 2145 && body[1] === 2180 && Math.min(...pause.map(bar => bar.l)) === 2020 && day('11-30').c === 2280, 'bodies');
  const title = '影線算不算，目標差 125 元';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-02 日線，單位：元', desc:about + '整理區 11/25 到 11/27。含影線 2,020 到 2,180，高 160 元，目標 2,340。只看實體 2,145 到 2,180，高 35 元，目標 2,215。11/30 收 2,280。', height:380,
    chart:{bars:span('11-25', '12-02'), low:1990, high:2390, left:150, levels:[{p:2340, label:'含影線 2,340'}, {p:2215, label:'只看實體 2,215', tone:'blue'}, {p:2180, label:'上緣 2,180', tone:'muted', dy:14}], tags:[{d:'11-25', at:'l', text:'低 2,020', dy:-2}, {d:'11-30', at:'h', text:'收 2,280', dy:-2}],
      under:({py, px, at, dx}) => '<rect x="' + round1(px(at('11-25')) - dx / 2) + '" y="' + py(2180) + '" width="' + round1(dx * 3) + '" height="' + round1(py(2020) - py(2180)) + '" fill="#e6eef5"/>'},
    rows:['含影線：2,180 − 2,020 = 160 元，2,180 + 160 = 2,340。', ['只看實體：2,180 − 2,145 = 35 元，2,180 + 35 = 2,215。', css.blue], '11/30 收 2,280，已經超過 2,215，還沒到 2,340。', ['兩種都是先寫好才能用；一次例子比不出哪種準。', css.muted]]});
  add('measured-move-tails-or-bodies', svg, title, '台積電整理區含影線高 160 元，目標 2,340；只看實體高 35 元，目標 2,215。11/30 收 2,280。', '價格是台積電真實日線，沒有委託與成交。本站新增原創圖依本篇 CC BY-SA 4.0 提供。', {article:'licensed-measured-move', afterSection:6});
}
const bars = ({y, items, max, unit, left = 250, w = 250}) => items.map(([name, value, tone], i) => { const at = y + i * 58, len = round1(value / max * w); return [t(42, at + 24, name, 19), '<rect x="' + left + '" y="' + at + '" width="' + len + '" height="34" rx="6" fill="' + (tone === 'blue' ? '#7fa8cc' : '#c9d3dc') + '"/>', t(left + len + 12, at + 24, value.toFixed(unit === '%' ? 1 : 0) + unit, 20, css.bold)]; });
{ // Published levels against random levels, and the same idea on 2330
  const counts = data.bars.filter(bar => bar.date <= '2026-12-22').reduce((sum, bar) => { for (let p = Math.ceil(bar.l / 5) * 5; p < bar.o; p += 5) { sum.all++; if (bar.c > p) sum.up++; } return sum; }, {all:0, up:0});
  need(counts.all === 216 && counts.up === 100, 'arbitrary levels ' + JSON.stringify(counts));
  const title = '先看隨便挑的價位有多少會反彈';
  const svg = frame(640, 500, title, '紐約聯邦準備銀行 2000 年 7 月的研究：六家外匯業者公布的支撐壓力，觸及後平均 60.8% 反彈；隨機挑的價位平均 56.2%，相差 4.6 個百分點。台積電 28 天裡，開盤後跌到某個 5 元檔位共 216 次，收盤高於該檔位 100 次，約 46%。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '外匯，1996 年 1 月至 1998 年 3 月，觸及後 15 分鐘', 18, css.muted), box(22, 98, 596, 150), bars({y:120, items:[['業者公布的價位', 60.8, 'blue'], ['隨機挑的價位', 56.2]], max:70, unit:'%'}),
    t(30, 286, '差距 4.6 個百分點：每 100 次觸及，多約 5 次。', 19.5, css.rust + ' ' + css.bold), t(30, 318, '原文沒有檢驗扣掉成本後能不能賺錢。', 19),
    box(22, 340, 596, 84), t(42, 374, '台積電 11/13 至 12/22 的任意 5 元檔位', 19, css.bold), t(42, 406, '216 次觸及，收盤高於該檔位 100 次，約 46%', 19),
    t(30, 452, '研究：Osler，Economic Policy Review，2000 年 7 月', 15, css.muted), t(30, 476, source, 14.5, css.muted)]);
  add('support-published-vs-random', svg, title, '外匯研究：公布的支撐壓力反彈 60.8%，隨機價位 56.2%。台積電任意 5 元檔位 216 次觸及、100 次收盤高於該檔位。', '上半是論文公布的數字，下半由本站用台積電真實日線計算。兩者市場、時間尺度與定義不同，不能互相比較高低。本站新增原創圖依本篇 CC BY-SA 4.0 提供。', {article:'licensed-support-resistance', afterSection:4});
}
{ // Where executed stop-loss buys sat
  const title = '停損買單偏向落在整數上方';
  const svg = frame(640, 430, title, '一家外匯銀行 1999 年 8 月至 2000 年 4 月的委託。被執行的停損買單，14.3% 的價位尾數在 01 到 10，6.9% 在 90 到 99。被執行的停利單有 9.9% 正好在 00，停損單只有 3.8%。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '一家外匯銀行，1999 年 8 月至 2000 年 4 月，9,655 筆', 18, css.muted), box(22, 98, 596, 268),
    t(42, 130, '被執行的停損買單，價位尾數', 19, css.bold), bars({y:144, items:[['01 到 10（整數上方）', 14.3, 'blue'], ['90 到 99（整數下方）', 6.9]], max:18, unit:'%', left:270}),
    t(42, 286, '正好掛在 00 的比率', 19, css.bold), t(42, 320, '停利單 9.9%，停損單 3.8%（依金額計算）', 19), t(42, 350, '停損賣單方向相反，集中在整數下方。', 19, css.rust),
    t(30, 408, '研究：Osler，紐約聯邦準備銀行 Staff Report 150，2002 年 6 月', 15, css.muted)]);
  add('stop-orders-near-round-numbers', svg, title, '被執行的停損買單 14.3% 落在整數上方 1 到 10 點，6.9% 落在下方 10 點內；停利單 9.9% 正好在整數，停損單 3.8%。', '數字摘自論文，圖由本站重畫。單一銀行的外匯委託，不是台股資料。', {article:'ict-liquidity', afterSection:8, basis:'notes'});
}
{ // Trades only, or trades plus quotes
  const events = [['主動賣出 30 張', -30, -30], ['買方新掛 50 張', 0, 50], ['賣方撤單 10 張', 0, 10], ['主動買進 10 張', 10, 10]];
  const delta = events.reduce((sum, e) => sum + e[1], 0), ofi = events.reduce((sum, e) => sum + e[2], 0); need(delta === -20 && ofi === 40, 'order flow example');
  const sign = v => v === 0 ? '不計' : (v > 0 ? '＋' : '−') + Math.abs(v), title = '只看成交是 −20，加上掛單是 ＋40', xs = [46, 370, 530];
  const svg = frame(640, 560, title, '假設台積電最佳買價 2,140、賣價 2,145 都沒有變。主動賣出 30 張、買方新掛 50 張、賣方撤單 10 張、主動買進 10 張。成交量差負 20 張，委託流失衡正 40 張。論文中，委託流失衡平均解釋 65% 的 10 秒價格變動，成交失衡 32%。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '假設台積電買價 2,140、賣價 2,145，10 秒內沒有變', 18, css.muted), box(22, 98, 596, 282),
    row(134, ['事件', '成交量差', '委託流失衡'], xs, css.bold), events.map((e, i) => row(178 + i * 44, [e[0], sign(e[1]), sign(e[2])], xs, '', i % 2 ? '#eef4f9' : null)), row(358, ['合計', sign(delta) + ' 張', sign(ofi) + ' 張'], xs, css.bold),
    t(30, 416, '論文：50 檔美股、2010 年 4 月、每 10 秒一格', 19), t(30, 448, '委託流失衡平均解釋 65% 的價格變動，成交失衡 32%。', 19, css.rust), t(30, 480, '同一個 10 秒內的關係，不是預測下一個 10 秒。', 19), t(30, 520, '研究：Cont、Kukanov、Stoikov，arXiv 1011.6402', 15, css.muted), t(30, 544, '張數與報價是本站假設', 15, css.muted)]);
  add('trade-delta-vs-order-flow-imbalance', svg, title, '同一段 10 秒：成交量差 −20 張，委託流失衡 ＋40 張。論文中兩者平均解釋 32% 與 65% 的同期價格變動。', '事件與張數是本站假設；65% 與 32% 摘自論文，是同期關係，不是勝率。', {article:'flow-absorption', afterSection:7, basis:'notes'});
}
module.exports = {figures:out};
