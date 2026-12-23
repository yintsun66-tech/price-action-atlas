/* Fourth group of figures on real 2330 daily bars: three-bar gaps, fill rates, swing points, weekly against daily.
   Prices come from dist/reading/tsmc-2330-daily.json through the chart kit. */
const kit = require('./tsmc-chart-kit.cjs');
const {data, day, span, label, n, t, line, box, css, source, frame, panel, chartFigure, size} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';
const zoneRect = (z, x1) => ({py, px, at, dx}) => ['<rect x="' + (px(at(z.start)) - dx / 2 + 2) + '" y="' + py(z.top) + '" width="' + (x1 ? x1(px, at, dx) : dx * 3 - 4) + '" height="' + (py(z.bottom) - py(z.top)).toFixed(1) + '" fill="#ffe2b8" opacity="0.75"/>'];

function twoPanels({title, sub, desc, left, right, height = 300, rows}) {
  const top = 134, body = [];
  const part = (x, p) => [t(x + 8, top - 12, p.title, 19, css.bold), panel({x, y:top, w:292, h:height, left:66, right:10, ...p.chart})];
  let at = top + height + 36;
  for (const row of rows) { const [text, style = ''] = [].concat(row); body.push(t(30, at, text, 19, style)); at += 30; }
  return frame(640, at + 18, title, desc + source + '。', [t(30, 46, title, 25, css.bold), t(30, 78, sub, 18, css.muted), part(22, left), part(326, right), body, t(30, at, source, 14.5, css.muted)]);
}

{ // Geometry, both directions
  const up = span('11-26', '11-30'), down = span('12-09', '12-11');
  need(up[2].l === 2205 && up[0].h === 2170 && down[0].l === 2100 && down[2].h === 2035, 'gap geometry');
  const title = '第三棒收線後，才能確認 FVG 區間';
  const svg = twoPanels({title, sub:'台積電真實日線，單位：元', height:320, desc:about + '左：11/26 高 2,170、11/30 低 2,205，多頭區間寬 35 元。右：12/09 低 2,100、12/11 高 2,035，空頭區間寬 65 元。',
    left:{title:'多頭｜11/26–11/30', chart:{bars:up, low:2100, high:2320, barWidth:34, levels:[{p:2205, label:'2,205'}, {p:2170, label:'2,170'}], under:zoneRect({start:'11-26', top:2205, bottom:2170})}},
    right:{title:'空頭｜12/09–12/11', chart:{bars:down, low:1980, high:2200, barWidth:34, levels:[{p:2100, label:'2,100'}, {p:2035, label:'2,035'}], under:zoneRect({start:'12-09', top:2100, bottom:2035})}},
    rows:['多頭：第 3 棒最低 2,205 ＞ 第 1 棒最高 2,170，寬 35 元。', '空頭：第 3 棒最高 2,035 ＜ 第 1 棒最低 2,100，寬 65 元。', ['左圖中央的 11/27 收 2,180，已在區間內成交過。', css.rust]]});
  add('ict-fvg-geometry', svg, title, '左：台積電 11/26 最高 2,170、11/30 最低 2,205，多頭區間寬 35 元。右：12/09 最低 2,100、12/11 最高 2,035，空頭區間寬 65 元。', '左右兩圖的價格比例相同。色帶是三根棒影線沒有重疊的範圍，不代表那裡沒有成交。12/10 除息，價格未還原。');
}
{ // Shift both ends together
  need(day('12-01').l === 2270 && day('11-27').h === 2180 && day('11-30').h === 2295, 'aligned offsets');
  const title = '在 12/02 回看，兩端要一起對齊';
  const svg = chartFigure({title, sub:'台積電 2026-11-27 至 12-02 日線，單位：元', desc:about + '第 1 棒 11/27 高 2,180，第 2 棒 11/30 高 2,295，第 3 棒 12/01 低 2,270。在 12/02 回看，第 3 棒往前一根，第 1 棒往前三根，寬度 90 元。', height:360,
    chart:{bars:span('11-27', '12-02'), low:2110, high:2390, barWidth:40, levels:[{p:2270}, {p:2180}], tags:[{d:'11-27', at:'l', text:'第 1 棒'}, {d:'11-30', at:'h', text:'第 2 棒'}, {d:'12-01', at:'h', text:'第 3 棒'}, {d:'12-02', at:'l', text:'目前', tone:'blue', dy:14}], under:zoneRect({start:'11-27', top:2270, bottom:2180})},
    rows:['往前一根：第 3 棒最低 2,270。', '往前三根：第 1 棒最高 2,180。寬 90 元，成立。', ['若第 1 棒誤取往前兩根，會讀到 2,295，變成不成立。', css.rust]]});
  add('fvg-align-both-confirmed-bars', svg, title, '台積電 11/27 高 2,180、11/30 高 2,295、12/01 低 2,270。在 12/02 回看，往前一根與往前三根配對，區間寬 90 元；誤取 2,295 會錯誤排除。', '目前這根是 12/02，還在走動時也只能用前三根已收線的棒。', {afterSection:7});
}
const gaps = [];
const window = data.bars.filter(bar => bar.date <= '2026-12-22'); // the period the lesson counts
window.forEach((c, i) => { if (i < 2) return; const a = window[i - 2]; if (c.l > a.h) gaps.push({i, bar:c, up:true, near:c.l, far:a.h}); if (c.h < a.l) gaps.push({i, bar:c, up:false, near:c.h, far:a.l}); });
const follow = (gap, bars) => { const seen = window.slice(gap.i + 1, gap.i + 1 + bars), hit = p => seen.some(b => gap.up ? b.l <= p : b.h >= p); return {full:seen.length === bars, touch:hit(gap.near), middle:hit((gap.near + gap.far) / 2), far:hit(gap.far)}; };
{ // Rates over every gap in the file
  const all = gaps.map(gap => ({...gap, ...follow(gap, 3)})), full = all.filter(g => g.full), count = key => full.filter(g => g[key]).length;
  need(gaps.length === 17 && full.length === 15 && count('touch') === 10 && count('middle') === 8 && count('far') === 6, 'gap rates');
  const title = '同一份清單，問題不同，比例就不同';
  const row = (y, name, k, total, tone) => [t(42, y + 23, name, 19), '<rect x="250" y="' + y + '" width="200" height="30" rx="4" fill="#e6eef5"/>', '<rect x="250" y="' + y + '" width="' + kit.round1(200 * k / total) + '" height="30" rx="4" fill="' + tone + '"/>', t(462, y + 23, k + '／' + total + '　' + (k / total * 100).toFixed(1) + '%', 18, css.bold)];
  const svg = frame(640, 500, title, about + '11/13 至 12/22 共 17 個三棒缺口，15 個看滿三根：10 個觸及、8 個到中線、6 個完整回補。以已觸及的 10 個為分母，完整回補是 60%。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 11/13 至 12/22 的 15 個三棒缺口，各看後續三根', 18, css.muted), box(22, 98, 596, 214),
    row(116, '全部候選：曾觸及', 10, 15, '#8fb7dd'), row(162, '全部候選：到中線', 8, 15, '#8fb7dd'), row(208, '全部候選：完整回補', 6, 15, '#8fb7dd'), row(262, '已觸及者：完整回補', 6, 10, '#e2a868'),
    t(30, 350, '6 個完整回補沒有變，分母由 15 換成 10。', 19), t(30, 380, '另有 2 個還沒看滿三根，不列入。', 19), t(30, 410, '這是事件比例，不是交易勝率；28 天的窗口互相重疊。', 19, css.rust), t(30, 474, source, 14.5, css.muted)]);
  add('ict-event-rates-table', svg, title, '台積電 28 根日線中 15 個看滿三根的三棒缺口：觸及 10／15、到中線 8／15、完整回補 6／15＝40%；以已觸及的 10 個為分母是 6／10＝60%。', '計數由資料檔逐一算出。例題沒有進場、退出成交與費用。');
}
{ // Structure change
  const b = d => day(d);
  need(b('12-11').l === 2000 && b('12-14').h === 2080 && b('12-16').l === 1960 && b('12-17').c === 2090 && b('12-14').h > b('12-11').h && b('12-14').h > b('12-15').h && b('12-17').l > b('12-15').h, 'structure');
  const title = '下破 2,000，再收過 2,080：分成兩個事件';
  const svg = chartFigure({title, sub:'台積電 2026-12-10 至 12-18 日線，單位：元', desc:about + '12/11 低 2,000 是既有低點；12/14 高 2,080 是短期高點，12/15 收線後可知。12/16 低 1,960 下破 2,000；12/17 收 2,090，收過 2,080。', height:370,
    chart:{bars:span('12-10', '12-18'), low:1930, high:2190, levels:[{p:2080, start:'12-14'}, {p:2000, start:'12-11', tone:'muted'}], tags:[{d:'12-14', at:'h', text:'短期高點'}, {d:'12-11', at:'l', text:'既有低點'}, {d:'12-16', at:'l', text:'1,960', tone:'rust'}, {d:'12-17', at:'h', text:'收 2,090', tone:'blue'}]},
    rows:['12/16 最低 1,960：下破既有低點 2,000。', '12/17 收 2,090：收過短期高點 2,080。', '2,080 要到 12/15 收線後，才知道是短期高點。', ['12/17 實體只有 10 元，沒有達到本站的位移門檻。', css.muted]]});
  add('ict-structure-path', svg, title, '台積電 12/11 低 2,000、12/14 高 2,080；12/16 低 1,960 下破 2,000，12/17 收 2,090 收過 2,080。', '候選多頭 MSS 是本篇的最小研究定義。圖上看不出誰在 2,000 之下停損。');
}
{ // When a swing high is known
  const a = span('11-30', '12-04'), b = span('12-16', '12-22');
  need(a.map(x => x.h).join() === '2295,2335,2350,2330,2335' && b.map(x => x.h).join() === '2025,2105,2165,2200,2180', 'pivot highs');
  const title = '高點在第三根，第五根收線才知道';
  const svg = twoPanels({title, sub:'台積電真實日線；只比較最高價', height:330, desc:about + '甲 11/30 至 12/04 高點 2,295、2,335、2,350、2,330、2,335，12/04 收線後確認 12/02。乙 12/16 至 12/22 高點 2,025、2,105、2,165、2,200、2,180，12/21 更高，12/18 不成立。',
    left:{title:'甲｜12/02 確認', chart:{bars:a, low:2170, high:2390, left:18, every:2, tags:[{d:'11-30', at:'h', text:'2,295', size:15}, {d:'12-01', at:'h', text:'2,335', size:15}, {d:'12-02', at:'h', text:'2,350', tone:'blue', size:15}, {d:'12-03', at:'h', text:'2,330', size:15}, {d:'12-04', at:'h', text:'2,335', size:15}]}},
    right:{title:'乙｜12/18 不成立', chart:{bars:b, low:1930, high:2240, left:18, every:2, tags:[{d:'12-16', at:'h', text:'2,025', size:15}, {d:'12-17', at:'h', text:'2,105', size:15}, {d:'12-18', at:'h', text:'2,165', tone:'rust', size:15}, {d:'12-21', at:'h', text:'2,200', size:15}, {d:'12-22', at:'h', text:'2,180', size:15}]}},
    rows:['第三根收線時，兩段都在創高，都只是候選。', '甲：右邊兩根都低於 2,350，12/04 收線後確認。', '乙：第四根 2,200 更高，12/18 的 2,165 不成立。']});
  add('pivot-known-time', svg, title, '甲：台積電 11/30 至 12/04，12/02 高 2,350，12/04 收線後確認。乙：12/16 至 12/22，12/21 高 2,200，使 12/18 的 2,165 不成立。', '左右各兩根都要嚴格較低，是本站的教學規則。左右圖的價格比例不同。');
}
{ // Equal lows
  need(day('11-20').l === 1970 && day('11-23').l === 1970 && day('12-16').l === 1960, 'equal lows');
  const title = '兩天最低都是 1,970，看規則怎麼處理等低';
  const svg = chartFigure({title, sub:'台積電 2026-11-18 至 11-25 日線，單位：元', desc:about + '11/18 低 2,150、11/19 低 2,085、11/20 低 1,970、11/23 低 1,970、11/24 低 2,230。', height:350,
    chart:{bars:span('11-18', '11-25'), low:1930, high:2270, levels:[{p:1970}], tags:[{d:'11-20', at:'l', text:'1,970', tone:'rust'}, {d:'11-23', at:'l', text:'1,970', tone:'rust'}, {d:'11-24', at:'h', text:'2,230'}]},
    rows:['兩側都要嚴格較高：11/20、11/23 都不確認。', '右側允許等低：11/20 要等 11/24 收線後確認。', ['縮寫成 2.0K 時，1,970 和 12/16 的 1,960 看起來一樣。', css.muted]]});
  add('pivot-real-vs-display-tie', svg, title, '台積電 11/20 與 11/23 最低都是 1,970。兩側嚴格的規則都不確認；右側允許等低的規則，11/20 在 11/24 收線後確認。', '允許右側等價是 TradingView 文件對高點的寫法，這裡鏡像到低點，是本站的練習。');
}
{ // Weekly bar and when its data arrives
  const title = '收線、資料更新、算完，是三個時間';
  const step = (y, when, what, note, tone) => ['<circle cx="60" cy="' + (y + 26) + '" r="9" fill="' + tone + '"/>', t(88, y + 24, when, 20, css.bold), t(88, y + 52, what, 18.5), note ? t(88, y + 78, note, 17, css.muted) : ''];
  const svg = frame(640, 560, title, about + '12/07 至 12/11 是一根週線。12/09 收盤時週線未完成；12/11 13:30 週線結束；開放資料檔標示 12/12 05:20 更新；05:21 算完是假設，此後背景才可用。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/07 至 12/11 的週線；來源是證交所開放資料', 18, css.muted), box(22, 98, 596, 382), line(60, 134, 60, 440, '#c7d3de', 'stroke-width="3"'),
    step(108, '12/09 收盤，日線收 2,120', '週線還在走，不能當已收線背景', '', '#8aa4ba'), step(188, '12/11 13:30，日線收 2,010', '週線結束，但這份資料還沒更新', '', '#c18124'), step(268, '12/12 05:20，檔案更新', '檔案標示的更新時間', '', '#c18124'), step(348, '12/12 05:21，算完（假設）', '新的週線背景從這裡開始可用', '之後若有補傳，另存修訂，不改寫舊決策', '#1f5d99'),
    t(30, 516, '看盤軟體通常更早拿到收盤價，要照自己的資料來源記錄。', 18, css.muted), t(30, 544, source, 14.5, css.muted)]);
  need(day('12-09').c === 2120 && day('12-11').c === 2010, 'weekly timeline');
  add('pp2-closed-higher-frame-map', svg, title, '時間軸：12/09 收盤時週線未完成；12/11 13:30 週線結束；開放資料檔 12/12 05:20 更新；05:21 算完後才可用；之後補傳另存修訂。', '更新時間取自該檔案的標示。05:21 是本站假設的運算完成時間。');
}
{ // Two definitions of the last weekly bar
  const title = '週末這兩天，兩套規則答案不同';
  const lane = (y, name, rule, from, tone) => [t(42, y + 28, name, 20, css.bold), t(42, y + 56, rule, 17.5, css.muted), '<rect x="190" y="' + (y + 74) + '" width="400" height="26" rx="4" fill="#e6eef5"/>', '<rect x="' + from + '" y="' + (y + 74) + '" width="' + (590 - from) + '" height="26" rx="4" fill="' + tone + '"/>', t(178, y + 93, '可更新', 17, css.end)];
  const x1 = 262, x2 = 500;
  const svg = frame(640, 500, title, '12/07 至 12/11 的週線於 12/11 13:30 結束，12/12 05:21 算完，12/14 09:00 才新增下一根。甲規則 12/12 05:21 起可更新；乙規則還要求新增下一根，12/14 09:00 起才可更新。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '12/07 至 12/11 這根週線，什麼時候可以更新', 18, css.muted), box(22, 98, 596, 316),
    t(190, 132, '12/11 13:30', 15.5, css.muted + ' ' + css.mid), t(x1 + 34, 156, '12/12 05:21', 15.5, css.muted + ' ' + css.mid), t(x2, 132, '12/14 09:00', 15.5, css.muted + ' ' + css.mid), line(x1, 164, x1, 392, '#8aa4ba', 'stroke-dasharray="5 5"'), line(x2, 140, x2, 392, '#8aa4ba', 'stroke-dasharray="5 5"'),
    lane(168, '甲', '', x1, '#8fb7dd'), lane(280, '乙', '', x2, '#e2a868'), t(82, 196, '區間結束＋資料到齊＋算完', 17.5, css.muted), t(82, 308, '再加上圖表已新增下一根', 17.5, css.muted),
    t(30, 448, '兩種紀錄都要保留版本，不能都補成 12/11 13:30。', 19), t(30, 480, source, 14.5, css.muted)]);
  add('higher-frame-clock-vs-next-bar', svg, title, '甲規則在 12/12 05:21 算完後可更新；乙規則還要等 12/14 09:00 圖表新增下一根週線。', '05:21 是本站假設的運算完成時間；13:30 與 09:00 是台股收盤與開盤時間。', {afterSection:7});
}
{ // Second week below the average
  const weeks = [['11-16', '11-20'], ['11-23', '11-27'], ['11-30', '12-04'], ['12-07', '12-11'], ['12-14', '12-18']].map(([from, to]) => span(from, to).at(-1).c);
  need(weeks.join() === '2000,2180,2260,2010,2125', 'weekly closes');
  const avg = (weeks[2] + weeks[3] + weeks[4]) / 3;
  need(avg.toFixed(2) === '2131.67' && (weeks[1] + weeks[2] + weeks[3]) / 3 === 2150 && (2260 + 2010 + 2135) / 3 === 2135, 'weekly average');
  const title = '週五收在哪裡，才決定算不算第二週';
  const svg = chartFigure({title, sub:'台積電 2026-12-11 至 12-18 日線，單位：元', desc:about + '前一週 12/11 收 2,010，低於三週均線 2,150。12/16 盤中最低 1,960，低於前週低點 2,000。12/18 高 2,165、收 2,125，三週均線約 2,131.67。', height:360,
    chart:{bars:span('12-11', '12-18'), low:1930, high:2200, levels:[{p:2135, start:'12-14'}, {p:2000, start:'12-11', tone:'muted'}], tags:[{d:'12-11', at:'h', text:'前週收'}, {d:'12-16', at:'l', text:'1,960', tone:'rust'}, {d:'12-18', at:'h', text:'高 2,165', dy:-2}, {d:'12-18', at:'l', text:'收 2,125', tone:'blue'}]},
    rows:['12/16 最低 1,960：盤中已跌破前週低點 2,000。', '12/17 收盤時：這一週還沒收，先記待確認。', '12/18 收 2,125 ＜ 三週均線 2,131.67：連續第二週成立。', ['若收在 2,135 或更高，連續紀錄就中斷。', css.rust]]});
  add('two-intraday-closes-two-daily-outcomes', svg, title, '台積電 12/16 最低 1,960 已跌破前週低點 2,000；12/18 收 2,125，低於三週均線 2,131.67，連續第二週成立。若收在 2,135 或更高就會中斷。', '橘色虛線 2,135 是週收盤剛好等於三週均線的價位，由本站計算。');
}
{ // Context note, two versions
  const a = day('12-18'), b = day('12-21');
  need(day('12-10').h === 2160 && a.h === 2165 && a.c === 2125 && b.c === 2195, 'context note');
  const title = '12/18 的筆記先寫完，12/21 再追加';
  const svg = frame(640, 760, title, about + '事前上緣 2,160。12/18 最高 2,165、收 2,125；第 1 版寫事實、解讀、行動與改判條件。12/21 收 2,195 後追加第 2 版，第 1 版不改。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-15 至 12-21 日線，單位：元', 18, css.muted),
    panel({y:98, h:300, bars:span('12-15', '12-21'), low:1940, high:2230, left:150, levels:[{p:2160, label:'事前上緣 2,160'}], tags:[{d:'12-18', at:'h', text:'最高 2,165', dy:-2, dx:-22}, {d:'12-18', at:'l', text:'收 2,125'}, {d:'12-21', at:'h', text:'收 2,195', tone:'blue'}],
      draw:({px, at, dx}) => '<rect x="' + (px(at('12-21')) - dx / 2) + '" y="106" width="' + dx + '" height="250" fill="#dbeafa" opacity="0.35"/>'}),
    box(22, 416, 596, 176), t(42, 448, '第 1 版（12/18 收盤後）', 20, css.bold), t(42, 480, '事實：最高 2,165 超過 2,160，收盤 2,125 回到上緣內', 18.5), t(42, 510, '解讀：這次越界沒有維持在區間外，後續待觀察', 18.5), t(42, 540, '行動：等 12/21 收線', 18.5), t(42, 570, '改判條件：12/21 收在 2,160 之上，才改為偏向延續', 18.5, css.rust),
    box(22, 608, 596, 92, '#e8f1fa'), t(42, 640, '第 2 版（12/21 收盤後追加）', 20, css.bold), t(42, 674, '收 2,195，在 2,160 之上：改為偏向延續。第 1 版原文保留', 18.5, css.blue),
    t(30, 738, source, 14.5, css.muted)]);
  add('brooks-context-first-map', svg, title, '事前上緣 2,160。12/18 最高 2,165、收 2,125；第 1 版寫事實、解讀、行動與改判條件。12/21 收 2,195 後，第 2 版依事前條件追加，改為偏向延續，第 1 版不改。', '台積電真實日線，與上方三欄表及「圖例與測驗」共用數字。右側淺色的 12/21 要等收線後才知道，作答前先遮住。');
}
{ // Daily close outside, weekly bar unfinished
  need(day('11-30').c === 2280 && day('12-04').c === 2260, 'nested context');
  const title = '日線已收在外側，週線還沒收完';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-04 日線，單位：元', desc:about + '小區間上緣 2,180，外框上緣 2,350。11/30 日線收 2,280，週線未完成；12/04 收 2,260，週線才完成。', height:370,
    chart:{bars:span('11-25', '12-04'), low:2000, high:2390, left:92, levels:[{p:2350, label:'外 2,350'}, {p:2180, label:'內 2,180', tone:'blue'}], tags:[{d:'11-30', at:'h', text:'收 2,280', tone:'blue', dx:-14}, {d:'12-04', at:'l', text:'週收 2,260', tone:'rust', dx:-12}],
      draw:({py, px, at, dx}) => [line(px(at('11-30')) - dx / 2, py(2375), px(at('12-04')) + dx / 2, py(2375), '#1f5d99', 'stroke-width="4"'), t(px(at('12-02')), py(2375) - 8, '同一根週線', 16, css.blue + ' ' + css.mid)]},
    rows:['11/30 收 2,280：日線在 2,180 外側，距 2,350 還有 70 元。', '11/30 當天：週線欄標「週線未完成」。', '12/04 收 2,260：週線收在 2,180 外側，從這時才可用。', ['把 12/04 的結果填回 11/30，等於多看四根日線。', css.rust]]});
  add('context-event-time-nested-range', svg, title, '台積電 11/30 日線收 2,280，在小區間上緣 2,180 之外；同一根週線到 12/04 收 2,260 才完成。', '日線與週線來自同一段行情，不能當成兩份獨立的確認。');
}
module.exports = {figures:out, gaps, follow};
if (require.main === module) for (const [id, f] of Object.entries(out)) console.log(id, f.width + 'x' + f.height);
