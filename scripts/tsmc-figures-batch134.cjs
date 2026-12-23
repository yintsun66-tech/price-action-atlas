/* Ninth group: the last lessons whose examples were invented prices, now on real 2330 closes. */
const kit = require('./tsmc-chart-kit.cjs');
const {day, span, label, n, t, line, box, css, source, frame, size, round1} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const closes = (from, to) => span(from, to).map(bar => ({date:label(bar), price:bar.c}));
const values = list => list.map(item => item.price).join();
const licensed = '收盤價是台積電真實資料，沒有委託與成交。本站新增原創圖依本篇 CC BY-SA 4.0 提供，未改作來源圖片。';

/* Closes joined by a line inside a white card. marks: {date: [text, dy, style]}; shade: [from, to]; faded: dates drawn as later results. */
function closeChart({x = 22, y, w = 596, h, points, low, high, left = 96, right = 26, every = 1, levels = [], marks = {}, shade, later}) {
  const x0 = x + left, x1 = x + w - right, dx = (x1 - x0) / points.length, px = i => round1(x0 + dx * (i + .5)), py = p => round1(y + 24 + (high - p) / (high - low) * (h - 64)), at = date => { const i = points.findIndex(p => p.date === date); if (i < 0) throw new Error('No close ' + date); return i; };
  const cut = later ? at(later) : points.length, draw = (list, start, dash) => list.length > 1 ? '<polyline points="' + list.map((p, i) => px(start + i) + ',' + py(p.price)).join(' ') + '" fill="none" stroke="#18394f" stroke-width="3"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>' : '';
  return [box(x, y, w, h),
    shade ? '<rect x="' + round1(px(at(shade[0])) - dx / 2) + '" y="' + (y + 14) + '" width="' + round1(dx * (at(shade[1]) - at(shade[0]) + 1)) + '" height="' + (h - 50) + '" fill="#e6eef5"/>' : '',
    levels.map(l => [line(x0, py(l.p), x1, py(l.p), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(x0 - 8, py(l.p) + 6, l.label || n(l.p), 16.5, css.rust + ' ' + css.end)]),
    draw(points.slice(0, cut), 0), later ? draw(points.slice(cut - 1), cut - 1, true) : '',
    points.map((p, i) => ['<circle cx="' + px(i) + '" cy="' + py(p.price) + '" r="4.5" fill="#18394f"/>', marks[p.date] ? t(round1(px(i) + (marks[p.date][3] || 0)), py(p.price) + marks[p.date][1], marks[p.date][0], 16.5, css.mid + ' ' + (marks[p.date][2] || '')) : '', i % every === 0 ? t(px(i), y + h - 14, p.date, 15, css.muted + ' ' + css.mid) : ''])];
}
const basis = '台積電 2026 年真實收盤價。';

{ // Higher highs and lows, until they stop
  const points = closes('11-20', '12-08'); need(values(points) === '2000,2030,2230,2150,2145,2180,2280,2280,2310,2315,2260,2140,2130', 'trend closes');
  const title = '高低點逐步提高，到 12/07 為止';
  const svg = frame(640, 640, title, basis + '11/20 收 2,000，11/24 收 2,230，11/26 收 2,145，12/03 收 2,315，12/07 收 2,140。高點與低點先逐步提高，12/07 跌破前一個低點 2,145。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-20 至 12-08 收盤價，單位：元', 18, css.muted),
    closeChart({y:98, h:370, points, low:1960, high:2370, left:30, every:2, marks:{'11/20':['低 2,000', 26], '11/24':['高 2,230', -14, css.blue], '11/26':['低 2,145', 28], '12/03':['高 2,315', -14, css.blue], '12/07':['收 2,140', 28, css.rust, -22]}}),
    t(30, 506, '高點 2,230 → 2,315，低點 2,000 → 2,145：逐步提高。', 19), t(30, 538, '12/07 收 2,140，低於 2,145：這個描述結束。', 19, css.rust), t(30, 570, '每個高低點都要等隔天收盤才能確認。', 19, css.muted), t(30, 612, source, 14.5, css.muted)]);
  add('licensed-trends-path', svg, title, '台積電收盤價：低點 2,000 與 2,145、高點 2,230 與 2,315 逐步提高；12/07 收 2,140，跌破前一個低點。', '圖已畫出後續，作答時請先遮住右側。' + licensed, {afterSection:1});
}
{ // Above the prior high, then held for a while
  const points = closes('11-20', '12-08'), above = points.filter(p => p.price > 2230).map(p => p.date);
  need(above.join() === '11/30,12/01,12/02,12/03,12/04', 'closes above the edge');
  const title = '越過前高，和連續兩天站在上面';
  const svg = frame(640, 640, title, basis + '11/24 收 2,230 當上緣。11/25 到 11/27 收 2,150、2,145、2,180。11/30 收 2,280 首次越過，12/01 再收 2,280。12/07 收 2,140 回到下方。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-20 至 12-08 收盤價，單位：元', 18, css.muted),
    closeChart({y:98, h:370, points, low:1960, high:2370, left:112, every:2, levels:[{p:2230, label:'上緣 2,230'}], shade:['11/25', '11/27'], marks:{'11/20':['2,000', 26], '11/24':['2,230', -14], '11/30':['① 2,280', -16, css.blue, -8], '12/01':['②', 30, css.blue], '12/07':['③ 2,140', 28, css.rust, -10]}}),
    t(30, 506, '① 11/30 收 2,280：首次越過上緣。', 19), t(30, 538, '② 12/01 收 2,280：連續兩天在上緣之上。', 19), t(30, 570, '③ 12/07 收 2,140：回到上緣下方，另外記一筆。', 19, css.rust), t(30, 612, source, 14.5, css.muted)]);
  add('licensed-range-consolidation-path', svg, title, '台積電上緣 2,230。整理三天後，11/30 與 12/01 都收 2,280，12/07 收 2,140 回到下方。', '灰底是整理的三天。' + licensed, {afterSection:1});
}
{ // Two pauses after a rise
  const a = closes('11-23', '12-01'), b = closes('11-27', '12-08');
  need(values(a) === '2030,2230,2150,2145,2180,2280,2280' && values(b) === '2180,2280,2280,2310,2315,2260,2140,2130', 'two pauses');
  const title = '同樣是上漲後的整理，後續不同';
  const svg = frame(640, 780, title, basis + '甲：11/25 到 11/27 收盤在 2,145 到 2,180，後兩天都收 2,280。乙：12/01 到 12/04 收盤在 2,260 到 2,315，後兩天收 2,140、2,130。兩段之前都是上漲。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電收盤價，單位：元；灰底是整理期間', 18, css.muted),
    t(30, 118, '甲｜11/25 至 11/27 整理', 19.5, css.bold), closeChart({y:132, h:230, points:a, low:2010, high:2320, left:80, levels:[{p:2180}, {p:2145}], shade:['11/25', '11/27'], later:'11/30', marks:{'12/01':['2,280 向上', -14, css.blue, -22]}}),
    t(30, 400, '乙｜12/01 至 12/04 整理', 19.5, css.bold), closeChart({y:414, h:230, points:b, low:2100, high:2350, left:80, levels:[{p:2315}, {p:2260}], shade:['12/01', '12/04'], later:'12/07', marks:{'12/08':['2,130 向下', -16, css.rust, -10]}}),
    t(30, 682, '條件相同：後兩天都收在整理範圍外，才記離開。', 19), t(30, 712, '兩段是本站挑的例子，估不出哪一種比較常見。', 19, css.muted), t(30, 754, source, 14.5, css.muted)]);
  add('licensed-continuation-reversal-two-futures', svg, title, '台積電甲段整理後兩天都收 2,280，向上；乙段整理後兩天收 2,140、2,130，向下。兩段之前都是上漲。', '虛線是整理結束後的兩天，作答時請先遮住。' + licensed, {afterSection:1});
}
{ // The simplest forecast, scored
  const all = closes('11-13', '12-22').map(p => p.price), mean = list => list.reduce((a, b) => a + b, 0) / list.length;
  const naive = all.slice(1).map((p, i) => Math.abs(p - all[i])), five = all.slice(5).map((p, i) => Math.abs(p - mean(all.slice(i, i + 5))));
  need(naive.length === 27 && mean(naive).toFixed(1) === '55.0' && five.length === 23 && mean(five).toFixed(1) === '92.7' && mean(naive.slice(4)).toFixed(1) === '53.3', 'forecast errors');
  const xs = [46, 190, 340, 500], row = (y, cells, style = '', fill) => [fill ? '<rect x="30" y="' + (y - 27) + '" width="580" height="40" rx="8" fill="' + fill + '"/>' : '', cells.map((cell, i) => t(xs[i], y, cell, 19, (i ? css.mid : '') + ' ' + style))];
  const title = '先寫預測，再揭開隔天收盤';
  const svg = frame(640, 540, title, basis + '規則是下一個交易日的收盤等於今天。12/21 預測 2,125、實際 2,195，差 70 元。12/22 預測 2,195、實際 2,145，差 50 元，平均 60 元。27 次平均差 55 元；用過去五天平均來猜，23 次平均差 92.7 元，同樣 23 天簡單規則差 53.3 元。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '規則：下一個交易日的收盤，等於今天的收盤', 18, css.muted), box(22, 98, 596, 190),
    row(134, ['日期', '預測', '實際', '差距'], css.bold), row(178, ['12/21', '2,125', '2,195', '70 元'], '', '#eef4f9'), row(222, ['12/22', '2,195', '2,145', '50 元']), row(266, ['平均', '', '', '60 元'], css.bold, '#eef4f9'),
    t(30, 328, '同一段資料多試幾次', 20, css.bold), t(30, 362, '簡單規則：27 次平均差 55 元。', 19), t(30, 394, '用過去五天平均：23 次平均差 92.7 元；', 19, css.rust), t(30, 424, '同樣 23 天，簡單規則差 53.3 元。', 19, css.rust), t(30, 466, '新方法要先贏過簡單規則，才值得往下研究。', 19), t(30, 512, source, 14.5, css.muted)]);
  add('licensed-price-forecasting-map', svg, title, '12/21 預測 2,125、實際 2,195；12/22 預測 2,195、實際 2,145，平均差 60 元。27 次平均差 55 元，用五天平均則差 92.7 元。', '12/10 除息 7 元沒有調整。' + licensed, {afterSection:2});
}
{ // Same +70 on two different backgrounds
  const a = closes('12-11', '12-17'), b = closes('12-15', '12-21'); need(values(a) === '2010,2050,2000,2020,2090' && values(b) === '2000,2020,2090,2125,2195' && day('12-18').c - 2090 === 35 && day('12-22').c - 2195 === -50, 'two backgrounds');
  const title = '最後一天都多 70 元，前面不一樣';
  const card = (x, name, points, extra) => [t(x + 8, 118, name, 19, css.bold), closeChart({x, y:132, w:292, h:330, points, low:1970, high:2230, left:16, right:16, ...extra})];
  const svg = frame(640, 640, title, basis + '左：12/11 到 12/16 收 2,010、2,050、2,000、2,020，12/17 收 2,090。右：12/15 到 12/18 收 2,000、2,020、2,090、2,125，12/21 收 2,195。最後一天都多 70 元。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電收盤價，單位：元；兩圖用同一個刻度', 18, css.muted),
    card(22, '左｜前四天上下來回', a, {later:'12/17', marks:{'12/11':['2,010', 26], '12/14':['2,050', -14], '12/15':['2,000', 26], '12/16':['2,020', 26, '', 8], '12/17':['2,090', -14, css.blue]}}),
    card(326, '右｜前四天連續上漲', b, {later:'12/21', marks:{'12/15':['2,000', 26], '12/16':['2,020', 26, '', 6], '12/17':['2,090', -14, '', -14], '12/18':['2,125', -14, '', -20], '12/21':['2,195', -14, css.blue]}}),
    t(30, 502, '虛線是最後一天：2,020 → 2,090，2,125 → 2,195。', 19), t(30, 534, '隔天左圖再漲 35 元，右圖跌 50 元。', 19, css.rust), t(30, 566, '兩個例子不能證明哪一種背景比較好。', 19, css.muted), t(30, 612, source, 14.5, css.muted)]);
  add('practice-context-hypothesis-three-backgrounds', svg, title, '台積電 12/17 收 2,090、12/21 收 2,195，都比前一天多 70 元。左圖前四天上下來回，右圖前四天連續上漲。', '收盤價是台積電真實資料。先遮住虛線再作答。', {afterSection:2});
}
module.exports = {figures:out};
