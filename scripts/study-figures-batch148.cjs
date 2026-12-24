/* Five checks: springs by look-back, sweeps against random entries, posted against traded shares, a divergence formula, and which limit orders get filled. */
const {t, line, box, css, frame, size, n, round1, source, span} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const bars = span('11-13', '12-22'), at = bar => bar.date.slice(5).replace('-', '/');

/** A low under the lowest low of the previous `look` days with a close back above it, and a known next day. */
const springs = look => bars.map((bar, i) => ({bar, next:bars[i + 1], floor:i >= look ? Math.min(...bars.slice(i - look, i).map(item => item.l)) : null}))
  .filter(item => item.next && item.floor !== null && item.bar.l < item.floor && item.bar.c > item.floor)
  .map(item => ({date:at(item.bar), higher:item.next.c > item.bar.c}));
const looks = [3, 5, 8, 10], found = looks.map(springs);
if (found.map(list => list.map(item => item.date + (item.higher ? '+' : '-')).join(' ')).join('|') !== '11/18- 12/09- 12/16+|12/09- 12/16+|12/08- 12/09- 12/16+|12/16+') throw new Error('springs');

/** Days that trade above the previous high and close at or below it. */
const followed = bars.slice(1, -1).map((bar, i) => ({bar, sweep:bar.h > bars[i].h && bar.c <= bars[i].h, lower:bars[i + 2].c < bar.c}));
const swept = followed.filter(item => item.sweep);
if ([swept.length, swept.filter(item => item.lower).length, followed.length, followed.filter(item => item.lower).length].join() !== '4,2,26,13') throw new Error('sweeps');

/** Strong day: closes above its open and above the middle of its range. Next day: a buy stop one tick above the high, or a buy limit at the middle, rounded up to a tick. */
const strong = bars.slice(1, -1).map((bar, i) => ({bar, next:bars[i + 2]})).filter(({bar}) => bar.c > bar.o && bar.c > (bar.h + bar.l) / 2).map(({bar, next}) => {
  const limit = Math.ceil((bar.h + bar.l) / 10) * 5, stop = bar.h + 5;
  return {signal:at(bar), next:at(next), limit, stop, filled:next.l <= limit, touched:next.h >= stop, limitPrice:Math.min(limit, next.o), stopPrice:Math.max(stop, next.o), change:next.c - bar.c, close:next.c};
});
const got = strong.filter(item => item.filled), missed = strong.filter(item => !item.filled);
if (strong.length !== 9 || strong.filter(item => item.touched).length !== 7 || got.map(item => item.next + item.change).join() !== '12/04-55,12/09-10,12/10-10,12/22-50' || missed.map(item => item.next + item.change).join() !== '11/24200,11/30100,12/010,12/1770,12/1835') throw new Error('limits ' + JSON.stringify(strong));

const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };

{
  const title = '看幾天算區間，彈簧的次數就不同';
  add('spring-lookback-count', 'wyckoff-spring', 6, title, '台積電 11/13 到 12/22。看前 3、5、8、10 天的低點，分別找到 3、2、3、1 次跌破後收回；隔天收更高的都只有 12/16。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電 11/13 到 12/22，跌破前幾天的低點又收回', 18, muted), box(22, 100, 596, 322),
    looks.map((look, i) => { const y = 122 + i * 74, list = found[i]; return [t(42, y + 34, '看前 ' + look + ' 天', 20, bold),
      list.map((item, k) => ['<rect x="' + (166 + k * 94) + '" y="' + y + '" width="84" height="52" rx="10" fill="' + (item.higher ? '#7fa9cf' : '#e3e9ee') + '"/>', t(208 + k * 94, y + 33, item.date, 19, mid + (item.higher ? ' ' + bold : ''))]),
      t(598, y + 34, list.length + ' 次裡 ' + list.filter(item => item.higher).length + ' 次', 19, end + ' ' + bold)]; }),
    t(30, 460, '藍色是隔天收更高的日子：四種都只有 12/16。', 20, bold), t(30, 492, '看前 10 天寫成 100%，其實只有一筆。', 20, rust), t(30, 534, source, 17, muted),
  ], {alt:'看前 3、5、8、10 天的低點，分別找到 3、2、3、1 次跌破後收回；隔天收更高的都只有 12/16 那一次。', caption:'由台積電日線逐日算出；只檢查跌破與收回，沒有判斷區間是否橫盤。'});
}
{
  const title = '比隨便進場好，不等於賺錢', zero = 176, k = 900, bar = (x, value, fill, name) => ['<rect x="' + x + '" y="' + zero + '" width="110" height="' + round1(value * k) + '" rx="6" fill="' + fill + '"/>', t(x + 55, round1(zero + value * k + 28), '−' + value.toFixed(3) + 'R', 21, mid + ' ' + bold), t(x + 55, 158, name, 18, mid + ' ' + bold)];
  add('sweep-against-random', 'ict-liquidity', 9, title, '同一組停損與目標。掃過高低點後進場，每筆平均虧 0.102R；隨機時間進場，每筆平均虧 0.197R。兩者扣掉成本都虧。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '那斯達克期貨，扣掉成本後每筆平均', 18, muted), box(22, 100, 596, 296), line(60, zero, 580, zero, '#4b5d6e', 'stroke-width="2"'), t(590, zero + 6, '0', 18, muted),
    bar(130, .102, '#7fa9cf', '掃過後進場'), bar(390, .197, '#e0a878', '隨機時間進場'),
    t(30, 438, '方向、停損和目標都一樣，只有進場時間不同。', 20), t(30, 470, '掃過後進場虧得比較少，但還是虧。', 20, rust + ' ' + bold), t(30, 516, '數字：TradingEdge Journal，2010 年 6 月到 2026 年 9 月。', 17, muted), t(30, 540, '本站沒有另外核對。', 17, muted),
  ], {basis:'notes', alt:'同一組停損與目標：掃過高低點後進場每筆平均 −0.102R，隨機時間進場每筆平均 −0.197R，兩者都虧。', caption:'本站依 TradingEdge Journal 公布的數字整理；不是台積電或微台的資料。'});
}
{
  const title = '每掛出 100 股，約 3 股成交', cell = 27, x0 = 42, y0 = 122;
  add('posted-against-traded', 'flow-depth', 12, title, '美國股票 2013 年第二季，看得到的限價單平均有 3.2% 的股數成交，其餘撤掉或到期。', 566, [
    t(30, 48, title, 25, bold), t(30, 80, '美國股票，2013 年第二季平均 3.2%', 18, muted), box(22, 100, 596, 320),
    Array.from({length:100}, (_, i) => '<rect x="' + (x0 + i % 10 * 29) + '" y="' + (y0 + Math.floor(i / 10) * 28) + '" width="' + (cell - 2) + '" height="' + (cell - 3) + '" rx="5" fill="' + (i < 3 ? '#1f5d99' : '#dbe5ee') + '"/>'),
    t(358, 168, '深藍：成交', 20, blue + ' ' + bold), t(358, 200, '淺色：撤掉或到期', 20), t(358, 262, '撤掉的單裡', 18, muted), t(358, 294, '38.7% 在半秒內撤掉', 20, bold), t(358, 326, '六成以上撐過半秒', 20, bold),
    t(30, 460, '這是所有價位的平均，不能拿來估某一格。', 20, rust + ' ' + bold), t(30, 492, '沒有算隱藏單，也沒有算開盤與收盤的集合競價。', 18), t(30, 536, '資料：美國證券交易委員會（SEC），2013 年公布。', 17, muted),
  ], {basis:'notes', alt:'一百格裡三格深藍，代表每掛出 100 股約 3 股成交；撤掉的單有 38.7% 在半秒內撤掉。', caption:'本站依美國證券交易委員會（SEC）2013 年公布的統計整理；不是台股或期貨的數字。'});
}
{
  const title = '找背離，條件要寫相反的方向', rows = [['甲', 2140, 2145, 60], ['乙', 2140, 2145, -60], ['丙', 2145, 2140, -60], ['丁', 2145, 2140, 60]];
  const first = rows.filter(([, o, c, d]) => d > 0 && c > o).map(row => row[0]).join(), wanted = rows.filter(([, o, c, d]) => (c > o && d < 0) || (c < o && d > 0)).map(row => row[0]).join();
  if (first !== '甲' || wanted !== '乙,丁') throw new Error('divergence');
  const col = [70, 168, 276, 418, 548];
  add('delta-divergence-check', 'flow-footprint', 12, title, '四根假設的棒。討論串的公式只選到價格與量差同向的甲；提問者要找的是價格與量差相反的乙和丁。', 540, [
    t(30, 48, title, 25, bold), t(30, 80, '四根假設的棒，兩個條件各選到誰', 18, muted), box(22, 100, 596, 302),
    ['棒', '價格', '量差', '討論串的公式', '真的背離'].map((words, i) => t(col[i], 136, words, 18, mid + ' ' + muted)), line(42, 152, 598, 152, '#c3d0da', 'stroke-width="2"'),
    rows.map(([name, o, c, d], i) => { const y = 192 + i * 56; return [t(col[0], y, name, 21, mid + ' ' + bold), t(col[1], y, c > o ? '漲 5' : '跌 5', 20, mid), t(col[2], y, d > 0 ? '＋60' : '−60', 20, mid), t(col[3], y, first.includes(name) ? '選到' : '—', 20, mid + (first.includes(name) ? ' ' + bold + ' ' + rust : ' ' + muted)), t(col[4], y, wanted.includes(name) ? '是' : '—', 20, mid + (wanted.includes(name) ? ' ' + bold + ' ' + blue : ' ' + muted))]; }),
    t(30, 442, '公式：量差大於 0，而且收盤高於開盤。', 19), t(30, 474, '這是同方向。漲的背離，量差應該小於 0。', 20, bold), t(30, 518, '價格與量差都是假設，用來檢查條件，不是實際成交。', 17, muted),
  ], {basis:'assumed', alt:'甲漲 5、量差 ＋60；乙漲 5、量差 −60；丙跌 5、量差 −60；丁跌 5、量差 ＋60。公式只選到甲，真的背離是乙和丁。', caption:'四根棒的價格與量差都是假設，用來檢查條件寫得對不對。'});
}
{
  const title = '這 9 天，限價單買到的都收得更低', row = (item, y) => { const w = round1(Math.abs(item.change) * .75), up = item.change >= 0; return [t(42, y + 18, item.next, 19, bold), item.change ? '<rect x="' + (up ? 300 : 300 - w) + '" y="' + y + '" width="' + w + '" height="24" rx="5" fill="' + (up ? '#7fa9cf' : '#e0a878') + '"/>' : '', t(up ? 312 + w : 288 - w, y + 19, item.change ? (up ? '＋' : '−') + Math.abs(item.change) : '一樣', 19, (up ? '' : end + ' ') + bold)]; };
  add('limit-fills-weaker-days', 'pp2-signal-gap', 9, title, '台積電九個強勢棒的隔天。中點限價單買到四天，隔天收盤比強勢棒低 55、10、10、50 元。沒買到五天，收盤高 200、100、70、35 元，一天相同。', 700, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電 9 個強勢棒，隔天收盤和強勢棒收盤的差（元）', 18, muted), box(22, 100, 596, 470),
    t(42, 134, '有買到，4 天', 19, bold + ' ' + rust), got.map((item, i) => row(item, 152 + i * 38)), line(42, 316, 598, 316, '#c3d0da', 'stroke-width="2"'),
    t(42, 350, '沒買到，5 天', 19, bold + ' ' + blue), missed.map((item, i) => row(item, 368 + i * 38)),
    t(30, 610, '限價掛在強勢棒的中點。價格要先跌回來才買得到。', 19), t(30, 640, '只有 9 天，沒有算停損與成本。', 19, muted), t(30, 678, source, 17, muted),
  ], {alt:'限價單買到的 12/04、12/09、12/10、12/22，收盤都比強勢棒低；沒買到的 11/24、11/30、12/17、12/18 收得更高，12/01 一樣。', caption:'由台積電日線逐日算出；掛單與成交是假設。12/10 是除息日，每股 7 元，加回去仍收得較低。'});
}
exports.springs = springs; exports.followed = followed; exports.strong = strong; exports.figures = figures;
