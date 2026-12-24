/* Which side of the market each order sits on, and what classification errors do to a delta. */
const {t, line, box, css, frame, size, n, day, source} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };

const before = day('12-21'), next = day('12-22'), trigger = before.h + 5;
const order = {trigger, open:next.o, reached:next.h >= trigger, loss:next.o - next.c};
if (order.trigger !== 2205 || order.open !== 2165 || order.reached || order.loss !== 20 || next.h !== 2180) throw new Error(JSON.stringify(order));
{
  const title = '停止單和限價單，在現價的不同邊', card = (x, y, name, price, words, ink) => [box(x, y, 278, 104), t(x + 18, y + 34, name, 20, bold + ' ' + ink), t(x + 18, y + 64, price, 19), t(x + 18, y + 90, words, 17, muted)];
  add('order-side-of-price', 'brooks-order-intent', 8, title, '現價 2,165。上方有買進停止單 2,205，漲上來才買；賣出限價單 2,205，漲上來才賣。下方有買進限價單 2,135，跌下來才買；賣出停止單 2,135，跌下來才賣，常用來保護持股。', 610, [
    t(30, 48, title, 25, bold), t(30, 80, '以台積電 12/22 開盤價 2,165 元為現價', 18, muted),
    card(30, 104, '買進停止單', '觸發價 2,205', '漲上來才買', blue), card(332, 104, '賣出限價單', '限價 2,205', '漲上來才賣', rust),
    line(30, 252, 610, 252, '#18394f', 'stroke-width="3"'), box(236, 230, 168, 44, '#18394f'), '<text x="320" y="259" font-size="20" text-anchor="middle" font-weight="700" style="fill:#fff">現價 2,165</text>',
    card(30, 296, '買進限價單', '限價 2,135', '跌下來才買', blue), card(332, 296, '賣出停止單', '觸發價 2,135', '跌下來才賣，保護持股', rust),
    t(30, 444, '12/22 最高 2,180：2,205 的買進停止單不會成交。', 20), t(30, 476, '誤掛成限價 2,205，開盤就買在 2,165。', 20, bold + ' ' + rust), t(30, 508, '當天收 2,145，每股虧 20 元，突破沒有發生。', 20), t(30, 548, '委託與成交是假設。', 17, muted), t(30, 580, source, 17, muted),
  ], {alt:'現價 2,165。上方是買進停止單與賣出限價單 2,205；下方是買進限價單與賣出停止單 2,135。12/22 最高 2,180，買進停止單 2,205 不會成交。', caption:'價格是台積電真實日線；委託與成交是假設。'});
}

/** Buy and sell volume after a share of each side is read as the other. */
const classify = (buy, sell, buyWrong, sellWrong) => { const shownBuy = buy * (1 - buyWrong) + sell * sellWrong, shownSell = sell * (1 - sellWrong) + buy * buyWrong; return [shownBuy, shownSell, shownBuy - shownSell].map(value => Math.round(value * 1e6) / 1e6); };
const cases = [['真實', 0, 0], ['兩邊都錯兩成', .2, .2], ['只有買的錯兩成', .2, 0], ['只有賣的錯兩成', 0, .2]].map(([name, a, b]) => [name, ...classify(180, 120, a, b)]);
if (JSON.stringify(cases.map(row => row.slice(1))) !== '[[180,120,60],[168,132,36],[144,156,-12],[204,96,108]]') throw new Error(JSON.stringify(cases));
{
  const title = '分類錯兩成，量差可以差很多', x = [42, 330, 446, 598];
  add('misclassified-delta', 'flow-footprint', 13, title, '真實是主動買 180、賣 120，差 ＋60。兩邊都錯兩成，變成 168、132，差 ＋36。只有買的錯兩成，變成 144、156，差 −12。只有賣的錯兩成，變成 204、96，差 ＋108。', 500, [
    t(30, 48, title, 25, bold), t(30, 80, '同樣 300 張，分類錯誤之後看到的數字', 18, muted), box(22, 100, 596, 302),
    ['', '主動買', '主動賣', '量差'].map((words, i) => t(x[i], 136, words, 18, (i ? end + ' ' : '') + muted)), line(42, 152, 598, 152, '#c3d0da', 'stroke-width="2"'),
    cases.map(([name, buy, sell, delta], i) => { const y = 196 + i * 56; return [t(x[0], y, name, 19.5, bold), t(x[1], y, n(buy), 20, end), t(x[2], y, n(sell), 20, end), t(x[3], y, (delta < 0 ? '−' : '＋') + Math.abs(delta), 21, end + ' ' + bold + (delta < 0 ? ' ' + rust : ' ' + blue))]; }),
    t(30, 440, '總量都是 300 張，方向卻可能相反。', 20, bold), t(30, 478, '張數與錯誤比例都是假設，用來說明影響，不是任何軟體的實測。', 17, muted),
  ], {basis:'assumed', alt:'真實量差 ＋60；兩邊都錯兩成變 ＋36；只有買的錯兩成變 −12；只有賣的錯兩成變 ＋108。總量都是 300 張。', caption:'張數與錯誤比例都是假設。'});
}
exports.order = order; exports.classify = classify; exports.figures = figures;
