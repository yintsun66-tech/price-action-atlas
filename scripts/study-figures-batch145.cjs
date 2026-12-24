/* How often a method with no edge still shows a profit. Exact binomial sums; every input is an assumption. */
const {t, line, box, css, frame, size, round1} = require('./tsmc-chart-kit.cjs');
const {bold, mid, muted, rust} = css;
const choose = (n, k) => { let value = 1; for (let i = 1; i <= k; i++) value = value * (n - k + i) / i; return value; };
/** Chance that wins − losses − cost is above zero after n trades of ±1R at even odds. */
function profitable(n, cost = .1) {
  let sum = 0;
  for (let wins = 0; wins <= n; wins++) if (2 * wins - n - cost * n > 1e-9) sum += choose(n, wins) * .5 ** n;
  return sum;
}
const counts = [10, 20, 50, 100, 200], values = counts.map(n => profitable(n)), shown = values.map(value => Math.round(value * 100));
if (shown.join() !== '38,25,24,14,7' || Math.round((1 - (1 - values[1]) ** 4) * 100) !== 69) throw new Error('luck ' + shown);
const title = '長期會虧的做法，短期也可能賺錢', base = 372, k = 5.6, x = i => 66 + i * 108;
const svg = frame(640, 590, title, '假設賺賠機會各半、每次 1R、每筆成本 0.1R，長期平均每筆虧 0.1R。做完 10 筆，帳面賺錢的機會約 38%；20 筆約 25%；50 筆約 24%；100 筆約 14%；200 筆約 7%。', [
  t(30, 48, title, 25, bold), t(30, 80, '長期平均每筆虧 0.1R 的做法，帳面賺錢的機會', 18, muted), box(22, 100, 596, 330),
  shown.map((value, i) => { const h = round1(value * k), y = round1(base - h); return ['<rect x="' + x(i) + '" y="' + y + '" width="68" height="' + h + '" rx="7" fill="' + (i < 2 ? '#e0a878' : '#7fa9cf') + '"/>', t(x(i) + 34, y - 10, value + '%', 21, mid + ' ' + bold), t(x(i) + 34, 402, counts[i] + ' 筆', 18, mid + ' ' + muted)]; }),
  line(44, base, 600, base, '#8aa4ba', 'stroke-width="2"'),
  t(30, 468, '沒有優勢，做 20 筆仍有四分之一的機會賺錢。', 20, rust + ' ' + bold), t(30, 500, '筆數越多，運氣的影響越小。', 20), t(30, 546, '假設：賺賠各半，每次 1R，每筆成本 0.1R。不是任何市場的統計。', 17, muted),
].flat(5));
exports.profitable = profitable;
exports.figures = {'sim-profit-by-luck':{svg, ...size(svg), article:'pa3-winrate-uncertainty', title, basis:'assumed',
  alt:'賺賠各半、每筆成本 0.1R 的做法，做完 10、20、50、100、200 筆，帳面賺錢的機會約為 38%、25%、24%、14%、7%。',
  caption:'本站用假設的勝率與成本試算；不是論壇或任何市場的統計。', afterSection:8}};
