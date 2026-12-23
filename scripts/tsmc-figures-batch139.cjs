/* Figures for batch 139: one event under two deadlines, one manual addition, one bar revealed in two steps, two lots of one stock.
   Prices come from dist/reading/tsmc-2330-daily.json. */
const {data, day, span, n, t, line, box, css, source, frame, panel, chartFigure, size, round1} = require('./tsmc-chart-kit.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const out = {};
const add = (id, article, svg, title, alt, caption, afterSection, basis) => { out[id] = {svg, ...size(svg), article, title, alt, caption, afterSection, ...(basis ? {basis} : {})}; };
const {bold, mid, muted, blue, rust} = css;
const bars = data.bars.filter(bar => bar.date <= '2026-12-22');
const head = (title, sub) => [t(30, 48, title, 25, bold), t(30, 80, sub, 18, muted)];
const cell = (x, y, w, h, fill, r = 10) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"/>';

{ // One event, two deadlines
  const days = ['6/11', '6/12', '6/13', '6/16', '6/17', '6/18', '6/20'], x = i => 92 + i * 76; need(days.length === 7, 'trading days');
  const title = '同一件事，寫的日期不同，判定就不同';
  const svg = frame(640, 580, title, '預測都是「會回到移動平均線」，6/20 發生。6/10 寫的，期限到 6/17，第七個交易日才發生，記為沒有發生。6/13 寫的，期限到 6/20，第四個交易日發生，記為符合。20 篇的結果：符合 4、沒有發生 1、無法核對 7、附條件 1、沒有句子 7。', [
    head(title, '預測都是「會回到移動平均線」，期限五個交易日'), box(22, 100, 596, 226),
    days.map((d, i) => [t(x(i), 134, d, 19, mid + (i === 6 ? ' ' + bold + ' ' + rust : '')), line(x(i), 146, x(i), 300, i === 6 ? '#c18124' : '#dbe3ea', 'stroke-width="' + (i === 6 ? 4 : 2) + '"' + (i === 6 ? ' stroke-dasharray="6 5"' : ''))]),
    cell(x(0) - 30, 162, x(4) - x(0) + 60, 46, '#e0a878'), t(x(2), 192, '6/10 寫的，期限到 6/17', 19, mid + ' ' + bold + ' fill="#3d2208"'),
    cell(x(3) - 30, 226, x(6) - x(3) + 60, 46, '#1f5d99'), t(round1((x(3) + x(6)) / 2), 256, '6/13 寫的，期限到 6/20', 19, mid + ' ' + bold + ' fill="#fff"'), t(x(6), 318, '碰到均線', 18, mid + ' ' + bold + ' ' + rust),
    t(30, 364, '6/10 寫的：第七個交易日才發生，記為沒有發生。', 20, rust), t(30, 396, '6/13 寫的：第四個交易日發生，記為符合。', 20, blue),
    t(30, 440, '20 篇的結果', 20, bold), t(30, 472, '符合 4、沒有發生 1、無法核對 7、附條件 1、沒有句子 7。', 20), t(30, 504, '能判定的只有 5 篇，不能當成準確率。', 20), t(30, 548, 'Brad Wolff 的 E-mini 盤勢，2025 年 6 月；依公開文章整理', 17, muted)]);
  add('forecast-log-same-event', 'pa3-podcast-to-hypothesis', svg, title, '兩句預測都說價格會回到移動平均線，6/20 發生。6/10 寫的超過五個交易日，記為沒有發生；6/13 寫的在第四個交易日，記為符合。', '規則在讀文章之前就公開在 GitHub；句子由程式挑選，判定只做一次。這是練習怎麼記預測，不是評比作者。', 6, 'notes');
}
{ // Adding one trade by hand
  const picked = ['11-24', '11-30', '12-17', '12-18', '12-21'], next = date => { const i = bars.findIndex(bar => bar.date === '2026-' + date); return bars[i + 1].c - bars[i].c; }, values = picked.map(next), extra = next('12-16'), mean = list => list.reduce((a, b) => a + b, 0) / list.length;
  for (let i = 3; i < bars.length - 1; i++) need((bars[i].c > Math.max(bars[i - 1].h, bars[i - 2].h, bars[i - 3].h)) === picked.includes(bars[i].date.slice(5)), 'rule ' + bars[i].date);
  need(values.join() === '-80,0,35,70,-50' && extra === 70 && mean(values) === -5 && mean([...values, extra]) === 7.5, 'manual ' + values + ' ' + extra);
  const title = '只手動補一筆，平均就由負變正', base = 240, k = 1.05, x = i => 86 + i * 92, all = [...values, extra], names = [...picked, '12-16'].map(d => d.replace('-', '/'));
  const svg = frame(640, 560, title, '規則選到五次，隔天收盤漲跌是 −80、0、35、70、−50 元，平均 −5 元。手動加入 12/16 的 70 元，六筆平均 7.5 元。', [
    head(title, '台積電；柱高是隔天收盤的漲跌，單位：元'), box(22, 100, 596, 292), line(44, base, 600, base, '#8aa4ba', 'stroke-width="2"'), line(x(4) + 46, 118, x(4) + 46, 380, '#c3d0da', 'stroke-dasharray="6 5" stroke-width="2"'),
    all.map((v, i) => { const h = round1(Math.abs(v) * k), manual = i === 5; return [v ? '<rect x="' + (x(i) - 28) + '" y="' + (v > 0 ? round1(base - h) : base) + '" width="56" height="' + h + '" rx="5" fill="' + (manual ? '#fff' : v > 0 ? '#7fa8cc' : '#e0a878') + '"' + (manual ? ' stroke="#c18124" stroke-width="3" stroke-dasharray="7 5"' : '') + '/>' : line(x(i) - 28, base, x(i) + 28, base, '#18394f', 'stroke-width="6"'), t(x(i), v > 0 ? round1(base - h) - 10 : base + h + 26, (v > 0 ? '＋' : v < 0 ? '−' : '') + Math.abs(v), 20, mid + ' ' + bold), t(x(i), 376, names[i], 18, mid + (manual ? ' ' + rust : ''))]; }), t(x(5), 130, '手動', 18, mid + ' ' + bold + ' ' + rust),
    t(30, 430, '規則選到的五筆：平均 −5 元。', 20.5, bold), t(30, 462, '加入 12/16 之後六筆：平均 ＋7.5 元。', 20.5, rust), t(30, 494, '12/16 是看到隔天上漲才加的，要另外列。', 20.5), t(30, 536, source, 17, muted)]);
  add('manual-addition-flips-average', 'practice-discretion-audit', svg, title, '規則選到的五筆隔天漲跌為 −80、0、35、70、−50 元，平均 −5 元；手動加入 12/16 的 70 元後，平均變成 7.5 元。', '股價是台積電真實日線；規則是收盤高於前三天最高價。人工加入的那一筆是看過結果才選的。', 6);
}
{ // One daily bar, revealed in two steps
  const b = day('12-16'), p = day('12-15'), a = day('12-17'); need(b.o === 1980 && b.l === 1960 && b.h === 2025 && b.c === 2020 && p.c === 2000 && a.o === 2080 && 2080 - 1975 === 105, '12/16');
  const title = '12/16 早上只知道開盤 1,980', y = v => round1(152 + (2100 - v) * 1.12);
  const candle = (x, bar, w = 34) => { const up = bar.c >= bar.o, ink = up ? '#1f5d99' : '#4b5d6e'; return [line(x, y(bar.h), x, y(bar.l), ink, 'stroke-width="3"'), '<rect x="' + (x - w / 2) + '" y="' + y(Math.max(bar.o, bar.c)) + '" width="' + w + '" height="' + Math.max(4, round1(Math.abs(y(bar.o) - y(bar.c)))) + '" fill="' + (up ? '#dbeafa' : '#6b7a89') + '" stroke="' + ink + '" stroke-width="2"/>']; };
  const part = (x, name) => ['<rect x="' + x + '" y="100" width="292" height="276" rx="14" fill="#fff"/>', t(x + 16, 130, name, 19.5, bold), line(x + 62, y(1970), x + 280, y(1970), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(x + 14, y(1970) + 6, '1,970', 17, rust), candle(x + 100, p), t(x + 100, 362, '12/15', 17, mid + ' ' + muted), t(x + 178, 362, '12/16', 17, mid + ' ' + muted)];
  const svg = frame(640, 560, title, '第一步只看開盤：12/16 開 1,980，條件還沒有結果。第二步看完整日線：最低 1,960、收 2,020，收盤回到 1,970 之上，條件成立，最早用 12/17 開盤 2,080 買。', [
    head(title, '台積電；事前條件：跌破 1,970，收盤又站回，隔天開盤買'), part(22, '第一步：只看開盤'), line(184, y(1980), 216, y(1980), '#18394f', 'stroke-width="6"'), t(200, y(1980) - 14, '開 1,980', 18, mid + ' ' + bold), t(246, y(2020), '其餘還沒發生', 17, mid + ' ' + muted),
    part(326, '第二步：收盤之後'), candle(504, b), t(504, y(2025) - 10, '收 2,020', 18, mid + ' ' + bold), t(504, y(1960) + 24, '低 1,960', 18, mid), line(556, y(2080), 588, y(2080), '#1f5d99', 'stroke-width="6"'), t(572, y(2080) + 26, '2,080', 18, mid + ' ' + blue + ' ' + bold), t(576, 362, '12/17 開', 17, mid + ' ' + muted),
    t(30, 416, '條件要到收盤才確定，最早用隔天開盤 2,080 買。', 20, bold), t(30, 448, '寫成「1,975 買到」會少算 105 元。', 20, rust), t(30, 480, '日線也看不出先到 1,960，還是先到 2,025。', 20), t(30, 536, source, 17, muted)]);
  add('daily-bar-two-step-reveal', 'practice-replay-evidence', svg, title, '分兩步揭開台積電 12/16：早上只有開盤 1,980；收盤後才知道最低 1,960、收 2,020，條件成立，隔天開盤 2,080 才能買。', '股價是台積電真實日線；1,970 的條件是題目假設。', 7);
}
{ // Two lots of the same stock
  need(day('12-16').c === 2020 && day('12-16').l - 5 === 1955 && day('12-01').c === 2280 && day('11-30').l - 5 === 2200 && day('12-07').l === 2140 && day('12-07').o > 2200 && day('12-17').c === 2090 && day('12-22').c === 2145, 'lots');
  const title = '賣賺的、留賠的，手上還是一樣的股票';
  const svg = chartFigure({title, sub:'台積電 2026-12-01 至 12-22 日線，單位：元', desc:'乙在 12/01 以 2,280 買進，停損 2,200，12/07 最低 2,140 已經碰到。甲在 12/16 以 2,020 買進，停損 1,955，沒有碰到。12/17 收 2,090，甲賺 70 元，乙賠 190 元。', height:350,
    chart:{bars:span('12-01', '12-22'), low:1920, high:2400, left:112, levels:[{p:2280, label:'乙買 2,280', tone:'muted'}, {p:2200, label:'乙停損 2,200'}, {p:2020, label:'甲買 2,020', tone:'blue', start:'12-16'}, {p:1955, label:'甲停損 1,955', start:'12-16'}], tags:[{d:'12-07', at:'l', text:'該出場', tone:'rust', dx:-22, dy:2}, {d:'12-17', at:'h', text:'收 2,090', dy:-2, dx:-24}]},
    rows:['12/17：甲賺 70 元，乙賠 190 元。', ['乙在 12/07 就碰到停損，照計畫只虧 80 元。', rust], ['賣甲留乙，或賣乙留甲，之後都是再漲 55 元。', blue], '檢查時遮住買進價，只看停損和條件。']});
  add('two-lots-same-stock', 'brooks-psychology-audit', svg, title, '台積電：乙 12/01 買 2,280、停損 2,200，12/07 已碰到；甲 12/16 買 2,020、停損 1,955，沒碰到。12/17 收 2,090，甲賺 70 元、乙賠 190 元。', '股價是台積電真實日線；兩筆買進與停損是假設。', 5);
}
module.exports = {figures:out};
