/* One day of NQ on an unadjusted and a back-adjusted continuous chart. The four prices were posted on a public support board. */
const {t, line, box, css, frame, size} = require('./tsmc-chart-kit.cjs');
const {bold, muted, blue, rust} = css;
const real = [2220, 2250.5], adjusted = [4452.75, 4483.25], points = ([open, close]) => close - open, percent = pair => (points(pair) / pair[0] * 100).toFixed(2) + '%';
if (points(real) !== 30.5 || points(adjusted) !== 30.5 || percent(real) !== '1.37%' || percent(adjusted) !== '0.68%' || adjusted[0] - real[0] !== 2232.75) throw new Error('NQ');
const title = '同一天漲 30.50 點，漲跌幅差一倍', show = value => value.toLocaleString('en-US', {minimumFractionDigits:2});
const card = (x, name, pair, ink) => [box(x, 100, 290, 272), t(x + 18, 138, name, 20, bold), line(x + 18, 154, x + 272, 154, '#c3d0da', 'stroke-width="2"'),
  t(x + 18, 188, '開盤 ' + show(pair[0]), 19.5), t(x + 18, 220, '收盤 ' + show(pair[1]), 19.5), t(x + 18, 262, '漲 ' + show(points(pair)) + ' 點', 20, bold), t(x + 18, 318, '約 ' + percent(pair), 33, bold + ' ' + ink), t(x + 18, 350, show(points(pair)) + ' ÷ ' + show(pair[0]), 17, muted)];
const svg = frame(640, 540, title, 'Nasdaq 100 期貨 2011-01-03。沒有調整的圖由 2,220.00 到 2,250.50，漲 30.50 點，約 1.37%。向後調整的圖由 4,452.75 到 4,483.25，也漲 30.50 點，約 0.68%。', [
  t(30, 48, title, 25, bold), t(30, 80, 'Nasdaq 100 期貨（NQ），2011-01-03', 18, muted),
  card(22, '沒有調整的圖', real, blue), card(328, '向後調整的圖', adjusted, rust),
  t(30, 412, '調整後的圖可以比點數。', 20, bold), t(30, 444, '漲跌幅要除以當時真正的價格。', 20), t(30, 496, '價格是使用者在 Sierra Chart 支援板貼出的，本站沒有另外核對。', 17, muted),
].flat(5));
exports.figures = {'back-adjusted-percent':{svg, ...size(svg), article:'pa3-session-contract', title, basis:'notes',
  alt:'NQ 2011-01-03。沒有調整：2,220.00 到 2,250.50，漲 30.50 點，約 1.37%。向後調整：4,452.75 到 4,483.25，漲 30.50 點，約 0.68%。',
  caption:'價格取自 Sierra Chart 支援板的討論，漲跌幅由本站計算；不是台積電或微台的資料。', afterSection:9}};
