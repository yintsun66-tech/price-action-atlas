/* Pattern hit rates next to ordinary days, one loss in three contract sizes, and what a slippage assumption hides. */
const {t, line, box, css, frame, size, n, round1, span} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const choose = (total, k) => { let value = 1; for (let i = 1; i <= k; i++) value = value * (total - k + i) / i; return value; };
/** Chance of at least `wins` out of `total` when each one has chance `p`. */
const atLeast = (total, wins, p) => { let sum = 0; for (let k = wins; k <= total; k++) sum += choose(total, k) * p ** k * (1 - p) ** (total - k); return sum; };

/** Close at least 1% above the open, and whether the close three trading days later is higher. */
const bars = span('11-13', '12-22'), three = bars.slice(0, -3).map((bar, i) => ({date:bar.date.slice(5), higher:bars[i + 3].c > bar.c, long:(bar.c - bar.o) / bar.o >= .01}));
const long = three.filter(item => item.long);
if ([three.length, three.filter(item => item.higher).length, long.length, long.filter(item => item.higher).length].join() !== '25,12,4,4' || long.map(item => item.date).join() !== '11-23,11-27,11-30,12-16' || atLeast(19, 13, .57).toFixed(2) !== '0.22') throw new Error('candles');
{
  const rows = [['錘子線（19 次）', 68, 1], ['多頭吞噬（34 次）', 53, 1], ['下跌中的每一天', 57, 0], ['全部交易日', 55, 0]], title = '型態的比例，要和平常的日子比';
  add('pattern-against-ordinary-days', 'brooks-candle-evidence', 9, title, '五個交易日後收得更高的比例。錘子線 19 次，68%；多頭吞噬 34 次，53%；下跌中的每一天，57%；全部交易日，55%。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '五個交易日後，收盤更高的比例', 18, muted), box(22, 100, 596, 322),
    rows.map(([name, share, pattern], i) => { const y = 122 + i * 74; return [t(42, y + 16, name, 19, bold), '<rect x="42" y="' + (y + 26) + '" width="' + round1(share * 6) + '" height="28" rx="7" fill="' + (pattern ? '#e0a878' : '#7fa9cf') + '"/>', t(56 + share * 6, y + 48, share + '%', 21, bold)]; }),
    t(30, 462, '吞噬比平常還低一點。', 20, bold), t(30, 494, '錘子線較高，但只有 19 次，可能是運氣。', 20, rust), t(30, 536, '數字：方格子「淘金脈絡」，11 檔人工智慧股，2025-01-02 到 2026-10-14。', 17, muted),
  ], {basis:'notes', alt:'五個交易日後收得更高的比例：錘子線 19 次 68%，多頭吞噬 34 次 53%，下跌中的每一天 57%，全部交易日 55%。', caption:'本站依淘金脈絡公布的數字整理；沒有計入交易成本。'});
}
const points = 3938, sizes = [['大台', 200], ['小台', 50], ['微台', 10]].map(([name, value]) => [name, value, points * value]);
if (sizes.map(row => row[2]).join() !== '787600,196900,39380') throw new Error('points');
{
  const title = '同樣虧 3,938 點，金額差 20 倍', k = 430 / 787600, limit = 500000;
  add('points-to-money', 'school-market-fit', 6, title, '虧 3,938 點。大台每點 200 元，虧 787,600 元；小台每點 50 元，虧 196,900 元；微台每點 10 元，虧 39,380 元。50 萬元本金只做一口大台，會賠光還不夠。', 520, [
    t(30, 48, title, 25, bold), t(30, 80, '一口契約，一年虧 3,938 點', 18, muted), box(22, 100, 596, 262),
    sizes.map(([name, value, loss], i) => { const y = 124 + i * 76; return [t(42, y + 16, name + '，每點 ' + value + ' 元', 19, bold), '<rect x="42" y="' + (y + 26) + '" width="' + round1(loss * k) + '" height="28" rx="6" fill="' + (loss > limit ? '#e0a878' : '#7fa9cf') + '"/>', t(54 + loss * k, y + 48, n(loss), 20, bold)]; }),
    line(round1(42 + limit * k), 112, round1(42 + limit * k), 350, '#9b4a12', 'stroke-width="2" stroke-dasharray="7 6"'), t(42 + limit * k + 8, 324, '本金 50 萬', 18, rust + ' ' + bold),
    t(30, 402, '文章寫 3938*200=196900，實際是 787,600。', 20, bold), t(30, 434, '196,900 是乘 50 的結果，也就是小台。', 20), t(30, 476, '點數來自 PTT 期權板 kjhkj，2018-11-04；金額由本站計算。', 17, muted), t(30, 500, '本站沒有另外核對期交所資料。', 17, muted),
  ], {basis:'notes', alt:'虧 3,938 點：大台 787,600 元、小台 196,900 元、微台 39,380 元；大台超過 50 萬元本金。', caption:'點數來自 PTT 文章，金額由本站計算。'});
}
const slip = {gain:12, small:4, large:10}; slip.kept = slip.gain - 2 * slip.small; slip.lost = slip.gain - 2 * slip.large;
const ten = [30, 25, 20, 15, 10, -10, -15, -20, -25, -90], sum = list => list.reduce((total, item) => total + item, 0);
if (slip.kept !== 4 || slip.lost !== -8 || sum(ten) !== -60 || sum(ten.filter(item => item !== -90)) !== 30) throw new Error('slippage');
{
  const title = '滑價多幾點，賺的就變成賠的', zero = 250, k = 9.5, bar = (x, value, fill, name, words) => { const h = round1(Math.abs(value) * k), y = value > 0 ? zero - h : zero; return ['<rect x="' + x + '" y="' + y + '" width="104" height="' + h + '" rx="6" fill="' + fill + '"/>', t(x + 52, value > 0 ? y - 10 : y + h + 26, (value > 0 ? '＋' : '−') + Math.abs(value) + ' 點', 21, mid + ' ' + bold), t(x + 52, 394, name, 18.5, mid + ' ' + bold), t(x + 52, 420, words, 17, mid + ' ' + muted)]; };
  add('slippage-assumption', 'pa3-stop-execution', 8, title, '每筆平均賺 12 點，不計滑價。進出場各滑 4 點，剩 ＋4 點；各滑 10 點，變成 −8 點。', 540, [
    t(30, 48, title, 25, bold), t(30, 80, '同一套策略，平均每筆的結果', 18, muted), box(22, 100, 596, 340), line(44, zero, 596, zero, '#8aa4ba', 'stroke-width="2"'),
    bar(74, slip.gain, '#c3d3e2', '不計滑價', '回測常見的寫法'), bar(268, slip.kept, '#7fa9cf', '各滑 4 點', '進出共 8 點'), bar(462, slip.lost, '#e0a878', '各滑 10 點', '進出共 20 點'),
    t(30, 482, '大台每點 200 元：從賺 800 元變成賠 1,600 元。', 20, bold), t(30, 520, '12 點、4 點與 10 點都是假設，用來說明影響。', 17, muted),
  ], {basis:'assumed', alt:'平均每筆：不計滑價 ＋12 點，進出場各滑 4 點剩 ＋4 點，各滑 10 點變成 −8 點。', caption:'點數都是假設。'});
}
exports.atLeast = atLeast; exports.three = three; exports.sizes = sizes; exports.slip = slip; exports.ten = ten; exports.figures = figures;
