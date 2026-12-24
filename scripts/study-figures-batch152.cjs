/* Two published baselines: hit rates against 50% and against matched levels, and how far outside a range price closed. */
const {t, line, box, css, frame, size, n, round1, day, span} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, basis:'notes', ...extra}; };
const signed = (value, digits) => (value < 0 ? '−' : '＋') + Math.abs(value).toFixed(digits);

/** Hit rate, and its published difference from matched levels in percentage points. */
const rows = [['假資料，做多', 59.6, -.59], ['假資料，做空', 38.8, -.16], ['訂單區塊，2 倍 ATR', 46.7, -.6]];
{
  const title = '和 50% 比，會看到不存在的優勢', x = [42, 316, 452, 598];
  add('baseline-not-half', 'ict-event-rates', 7, title, '三列。假資料做多命中 59.6%，比 50% 高 9.6 個百分點，比對照價位低 0.59。假資料做空 38.8%，比 50% 低 11.2，比對照低 0.16。訂單區塊 46.7%，比 50% 低 3.3，比對照低 0.6。', 500, [
    t(30, 48, title, 25, bold), t(30, 80, '命中率，以及和兩種基準的差（百分點）', 18, muted), box(22, 100, 596, 262),
    ['', '命中率', '和 50% 比', '和對照比'].map((words, i) => t(x[i], 136, words, 18, (i ? end + ' ' : '') + muted)), line(42, 152, 598, 152, '#c3d0da', 'stroke-width="2"'),
    rows.map(([name, rate, gap], i) => { const y = 200 + i * 62; return [t(x[0], y, name, 19.5, bold), t(x[1], y, rate.toFixed(1) + '%', 20, end), t(x[2], y, signed(rate - 50, 1), 20, end + ' ' + bold + ' ' + rust), t(x[3], y, signed(gap, gap === -.6 ? 1 : 2), 20, end + ' ' + bold + ' ' + blue)]; }),
    t(30, 402, '假資料裡沒有任何訊號，只有價格慢慢往上。', 20), t(30, 434, '和對照價位比，差距都接近 0。', 20, bold), t(30, 476, '數字：TradingView 使用者 algolego，2026-08-17。本站沒有另外執行。', 17, muted),
  ], {alt:'假資料做多 59.6%、做空 38.8%，和 50% 比差 ＋9.6 與 −11.2，和對照比只差 −0.59 與 −0.16；訂單區塊 46.7%，差 −3.3 與 −0.6。', caption:'本站依 algolego 公布的數字整理；不是台積電或微台的資料。'});
}

/** Average true range of up to `count` bars before a day; the file starts on 11/13, so 11/30 has ten. */
function averageRange(date, count) {
  const bars = span('11-13', date), before = bars.slice(0, -1), ranges = before.slice(1).map((bar, i) => Math.max(bar.h - bar.l, Math.abs(bar.h - before[i].c), Math.abs(bar.l - before[i].c))).slice(-count);
  return {count:ranges.length, value:ranges.reduce((sum, item) => sum + item, 0) / ranges.length};
}
const cases = [['11-30', 2180], ['12-21', 2165]].map(([date, edge]) => { const atr = averageRange(date, 14), out = day(date).c - edge; return {date, edge, out, atr:atr.value, count:atr.count, ratio:out / atr.value}; });
if (cases.map(item => [item.out, item.count, Math.round(item.atr), item.ratio.toFixed(2)].join(' ')).join('|') !== '100 10 113 0.88|30 14 70 0.43' || day('12-07').c >= 2180 || day('12-22').c >= 2165 || span('12-01', '12-07').length !== 5) throw new Error(JSON.stringify(cases));
{
  const shares = [['不到 1/4 倍 ATR', 74], ['1 到 2 倍 ATR', 37], ['超過 2 倍 ATR', 18]], title = '收得越遠，越少跌回來';
  add('close-distance-return', 'bp2-failed-breakout', 10, title, '第一次收在區間外之後，5 根內又收回的比例。離區間不到四分之一倍平均真實波幅 74%，一到兩倍 37%，超過兩倍 18%。全部合計 58%，圖上其他位置同樣距離 57%。', 520, [
    t(30, 48, title, 25, bold), t(30, 80, '第一次收在區間外，5 根內又收回的比例', 18, muted), box(22, 100, 596, 262),
    shares.map(([name, share], i) => { const y = 124 + i * 78; return [t(42, y + 16, name, 19, bold), '<rect x="42" y="' + (y + 28) + '" width="' + round1(share * 5.6) + '" height="30" rx="7" fill="' + (i ? '#7fa9cf' : '#e0a878') + '"/>', t(56 + share * 5.6, y + 51, share + '%', 22, bold)]; }),
    t(30, 402, '全部合計 58%；圖上其他位置、同樣距離，57%。', 20, bold), t(30, 434, '差別主要來自距離，不是區間本身。', 20, rust + ' ' + bold), t(30, 476, '數字：TradingView 使用者 ForexCracked，15 組外匯、黃金與比特幣行情。', 17, muted), t(30, 500, 'ATR 是前 14 根的平均真實波幅。本站沒有另外核對。', 17, muted),
  ], {alt:'第一次收在區間外後 5 根內收回的比例：離區間不到四分之一倍 ATR 為 74%，一到兩倍 37%，超過兩倍 18%；合計 58%，其他位置 57%。', caption:'本站依 ForexCracked 公布的數字整理；頁面沒有在摘要列出四分之一到一倍之間的比例。'});
}
exports.rows = rows; exports.cases = cases; exports.figures = figures;
