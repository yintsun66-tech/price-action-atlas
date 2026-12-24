/* Counts from two more books set beside what plain chance gives, and one stretch of daily bars. */
const {day, span, t, line, box, css, frame, size, n, round1, source, panel, ohlc} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const high = list => Math.max(...list.map(bar => bar.h)), low = list => Math.min(...list.map(bar => bar.l));
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };
/** A small seeded generator, so that every rebuild draws the same numbers. */
const seeded = start => { let seed = start; return () => { seed = seed + 0x6D2B79F5 | 0; let v = Math.imul(seed ^ seed >>> 15, 1 | seed); v = v + Math.imul(v ^ v >>> 7, 61 | v) ^ v; return ((v ^ v >>> 14) >>> 0) / 4294967296; }; };

// How many of 176 corrections (Dow industrials and transports, 1896 to February 1992) ended within 1.5 points of each depth.
const depths = [['35%', 6], ['38.2%', 13, 1], ['41%', 14], ['44%', 8], ['47%', 9], ['50%', 9, 1], ['53%', 8], ['56%', 6], ['59%', 5], ['61.8%', 7, 1], ['65%', 5]];
{
  const title = '常說的三個比例，沒有特別突出', k = 24;
  add('correction-depths', 'brooks-pullback-language', 6, title, '176 次回檔裡，深度在各個比例上下 1.5 個百分點以內的次數：' + depths.map(row => row[0] + ' 有 ' + row[1] + ' 次').join('，') + '。', 600, [
    t(30, 48, title, 25, bold), t(30, 80, '176 次回檔，落在每個比例上下 1.5 個百分點內的次數', 18, muted), box(22, 100, 596, 414),
    depths.map(([name, count, marked], i) => { const y = 114 + i * 36; return [t(118, y + 21, name, 19, end + ' ' + (marked ? rust + ' ' + bold : muted)), '<rect x="134" y="' + y + '" width="' + count * k + '" height="27" rx="6" fill="' + (marked ? '#e0a878' : '#c3d3e2') + '"/>', t(144 + count * k, y + 21, count + ' 次', 18.5, marked ? bold : '')]; }),
    t(30, 550, '橘色：常說的三個比例。', 19, rust + ' ' + bold), t(30, 580, '原始數字：Sperandeo《專業投機原理 II》第 9 章；次數由本站統計。', 17, muted),
  ], {alt:'176 次回檔的深度：38.2% 附近 13 次，旁邊的 41% 有 14 次；50% 附近 9 次，47% 也是 9 次；61.8% 附近 7 次。', caption:'道瓊工業與運輸指數，1896 年到 1992 年 2 月，多頭市場裡的回檔。', basis:'notes'});
}

const rise = {from:day('11-23').l, to:day('12-02').h}, level = share => Math.round(rise.to - (rise.to - rise.from) * share);
const held = {levels:[.382, .5, .618].map(level), lows:['12-08', '12-09', '12-10'].map(date => day(date).l), closes:['12-08', '12-09', '12-10'].map(date => day(date).c), next:[day('12-11').l, day('12-11').c]};
must([rise, held], [{from:1970, to:2350}, {levels:[2205, 2160, 2115], lows:[2105, 2100, 2110], closes:[2130, 2120, 2110], next:[2000, 2010]}]);
{
  const title = '在 61.8% 附近停了三天，然後跌破', bars = span('11-23', '12-16');
  add('held-three-days-at-618', 'brooks-pullback-language', 6, title, '台積電日線。11/23 最低 1,970 漲到 12/02 最高 2,350。回檔 38.2% 是 2,205，50% 是 2,160，61.8% 是 2,115。12/08 到 12/10 最低 2,105、2,100、2,110；12/11 最低 2,000。' + bars.map(bar => bar.date.slice(5) + '：' + ohlc(bar)).join('；'), 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電日線；從 1,970 漲到 2,350 之後的回檔', 18, muted),
    panel({y:100, h:372, bars, low:1910, high:2390, every:4, left:128, levels:[{p:held.levels[0], label:'38.2% 2,205', tone:'muted'}, {p:held.levels[1], label:'50% 2,160', tone:'muted'}, {p:held.levels[2], label:'61.8% 2,115'}],
      tags:[{d:'12-02', at:'h', text:'2,350', size:18}, {d:'11-23', at:'l', text:'1,970', size:18, dx:8}, {d:'12-11', at:'l', text:'最低 2,000', size:18, tone:'rust', dy:6, dx:-36}]}),
    t(30, 504, '12/08、12/09、12/10 的最低價：2,105、2,100、2,110。', 19), t(30, 540, source, 17, muted),
  ], {alt:'台積電從 2,350 回檔，12/08 到 12/10 的低點都在 61.8% 的 2,115 附近，12/11 跌到 2,000。', caption:'由台積電日線算出；12/10 除息 7 元，價格沒有還原。'});
}

// Runs of rising and falling days inside the intermediate advances of bull markets, Dow industrials, 1926-1985: how many runs lasted exactly 1, 2, 3 ... days.
const runs = {up:[692, 530, 349, 168, 114, 61, 31, 21, 12, 0, 2, 1], down:[1042, 523, 214, 86, 35, 19, 3, 0, 1]};
const total = list => list.reduce((sum, item) => sum + item, 0), days = list => list.reduce((sum, item, i) => sum + item * (i + 1), 0);
const goesOn = (list, length) => Math.round(total(list.slice(length)) / total(list.slice(length - 1)) * 100);
const usual = {up:Math.round(days(runs.up) / (days(runs.up) + days(runs.down)) * 100)}; usual.down = 100 - usual.up;
const after = {up:[1, 2, 3, 4, 5].map(length => goesOn(runs.up, length)), down:[1, 2, 3, 4].map(length => goesOn(runs.down, length))};
must([total(runs.up), total(runs.down), usual, after], [1981, 1923, {up:59, down:41}, {up:[65, 59, 54, 59, 53], down:[46, 41, 40, 40]}]);
{
  const title = '連漲幾天之後，隔天還是和平常差不多', k = 5.2, x0 = 166, block = (rows, base, y0, word, tone) => [rows.map((share, i) => { const y = y0 + i * 36; return [t(x0 - 14, y + 21, '已' + word + ' ' + (i + 1) + ' 天', 19, end), '<rect x="' + x0 + '" y="' + y + '" width="' + round1(share * k) + '" height="27" rx="6" fill="' + tone + '"/>', t(x0 + 12, y + 21, share + '%', 19, bold)]; }), line(x0 + base * k, y0 - 8, x0 + base * k, y0 + rows.length * 36 + 2, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'), t(x0 + base * k + 12, y0 + rows.length * 36 - 12, '平常 ' + base + '%', 18, rust + ' ' + bold)];
  add('after-a-run-of-days', 'bp2-breakout-followthrough', 10, title, '道瓊工業指數，1926 到 1985 年，多頭市場的中期上升走勢。已漲 1 到 5 天，隔天續漲 ' + after.up.join('%、') + '%，平常 59%。已跌 1 到 4 天，隔天續跌 ' + after.down.join('%、') + '%，平常 41%。', 600, [
    t(30, 48, title, 25, bold), t(30, 80, '隔天繼續同一個方向的比例', 18, muted), box(22, 100, 596, 440), t(42, 132, '連漲', 20, bold), block(after.up, usual.up, 146, '漲', '#c3d3e2'), t(42, 364, '連跌', 20, bold), block(after.down, usual.down, 378, '跌', '#d9dee3'),
    t(30, 580, '次數：Sperandeo《專業投機原理 II》第 13 章；比例由本站換算。', 17, muted),
  ], {alt:'已漲 1 到 5 天，隔天續漲 65%、59%、54%、59%、53%，平常是 59%。已跌 1 到 4 天，隔天續跌 46%、41%、40%、40%，平常是 41%。', caption:'道瓊工業指數，1926 到 1985 年，只包含多頭市場的中期上升走勢。', basis:'notes'});
}

// Days drawn at random: how often does the close end above the open when the low stayed near the open?
const random = seeded(20261224), normal = () => { let u = 0; while (!u) u = random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random()); };
const walk = steps => { let at = 0, top = 0, bottom = 0; for (let i = 0; i < steps; i++) { at += normal(); if (at > top) top = at; if (at < bottom) bottom = at; } return {range:top - bottom, drop:-bottom, up:at > 0}; };
const chance = {days:20000, near:0, nearUp:0, far:0, farUp:0, up:0};
for (let i = 0, before = walk(100); i < chance.days; i++) { const today = walk(100), share = today.drop / before.range; if (today.up) chance.up++; if (share <= .2) { chance.near++; if (today.up) chance.nearUp++; } if (share > .5) { chance.far++; if (today.up) chance.farUp++; } before = today; }
const percent = (part, whole) => Math.round(part / whole * 100), near = {book:87, random:percent(chance.nearUp, chance.near), all:percent(chance.up, chance.days), far:percent(chance.farUp, chance.far)};
const bars = span('11-13', '12-22'), pairs = bars.slice(1).map((bar, i) => ({bar, before:bars[i]})).filter(({bar, before}) => bar.h > bar.l && before.h > before.l).map(({bar, before}) => ({date:bar.date.slice(5), share:(bar.o - bar.l) / (before.h - before.l), up:bar.c > bar.o}));
const real = {days:pairs.length, near:pairs.filter(item => item.share <= .2).length, nearUp:pairs.filter(item => item.share <= .2 && item.up).length, far:pairs.filter(item => item.share > .5).length, farUp:pairs.filter(item => item.share > .5 && item.up).length};
const example = {open:day('12-04').o, low:day('12-04').l, close:day('12-04').c, limit:(day('12-03').h - day('12-03').l) * .2};
must([real, example], [{days:25, near:5, nearUp:2, far:10, farUp:1}, {open:2330, low:2255, close:2260, limit:10}]);
if (near.random < 90 || Math.abs(near.all - 50) > 1) throw new Error(JSON.stringify(near));
{
  const title = '完全隨機的價格，也有這麼高的比例', k = 5.2, rows = [['書上的公債期貨', near.book, '#c3d3e2'], ['隨機產生的價格', near.random, '#e0a878'], ['隨機價格，全部的日子', near.all, '#dfe5ea']];
  add('low-near-open-by-chance', 'pp2-closed-higher-frame', 9, title, '最低價離開盤不超過前一天波幅兩成的日子，收盤高於開盤的比例：書上的公債期貨 87%，隨機產生的價格 ' + near.random + '%。隨機價格全部的日子是 ' + near.all + '%。', 440, [
    t(30, 48, title, 25, bold), t(30, 80, '最低價離開盤很近的日子，收盤高於開盤的比例', 18, muted), box(22, 100, 596, 250),
    rows.map(([name, share, tone], i) => { const y = 114 + i * 76; return [t(42, y + 21, name, 19.5, bold), '<rect x="42" y="' + (y + 31) + '" width="' + round1(share * k) + '" height="27" rx="6" fill="' + tone + '"/>', t(54, y + 52, share + '%', 20, bold)]; }),
    t(30, 384, '最低價要到收盤才知道，早上不能用來挑日子。', 19.5, rust + ' ' + bold), t(30, 420, '87%：Larry Williams《短線交易秘訣》第 2 章。其他由本站模擬。', 17, muted),
  ], {alt:'最低價離開盤很近的日子，收高的比例：書上 87%，隨機價格 ' + near.random + '%；隨機價格全部的日子 ' + near.all + '%。', caption:'模擬 20,000 個交易日，每一步漲跌的機會一樣大，沒有任何規律。', basis:'notes'});
}

// 57 trades, 47 winners: what happens to the win rate when the worst of five weekdays is dropped, although weekdays mean nothing?
const trades = {all:57, wins:47, kept:41, keptWins:37, average:588.62, loss:1555}, shares = [], pick = seeded(57);
for (let trial = 0; trial < 20000; trial++) { const won = Array(5).fill(0), made = Array(5).fill(0); let left = trades.wins; for (let i = 0; i < trades.all; i++) { const win = pick() < left / (trades.all - i); if (win) left--; const weekday = Math.floor(pick() * 5); made[weekday]++; if (win) won[weekday]++; } shares.push(Math.max(...won.map((count, i) => (trades.wins - count) / (trades.all - made[i])))); }
const dropped = {before:percent(trades.wins, trades.all), chance:Math.round(shares.reduce((sum, item) => sum + item, 0) / shares.length * 100), book:percent(trades.keptWins, trades.kept), rare:percent(shares.filter(item => item >= trades.keptWins / trades.kept).length, shares.length), needed:percent(trades.loss, trades.loss + trades.average)};
must(dropped, {before:82, chance:86, book:90, rare:2, needed:73});
{
  const title = '拿掉最差的一天，勝率本來就會變高', k = 5.2, rows = [['全部 57 次', dropped.before, '#c3d3e2'], ['隨機分到五天，拿掉最差的一天', dropped.chance, '#e0a878'], ['書上：拿掉星期四', dropped.book, '#c3d3e2']];
  add('dropping-the-worst-weekday', 'pa3-research-register', 9, title, '全部 57 次勝率 82%。把同樣的 57 次隨機分到五個星期幾，再拿掉最差的一天，平均變成 86%。書上拿掉星期四是 90%。不賺不賠需要 73%。', 460, [
    t(30, 48, title, 25, bold), t(30, 80, '勝率', 18, muted), box(22, 100, 596, 270),
    rows.map(([name, share, tone], i) => { const y = 114 + i * 76; return [t(42, y + 21, name, 19.5, bold), '<rect x="42" y="' + (y + 31) + '" width="' + round1(share * k) + '" height="27" rx="6" fill="' + tone + '"/>', t(54, y + 52, share + '%', 20, bold)]; }),
    line(42 + dropped.needed * k, 140, 42 + dropped.needed * k, 336, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'), t(42 + dropped.needed * k, 358, '不賺不賠 73%', 18, mid + ' ' + rust + ' ' + bold),
    t(30, 406, '橘色：和星期幾完全無關，勝率也會變高。', 19.5, bold), t(30, 440, '57 次與 90%：Larry Williams《短線交易秘訣》第 7 章。其他由本站計算。', 17, muted),
  ], {alt:'勝率：全部 82%；隨機分到五天再拿掉最差的一天，平均 86%；書上拿掉星期四 90%。不賺不賠需要 73%。', caption:'模擬 20,000 次；1990 到 1998 年的美國公債期貨。', basis:'notes'});
}

// Buying every close with no signal at all, a stop 100 below, and otherwise out at the first open that shows a gain.
const plain = bars.slice(0, -1).map((bar, i) => { for (const next of bars.slice(i + 1)) { if (next.o > bar.c || next.o <= bar.c - 100) return next.o - bar.c; if (next.l <= bar.c - 100) return -100; } return null; });
const closed = plain.filter(item => item !== null), noSignal = {entries:plain.length, closed:closed.length, wins:closed.filter(item => item > 0).length};
must(noSignal, {entries:27, closed:26, wins:19});
Object.assign(exports, {depths, rise, held, runs, usual, after, near, chance, real, example, trades, dropped, noSignal, figures});
