/* Figures for batch 138: a month of public market notes kept as a forecast log, and four TSMC exercises.
   Prices come from dist/reading/tsmc-2330-daily.json. */
const {data, day, span, n, t, line, box, css, source, frame, chartFigure, size, round1} = require('./tsmc-chart-kit.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const out = {};
const add = (id, article, svg, title, alt, caption, afterSection, basis) => { out[id] = {svg, ...size(svg), article, title, alt, caption, afterSection, ...(basis ? {basis} : {})}; };
const {bold, mid, muted, blue, rust} = css;
const bars = data.bars.filter(bar => bar.date <= '2026-12-22');
const head = (title, sub) => [t(30, 48, title, 25, bold), t(30, 80, sub, 18, muted)];
const cell = (x, y, w, h, fill, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';

{ // The log: y = held within five trading days, n = did not, c = conditional, 0 = nothing checkable
  const log = {'9/1':'c', '9/2':'0', '9/3':'n', '9/4':'0', '9/8':'0', '9/9':'0', '9/10':'y', '9/11':'n', '9/14':'c', '9/15':'y', '9/16':'y', '9/17':'0', '9/18':'0', '9/21':'n', '9/22':'n', '9/23':'y', '9/24':'c', '9/25':'0', '9/28':'0', '9/29':'y', '9/30':'c'};
  const days = Object.keys(log), count = kind => days.filter(d => log[d] === kind).length;
  need(days.length === 21 && [count('y'), count('n'), count('c'), count('0')].join() === '5,4,4,8', 'log counts');
  const look = {y:['#1f5d99', '#fff', '符合'], n:['#e0a878', '#3d2208', '沒發生'], c:['#dbe8f4', '#18394f', '附條件'], 0:['#fff', '#4b5d6e', '—']};
  const title = '21 篇盤勢文章，能計分的只有 9 篇';
  const tiles = days.map((d, i) => { const x = 40 + (i % 7) * 81, y = 116 + Math.floor(i / 7) * 88, [fill, ink, word] = look[log[d]]; return [cell(x, y, 74, 78, fill, log[d] === '0' ? '#c3d0da' : ''), t(x + 37, y + 34, d, 19, mid + ' ' + bold + ' fill="' + ink + '"'), t(x + 37, y + 60, word, 17, mid + ' fill="' + ink + '"')]; });
  const svg = frame(640, 580, title, '2026 年 9 月 21 篇 E-mini 盤勢文章。五個交易日內符合 5 篇：9/10、9/15、9/16、9/23、9/29。沒有發生 4 篇：9/3、9/11、9/21、9/22。附條件而條件沒有出現或無法判斷 4 篇：9/1、9/14、9/24、9/30。其餘 8 篇沒有能核對的說法。', [
    head(title, 'Brad Wolff 的 E-mini 盤勢，2026 年 9 月；期限五個交易日'), box(22, 100, 596, 288), tiles,
    t(30, 426, '符合 5 篇，沒有發生 4 篇。', 20.5, bold), t(30, 458, '附條件 4 篇：條件沒有出現，或看不出有沒有出現。', 20), t(30, 490, '8 篇沒有能核對的說法，其中 9/4 沒有寫盤勢。', 20), t(30, 522, '5／9 不是準確率；規則是讀完才寫定的。', 20, rust), t(30, 558, '依公開文章整理，沒有另外查行情', 17, muted)]);
  add('forecast-log-september', 'pa3-podcast-to-hypothesis', svg, title, '21 篇文章的判定：五天內符合 5 篇，沒有發生 4 篇，附條件 4 篇，沒有能核對的說法 8 篇。', '9 月全部納入，沒有挑選；判定規則是讀完才寫定的，只判定一次。這是練習怎麼記預測，不是評比作者。', 5, 'notes');
}
{ // Right idea, position already closed
  need(day('11-18').c === 2175 && day('11-18').l === 2150 && day('11-19').l === 2085 && day('12-01').h === 2335 && Math.min(...span('11-18', '12-01').map(b => b.l)) === 1970 && span('11-19', '12-01').length === 9, 'time');
  const title = '第 1 天停損，第 9 天才到目標';
  const svg = chartFigure({title, sub:'台積電 2026-11-17 至 12-01 日線，單位：元', desc:'11/18 收盤 2,175 買進，停損 2,145，目標 2,335。11/19 最低 2,085 觸發停損。途中最低 1,970。12/01 最高 2,335。', height:350,
    chart:{bars:span('11-17', '12-01'), low:1930, high:2380, left:112, levels:[{p:2335, label:'目標 2,335', tone:'blue'}, {p:2175, label:'買 2,175', tone:'muted'}, {p:2145, label:'停損 2,145', dy:16}], tags:[{d:'11-19', at:'l', text:'停損', tone:'rust', dy:2}, {d:'11-20', at:'l', text:'1,970', dy:2}, {d:'12-01', at:'h', text:'2,335', tone:'blue', dy:-2, dx:-8}]},
    rows:[['11/19 最低 2,085：先碰停損，每股虧 30 元。', rust], '12/01 最高 2,335：目標到了，部位已經不在。', '抱到 12/01 要先承受最低 1,970，每股虧 205 元。', ['例子是看過結果才挑的，只用來說明怎麼記帳。', muted]]});
  add('right-direction-stopped-first', 'pp2-time-exit', svg, title, '台積電 11/18 收 2,175 買進、停損 2,145：11/19 最低 2,085 先觸發；12/01 最高 2,335 才到目標，途中最低 1,970。', '股價是台積電真實日線；進場、停損與目標是假設。', 7);
}
{ // Three wins against seven losses
  const loss = 50, rate = 12.84, lost = 7 * loss, win = lost / 3, cost = 10 * rate, winCost = (lost + cost) / 3;
  need(win.toFixed(1) === '116.7' && (win / loss).toFixed(2) === '2.33' && winCost.toFixed(1) === '159.5' && (winCost / loss).toFixed(2) === '3.19' && (2195 * .00585).toFixed(2) === '12.84', 'break even');
  const title = '十筆贏三筆：平均要賺賠的 2.33 倍', base = 268, k = .82, w = 40, gap = 11;
  const bar = (i, v, fill, text, ink) => { const x = 48 + i * (w + gap), h = round1(Math.abs(v) * k); return ['<rect x="' + x + '" y="' + (v > 0 ? round1(base - h) : base) + '" width="' + w + '" height="' + h + '" rx="5" fill="' + fill + '"/>', text ? t(x + w / 2, v > 0 ? round1(base - h) - 10 : base + h + 24, text, 17.5, mid + ' ' + bold + ' ' + ink) : '']; };
  const svg = frame(640, 560, title, '七筆各賠 50 元，共 350 元。三筆獲利平均要 116.7 元才兩平，是 2.33 倍。每筆再加 12.84 元成本，三筆平均要 159.5 元，是 3.19 倍。', [
    head(title, '七筆各賠 50 元，共 350 元；不計成本'), box(22, 104, 596, 246), line(40, base, 600, base, '#8aa4ba', 'stroke-width="2"'),
    [0, 1, 2].map(i => bar(i, win, '#7fa8cc', '116.7', blue)), [3, 4, 5, 6, 7, 8, 9].map(i => bar(i, -loss, '#e0a878', '50', rust)),
    t(30, 392, '不計成本：350 ÷ 3＝116.7 元，是 50 元的 2.33 倍。', 20.5), t(30, 426, '每筆加 12.84 元成本：', 20.5), t(30, 458, '（350＋128.4）÷ 3＝159.5 元，是 3.19 倍。', 20.5, rust), t(30, 494, '勝率低也能賺錢，但要先算出這個倍數。', 20.5, bold), t(30, 536, '每筆賠 50 元是本站假設；成本用台積電 2,195 元估算', 17, muted)]);
  add('three-wins-break-even', 'pp2-target-trailing', svg, title, '十筆裡三勝七敗，每次賠 50 元：三筆獲利平均要 116.7 元才兩平，加上成本要 159.5 元。', '盈虧金額是本站自編；成本以台積電 2,195 元、來回 0.585% 估算。', 6, 'assumed');
}
{ // Pullback orders: which were filled
  const tr = i => Math.max(bars[i].h - bars[i].l, Math.abs(bars[i].h - bars[i - 1].c), Math.abs(bars[i].l - bars[i - 1].c)), rows = [];
  for (let i = 5; i < bars.length - 1; i++) if (bars[i].c > Math.max(bars[i - 1].h, bars[i - 2].h, bars[i - 3].h)) { const atr = [0, 1, 2, 3, 4].reduce((sum, k) => sum + tr(i - k), 0) / 5, limit = Math.floor((bars[i].c - .35 * atr) / 5) * 5; rows.push({d:bars[i].date.slice(5).replace('-', '/'), c:bars[i].c, limit, next:bars[i + 1], filled:bars[i + 1].l <= limit}); }
  need(rows.map(r => [r.d, r.limit, r.filled ? 1 : 0].join(':')).join() === '11/24:2185:1,11/30:2235:0,12/17:2060:0,12/18:2100:0,12/21:2170:1', 'pullback ' + rows.map(r => [r.d, r.limit, r.filled].join(':')));
  need(rows.filter(r => !r.filled).map(r => r.next.h - r.c).join() === '55,75,75' && rows.filter(r => r.filled).every(r => r.next.h < r.c), 'misses');
  const title = '等回檔買：成交兩筆，漏掉三筆上漲', x = v => round1(446 + v * 1.16);
  const row = (r, i) => { const y = 164 + i * 58, ink = r.filled ? '#c18124' : '#1f5d99'; return [t(40, y + 6, r.d, 20, bold), t(108, y + 6, r.filled ? '成交' : '沒成交', 18.5, r.filled ? rust : blue), line(x(r.next.l - r.c), y, x(r.next.h - r.c), y, ink, 'stroke-width="9" stroke-linecap="round" opacity="0.55"'), line(x(r.limit - r.c), y - 15, x(r.limit - r.c), y + 15, '#18394f', 'stroke-width="4"'), t(606, y + 6, (r.next.h - r.c > 0 ? '＋' : '−') + Math.abs(r.next.h - r.c), 19, css.end + ' ' + bold)]; };
  const low = Math.min(...rows.map(r => r.next.l - r.c)); need(x(low) > 176, 'left edge ' + x(low));
  const svg = frame(640, 560, title, '五次訊號隔天的高低範圍，以訊號日收盤為 0。11/24 掛 2,185 成交、11/30 掛 2,235 沒成交、12/17 掛 2,060 沒成交、12/18 掛 2,100 沒成交、12/21 掛 2,170 成交。沒成交的三次隔天最高比收盤高 55、75、75 元。', [
    head(title, '台積電；橫線是隔天的高低範圍，以訊號日收盤為 0'), box(22, 100, 596, 318), line(x(0), 122, x(0), 408, '#8aa4ba', 'stroke-dasharray="6 5" stroke-width="2"'), t(x(0), 118, '0', 17, mid + ' ' + muted), t(606, 122, '隔天最高', 17, css.end + ' ' + muted), rows.map(row),
    t(30, 454, '黑色短線是限價：收盤減 35% 平均真實波幅。', 19.5), t(30, 486, '沒碰到黑線的三次，隔天最高又高出 55 到 75 元。', 19.5, blue), t(30, 526, source, 17, muted)]);
  add('pullback-orders-missed', 'practice-plan-not-stop-only', svg, title, '台積電五次突破訊號：等回檔的限價單在 11/24、12/21 成交，隔天最高都低於訊號日收盤；11/30、12/17、12/18 沒成交，隔天最高高出 55、75、75 元。', '股價是台積電真實日線；35% 取自文章的例子，五日平均與三日高點是本站設定。', 6);
}
{ // Decision tree with two cases
  need(day('11-30').c === 2280 && day('12-01').c === 2280 && 2280 - 2200 === 80 && day('11-30').l - 5 === 2200 && day('12-21').c === 2195 && day('12-22').c === 2145, 'tree');
  const title = '三個問題，有一個「否」就停';
  const q = (y, no, text) => [cell(40, y, 250, 74, '#fff', '#8aa4ba'), t(58, y + 32, '第 ' + no + ' 題', 17, muted), t(58, y + 60, text, 19, bold)];
  const ans = (x, y, a, b, good) => [cell(x, y, 140, 74, good ? '#dbe8f4' : '#f8ebdd'), t(x + 70, y + 32, a, 18, mid), t(x + 70, y + 60, b, 20, mid + ' ' + bold + ' ' + (good ? blue : rust))];
  const link = y => line(165, y, 165, y + 20, '#4b5d6e', 'stroke-width="3"');
  const svg = frame(640, 560, title, '第一題：收在上緣外嗎。11/30 收 2,280 是，12/21 收 2,195 是。第二題：隔天還在外面嗎。12/01 收 2,280 是，12/22 收 2,145 否。第三題：到停損不超過 80 元嗎。11/30 那次 80 元，是。11/30 列為候選，12/21 在第二題停止。', [
    head(title, '台積電兩次突破，用同一組問題'), t(380, 122, '11/30 突破', 19, mid + ' ' + bold), t(534, 122, '12/21 突破', 19, mid + ' ' + bold),
    q(136, 1, '收在上緣外嗎？'), ans(310, 136, '2,280＞2,180', '是', true), ans(464, 136, '2,195＞2,165', '是', true), link(210),
    q(230, 2, '隔天還在外面嗎？'), ans(310, 230, '收 2,280', '是', true), ans(464, 230, '收 2,145', '否，停', false), link(304),
    q(324, 3, '停損不超過 80 元？'), ans(310, 324, '2,280 − 2,200', '是', true), cell(464, 324, 140, 74, '#eef2f6'), t(534, 368, '不用答', 18, mid + ' ' + muted),
    t(380, 432, '列為候選', 20, mid + ' ' + bold + ' ' + blue), t(534, 432, '結束', 20, mid + ' ' + bold + ' ' + rust), t(30, 478, '列為候選不等於會賺：12/07 收 2,140，跌回上緣內。', 19.5), t(30, 526, source, 17, muted)]);
  add('three-question-decision-tree', 'practice-pattern-laboratory', svg, title, '台積電 11/30 的突破三題都是「是」，列為候選；12/21 的突破在第二題停止，因為 12/22 收 2,145，回到上緣 2,165 以下。', '收盤價是台積電真實日線；三個問題與 80 元上限是本站自訂。', 6);
}
module.exports = {figures:out};
