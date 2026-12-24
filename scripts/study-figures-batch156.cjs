/* A made-up level next to a published one, how often a fixed stop is touched, what a band covers, and 27 Fridays. */
const {t, line, box, css, frame, size, n, round1, source, span} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const mean = list => list.reduce((sum, item) => sum + item, 0) / list.length;

// 11/24 traded at one price all day and is left out.
const bars = span('11-13', '12-22'), days = bars.slice(1).map((bar, i) => ({bar, before:bars[i]})).filter(item => item.bar.h > item.bar.l);
/** The measure used in the thread: the high against the first level, or against the second once the first is passed; the low likewise. */
const miss = levels => { const errors = days.map(day => { const [r1, r2, s1, s2] = levels(day); return [Math.abs(day.bar.h - (day.bar.h > r1 ? r2 : r1)), Math.abs(day.bar.l - (day.bar.l < s1 ? s2 : s1))]; }); return [mean(errors.map(item => item[0])), mean(errors.map(item => item[1]))]; };
const pivot = miss(({before:{h, l, c}}) => { const middle = (h + l + c) / 3; return [2 * middle - l, middle + (h - l), 2 * middle - h, middle - (h - l)]; });
const aroundOpen = step => miss(({bar:{o}}) => [o + step, o + 2 * step, o - step, o - 2 * step]);
const steps = [15, 20, 25, 30, 35, 40].map(step => [step, aroundOpen(step)]), fixed = aroundOpen(30);
if ([days.length, ...pivot.map(round1), ...fixed.map(round1)].join() !== '26,35.8,42.3,13.1,17.1' || !steps.every(([, value]) => value[0] < pivot[0] && value[1] < pivot[1])) throw new Error(JSON.stringify([days.length, pivot, fixed]));
{
  const title = '亂算的點位，誤差反而小', col = [42, 470, 598], rows = [['每天公布的參考點', '28.85', '25.71', 0], ['開盤價加減 30 點', '18.27', '15.91', 1]], own = [['樞軸點公式', pivot], ['開盤價加減 30 元', fixed]];
  add('made-up-levels', 'licensed-support-resistance', 5, title, '平均誤差。台指期 121 天：每天公布的參考點，高點差 28.85、低點差 25.71；開盤價加減 30 點，差 18.27 與 15.91。台積電 26 天：樞軸點差 35.8 與 42.3 元；開盤價加減 30 元，差 13.1 與 17.1 元。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '和當天最高、最低價的平均距離，越小越接近', 18, muted), box(22, 100, 596, 158), box(22, 274, 596, 158),
    t(col[0], 134, '台指期，PTT 板友記錄 121 天', 18, muted), t(col[1], 134, '最高價', 18, end + ' ' + muted), t(col[2], 134, '最低價', 18, end + ' ' + muted),
    rows.map(([name, high, low, tone], i) => { const y = 178 + i * 50; return [t(col[0], y, name, 19.5, bold), t(col[1], y, high, 21, end + ' ' + bold + (tone ? ' ' + blue : '')), t(col[2], y, low, 21, end + ' ' + bold + (tone ? ' ' + blue : ''))]; }),
    t(col[0], 308, '台積電，11/16 到 12/22 共 26 天（元）', 18, muted),
    own.map(([name, value], i) => { const y = 352 + i * 50; return [t(col[0], y, name, 19.5, bold), t(col[1], y, value[0].toFixed(1), 21, end + ' ' + bold + (i ? ' ' + blue : '')), t(col[2], y, value[1].toFixed(1), 21, end + ' ' + bold + (i ? ' ' + blue : ''))]; }),
    t(30, 470, '誤差小，不代表這個點位有用。', 20, rust + ' ' + bold), t(30, 510, '台指期的數字：PTT 期權板 ETHZ，本站沒有另外核對。', 17, muted), t(30, 538, source, 17, muted),
  ], {alt:'台指期 121 天：公布的參考點平均差 28.85 與 25.71 點，開盤價加減 30 點差 18.27 與 15.91 點。台積電 26 天：樞軸點差 35.8 與 42.3 元，開盤價加減 30 元差 13.1 與 17.1 元。', caption:'台積電部分由日線逐日算出；11/24 全天只有一個價格，不列入。'});
}

const all = bars.filter(bar => bar.h > bar.l), right = all.filter(bar => bar.c > bar.o), touched = (list, distance) => list.filter(bar => bar.o - bar.l >= distance).length;
const table = [10, 20, 30, 40].map(distance => [distance, touched(all, distance), touched(right, distance)]);
const usual = {range:Math.round(mean(all.map(bar => bar.h - bar.l))), below:Math.round(mean(all.map(bar => bar.o - bar.l)))};
if (all.length !== 27 || right.length !== 11 || table.map(row => row.join('/')).join() !== '10/25/10,20/20/6,30/14/0,40/11/0' || usual.range !== 68 || usual.below !== 40) throw new Error(JSON.stringify([table, usual]));
{
  const title = '停損太近，看對也會被掃出場', k = 15;
  add('fixed-stop-touched', 'pp2-structural-stop', 9, title, '台積電 27 天，每天開盤買進。停損 10 元，25 天會碰到，看對的 11 天裡有 10 天先出場；20 元是 20 天與 6 天；30 元是 14 天與 0 天；40 元是 11 天與 0 天。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電，每天開盤買進，停損放在開盤價下方', 18, muted), box(22, 100, 596, 322),
    table.map(([distance, every, good], i) => { const y = 120 + i * 74; return [t(42, y + 34, distance + ' 元', 21, bold), '<rect x="126" y="' + (y + 4) + '" width="' + every * k + '" height="24" rx="6" fill="#c3d3e2"/>', t(136 + every * k, y + 23, every + ' 天', 18.5), good ? '<rect x="126" y="' + (y + 34) + '" width="' + good * k + '" height="24" rx="6" fill="#e0a878"/>' : '', t(136 + good * k, y + 53, good + ' 天', 18.5, bold)]; }),
    t(30, 458, '淺色：27 天裡會碰到停損的天數。', 19), t(30, 488, '橘色：收盤高於開盤的 11 天裡，先被掃出場的天數。', 19, rust + ' ' + bold), t(30, 534, source, 17, muted),
  ], {alt:'每天開盤買進：停損 10 元，27 天有 25 天碰到，看對的 11 天有 10 天先出場；20 元 20 天與 6 天；30 元 14 天與 0 天；40 元 11 天與 0 天。', caption:'由台積電日線逐日算出；買進是假設，沒有算成本。'});
}
/** What 27 daily entries at the open add up to, per share, when a touched stop fills at the stop. */
const held = distance => all.reduce((sum, bar) => sum + (bar.o - bar.l >= distance ? -distance : bar.c - bar.o), 0);

const spread = (list, less = 0) => Math.sqrt(list.reduce((sum, item) => sum + (item - mean(list)) ** 2, 0) / (list.length - less));
/** Closes outside the average of ten closes plus or minus two standard deviations; the window ends today or the day before. */
const band = today => bars.map((bar, i) => ({bar, window:bars.slice(Math.max(0, i - (today ? 9 : 10)), today ? i + 1 : i).map(item => item.c)})).filter(item => item.window.length === 10)
  .map(({bar, window}) => { const middle = mean(window), wide = 2 * spread(window); return {date:bar.date.slice(5), close:bar.c, low:middle - wide, high:middle + wide}; });
const outside = list => list.filter(item => item.close > item.high || item.close < item.low), withToday = band(true), before = band(false);
if ([withToday.length, outside(withToday).length, before.length, outside(before).map(item => [item.date, item.close, Math.round(item.low), Math.round(item.high)].join('/')).join('|')].join() !== '19,0,18,12-11/2010/2053/2372|12-21/2195/1977/2183') throw new Error(JSON.stringify(outside(before)));
{
  const title = '18 天裡，有 2 天收在通道外', px = i => round1(92 + i * 29.4), py = p => round1(118 + (2420 - p) / (2420 - 1960) * 292), points = key => before.map((item, i) => px(i) + ',' + py(item[key]));
  add('band-of-ten-closes', 'bp2-trend-channel', 9, title, '台積電 11/27 到 12/22 的收盤，和前十天收盤算出的布林通道（上下各兩倍標準差）。12/11 收 2,010，低於下緣 2,053；12/21 收 2,195，高於上緣 2,183。其餘 16 天都在通道內。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電；通道用前十天的收盤計算，不含當天', 18, muted), box(22, 100, 596, 356),
    '<polygon points="' + [...points('high'), ...points('low').reverse()].join(' ') + '" fill="#dbe7f2"/>',
    [2000, 2200, 2400].map(p => line(84, py(p), 604, py(p), '#a9bccc', 'stroke-dasharray="3 6"') + t(78, py(p) + 6, n(p), 17, end + ' ' + muted)),
    '<polyline points="' + points('close').join(' ') + '" fill="none" stroke="#1f5d99" stroke-width="4" stroke-linejoin="round"/>',
    before.map((item, i) => outside([item]).length ? '<circle cx="' + px(i) + '" cy="' + py(item.close) + '" r="9" fill="#9b4a12"/>' : ''),
    [0, 5, 10, 16].map(i => t(px(i), 444, before[i].date.replace('-', '/'), 17, mid + ' ' + muted)),
    t(px(10) + 30, py(2010) + 44, '12/11 收 2,010', 18, mid + ' ' + rust + ' ' + bold), t(px(16) + 12, py(2195) - 34, '12/21 收 2,195', 18, end + ' ' + rust + ' ' + bold),
    t(30, 492, '淺色：上下各兩倍標準差的範圍。', 19), t(30, 536, source, 17, muted),
  ], {alt:'台積電 11/27 到 12/22 的收盤和前十天算出的布林通道，12/11 收在下緣之下，12/21 收在上緣之上。', caption:'由台積電日線算出；12/10 除息 7 元，價格沒有還原。'});
}

// The 27 changes the author listed in the thread, 2001 up to the post of 2016-05-12, near-month index futures, in points.
const fridays = [-59, -189, -91, -64, 9, 125, 8, 57, 7, 99, -87, 135, 0, 126, 152, -14, 111, 4, -20, 120, -5, -48, 5, -6, 34, -9, -105];
const friday = {up:fridays.filter(item => item > 0), down:fridays.filter(item => item < 0), mean:mean(fridays), error:spread(fridays, 1) / Math.sqrt(27), without:mean([...fridays].sort((a, b) => b - a).slice(2))};
if ([friday.up.length, friday.down.length, round1(friday.mean), Math.round(friday.error), round1(friday.without)].join() !== '14,12,10.9,16,0.3') throw new Error(JSON.stringify(friday));
{
  const title = '拿掉最好的兩次，平均就接近 0', zero = 260, scale = .72;
  add('friday-the-thirteenth', 'pa3-winrate-uncertainty', 9, title, '台指期 27 個 13 號星期五的漲跌點數，依時間排列：' + fridays.join('、') + '。平均漲 10.9 點；拿掉漲 152 點和 135 點的兩次，平均剩 0.3 點。', 540, [
    t(30, 48, title, 25, bold), t(30, 80, '台指期 27 個 13 號星期五的漲跌（點），依時間排列', 18, muted), box(22, 100, 596, 326),
    line(40, zero, 602, zero, '#4b5d6e', 'stroke-width="2"'),
    fridays.map((item, i) => { const tall = round1(Math.max(2, Math.abs(item) * scale)), best = item === 152 || item === 135, x = round1(46 + i * 20.5); return '<rect x="' + x + '" y="' + (item > 0 ? round1(zero - tall) : zero) + '" width="14" height="' + tall + '" rx="3" fill="' + (best ? '#c18124' : item > 0 ? '#1f5d99' : '#8aa4ba') + '"/>' + (best || item === -189 ? t(round1(x + 7), item > 0 ? round1(zero - tall - 9) : round1(zero + tall + 22), item > 0 ? '＋' + item : '−' + -item, 17, mid + ' ' + bold) : ''); }),
    t(30, 462, '全部 27 次：平均 ＋10.9 點。', 20, bold), t(30, 492, '拿掉橘色兩次：平均 ＋0.3 點。', 20, rust + ' ' + bold), t(30, 524, '點數：PTT ETHZ 的推文，2001 年起、2016 年 5 月發文。', 17, muted),
  ], {alt:'27 個 13 號星期五的漲跌點數。全部平均 ＋10.9 點，拿掉 ＋152 與 ＋135 兩次後，平均 ＋0.3 點。', caption:'點數由原作者列出，本站沒有另外核對期交所資料。', basis:'notes'});
}
exports.held = held; exports.withToday = withToday; exports.before = before; exports.outside = outside; exports.fridays = fridays; exports.friday = friday;
exports.pivot = pivot; exports.steps = steps; exports.fixed = fixed; exports.table = table; exports.usual = usual; exports.figures = figures;
