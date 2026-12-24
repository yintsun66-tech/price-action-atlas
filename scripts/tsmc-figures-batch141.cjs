/* Relative volume: the same count against two time slots (assumed), and mean against median for real 2330 days. */
const {data, day, n, t, line, box, css, source, frame, size, round1} = require('./tsmc-chart-kit.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const {bold, mid, muted, blue, rust, end} = css;
const bars = data.bars, at = bars.findIndex(bar => bar.date === '2026-11-27'), wan = bar => bar.shares / 1e4;
const before = bars.slice(at - 5, at), values = before.map(wan), today = wan(bars[at]);
const mean = values.reduce((sum, value) => sum + value, 0) / 5, median = [...values].sort((a, b) => a - b)[2];
need(n(mean) === '6,031' && n(median) === '6,936' && (today / mean).toFixed(2) === '0.70' && (today / median).toFixed(2) === '0.61' && day('11-24').h === day('11-24').l, 'baseline');
const title = '成交量要先說清楚和誰比', bar = (x, base, value, k, fill, w = 62, extra = '') => '<rect x="' + x + '" y="' + round1(base - value * k) + '" width="' + w + '" height="' + round1(value * k) + '" rx="6" fill="' + fill + '"' + extra + '/>';
const slot = (x, name, usual, ratio, ink) => [t(x + 74, 330, name, 19, mid + ' ' + bold), bar(x, 300, usual, 0.0165, '#c9d7e3'), bar(x + 82, 300, 6000, 0.0165, '#1f5d99'),
  t(x + 31, round1(290 - usual * 0.0165), '平常 ' + n(usual), 17.5, mid + ' ' + muted), t(x + 113, round1(290 - 6000 * 0.0165), '今天 6,000', 17.5, mid + ' ' + blue), t(x + 190, 262, ratio + ' 倍', 23, bold + ' ' + ink)];
const base = 650, k = 0.0205, x = i => 48 + i * 84, y = value => round1(base - value * k);
const svg = frame(640, 800, title, '上半部是假設：今天兩個時段都成交 6,000 張，第一個小時平常 8,000 張，是 0.75 倍；第三個小時平常 4,000 張，是 1.50 倍。下半部是台積電：11/27 成交約 4,251 萬股，前五日平均約 6,031 萬股，是 0.70 倍；中位數約 6,936 萬股，是 0.61 倍。', [
  t(30, 48, title, 25, bold), t(30, 80, '同樣的量，基準不同，倍數就不同', 18, muted),
  box(22, 100, 596, 250), slot(44, '開盤後第一個小時', 8000, '0.75', rust), slot(326, '第三個小時', 4000, '1.50', blue),
  box(22, 366, 596, 326), t(40, 398, '台積電成交股數（萬股）', 19, bold),
  before.map((item, i) => [bar(x(i), base, wan(item), k, i === 2 ? '#e0a878' : '#c9d7e3', 60), t(x(i) + 30, 678, item.date.slice(5).replace('-', '/'), 17.5, mid + ' ' + muted), t(x(i) + 30, base - 8, n(wan(item)), 17.5, mid)]),
  bar(x(5) + 8, base, today, k, '#1f5d99', 60), t(x(5) + 38, 678, '11/27', 17.5, mid + ' ' + bold), t(x(5) + 38, base - 8, n(today), 17.5, mid + ' fill="#fff"'),
  line(40, y(mean), 600, y(mean), '#9b4a12', 'stroke-width="2.5" stroke-dasharray="7 5"'), line(40, y(median), 600, y(median), '#1f5d99', 'stroke-width="2.5" stroke-dasharray="7 5"'),
  t(606, round1(y(median) - 8), '中位數 6,936', 17.5, end + ' ' + bold + ' ' + blue), t(606, round1(y(mean) + 22), '平均 6,031', 17.5, end + ' ' + bold + ' ' + rust),
  t(30, 724, '11/27：和平均比 0.70 倍，和中位數比 0.61 倍。', 20.5, bold), t(30, 754, '上半部的張數是假設。11/24 全天鎖在同一價，量很小。', 18.5), t(30, 784, source, 14.5, muted),
].flat(5));
exports.figures = {'relative-volume-same-slot':{svg, ...size(svg), article:'wyckoff-effort', title,
  alt:'上：今天兩個時段都成交 6,000 張，和平常的 8,000 張比是 0.75 倍，和平常的 4,000 張比是 1.50 倍。下：台積電 11/27 約 4,251 萬股，和前五日平均 6,031 萬股比是 0.70 倍，和中位數 6,936 萬股比是 0.61 倍。',
  caption:'上半部的張數是假設；下半部是台積電真實的日成交股數。', afterSection:10}};
