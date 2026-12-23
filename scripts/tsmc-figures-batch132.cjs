/* Seventh group of figures on real 2330 daily bars: measured move, point-and-figure counts, support zone,
   pattern log, prior-high evidence. Prices come from dist/reading/tsmc-2330-daily.json through the chart kit. */
const kit = require('./tsmc-chart-kit.cjs');
const {pnfColumns} = require('./pnf-columns.cjs');
const {day, span, label, n, t, line, box, css, source, frame, panel, chartFigure, size, round1} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';
const highest = (from, to) => Math.max(...span(from, to).map(bar => bar.h)), lowest = (from, to) => Math.min(...span(from, to).map(bar => bar.l));
const closes = (from, to) => span(from, to).map(bar => ({date:label(bar), price:bar.c}));

// One leg, one pause, one breakout: used by both counting lessons.
const legLow = day('11-20').l, legHigh = day('11-24').h, top = highest('11-25', '11-27'), bottom = lowest('11-25', '11-27');
need(legLow === 1970 && legHigh === 2230 && top === 2180 && bottom === 2020 && day('11-30').c === 2280, 'leg and pause');
need(highest('11-30', '12-22') === 2350 && day('12-02').h === 2350 && Math.max(...closes('11-30', '12-22').map(p => p.price)) === 2315, 'highest after the break');
const leg = legHigh - legLow, height = top - bottom;

{ // Two measures from the same breakout
  const title = '同一次突破，兩種量法';
  const svg = chartFigure({title, sub:'台積電 2026-11-20 至 12-07 日線，單位：元', desc:about + '前一波 1,970 到 2,230，漲 260 元。11/25 到 11/27 整理區 2,020 到 2,180，高 160 元。從 2,180 起算，目標分別是 2,440 與 2,340。12/02 最高 2,350。', height:430,
    chart:{bars:span('11-20', '12-07'), low:1930, high:2480, left:112, zones:[{from:bottom, to:top, start:'11-25', fill:'#e6eef5'}], levels:[{p:top + leg, label:'甲 2,440', tone:'blue'}, {p:top + height, label:'乙 2,340'}, {p:top, label:'上緣 2,180', tone:'muted'}],
      tags:[{d:'11-20', at:'l', text:'低 1,970', dx:6}, {d:'11-24', at:'h', text:'高 2,230', dy:-4}, {d:'12-02', at:'h', text:'高 2,350', dy:-4}]},
    rows:['前一波漲幅：2,230 − 1,970 = 260 元。', '整理區高度：2,180 − 2,020 = 160 元。', ['甲　2,180 + 260 = 2,440：最高 2,350，還差 90 元，沒到。', css.blue], ['乙　2,180 + 160 = 2,340：12/02 最高 2,350，到了。', css.rust], ['灰底是整理區的高低範圍，從 11/25 畫起。', css.muted]]});
  add('licensed-measured-move-two-targets', svg, title, '台積電 11/20 低 1,970、11/24 高 2,230，整理區 2,020 至 2,180。甲目標 2,440 沒到，乙目標 2,340 在 12/02 最高 2,350 時到了。', '價格是台積電真實日線，沒有委託與成交。本站新增原創圖亦依本篇 CC BY-SA 4.0 提供，未改作來源圖片。');
}

// Point and figure on closes, 20 TWD a box, 3 boxes to reverse.
const columns = pnfColumns(closes('11-13', '12-22'), 20, 3), toBreak = pnfColumns(closes('11-13', '11-30'), 20, 3), coarse = pnfColumns(closes('11-13', '12-22'), 50, 3);
need(columns.map(c => c.type + c.low + '-' + c.high).join(' ') === 'O2000-2340 X2020-2220 O2160-2200 X2180-2300 O2000-2280 X2020-2180', 'columns at 20');
need(toBreak.length === 4 && toBreak[3].high === 2280 && toBreak[3].high > toBreak[1].high && toBreak[2].low === 2160, 'break column on 11/30');
need(coarse.map(c => c.type + c.low + '-' + c.high).join(' ') === 'O2000-2350 X2050-2300 O2000-2250 X2050-2150', 'columns at 50');
const count = 3, distance = count * 20 * 3, countLow = toBreak[2].low, countLine = 2180;
need(distance === 180 && countLow + distance === 2340 && countLine + distance === 2360 && toBreak.slice(1).every(c => c.low <= countLine && c.high >= countLine), 'count');

const grid = ({cols, boxSize, x, y, w, low, high, cell, names, mark}) => {
  const row = p => y + (high - p) / boxSize * cell, cw = w / cols.length, items = [];
  for (let p = low; p <= high; p += boxSize) items.push(line(x, row(p) + cell / 2, x + w, row(p) + cell / 2, '#e3ebf2', 'stroke-width="1"'));
  cols.forEach((c, i) => {
    if (mark?.includes(i)) items.push('<rect x="' + round1(x + cw * i + 3) + '" y="' + round1(row(c.high) - 1) + '" width="' + round1(cw - 6) + '" height="' + round1((c.high - c.low) / boxSize * cell + cell + 2) + '" rx="5" fill="#fbf0e4"/>');
    for (let p = c.low; p <= c.high; p += boxSize) items.push(t(round1(x + cw * (i + .5)), round1(row(p) + cell * .82), c.type === 'X' ? 'X' : 'O', cell * .92, (c.type === 'X' ? css.blue : css.muted) + ' ' + css.mid + ' ' + css.bold));
    items.push(t(round1(x + cw * (i + .5)), round1(row(low) + cell + 20), names[i], 15, css.muted + ' ' + css.mid));
  });
  return {items, row};
};
{ // The chart behind the count
  const title = '同一組收盤價，換格值就要重畫';
  const cell = 17, topY = 156, a = grid({cols:columns, boxSize:20, x:84, y:topY, w:276, low:2000, high:2340, cell, names:['O', 'A', 'B', 'C', 'O', 'X'], mark:[1, 2, 3]});
  const b = grid({cols:coarse, boxSize:50, x:446, y:topY, w:156, low:2000, high:2350, cell:17 * 2.25, names:['O', 'X', 'O', 'X']});
  const h = 400, svg = frame(640, 726, title, about + '收盤價點數圖。每格 20 元、3 格轉向時有六欄，A 是 11/24 的上行，B 是 11/25 起的回落，C 在 11/30 收 2,280 時越過 A 的最高格 2,220。每格 50 元、3 格轉向時，11/25 的回落不滿 150 元，不會出現 B 欄。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-13 至 12-22 收盤價點數圖', 18, css.muted), box(22, 98, 348, h), box(384, 98, 234, h),
    t(40, 130, '每格 20 元，3 格轉向', 18.5, css.bold), t(402, 130, '每格 50 元，3 格轉向', 18.5, css.bold),
    [2300, 2220, 2160, 2000].map(p => t(78, round1(a.row(p) + cell * .82), n(p), 15, css.muted + ' ' + css.end)), a.items,
    [2300, 2150, 2000].map(p => t(440, round1(b.row(p) + 17 * 2.25 * .7), n(p), 15, css.muted + ' ' + css.end)), b.items,
    t(30, 530, 'A 欄 11/24 上行，B 欄 11/25 回落，C 欄 11/30 起突破。', 19), t(30, 560, 'C 到 2,280，超過 A 的最高格 2,220，這時才數三欄。', 19), t(30, 590, '3 欄 × 20 元 × 3 格 = 180 元；2,160 + 180 = 2,340 元。', 19, css.rust), t(30, 620, '右圖轉向要 150 元。2,230 回到 2,145 只有 85 元，', 19), t(30, 650, '沒有 B 欄，不能沿用左圖的三欄。', 19), t(30, 696, source, 14.5, css.muted)]);
  add('pnf-seven-columns-then-break', svg, title, '台積電收盤價點數圖。每格 20 元、3 格轉向：A 欄 2,020 至 2,220，B 欄 2,160 至 2,200，C 欄 2,180 至 2,300。每格 50 元時沒有 B 欄。', '收盤價是台積電真實資料；格值與轉向由本站在看過行情後選定，用來示範怎麼數。', {afterSection:7});
}
{ // Same price from two rules
  const title = '同一個 2,340 的兩套算式';
  const y0 = 100, h = 330, py = p => round1(y0 + 30 + (2380 - p) / 400 * (h - 60));
  const bar = (x, from, to, fill) => '<rect x="' + x + '" y="' + py(to) + '" width="70" height="' + round1(py(from) - py(to)) + '" fill="' + fill + '"/>';
  const svg = frame(640, 580, title, about + '整理區高度法：上緣 2,180 加高度 160，等於 2,340。點數圖：計數區最低格 2,160 加 180，等於 2,340。兩者用同一段行情。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-20 至 11-30，單位：元', 18, css.muted), box(22, y0, 596, h),
    line(120, py(2340), 604, py(2340), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(112, py(2340) + 6, '2,340', 18, css.rust + ' ' + css.end),
    bar(180, bottom, top, '#c9dbe9'), bar(180, top, 2340, '#f3dcc3'), t(262, py(2100) + 6, '高 160', 18), t(262, py(2260) + 6, '＋160', 18, css.rust), t(172, py(2180) + 6, '2,180', 16, css.muted + ' ' + css.end), t(172, py(2020) + 6, '2,020', 16, css.muted + ' ' + css.end),
    bar(430, 2160, 2340, '#f3dcc3'), t(512, py(2250) + 6, '＋180', 18, css.rust), t(422, py(2160) + 6, '2,160', 16, css.muted + ' ' + css.end),
    t(215, y0 + h - 8, '整理區高度', 17, css.mid + ' ' + css.bold), t(465, y0 + h - 8, '點數圖三欄', 17, css.mid + ' ' + css.bold),
    t(30, 466, '兩套算式用的是同一段行情，算同一個樣本。', 19), t(30, 496, '最高價 2,350 有到；收盤最高 2,315，用收盤價算沒到。', 19, css.rust), t(30, 548, source, 14.5, css.muted)]);
  add('projection-same-price-two-rules', svg, title, '整理區高度法 2,180 + 160 = 2,340；點數圖 2,160 + 180 = 2,340。兩者共用台積電 11 月下旬同一段行情。', '價格是台積電真實資料。點數圖每格 20 元、3 格轉向，由本站看過行情後選定，用來示範重合。', {afterSection:5});
}
{ // Projection, target zone and the money at risk
  const title = '投射距離、目標區與風險，要分開算';
  need(day('12-01').o === 2270 && day('11-30').l === 2205 && lowest('12-01', '12-04') === 2255 && day('12-07').l === 2140 && day('12-07').o === 2215, 'trade example');
  const cost = 2270 * .001425 + 2340 * .004425; need(cost.toFixed(1) === '13.6', 'cost');
  const svg = chartFigure({title, sub:'台積電 2026-11-24 至 12-07 日線，單位：元', desc:about + '點數圖目標區 2,340 至 2,360。假設 12/01 以開盤價 2,270 買進、停損 2,200，每股風險 70 元，近端報酬 70 元，遠端報酬 90 元。12/02 最高 2,350，12/07 最低 2,140。', height:400,
    chart:{bars:span('11-24', '12-07'), low:1990, high:2390, left:112, zones:[{from:2340, to:2360, start:'12-01', fill:'#f3dcc3'}], levels:[{p:2350, label:'2,340–2,360', start:'12-01'}, {p:2270, label:'買進 2,270', tone:'blue', start:'12-01'}, {p:2200, label:'停損 2,200', tone:'muted', start:'12-01'}], tags:[{d:'12-02', at:'h', text:'高 2,350', dy:-10}, {d:'12-07', at:'l', text:'低 2,140'}]},
    rows:['投射距離：3 欄 × 20 元 × 3 格 = 180 元。', '目標區：2,160 + 180 = 2,340；2,180 + 180 = 2,360。', '每股風險 2,270 − 2,200 = 70 元；報酬 70 到 90 元。', ['報酬風險比 1.0 到 1.3，不是 180 ÷ 70 的 2.6。', css.rust], ['買進與停損是假設；扣成本約 13.6 元後，近端剩 56.4 元。', css.muted]]});
  add('pnf-objective-risk', svg, title, '目標區 2,340 至 2,360。假設 2,270 買進、停損 2,200，每股風險 70 元，報酬 70 到 90 元，報酬風險比 1.0 到 1.3。', '價格是台積電真實日線；買進、停損與格值是本站假設，沒有真實成交。', {afterSection:5});
}
const lineChart = ({y, h, w = 596, points, low, high, left = 112, right = 20, foot = 34, extra = [], every = 4}) => {
  const x0 = 22 + left, x1 = 22 + w - right, dx = (x1 - x0) / (points.length + extra.length), px = i => round1(x0 + dx * (i + .5)), py = p => round1(y + 20 + (high - p) / (high - low) * (h - 20 - foot));
  return {px, py, x0, x1, items:['<polyline points="' + points.map((p, i) => px(i) + ',' + py(p.price)).join(' ') + '" fill="none" stroke="#18394f" stroke-width="3"/>', points.map((p, i) => i % every === 0 ? t(px(i), y + h - 12, p.date, 15, css.muted + ' ' + css.mid) : '')]};
};
{ // A range that is still undecided
  const title = '到 12/22 為止，還沒有結果';
  const points = closes('11-20', '12-22'), five = {'11/20':2000, '12/03':2315, '12/15':2000, '12/21':2195, '12/22':2145};
  for (const [date, price] of Object.entries(five)) need(points.find(p => p.date === date).price === price, 'turning close ' + date);
  const y = 98, h = 380, c = lineChart({y, h, points, low:1900, high:2400, extra:[1, 2, 3, 4]}), at = date => points.findIndex(p => p.date === date), end = points.length - 1;
  const path = (values, ink) => '<polyline points="' + [2145, ...values].map((p, i) => c.px(end + i * 2) + ',' + c.py(p)).join(' ') + '" fill="none" stroke="' + ink + '" stroke-width="3" stroke-dasharray="7 6"/>';
  const svg = frame(640, 640, title, about + '收盤價折線。五個轉折收盤依序為 2,000、2,315、2,000、2,195、2,145，觀察區 1,970 至 2,350。甲 2,300、2,365 與乙 1,955、1,930 是本站假設的後續。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-20 至 12-22 收盤價，單位：元', 18, css.muted), box(22, y, 596, h),
    [[2350, '上緣 2,350'], [1970, '下緣 1,970']].map(([p, text]) => [line(c.x0, c.py(p), c.x1, c.py(p), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(c.x0 - 8, c.py(p) + 6, text, 16.5, css.rust + ' ' + css.end)]), c.items,
    Object.entries(five).map(([date, price]) => ['<circle cx="' + c.px(at(date)) + '" cy="' + c.py(price) + '" r="5" fill="#18394f"/>', t(c.px(at(date)) + (date === '12/22' ? 34 : date === '11/20' ? 6 : 0), date === '12/03' ? c.py(2350) - 9 : price === 2000 ? c.py(1970) + 21 : c.py(price) + (date === '12/21' ? -11 : 6), n(price), 16, css.mid)]),
    path([2300, 2365], '#1f5d99'), path([1955, 1930], '#9b4a12'), t(c.px(end + 4) + 2, c.py(2365) - 9, '甲', 18, css.blue + ' ' + css.mid), t(c.px(end + 4) + 2, c.py(1930) + 24, '乙', 18, css.rust + ' ' + css.mid),
    t(30, 514, '實線是真實收盤價；兩條虛線是本站假設的後續。', 19), t(30, 544, '12/22 收 2,145，在觀察區內，方向未決。', 19, css.bold), t(30, 574, '下緣用 11/20 最低價，上緣用 12/02 最高價，之後不搬動。', 19, css.muted), t(30, 612, source, 14.5, css.muted)]);
  add('wyckoff-template-uncertainty-two-paths', svg, title, '台積電收盤價 2,000、2,315、2,000、2,195、2,145，都在 1,970 至 2,350 之間。之後假設甲走到 2,365、乙走到 1,930。', '實線是台積電真實收盤價，虛線是本站假設，不是預測。先看完 12/22 作答，再比較兩條虛線。');
}
{ // What a close-only line leaves out
  const title = '收盤折線看不到 12/16 的 1,960';
  const bars = span('12-07', '12-22'), points = closes('12-07', '12-22');
  need(Math.min(...points.map(p => p.price)) === 2000 && day('12-16').l === 1960 && day('12-16').c === 2020 && lowest('12-07', '12-22') === 1960, 'close line vs bars');
  const c = lineChart({y:130, h:230, points, low:1930, high:2230, every:2});
  const edge = [line(c.x0, c.py(1970), c.x1, c.py(1970), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(c.x0 - 8, c.py(1970) + 6, '下緣 1,970', 16.5, css.rust + ' ' + css.end)];
  const low = points.findIndex(p => p.date === '12/15');
  const svg = frame(640, 770, title, about + '12/07 到 12/22。收盤價最低是 12/15 的 2,000，沒有低於下緣 1,970。完整日線在 12/16 最低 1,960，收盤 2,020。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-07 至 12-22，單位：元', 18, css.muted), t(30, 116, '只有收盤價', 19, css.bold), box(22, 130, 596, 230), edge, c.items, '<circle cx="' + c.px(low) + '" cy="' + c.py(2000) + '" r="5" fill="#18394f"/>', t(c.px(low), c.py(1970) + 21, '收 2,000', 16, css.mid),
    t(30, 396, '完整日線', 19, css.bold), panel({y:410, h:250, bars, low:1920, high:2230, left:112, every:2, levels:[{p:1970, label:'下緣 1,970'}], tags:[{d:'12-16', at:'l', text:'低 1,960', tone:'rust', dy:-1}]}),
    t(30, 696, '上圖只能寫「沒有觀察到下破」，不能寫「沒有下破」。', 19, css.rust), t(30, 740, source, 14.5, css.muted)]);
  add('wyckoff-higher-low-without-spring', svg, title, '台積電 12/07 至 12/22。收盤價最低 2,000，沒有低於下緣 1,970；完整日線在 12/16 最低 1,960，收 2,020。', '兩張圖是同一段台積電真實行情，差別只在有沒有盤中最低價。', {afterSection:6});
}
{ // A support zone drawn first
  const title = '先畫好區域，再記三次測試';
  need(day('11-20').c === 2000 && day('12-11').l === 2000 && day('12-11').c === 2010 && day('12-15').l === 1995 && day('12-15').c === 2000, 'zone tests');
  need(span('11-23', '12-10').slice(1).every(bar => bar.l > 2000) && day('11-23').l === 1970, 'no other tests');
  const svg = chartFigure({title, sub:'台積電 2026-11-20 至 12-17 日線，單位：元', desc:about + '11/23 收盤後把 1,970 到 2,000 標成觀察區。12/11 最低 2,000、收 2,010；12/15 最低 1,995、收 2,000；12/16 最低 1,960、收 2,020。', height:400,
    chart:{bars:span('11-20', '12-17'), low:1920, high:2390, left:118, every:3, zones:[{from:1970, to:2000, start:'11-20', fill:'#f3dcc3'}], levels:[{p:2000, label:'上緣 2,000', dy:0}, {p:1970, label:'下緣 1,970', dy:12}, {p:2350, label:'前高 2,350', tone:'muted'}], tags:[{d:'12-11', at:'h', text:'①', tone:'rust', size:20}, {d:'12-15', at:'h', text:'②', tone:'rust', size:20}, {d:'12-16', at:'h', text:'③', tone:'rust', size:20}]},
    rows:['① 12/11 低 2,000、收 2,010：碰到上緣，收在區域上方。', '② 12/15 低 1,995、收 2,000：進入區域，收在區域內。', '③ 12/16 低 1,960、收 2,020：盤中跌出下緣，收回上方。', ['區域在 11/23 收盤後畫好，兩端都算在內，之後不移動。', css.muted]]});
  add('licensed-support-resistance-path', svg, title, '台積電觀察區 1,970 至 2,000。12/11 低 2,000 收 2,010，12/15 低 1,995 收 2,000，12/16 低 1,960 收 2,020。', '價格是台積電真實日線，沒有委託與成交。本站新增原創圖亦依本篇 CC BY-SA 4.0 提供，未改作來源圖片。');
}
{ // Pattern log: high above the edge, close above the edge, next close
  const title = '最高越過，和收盤越過，分開記';
  const edge = highest('12-08', '12-17'); need(edge === 2160 && day('12-18').h === 2165 && day('12-18').c === 2125 && day('12-21').c === 2195 && day('12-22').c === 2145, 'pattern log');
  const svg = chartFigure({title, sub:'台積電 2026-12-08 至 12-22 日線，單位：元', desc:about + '上緣 2,160 是 12/08 到 12/17 的最高價。12/18 最高 2,165、收 2,125。12/21 收 2,195。12/22 收 2,145。', height:380,
    chart:{bars:span('12-08', '12-22'), low:1930, high:2240, left:112, every:2, levels:[{p:edge, label:'上緣 2,160'}], tags:[{d:'12-18', at:'h', text:'①', tone:'rust', size:20}, {d:'12-21', at:'h', text:'②', tone:'rust', size:20}, {d:'12-22', at:'h', text:'③', tone:'rust', size:20}]},
    rows:['① 12/18 最高 2,165、收 2,125：收盤沒有越過。', '② 12/21 收 2,195：收盤越過上緣，事件成立。', '③ 12/22 收 2,145：下一棒沒有留在上緣之外。', ['上緣在 12/17 收盤後畫好；圖上沒有委託與成交。', css.muted]]});
  add('practice-pattern-laboratory-map', svg, title, '台積電上緣 2,160。12/18 最高 2,165 但收 2,125；12/21 收 2,195 越過上緣；12/22 收 2,145，沒有留在上緣之外。', '價格是台積電真實日線；收盤越過才算成立，是本站訂的練習條件。');
}
{ // Prior high crossed: what the bar shows and what it does not
  const bar = day('12-18'); need(bar.o === 2155 && bar.h === 2165 && bar.l === 2105 && bar.c === 2125 && day('12-10').h === 2160, 'prior high');
  const title = '看得到穿越前高，看不到停損單';
  const svg = chartFigure({title, sub:'台積電 2026-12-08 至 12-18 日線，單位：元', desc:about + '前高是 12/10 的 2,160。12/18 開 2,155、高 2,165、低 2,105、收 2,125。另外假設 2,165 有 80 張主動買入，委託來源未知。', height:330,
    chart:{bars:span('12-08', '12-18'), low:1940, high:2210, left:112, every:2, levels:[{p:2160, label:'前高 2,160'}], tags:[{d:'12-18', at:'h', text:'高 2,165', tone:'rust'}]},
    rows:['看得到：最高 2,165 高於 2,160，收 2,125 回到下方。', '假設的分類資料：2,165 有 80 張主動買入。', ['查不到：這 80 張有多少來自停損。', css.rust]]});
  add('ict-prior-high-evidence', svg, title, '台積電前高 2,160。12/18 開 2,155、高 2,165、低 2,105、收 2,125。假設 2,165 有 80 張主動買入，停損來源未知。', '開高低收是台積電真實日線；80 張的成交分類是假設，沒有委託來源。', {afterSection:7});
}
module.exports = {figures:out, columns, toBreak, coarse};
