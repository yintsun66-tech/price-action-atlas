/* Figures for batch 142: a borrowed gap threshold, keyword counts from file names, and a log with two columns. Prices are the 2330 daily bars. */
const {data, span, n, t, line, box, css, source, frame, size, round1, chartFigure} = require('./tsmc-chart-kit.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const {bold, mid, muted, blue, rust, end} = css;
const bars = data.bars.filter(bar => bar.date <= '2026-12-22'), range = bar => bar.h - bar.l, out = {};
const add = (id, article, afterSection, svg, title, alt, caption) => { out[id] = {svg, ...size(svg), article, title, alt, caption, afterSection}; };
const head = (title, sub) => [t(30, 48, title, 25, bold), t(30, 80, sub, 18, muted)];

{ // Gap against 10% of the average daily range of the 21 days before
  const days = bars.slice(21).map((bar, i) => { const at = i + 21, average = bars.slice(at - 21, at).reduce((sum, item) => sum + range(item), 0) / 21; return {d:bar.date.slice(5).replace('-', '/'), gap:bar.o - bars[at - 1].c, average, limit:average / 10}; });
  need(days.length === 7 && days.every(item => Math.abs(item.gap) > item.limit) && days.at(-1).average.toFixed(2) === '58.81' && days.filter(item => Math.abs(item.gap) / item.average < .6).length === 4, 'gaps');
  const title = '搬來的門檻，七天都不是小缺口', base = 384, k = 3.7, x = i => 62 + i * 78;
  const svg = frame(640, 560, title, '台積電 12/14 到 12/22 七天，開盤缺口是 35、50、20、60、65、35、30 元。小缺口的門檻是近 21 天平均每日波動的 10%，約 5.9 到 7.1 元，也就是一檔多一點。七天都超過門檻。', [
    head(title, '台積電開盤和前一天收盤的差距，單位：元'), box(22, 100, 596, 326),
    days.map((item, i) => { const h = round1(Math.abs(item.gap) * k), y = round1(base - h); return ['<rect x="' + x(i) + '" y="' + y + '" width="52" height="' + h + '" rx="6" fill="' + (item.gap > 0 ? '#7fa9cf' : '#e0a878') + '"/>', t(x(i) + 26, y - 9, (item.gap > 0 ? '＋' : '−') + Math.abs(item.gap), 18, mid + ' ' + bold), t(x(i) + 26, 412, item.d, 17, mid + ' ' + muted)]; }),
    line(44, round1(base - 6.5 * k), 600, round1(base - 6.5 * k), '#9b4a12', 'stroke-width="2.5" stroke-dasharray="7 5"'), line(44, base, 600, base, '#8aa4ba', 'stroke-width="2"'),
    t(30, 462, '虛線：小缺口的門檻，約 5.9 到 7.1 元。', 20, rust + ' ' + bold), t(30, 494, '台積電每檔 5 元，所以差兩檔就超過了。', 20), t(30, 536, source, 14.5, muted),
  ]);
  add('small-gap-threshold-transfer', 'practice-tick-time-transfer', 7, svg, title, '台積電 12/14 到 12/22 七天的開盤缺口是 20 到 65 元，小缺口門檻約 5.9 到 7.1 元，七天都超過。', '股價是台積電真實日線；門檻的算法取自 Ali Moin-Afshari 的圖庫說明，用在台積電是本站試算。');
}
{ // Counts by opening gap and closing third
  const rows = ['上跳', '平開', '下跳'], cols = ['收高', '收中', '收低', '單價'], count = {};
  const named = bars.slice(1).map((bar, i) => { const gap = bar.o - bars[i].c, r = range(bar), c = (bar.c - bar.l) * 3; return [gap > 0 ? '上跳' : gap < 0 ? '下跳' : '平開', !r ? '單價' : c >= 2 * r ? '收高' : c <= r ? '收低' : '收中', bar.date]; });
  for (const [a, b] of named) count[a + b] = (count[a + b] || 0) + 1;
  const total = key => named.filter(item => item.includes(key)).length;
  need(named.length === 27 && total('下跳') === 15 && count['下跳收低'] === 9 && total('收低') === 12 && named.find(item => item[2] === '2026-12-16').slice(0, 2).join() === '下跳,收高' && named.find(item => item[2] === '2026-12-18')[1] === '收低', 'names');
  const title = '搜尋檔名：下跳 15 天，9 天收低', x = i => 214 + i * 104, y = i => 190 + i * 74;
  const svg = frame(640, 620, title, '台積電 11/16 到 12/22 共 27 天。下跳 15 天：收高 4、收中 2、收低 9。上跳 10 天：收高 3、收中 3、收低 3、單價 1。平開 2 天：收高 1、收中 1。全部收低 12 天。', [
    head(title, '台積電 11/16 到 12/22，27 天'), box(22, 100, 596, 366), cols.map((c, i) => t(x(i), 144, c, 19, mid + ' ' + bold)), t(136, 144, '天數', 18, mid + ' ' + muted),
    rows.map((r, j) => [t(44, y(j) + 7, r, 20, bold), t(136, y(j) + 7, total(r) + ' 天', 18, mid + ' ' + muted), cols.map((c, i) => { const v = count[r + c] || 0, hit = r === '下跳' && c === '收低'; return ['<rect x="' + (x(i) - 44) + '" y="' + (y(j) - 28) + '" width="88" height="56" rx="10" fill="' + (hit ? '#e0a878' : v ? '#dbe8f3' : '#f3f6f9') + '"/>', t(x(i), y(j) + 7, String(v), 21, mid + (hit ? ' ' + bold : ''))]; })]),
    line(44, 390, 600, 390, '#c3d0da', 'stroke-width="2"'), t(44, 430, '全部', 20, bold), t(136, 430, '27 天', 18, mid + ' ' + muted), cols.map((c, i) => t(x(i), 430, String(total(c)), 21, mid)),
    t(30, 504, '下跳日收低：9 ÷ 15＝60%。', 20, rust + ' ' + bold), t(30, 536, '全部日子收低：12 ÷ 27＝44%。', 20), t(30, 568, '收高、收低要到收盤才知道，不是開盤的訊號。', 20), t(30, 602, source, 14.5, muted),
  ]);
  add('filename-keyword-count', 'practice-pattern-laboratory', 7, svg, title, '27 天分成上跳、平開、下跳和收高、收中、收低。下跳 15 天裡 9 天收低，占 60%；全部 27 天裡 12 天收低，占 44%。', '股價是台積電真實日線；命名規則是本站依 Ali Moin-Afshari 的做法簡化。');
}
{ // Pattern stays, bias changes
  const get = date => bars.find(bar => bar.date === '2026-' + date);
  need(get('12-15').c === 2000 && get('12-16').l === 1960 && get('12-16').c === 2020 && get('12-17').c === 2090 && bars.filter(bar => bar.date >= '2026-12-14').every(bar => bar.c > 1970 && bar.c < 2350), 'view');
  const title = '盤型沒有變，偏向改了兩次';
  const svg = chartFigure({title, sub:'台積電 2026-12-11 至 12-22 日線，單位：元', desc:'盤型一直是 1,970 到 2,350 的區間，因為沒有一天收盤跌破 1,970。12/15 收 2,000，偏下。12/16 最低 1,960、收 2,020，偏向改成不明。12/17 收 2,090，改成偏上。', height:330,
    chart:{bars:span('12-11', '12-22'), low:1930, high:2230, left:80, levels:[{p:1970, label:'1,970'}], tags:[{d:'12-15', at:'h', text:'偏下', tone:'rust', size:18, dy:-4}, {d:'12-16', at:'h', text:'不明', size:18, dy:-4}, {d:'12-17', at:'h', text:'偏上', tone:'blue', size:18, dy:-4}]},
    rows:[['盤型：還在 1,970 到 2,350 的區間，沒有改。', bold], '12/16 盤中跌到 1,960，收盤 2,020，沒有跌破。', '偏向：偏下 → 不明 → 偏上，每次都記下證據。']});
  add('pattern-and-bias-two-columns', 'practice-context-hypothesis', 5, svg, title, '台積電 12/11 到 12/22：收盤都在 1,970 之上，盤型維持區間。偏向在 12/15 是偏下，12/16 改成不明，12/17 改成偏上。', '股價是台積電真實日線；盤型與偏向的寫法是本站的練習。');
}
module.exports = {figures:out};
