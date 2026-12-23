/* Figures for the control-group and research sections of batch 137. Prices come from dist/reading/tsmc-2330-daily.json. */
const {data, day, span, n, t, line, box, css, source, frame, panel, chartFigure, size, round1} = require('./tsmc-chart-kit.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const out = {};
const add = (id, article, svg, title, alt, caption, afterSection, basis) => { out[id] = {svg, ...size(svg), article, title, alt, caption, afterSection, ...(basis ? {basis} : {})}; };
const {bold, mid, muted, blue, rust} = css;
const bars = data.bars.filter(bar => bar.date <= '2026-12-22');
const head = (title, sub) => [t(30, 48, title, 25, bold), t(30, 80, sub, 18, muted)];
const dot = (x, y, r, fill, stroke) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';

{ // One dot is a thousand people
  const title = '一年 45 萬人當沖，穩定賺錢的不到 1%', tone = i => i < 4 ? '#9b4a12' : i < 90 ? '#7fa8cc' : '#dde5ec';
  const dots = Array.from({length:450}, (_, i) => dot(round1(46 + (i % 30) * 18.9), 128 + Math.floor(i / 30) * 18.6, 6.6, tone(i)));
  need(90 / 450 === .2 && 4 / 450 < .01, 'share');
  const svg = frame(640, 620, title, '每一點代表 1,000 人，共 450 點。當年扣掉成本後賺錢的約兩成，是 90 點；依前一年表現排名、隔年仍穩定賺錢的最多約 4,000 人，是 4 點。', [
    head(title, '臺灣證券交易所 1992–2006 年；每一點是 1,000 人'), box(22, 100, 596, 308), dots,
    dot(42, 440, 8, '#9b4a12'), t(62, 447, '隔年仍穩定賺錢：約 1,000 到 4,000 人', 20, rust + ' ' + bold), dot(42, 474, 8, '#7fa8cc'), t(62, 481, '當年扣成本後賺錢：約兩成，內含運氣', 20), dot(42, 508, 8, '#dde5ec', '#8aa4ba'), t(62, 515, '其餘約八成，當年扣成本後沒有賺', 20),
    t(30, 562, '賺一年和年年賺，是兩個問題。', 20.5, bold), t(30, 598, '研究：Barber、Lee、Liu、Odean，2014 年', 17, muted)]);
  add('daytrader-one-year-vs-persistent', 'brooks-scalp-math', svg, title, '450 個點代表平均一年 45 萬名當沖者。約 90 點在當年扣成本後賺錢；依前一年排名、隔年仍穩定賺錢的最多 4 點。', '依論文數字繪製，不是台積電的資料。4 點對應論文估計的上限 4,000 人。', 7, 'notes');
}
{ // Gap against a mirror level at the same distance
  const rows = [];
  for (let i = 2; i < bars.length; i++) {
    const a = bars[i - 2], c = bars[i], dir = a.h < c.l ? 1 : a.l > c.h ? -1 : 0; if (!dir) continue;
    const near = dir > 0 ? c.l : c.h, far = dir > 0 ? a.h : a.l, after = k => bars.slice(i + 1, i + 1 + k);
    const hit = (price, down, k) => after(k).some(bar => down ? bar.l <= price : bar.h >= price);
    const mirror = price => 2 * c.c - price;
    rows.push({date:c.date.slice(5), left:bars.length - 1 - i, near:k => hit(near, dir > 0, k), far:k => hit(far, dir > 0, k), mNear:k => hit(mirror(near), dir < 0, k), mFar:k => hit(mirror(far), dir < 0, k)});
  }
  const count = (key, k) => rows.filter(row => row.left >= k && row[key](k)).length, seen = k => rows.filter(row => row.left >= k).length;
  need(rows.length === 17 && seen(3) === 15 && [count('near', 3), count('mNear', 3), count('far', 3), count('mFar', 3)].join() === '10,8,6,6', 'three-bar window');
  need(seen(5) === 13 && count('far', 5) === 10 && count('mFar', 5) === 6, 'five-bar window');
  const title = '到遠端的有 6 個，對照價位也是 6 個';
  const row = (y, name, hits, tone) => [t(42, y + 7, name, 19), Array.from({length:15}, (_, i) => dot(round1(196 + i * 24.5), y, 9, i < hits ? tone : '#fff', i < hits ? tone : '#a9bccb')), t(602, y + 7, hits, 21, bold + ' ' + css.end)];
  const svg = frame(640, 560, title, '台積電 15 個看滿三根的缺口。碰到近端 10 個，對照價位 8 個；走到遠端 6 個，對照價位 6 個。對照價位是從第三棒收盤往反方向取相同距離。期限改成五根時，看滿的 13 個裡，缺口到遠端 10 個，對照 6 個。', [
    head(title, '台積電 15 個三棒缺口，看後面三根日線'), box(22, 100, 596, 136), t(42, 134, '碰到近端', 20, bold), row(168, '缺口', 10, '#1f5d99'), row(206, '對照價位', 8, '#c18124'),
    box(22, 250, 596, 136), t(42, 284, '走到遠端（完整回補）', 20, bold), row(318, '缺口', 6, '#1f5d99'), row(356, '對照價位', 6, '#c18124'),
    t(30, 424, '對照：從第三棒收盤往反方向，取相同距離。', 19.5), t(30, 456, '期限改成五根，看滿的 13 個是 10 比 6。', 19.5, rust), t(30, 488, '樣本太小，兩種期限都要寫出來。', 19.5), t(30, 536, source, 17, muted)]);
  add('fvg-against-mirror-level', 'ict-event-rates', svg, title, '15 個缺口在三根內碰到近端 10 個、走到遠端 6 個；反方向同距離的對照價位是 8 個與 6 個。期限改成五根，13 個裡是 10 比 6。', '股價是台積電真實日線；對照價位的取法是本站自訂，和 Forex Tester 的做法不同。', 6);
}
{ // Two platforms, one bar
  const b = day('11-25'); need(b.o === 2150 && b.h === 2170 && b.l === 2020 && b.c === 2150, '11/25');
  need(b.h - b.c < b.c - b.l && b.h - b.o < b.o - b.l, 'rules differ');
  const title = '同一根日線，兩個平台假設的順序相反', y = p => round1(150 + (2180 - p) * .92);
  const part = (x, name, path, first, tone, note) => { const xs = [x + 96, x + 146, x + 206, x + 256]; return ['<rect x="' + x + '" y="100" width="292" height="258" rx="14" fill="#fff"/>', t(x + 18, 132, name, 20, bold), [[2165, '目標 2,165', blue], [2100, '停損 2,100', rust]].map(([p, label, ink]) => [line(x + 88, y(p), x + 276, y(p), ink === blue ? '#1f5d99' : '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(x + 12, y(p) + (p === 2165 ? 18 : 6), label.split(' ')[1], 17, ink)]), '<polyline points="' + path.map((p, i) => xs[i] + ',' + y(p)).join(' ') + '" fill="none" stroke="#18394f" stroke-width="4"/>', path.map((p, i) => dot(xs[i], y(p), 6, '#18394f')), t(x + 18, 340, first, 19.5, bold + ' ' + tone), t(x + 18, 390, note, 18)]; };
  const svg = frame(640, 540, title, '台積電 11/25 開 2,150、高 2,170、低 2,020、收 2,150。Sierra Chart 看收盤：收盤離高點近，先走低點，停損 2,100 先到。TradingView 看開盤：開盤離高點近，先走高點，目標 2,165 先到。', [
    head(title, '台積電 11/25：開 2,150、高 2,170、低 2,020、收 2,150'), part(22, 'Sierra Chart', [2150, 2020, 2170, 2150], '先碰停損', rust, '收盤離高點近，先走低點'), part(326, 'TradingView', [2150, 2170, 2020, 2150], '先碰目標', blue, '開盤離高點近，先走高點'),
    t(30, 436, '兩條都是平台的假設，不是當天真正走過的路。', 20), t(30, 468, '28 天裡，兩種假設有 6 天相反。', 20, rust), t(30, 516, source, 17, muted)]);
  add('intrabar-two-platform-rules', 'pp2-intrabar-path', svg, title, '台積電 11/25 的日線，Sierra Chart 的棒內假設先走到低點 2,020，停損先到；TradingView 的假設先走到高點 2,170，目標先到。', '開高低收是台積電真實日線；停損 2,100、目標 2,165 是題目假設。兩個平台的規則依各自文件。', 7);
}
{ // Second leg into the top third
  const list = span('11-16', '12-08'), top = 2350, low = 1970, third = (top - low) / 3;
  need(day('11-16').h === top && day('11-20').l === low && day('11-30').c === 2280 && 2280 > top - third && day('12-02').h === top && day('12-07').c === 2140, 'thirds');
  const title = '第二段漲進上方三分之一，前面只剩 70 元';
  const svg = chartFigure({title, sub:'台積電 2026-11-16 至 12-08 日線，單位：元', desc:'區間 1,970 至 2,350，上方三分之一從約 2,223 起。11/24 是第一段，11/25 回落到 2,020，11/30 是第二段，收 2,280。12/02 最高 2,350，12/07 收 2,140。', height:350,
    chart:{bars:list, low:1930, high:2400, left:80, zones:[{from:top - third, to:top, fill:'#f8ebdd'}, {from:low, to:low + third, fill:'#e6eef5'}], levels:[{p:top}, {p:low}], tags:[{d:'11-24', at:'h', text:'第一段', dy:-2}, {d:'11-30', at:'h', text:'第二段', tone:'rust', dx:-18, dy:-2}, {d:'12-07', at:'l', text:'2,140', dx:-14, dy:2}]},
    rows:['淺橘色是區間上方三分之一，從約 2,223 起。', ['11/30 收 2,280 買進：到上緣 70 元，到停損 2,200 是 80 元。', rust], '12/02 最高正好 2,350，12/07 收 2,140。', ['這段後續是事後才知道，不能拿來證明一定會回落。', muted]]});
  add('second-leg-into-top-third', 'bp2-range-location', svg, title, '台積電在 1,970 至 2,350 的區間裡，11/30 第二段上漲收 2,280，已在上方三分之一；12/02 最高 2,350，12/07 收 2,140。', '台積電真實日線；三分之一的分法取自 Brooks 論壇會員的說明，不是官方定義。', 10);
}
{ // Leave early or not
  need(day('12-04').c === 2260 && day('12-01').l === 2270 && day('12-07').o === 2215 && day('12-07').l === 2140 && day('11-26').c === 2145 && day('11-25').l === 2020 && day('11-30').c === 2280, 'exits');
  const title = '條件不成立才提早走，不是看到黑棒就走';
  const svg = frame(640, 580, title, '甲：12/01 收 2,280 買進，條件是每天收盤守住 2,270，停損 2,200。12/04 收 2,260，條件不成立，隔天開盤 2,215 出場，虧 65 元；等停損則虧 80 元。乙：11/25 收 2,150 買進，條件是收盤守住 2,020。11/26 收 2,145 是黑棒，但條件還在；11/30 收 2,280。', [
    head(title, '台積電真實日線；進場與條件是題目假設'), t(38, 124, '甲｜條件不成立', 20, bold), t(342, 124, '乙｜條件還在', 20, bold),
    panel({x:22, y:136, w:292, h:236, bars:span('12-01', '12-07'), low:2110, high:2370, left:66, right:12, every:2, levels:[{p:2270, tone:'blue'}, {p:2200}], tags:[{d:'12-04', at:'h', text:'收 2,260', tone:'rust', dx:4, dy:-2}]}),
    panel({x:326, y:136, w:292, h:236, bars:span('11-25', '11-30'), low:1990, high:2320, left:66, right:12, every:1, levels:[{p:2020, tone:'blue'}, {p:2015, label:''}], tags:[{d:'11-26', at:'l', text:'收 2,145', dy:2}, {d:'11-30', at:'h', text:'收 2,280', tone:'blue', dy:-2, dx:-8}]}),
    t(30, 410, '甲：12/04 收在 2,270 之下，隔天開盤 2,215 出場。', 19.5), t(30, 440, '每股虧 65 元；等停損 2,200 是 80 元。', 19.5, rust), t(30, 476, '乙：11/26 只小跌 5 元，收盤仍在 2,020 之上。', 19.5), t(30, 506, '因為黑棒就走，會錯過後面的 2,280。', 19.5, blue), t(30, 554, source, 17, muted)]);
  add('exit-before-stop-two-cases', 'pp2-structural-stop', svg, title, '甲：12/04 收 2,260 跌破事前寫的 2,270，隔天開盤 2,215 出場虧 65 元，等停損 2,200 虧 80 元。乙：11/26 收 2,145 是小黑棒，條件沒有失效，11/30 收 2,280。', '台積電真實日線。兩個例子都是看過結果才挑的，用來說明判斷方法，不是績效。', 8);
}
{ // Shuffled order, exact distribution
  const change = bars.slice(1).map((bar, i) => bar.c - bars[i].c), N = change.length, U = change.filter(v => v > 0).length;
  const pairs = change.slice(1).filter((v, i) => change[i] > 0 && v > 0).length, after = change.slice(0, -1).filter(v => v > 0).length;
  const C = (a, b) => { if (b < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };
  const p = k => C(U - 1, U - k - 1) * C(N - U + 1, U - k) / C(N, U), all = Array.from({length:U}, (_, k) => p(k));
  need(N === 27 && U === 12 && after === 12 && pairs === 6 && Math.abs(all.reduce((a, b) => a + b) - 1) < 1e-9, 'shuffle');
  const tail = all.slice(6).reduce((a, b) => a + b), mean = all.reduce((sum, v, k) => sum + v * k, 0); need((tail * 100).toFixed(1) === '31.5' && mean.toFixed(1) === '4.9', 'tail');
  const title = '把 27 天的漲跌打亂，也常常有 6 次', x = k => 74 + (k - 1) * 62, base = 356, h = k => round1(all[k] * 720);
  const svg = frame(640, 560, title, '台積電 27 個日漲跌裡有 12 天上漲。實際順序中，上漲後隔天又上漲有 6 次。把順序隨機打亂，平均是 4.9 次，出現 6 次以上的機率約 31.5%。', [
    head(title, '台積電 11/16 至 12/22：漲完隔天又漲的次數'), box(22, 100, 596, 296), line(44, base, 600, base, '#8aa4ba', 'stroke-width="2"'),
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => ['<rect x="' + (x(k) - 22) + '" y="' + round1(base - h(k)) + '" width="44" height="' + h(k) + '" rx="4" fill="' + (k >= 6 ? '#e0a878' : '#c9dbe9') + '"/>', t(x(k), round1(base - h(k)) - 8, (all[k] * 100).toFixed(all[k] < .01 ? 1 : 0) + '%', 17, mid), t(x(k), 384, k, 19, mid + (k === 6 ? ' ' + bold : ''))]),
    t(30, 434, '實際是 6 次。橘色是 6 次以上，合計約 31.5%。', 20.5, rust), t(30, 468, '順序全部打亂，平均也有 4.9 次。', 20.5), t(30, 500, '所以 6 次還不能說明漲勢會延續。', 20.5, bold), t(30, 540, source, 17, muted)]);
  add('shuffle-up-after-up', 'pa3-research-register', svg, title, '橫軸是上漲隔天又上漲的次數，柱高是隨機打亂順序時的機率。實際 6 次；打亂後平均 4.9 次，6 次以上約 31.5%。', '漲跌取自台積電真實日線，機率由本站用排列組合算出，沒有用模擬。', 6);
}
{ // Engulfing bars in 28 days
  const body = bar => [Math.min(bar.o, bar.c), Math.max(bar.o, bar.c)], found = [];
  for (let i = 1; i < bars.length - 1; i++) { const a = bars[i - 1], b = bars[i], up = a.c < a.o && b.c > b.o, down = a.c > a.o && b.c < b.o; if ((up || down) && body(b)[0] <= body(a)[0] && body(b)[1] >= body(a)[1]) found.push([b.date.slice(5), up ? 1 : -1, bars[i + 1].c - b.c]); }
  need(JSON.stringify(found) === JSON.stringify([['11-27', 1, 100], ['12-04', -1, -120], ['12-10', -1, -100]]), 'engulfing ' + JSON.stringify(found));
  const title = '28 天只有三次吞噬，三次都對也不夠';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-11 日線，單位：元', desc:'11/27 多方吞噬，隔天收盤多 100 元；12/04 空方吞噬，隔天少 120 元；12/10 空方吞噬，隔天少 100 元。', height:340,
    chart:{bars:span('11-25', '12-11'), low:1960, high:2400, left:40, every:2, tags:[{d:'11-27', at:'l', text:'11/27', tone:'blue', dy:4}, {d:'12-04', at:'l', text:'12/04', tone:'rust', dy:4}, {d:'12-10', at:'h', text:'12/10', tone:'rust', dy:-2}]},
    rows:[['11/27 多方吞噬：隔天收盤多 100 元。', blue], ['12/04、12/10 空方吞噬：隔天少 120 元、100 元。', rust], '三次的方向都對，但只有三次，而且在同一段行情裡。']});
  add('engulfing-three-in-28-days', 'brooks-candle-evidence', svg, title, '台積電 28 根日線裡有三次實體吞噬：11/27 多方，隔天多 100 元；12/04 與 12/10 空方，隔天少 120 元與 100 元。', '台積電真實日線。吞噬的定義是本站為這一題訂的：後一根實體包住前一根實體，顏色相反。', 8);
}
module.exports = {figures:out};
