/* Fifth group of figures on real 2330 daily bars: Wyckoff range, spring, relative strength and shared-path reading.
   Prices come from dist/reading/tsmc-2330-daily.json through the chart kit. */
const kit = require('./tsmc-chart-kit.cjs');
const {data, day, span, label, n, t, line, box, css, source, frame, panel, chartFigure, size, round1} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';

/* Closing prices only, joined by a line. tags: {d, text, below, tone}; levels: {p, label, tone}; from marks the part revealed later. */
function closeChart({y, h, bars, low, high, levels = [], tags = [], later, band}) {
  const x0 = 128, x1 = 598, top = y + 26, bottom = y + h - 38, dx = (x1 - x0) / bars.length;
  const py = p => round1(top + (high - p) / (high - low) * (bottom - top)), px = i => round1(x0 + dx * (i + .5));
  const at = d => bars.findIndex(bar => bar.date === '2026-' + d);
  return [box(22, y, 596, h),
    later ? '<rect x="' + round1(px(at(later)) - dx / 2) + '" y="' + (y + 8) + '" width="' + round1(x1 - px(at(later)) + dx / 2) + '" height="' + (h - 40) + '" fill="#eef2f6"/>' : '',
    band ? '<rect x="' + x0 + '" y="' + py(band[1]) + '" width="' + (x1 - x0) + '" height="' + round1(py(band[0]) - py(band[1])) + '" fill="#e6eef5"/>' : '',
    levels.map(l => [line(x0, py(l.p), x1, py(l.p), l.tone === 'muted' ? '#8aa4ba' : '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(x0 - 8, py(l.p) + 6, l.label || n(l.p), 17, css[l.tone || 'rust'] + ' ' + css.end)]),
    '<polyline points="' + bars.map((bar, i) => px(i) + ',' + py(bar.c)).join(' ') + '" fill="none" stroke="#1f5d99" stroke-width="3"/>', bars.map((bar, i) => '<circle cx="' + px(i) + '" cy="' + py(bar.c) + '" r="5" fill="#1f5d99"/>'),
    bars.map((bar, i) => i % Math.ceil(46 / dx) ? '' : t(px(i), y + h - 12, label(bar), 15, css.muted + ' ' + css.mid)),
    tags.map(g => t(px(at(g.d)) + (g.dx || 0), py(day(g.d).c) + (g.below ? 26 : -14), g.text, 16.5, (g.tone ? css[g.tone] + ' ' : '') + css.mid))];
}
const closeFigure = ({title, sub, desc, height = 340, chart, rows}) => {
  let at = 98 + height + 36;
  const body = rows.map(row => { const [text, style = ''] = [].concat(row); const el = t(30, at, text, 19, style); at += 30; return el; });
  return frame(640, at + 18, title, desc + source + '。', [t(30, 46, title, 25, css.bold), t(30, 78, sub, 18, css.muted), closeChart({y:98, h:height, ...chart}), body, t(30, at, source, 14.5, css.muted)]);
};

{ // A window of two closes
  need(day('12-07').c === 2140 && day('12-08').c === 2130 && day('12-09').c === 2120 && day('12-11').c === 2010, 'window closes');
  const title = '窗口只有兩次收盤，第三次以後另記';
  const svg = closeFigure({title, sub:'台積電 2026-11-25 至 12-11 收盤價，單位：元', desc:about + '邊界 2,180，門檻 2,100。12/07 收 2,140 收回邊界內；12/08 收 2,130、12/09 收 2,120，兩次都沒有低於 2,100；12/11 收 2,010 在窗口之後。', height:350,
    chart:{bars:span('11-25', '12-11'), low:1980, high:2350, levels:[{p:2180, label:'邊界 2,180'}, {p:2100, label:'門檻 2,100', tone:'muted'}], tags:[{d:'12-07', text:'2,140', dx:16}, {d:'12-08', text:'①', below:true}, {d:'12-09', text:'②', below:true}, {d:'12-11', text:'2,010', below:true, tone:'rust', dx:-6}], later:'12-10'},
    rows:['12/07 收 2,140：寫下門檻 2,100 與兩次收盤的期限。', '① 2,130、② 2,120：都沒有低於 2,100，期限到、未觸發。', ['12/11 收 2,010：在窗口之後才發生，不能回填。', css.rust]]});
  add('community-failed-followthrough-path', svg, title, '台積電 12/07 收 2,140，收回邊界 2,180 內。門檻 2,100，12/08 收 2,130、12/09 收 2,120 都未觸發；12/11 收 2,010 在期限外。', '灰底是窗口結束後才知道的收盤。圖上只有收盤價，看不出盤中走法。');
}
{ // Three candles
  const [a, b, c] = span('12-08', '12-10');
  need(b.h === 2135 && c.h > b.h && c.c < b.h && a.h - a.l === 45 && a.c - a.o === 5 && b.h - b.l === 35 && b.c - b.o === 10, 'three bars');
  const title = '第三根盤中越過 2,135，收盤沒有';
  const svg = chartFigure({title, sub:'台積電 2026-12-08 至 12-10 日線，單位：元', desc:about + '12/08 開 2,125、高 2,150、低 2,105、收 2,130；12/09 開 2,110、高 2,135、低 2,100、收 2,120；12/10 開 2,160、高 2,160、低 2,110、收 2,110。', height:330,
    chart:{bars:[a, b, c], low:2085, high:2180, barWidth:46, levels:[{p:b.h, start:'12-09'}], tags:[{d:'12-08', at:'l', text:'第 1 棒'}, {d:'12-09', at:'l', text:'第 2 棒'}, {d:'12-10', at:'h', text:'高 2,160', tone:'blue'}, {d:'12-10', at:'l', text:'收 2,110', tone:'rust'}]},
    rows:['事前問題：第 3 棒收盤是否嚴格高於 2,135？', '12/10 收 2,110：條件沒有成立。', ['盤中到過 2,160 是另一欄，不能拿來替代收盤。', css.muted]]});
  add('community-three-bar-notes-three-candles', svg, title, '台積電 12/08、12/09、12/10 三根日線。第二根高 2,135；第三根高 2,160、收 2,110，收盤沒有高於 2,135。', '圖上已揭露第三棒。先作答，再用高點 2,160、收盤 2,110 與門檻 2,135 核對。12/10 除息，價格未還原。');
}
{ // Spring candidate
  need(day('12-16').l === 1960 && day('12-16').c === 2020 && Math.min(...span('11-16', '12-02').map(b => b.l)) === 1970, 'spring');
  const title = '12/16 跌破 1,970 後收回，只是候選';
  const svg = chartFigure({title, sub:'台積電 2026-12-02 至 12-22 日線，單位：元', desc:about + '12/02 收盤後已知區間 1,970 至 2,350。12/16 最低 1,960、收 2,020。之後收 2,090、2,125、2,195、2,145。', height:380,
    chart:{bars:span('12-02', '12-22'), low:1930, high:2390, levels:[{p:2350, label:'2,350'}, {p:1970, label:'1,970'}], tags:[{d:'12-16', at:'h', text:'收 2,020', tone:'blue', dx:-4}, {d:'12-21', at:'h', text:'收 2,195'}, {d:'12-22', at:'l', text:'收 2,145'}]},
    rows:['區間 1,970–2,350 在 12/02 收盤後就已知。', '12/16 最低 1,960、收 2,020：跌破後返回，記成候選。', '12/17 之後的收盤是後來才知道的，不能寫進 12/16。', ['下緣仍是 1,970，不改成 1,960。', css.rust]]});
  add('wyckoff-spring-path', svg, title, '台積電區間 1,970 至 2,350。12/16 最低 1,960、收 2,020，跌破後返回；之後收 2,090、2,125、2,195、2,145。', '圖上已展示後續；練習時先遮住 12/17 以後再作答。日線看不出是誰在 1,970 以下買賣。');
}
{ // Below the range and back, above an edge and back
  need(day('12-21').c === 2195 && day('12-22').c === 2145 && Math.max(...span('12-08', '12-18').map(b => b.h)) === 2165, 'upthrust');
  const title = '跌破後返回，和突破後返回';
  const w = 292, top = 134, h = 310;
  const svg = frame(640, 608, title, about + '左：12/16 最低 1,960、收 2,020，返回 1,970 之上。右：12/21 收 2,195，越過 2,165；12/22 收 2,145，返回線內。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電真實日線，單位：元', 18, css.muted), t(30, top - 12, '下緣 1,970', 19, css.bold), t(334, top - 12, '上緣 2,165', 19, css.bold),
    panel({x:22, y:top, w, h, bars:span('12-14', '12-17'), left:66, right:10, low:1935, high:2130, levels:[{p:1970}], tags:[{d:'12-16', at:'l', text:'1,960', tone:'rust'}, {d:'12-16', at:'h', text:'收 2,020', tone:'blue'}]}),
    panel({x:326, y:top, w, h, bars:span('12-17', '12-22'), left:66, right:10, low:2035, high:2230, levels:[{p:2165}], tags:[{d:'12-21', at:'h', text:'收 2,195', tone:'blue'}, {d:'12-22', at:'l', text:'收 2,145', tone:'rust', dx:-4}]}),
    t(30, 480, '左：同一天跌破又收回，是 Spring 的候選。', 19), t(30, 510, '右：先收在上緣外，隔天收回，是上衝回落的候選。', 19), t(30, 540, 'UTAD 專指派發末段；這裡沒有派發證據，不能直接套用。', 19, css.rust), t(30, 588, source, 14.5, css.muted)]);
  add('wyckoff-spring-utad', svg, title, '左：台積電 12/16 最低 1,960、收 2,020，返回 1,970 之上。右：12/21 收 2,195 越過 2,165，12/22 收 2,145 返回。', '左右圖的價格比例相同。右側上緣是 12/08 至 12/18 的最高價，只示範返回的記法。');
}
{ // Range, two candidates, later evidence
  need(day('11-24').h === 2230 && day('11-20').l === 1970 && day('11-30').c === 2280 && day('12-01').c === 2280 && day('12-07').c === 2140 && day('11-13').h === 2390, 'cycle');
  const title = '區間剛成形時，累積和續跌都還是候選';
  const svg = frame(640, 780, title, about + '11/13 最高 2,390 跌到 11/20 最低 1,970，之後在 1,970 至 2,230 之間來回。11/27 收盤時寫下兩條候選。11/30 收 2,280、12/01 收 2,280，撤回續跌；12/07 收 2,140，重評條件成立。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-11-13 至 12-07 日線，單位：元', 18, css.muted),
    panel({y:98, h:350, bars:span('11-13', '12-07'), low:1930, high:2430, left:112, levels:[{p:2230, label:'上緣 2,230', start:'11-24'}, {p:1970, label:'下緣 1,970', start:'11-20'}], tags:[{d:'11-13', at:'h', text:'2,390'}, {d:'11-20', at:'l', text:'1,970', dx:-6}, {d:'11-30', at:'l', text:'2,280', tone:'blue', dx:10}, {d:'12-07', at:'l', text:'2,140', tone:'rust'}],
      under:({px, at, dx, x1}) => '<rect x="' + round1(px(at('11-30')) - dx / 2) + '" y="106" width="' + round1(x1 - px(at('11-30')) + dx / 2) + '" height="308" fill="#eef2f6"/>'}),
    box(22, 466, 596, 146), t(42, 498, '11/27 收盤時寫下兩條候選', 20, css.bold), t(42, 530, '累積：收在 1,970 以下、下一根仍收不回，就撤回', 18.5), t(42, 560, '續跌：收在 2,230 以上、下一根仍守住，就撤回', 18.5), t(42, 592, '這時不知道之後的方向，也看不出誰在買賣', 17.5, css.muted),
    t(30, 648, '11/30 收 2,280、12/01 收 2,280：撤回續跌，另起一列。', 19, css.blue), t(30, 678, '新的重評條件：收回 2,230 以下。', 19), t(30, 708, '12/07 收 2,140：重評條件成立，再追加一列。', 19, css.rust), t(30, 752, source, 14.5, css.muted)]);
  add('wyckoff-cycle-path', svg, title, '台積電從 11/13 最高 2,390 跌到 11/20 最低 1,970，再於 1,970 至 2,230 來回。11/27 收盤時寫下兩條候選：累積在收在 1,970 以下、下一根仍收不回時撤回；續跌在收在 2,230 以上、下一根仍守住時撤回。11/30、12/01 都收 2,280，撤回續跌；12/07 收 2,140，重評。', '台積電真實日線，與上方表格及「圖例與測驗」共用數字。灰底從 11/30 起才知道，作答前先遮住。');
}
{ // Relative performance
  const bench = data.benchmark.closes, own = bench.map(item => data.bars.find(bar => bar.date === item.date).c);
  const a = own[2] / own[0] - 1, b = bench[2].c / bench[0].c - 1, ratio = (own[2] / bench[2].c) / (own[0] / bench[0].c) - 1;
  need((a * 100).toFixed(2) === '-8.05' && (b * 100).toFixed(2) === '-10.26' && ((a - b) * 100).toFixed(2) === '2.21' && (ratio * 100).toFixed(2) === '2.46', 'relative strength');
  const title = '跌得比較少，還是下跌';
  const top = 104, h = 270, low = 88.5, high = 101, py = p => round1(top + 26 + (high - p) / (high - low) * (h - 64)), xs = [170, 340, 510];
  const series = (values, color, dash) => { const base = values[0]; return ['<polyline points="' + values.map((v, i) => xs[i] + ',' + py(v / base * 100)).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="3"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>', values.map((v, i) => '<circle cx="' + xs[i] + '" cy="' + py(v / base * 100) + '" r="5" fill="' + color + '"/>')]; };
  const svg = frame(640, 580, title, about + '11/18 至 11/20：台積電收盤 2,175、2,100、2,000，跌 8.05%；0050 收盤 94.10、90.20、84.45，跌 10.26%。相差 2.21 個百分點，價格比率上升 2.46%。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電與元大台灣50（0050）收盤價，11/18 設為 100', 18, css.muted), box(22, top, 596, h), line(110, py(100), 580, py(100), '#c7d3de'), t(100, py(100) + 6, '100', 16, css.muted + ' ' + css.end),
    series(own, '#1f5d99'), series(bench.map(item => item.c), '#9b4a12', true), t(526, py(own[2] / own[0] * 100) - 2, '台積電', 17, css.blue), t(526, py(bench[2].c / bench[0].c * 100) + 14, '0050', 17, css.rust), ['11/18', '11/19', '11/20'].map((d, i) => t(xs[i], top + h - 12, d, 15, css.muted + ' ' + css.mid)),
    t(30, 412, '台積電 2,175 → 2,000：−8.05%', 19, css.blue), t(30, 442, '0050 94.10 → 84.45：−10.26%', 19, css.rust), t(30, 472, '報酬差約 ＋2.21 個百分點；價格比率約 ＋2.46%。', 19), t(30, 502, '兩個數字名稱不同，都不是獲利。', 19, css.muted), t(30, 552, source, 14.5, css.muted)]);
  add('wyckoff-relative-performance', svg, title, '11/18 至 11/20，台積電收盤跌 8.05%，0050 跌 10.26%。報酬差約 2.21 個百分點，價格比率約上升 2.46%。', '0050 的成分股包含台積電，兩者並不獨立。收盤價來自同一份證交所資料。');
}
{ // Shared path, closes only
  const bars = span('12-07', '12-22');
  need(bars.map(b => b.c).join() === '2140,2130,2120,2110,2010,2050,2000,2020,2090,2125,2195,2145', 'shared path');
  const title = '四種讀法，看到的是同一組收盤價';
  const svg = closeFigure({title, sub:'台積電 2026-12-07 至 12-22 收盤價，單位：元', desc:about + '觀察區 2,010 至 2,050。12/15 收 2,000 低於區域，12/16 收 2,020 返回，之後收 2,090、2,125、2,195、2,145。', height:350,
    chart:{bars, low:1970, high:2220, band:[2010, 2050], levels:[{p:2050, tone:'muted'}, {p:2010, tone:'muted'}], tags:[{d:'12-15', text:'2,000', below:true, tone:'rust'}, {d:'12-16', text:'2,020', tone:'blue', dx:-4}, {d:'12-21', text:'2,195'}], later:'12-17'},
    rows:['先讀到 12/16：收 2,000 低於區域，隔天收 2,020 返回。', '圖上沒有高低價、成交量、成交方向與掛單。', ['灰底是 12/17 以後才知道的收盤。', css.muted]]});
  add('school-same-chart-path', svg, title, '台積電 12/07 至 12/22 收盤價，觀察區 2,010 至 2,050。12/15 收 2,000 低於區域，12/16 收 2,020 返回，最高收到 2,195。', '做題時先讀到 12/16。右邊灰底的 2,090、2,125、2,195、2,145 是之後才揭露的收盤。');
}
{ // Number of trades against shares
  const a = day('12-14'), b = day('12-15');
  need(((b.trades / a.trades - 1) * 100).toFixed(1) === '147.4' && ((b.shares / a.shares - 1) * 100).toFixed(1) === '24.1', 'trades and shares');
  const title = '成交筆數多 147%，成交股數只多 24%';
  const pair = (y, name, u, v, su, sv, max, tone) => [t(42, y + 26, name, 20, css.bold), t(140, y + 62, '12/14', 17, css.end), '<rect x="150" y="' + (y + 42) + '" width="' + round1(300 * u / max) + '" height="28" rx="4" fill="#c9dcee"/>', t(160 + 300 * u / max, y + 62, su, 17.5), t(140, y + 100, '12/15', 17, css.end), '<rect x="150" y="' + (y + 80) + '" width="' + round1(300 * v / max) + '" height="28" rx="4" fill="' + tone + '"/>', t(160 + 300 * v / max, y + 100, sv, 17.5)];
  const svg = frame(640, 520, title, about + '12/14 成交 79,980 筆、約 2,913 萬股；12/15 成交 197,898 筆、約 3,616 萬股。筆數增加 147.4%，股數增加 24.1%。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/14 與 12/15，兩欄都是盤後公布', 18, css.muted), box(22, 98, 596, 138), pair(104, '成交筆數', a.trades, b.trades, n(a.trades), n(b.trades), b.trades, '#e2a868'), box(22, 252, 596, 138), pair(258, '成交股數', a.shares, b.shares, n(Math.round(a.shares / 1e4)) + ' 萬股', n(Math.round(b.shares / 1e4)) + ' 萬股', b.shares, '#8fb7dd'),
    t(30, 426, '筆數和股數是不同欄位，增幅不能互換。', 19), t(30, 456, '兩欄都沒有主動買賣方向，也不是盤中就能知道的數字。', 19, css.muted), t(30, 500, source, 14.5, css.muted)]);
  add('same-chart-volume-available-at', svg, title, '台積電 12/14 成交 79,980 筆、2,913 萬股；12/15 成交 197,898 筆、3,616 萬股。筆數增加 147.4%，股數增加 24.1%。', '兩欄都取自證交所日成交資訊。本站使用的檔案要到隔天清晨 05:20 才更新。');
}
module.exports = {figures:out};
if (require.main === module) for (const [id, f] of Object.entries(out)) console.log(id, f.width + 'x' + f.height);
