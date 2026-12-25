/* The whole-book guide to Dow Theory for the 21st Century: drawings of our own, from results this site recalculated.
   The book's tables themselves are not kept in this repository; only the rounded outcomes used in the drawings are. */
const {data, n, t, line, box, css, frame, size, round1, source} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, rust, blue} = css;
const lesson = 'book-dow-theory-21c', figures = {};
const add = (id, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(6)); figures[id] = {svg, ...size(svg), article:lesson, title, afterSection, ...extra}; };
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };
const median = list => { const s = [...list].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const mean = list => list.reduce((a, b) => a + b, 0) / list.length;
const signed = value => (value < 0 ? '−' : '＋') + Math.abs(value);
const bar = (x, y, w, h, fill, r = 5) => '<rect x="' + round1(x) + '" y="' + round1(y) + '" width="' + round1(w) + '" height="' + round1(Math.max(2, h)) + '" rx="' + r + '" fill="' + fill + '"/>';
const path = (points, stroke, width = 4, extra = '') => '<polyline points="' + points.map(p => p.map(round1).join(',')).join(' ') + '" fill="none" stroke="' + stroke + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"' + (extra ? ' ' + extra : '') + '/>';
const dot = (x, y, text, fill = '#17324a') => ['<circle cx="' + round1(x) + '" cy="' + round1(y) + '" r="13" fill="' + fill + '"/>', '<text x="' + round1(x) + '" y="' + round1(y + 6) + '" font-size="17" text-anchor="middle" font-weight="700" fill="#fff">' + text + '</text>'];
const book = '書：《新世紀道氏理論》，';

// Chapter 2: the four steps, drawn twice. Up is price; the two averages have separate bands.
{
  const title = '四步都走完，才是訊號', left = 52;
  const panel = (y, name, flip, words) => {
    const at = (x, v, band) => [left + x, y + (band ? 156 : 48) + (flip ? 84 - v : v)];
    const first = [[0, 6], [92, 80], [172, 26], [236, 58], [330, 8], [372, -4]].map(([x, v]) => at(x, v, 0)), second = [[0, 0], [104, 80], [162, 30], [246, 64], [352, 18], [384, 4]].map(([x, v]) => at(x, v, 1));
    const cross = left + 246 + (64 - 30) / (64 - 18) * (352 - 246);
    return [box(22, y, 596, 262), t(40, y + 28, name, 20, bold), 
      line(first[2][0], first[2][1], cross + 26, first[2][1], '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), line(second[2][0], second[2][1], cross + 26, second[2][1], '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'),
      line(cross, y + 40, cross, y + 246, '#9b4a12', 'stroke-dasharray="4 5" stroke-width="2"'), path(first, '#1f5d99'), path(second, '#6b7b88'),
      [first[1], second[1]].map(p => dot(...p, 1)), [first[2], second[2]].map(p => dot(...p, 2)), [first[3], second[3]].map(p => dot(...p, 3)), dot(cross, y + 40, 4, '#9b4a12'),
      words.map((word, i) => t(466, y + 78 + i * 38, (i + 1) + ' ' + word, 18.5, i === 3 ? rust + ' ' + bold : ''))];
  };
  add('dow-signal-steps', 2, title, '示意圖。買進：低點、反彈、拉回超過 3% 且守住低點、兩個指數都漲破反彈高點。賣出：高點、拉回、反彈超過 3% 但沒過前高、兩個指數都跌破拉回低點。藍線是工業指數，灰線是運輸指數。', 690, [
    t(30, 48, title, 25, bold), panel(72, '買進訊號', false, ['低點', '反彈', '拉回超過 3%', '兩個都漲破']), panel(348, '賣出訊號', true, ['高點', '拉回', '反彈超過 3%', '兩個都跌破']),
    t(30, 646, '藍線是工業指數，灰線是運輸指數。', 17, muted), t(30, 672, '示意圖，不是真實走勢。', 17, muted),
  ], {basis:'assumed', alt:'買進和賣出訊號各有四步：低點、反彈、拉回超過 3%、兩個指數都漲破；賣出相反。第二個指數越過的那天，訊號才完成。', caption:'本站依第 2 章的規則重畫的示意圖，不是書裡的圖。'});
}

// Chapter 3: price at each buying back against the sale before it, in per cent, 1899 to 1998 (31 times out of the market).
const back = [-7, -14, -24, -3, -23, -5, -16, 3, -72, -22, 8, -8, 20, 3, -2, 15, -9, -9, 6, -4, -1, 6, -27, 8, -3, 1, 2, -13, 14, -7, -5];
must([back.length, back.filter(v => v < 0).length, Math.min(...back), Math.max(...back)], [31, 20, -72, 20]);
{
  const title = '空手 31 次，一次特別大', k = 3, zero = 196;
  add('dow-out-of-market-gaps', 3, title, '每次賣出之後，買回的價格比賣出價高或低幾 %，依時間排列：' + back.map(v => signed(v) + '%').join('、') + '。比較低的有 20 次，比較高的有 11 次；1929 到 1933 年是 −72%。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '賣出後再買回，價格差幾 %（1899 到 1998 年）', 18, muted), box(22, 100, 596, 344),
    line(40, zero, 600, zero, '#4b5d6e', 'stroke-width="2"'), back.map((v, i) => bar(42 + i * 18, v > 0 ? zero - v * k : zero, 14, Math.abs(v) * k, i === 8 ? '#c98a55' : v > 0 ? '#c9ced4' : '#9fbfdc', 3)),
    t(222, 402, '1929 到 1933 年：−72%', 20, bold + ' ' + rust), t(430, 132, '買回比較貴：11 次', 18, muted), t(430, 330, '買回比較便宜：20 次', 18, blue),
    t(30, 482, '照訊號買賣每年 8.3%，一直持有 5.5%；', 19), t(30, 510, '少了 1929 年這一次，只剩 7.0%。', 19, bold), t(30, 542, book + '第 43、44 頁，本站重算。只算價格。', 17, muted),
  ], {basis:'notes', alt:'31 根長條，20 根向下、11 根向上；1929 到 1933 年的 −72% 比其他都長很多。', caption:'本站依書裡的買賣紀錄重算後畫成，不是書裡的圖。沒有算股利、利息和手續費。'});
}

// Chapter 4: one fall and rise, three buying signals.
{
  const days = date => (Date.parse(date) - Date.parse('1998-08-04')) / 864e5, x = date => 66 + days(date) / 272 * 470, y = v => round1(400 - (v - 7300) / (11300 - 7300) * 280);
  const rows = [['1998-09-15', 8024.39, '9/15 買進 8,024'], ['1998-11-02', 8706.50, '11/2 買進 8,707'], ['1999-05-03', 11014.70, '隔年 5/3 買進 11,015']], title = '同一段走勢，三個買點';
  must([days('1999-05-03'), Math.round((rows[2][1] / rows[0][1] - 1) * 100)], [272, 37]);
  add('dow-three-readings-1998', 4, title, '道瓊工業指數，1998 年 8 月 4 日賣出訊號 8,487 點，8 月 31 日低點 7,539 點。三種讀法的買進點：9 月 15 日 8,024 點、11 月 2 日 8,707 點、隔年 5 月 3 日 11,015 點，差 37%。', 540, [
    t(30, 48, title, 25, bold), t(30, 80, '道瓊工業指數，1998 年 8 月到 1999 年 5 月', 18, muted), box(22, 100, 596, 340),
    path([['1998-08-04', 8487.31], ['1998-08-31', 7539.07], ...rows].map(([d, v]) => [x(d), +y(v)]), '#9fb3c4', 3, 'stroke-dasharray="7 6"'),
    [['1998-08-04', 8487.31, '#6b7b88'], ['1998-08-31', 7539.07, '#6b7b88'], ...rows.map(r => [r[0], r[1], '#1f5d99'])].map(([d, v, tone]) => '<circle cx="' + round1(x(d)) + '" cy="' + y(v) + '" r="8" fill="' + tone + '"/>'),
    t(44, +y(8487.31) - 18, '8/4 賣出 8,487', 18, muted), t(x('1998-08-31') + 14, +y(7539.07) + 22, '8/31 低點 7,539', 18, muted), t(x('1998-09-15') + 16, +y(8024.39) + 8, rows[0][2], 18.5, blue + ' ' + bold), t(x('1998-11-02') + 14, +y(8706.5) + 26, rows[1][2], 18.5, blue + ' ' + bold), t(x('1999-05-03') + 14, +y(11014.7) - 18, rows[2][2], 18.5, blue + ' ' + bold + ' ' + end),
    t(30, 476, '最早和最晚的買點差 37%。', 20, rust + ' ' + bold), t(30, 506, '點和點之間只是連線，不是每天的走勢。', 17, muted), t(30, 530, book + '第 55 到 65 頁。', 17, muted),
  ], {basis:'notes', alt:'8 月 4 日賣出 8,487，8 月 31 日低點 7,539；三個買點依序是 8,024、8,707 和 11,015。', caption:'本站依書裡列出的日期與價位畫成，不是書裡的圖。'});
}

// Chapters 5 and 7: fourteen bull markets, the whole rise and what was left between the two confirmations.
const began = ['49', '57', '62', '66', '70', '74', '78', '80', '82', '87', '90', '98', '01', '02'];
const whole = [222.4, 75.1, 85.7, 32.4, 66.6, 75.7, 22.3, 34.9, 250.4, 72.5, 294.8, 55.5, 29.1, 94.5], kept = [148.9, 26.6, 25.4, -2.6, 21.8, 15.9, -4.7, -3.6, 130.4, 14.7, 167.3, 0.8, -20.0, 38.5];
const rest = list => mean([...list].sort((a, b) => b - a).slice(3));
must([median(whole), +median(kept).toFixed(1), Math.round(mean(whole)), Math.round(mean(kept)), Math.round(rest(whole)), Math.round(rest(kept)), kept.filter(v => v < 0).length], [73.8, 18.9, 101, 40, 59, 10, 4]);
{
  const title = '等確認才進出，還剩多少', k = .88, zero = 384;
  add('bull-left-after-confirmation', 5, title, '1949 年以後的 14 次多頭。' + began.map((year, i) => "'" + year + ' 年起：整段 ' + whole[i] + '%，確認後 ' + kept[i] + '%').join('；') + '。中位數：整段約 74%，確認後約 19%。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '14 次多頭，依開始的年份排列', 18, muted), box(22, 100, 596, 356),
    bar(96, 118, 18, 18, '#b9cbdb', 4), t(122, 134, '整段漲幅（道瓊）', 18), bar(96, 150, 18, 18, '#2c6aa5', 4), t(122, 166, '確認後（標普 500）', 18),
    began.map((year, i) => { const x = 38 + i * 41, v = kept[i]; return [bar(x, zero - whole[i] * k, 16, whole[i] * k, '#b9cbdb', 4), bar(x + 17, v > 0 ? zero - v * k : zero, 16, Math.abs(v) * k, v > 0 ? '#2c6aa5' : '#c98a55', 4), t(x + 17, zero + 48, year, 17, mid + ' ' + muted)]; }), line(34, zero, 606, zero, '#4b5d6e', 'stroke-width="2"'),
    t(30, 494, '中位數：整段約 74%，確認後約 19%。', 20, rust + ' ' + bold), t(30, 524, '橘色是賠錢的 4 次。橫軸是西元年的末兩位。', 17, muted), t(30, 548, book + '第 82、97、98 頁，本站重算。', 17, muted),
  ], {basis:'notes', alt:'14 次多頭，每次兩根長條：左邊是整段漲幅，右邊是等確認才進出的結果。右邊大多矮很多，1966、1978、1980 和 2001 年開始的四次是負的。', caption:'本站依書裡第 5、7 章的表重算後畫成，不是書裡的圖。兩根長條用的是不同指數，只能看出大概的差距。'});
}

// Chapter 7 of this guide: the steps on the 2330 daily closes, with 3 per cent as the least that counts.
const bars = data.bars, closes = bars.map(item => item.c), when = date => bars.findIndex(item => item.date === '2026-' + date), at = date => closes[when(date)];
must([at('11-20'), at('11-24'), at('11-26'), at('11-30'), at('12-03'), at('12-11'), at('12-14'), at('12-15'), at('12-21'), at('12-22')], [2000, 2230, 2145, 2280, 2315, 2010, 2050, 2000, 2195, 2145]);
{
  const fall = closes.slice(when('12-03'), when('12-15') + 1), bounces = fall.map((v, i) => v / Math.min(...fall.slice(0, i + 1)) - 1);
  must([round1((1 - 2145 / 2230) * 100), Math.max(...bounces) < .03, Math.round((2195 - 2000) / 20 * 10) / 10, Math.round((1 - 2000 / 2280) * 100), Math.min(...closes)], [3.8, true, 9.8, 12, 2000]);
  const title = '台積電：四步走完，之後呢？', x = i => 82 + i * 18.6, y = v => round1(404 - (v - 1960) / (2380 - 1960) * 280), p = date => [x(when(date)), +y(at(date))];
  const mark = (date, text, dx, dy, tone = '', anchor = mid) => ['<circle cx="' + round1(p(date)[0]) + '" cy="' + p(date)[1] + '" r="7" fill="#17324a"/>', t(round1(p(date)[0] + dx), round1(p(date)[1] + dy), text, 18, [anchor, tone, bold].filter(Boolean).join(' '))];
  add('tsmc-dow-steps', 6, title, '台積電收盤價，2026 年 11/13 到 12/22。11/20 低點 2,000，11/24 反彈 2,230，11/26 拉回 2,145，11/30 收 2,280 漲破。12/03 高點 2,315，12/15 跌到 2,000，12/21 反彈到 2,195，12/22 收 2,145。' + source + '。', 570, [
    t(30, 48, title, 25, bold), t(30, 80, '收盤價，反轉超過 3% 才算一段', 18, muted), box(22, 100, 596, 356),
    line(p('11-20')[0], p('11-20')[1], 604, p('11-20')[1], '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), line(p('12-03')[0], p('12-03')[1], 604, p('12-03')[1], '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), line(p('11-24')[0], p('11-24')[1], p('11-30')[0] + 12, p('11-24')[1], '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'),
    path(closes.map((v, i) => [x(i), +y(v)]), '#1f5d99', 4),
    mark('11-20', '1 低點 2,000', 0, 30), mark('11-24', '2 反彈 2,230', -12, -16), mark('11-26', '3 拉回 2,145', 6, 30), mark('11-30', '4 漲破 2,280', -8, -30, rust, end), mark('12-03', '高點 2,315', 14, -14), mark('12-15', '2,000', 0, 30), mark('12-21', '2,195', 0, -16), mark('12-22', '2,145', 4, 28),
    ['11/13', '11/20', '11/30', '12/10', '12/22'].map(d => t(round1(x(when(d.replace('/', '-')))), 446, d, 17, mid + ' ' + muted)),
    t(30, 492, '跌破 2,000 才是賣出訊號；先漲破 2,315，多頭繼續。', 19, bold), t(30, 520, '只有一檔股票、28 天，用來練習步驟。', 17, muted), t(30, 548, source, 17, muted),
  ], {alt:'低點 2,000、反彈 2,230、拉回 2,145、漲破 2,280；之後高點 2,315，又跌回 2,000，再反彈到 2,195，最後收 2,145。', caption:'台積電真實收盤價。道氏理論要兩個指數互相確認，這裡只練習找高低點。'});
}

// After the book: the author's own record on his public page, $10,000 with dividends and interest, split where the book came out.
const record = {then:[14.7, 11.0], since:[10.7, 10.3], won:[[22, 26], [9, 16]]};
must([(((16587535 / 10000) ** (1 / 54) - 1) * 100).toFixed(1), ((286.94 ** (1 / 54) - 1) * 100).toFixed(1), (((102761200 / 16587535) ** (1 / 18) - 1) * 100).toFixed(1), (((1.1086 ** 72 / 286.94) ** (1 / 18) - 1) * 100).toFixed(1)], ['14.7', '11.0', '10.7', '10.3']);
{
  const title = '書出版之後，優勢變小了', k = 11, group = (x, name, [rule, hold], [won, all]) => [t(x + 118, 132, name, 19, mid + ' ' + bold),
    [[rule, '照規則', '#2c6aa5'], [hold, '一直持有', '#b9cbdb']].map(([v, word, tone], i) => { const at = x + 30 + i * 96; return [bar(at, 350 - v * k, 78, v * k, tone, 7), t(at + 39, 340 - v * k, v.toFixed(1) + '%', 20, mid + ' ' + bold), t(at + 39, 376, word, 17, mid + ' ' + muted)]; }),
    t(x + 118, 424, all + ' 筆裡賺 ' + won + ' 筆', 19, mid + ' ' + bold), Array.from({length:all}, (_, i) => bar(x + 14 + (i % 13) * 16.2, 440 + Math.floor(i / 13) * 24, 12, 18, i < won ? '#8fb79c' : '#d8a27c', 3))];
  add('dow-after-the-book', 9, title, '每年報酬，含股利和利息。1954 到 2007 年：照規則 14.7%，一直持有 11.0%。2008 到 2025 年：照規則 10.7%，一直持有約 10.3%。書出版前 26 筆賺 22 筆，之後 16 筆賺 9 筆。', 600, [
    t(30, 48, title, 25, bold), t(30, 80, '每年平均賺多少，含股利和利息', 18, muted), box(22, 100, 596, 398),
    group(52, '1954 到 2007 年', record.then, record.won[0]), group(340, '2008 到 2025 年', record.since, record.won[1]), line(44, 350, 596, 350, '#4b5d6e', 'stroke-width="2"'),
    t(30, 534, '綠色是賺錢的交易，橘色是賠錢的。', 17, muted), t(30, 560, '來源：作者網站的公開紀錄與書裡第 185、186 頁。', 17, muted), t(30, 586, '2008 年後的一直持有是本站推算；沒有算手續費和稅。', 17, muted),
  ], {basis:'notes', alt:'1954 到 2007 年，照規則 14.7%、一直持有 11.0%；2008 到 2025 年是 10.7% 和 10.3%。賺錢的交易從 26 筆裡的 22 筆，變成 16 筆裡的 9 筆。', caption:'本站依作者公開的紀錄計算後畫成。作者用現在的規則從頭計算，其中有些規則是 2008 年以後才改的。'});
}

// Chapter 12: where the lowest close of a year falls when price has no calendar, only a rise of 7.7% a year and daily moves worth 15% a year.
const seeded = start => { let seed = start; return () => { seed = seed + 0x6D2B79F5 | 0; let v = Math.imul(seed ^ seed >>> 15, 1 | seed); v = v + Math.imul(v ^ v >>> 7, 61 | v) ^ v; return ((v ^ v >>> 14) >>> 0) / 4294967296; }; };
const lows = (years = 40000) => { const random = seeded(12), step = .15 / Math.sqrt(252), lift = Math.log(1.077) / 252; let month = 0, first = 0; for (let i = 0; i < years; i++) { let price = 0, low = 0, when = 0; for (let k = 1; k < 252; k++) { let u = 0; while (!u) u = random(); price += lift + step * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random()); if (price < low) { low = price; when = k; } } if (when < 21) month++; if (!when) first++; } return [Math.round(month / years * 100), Math.round(first / years * 100)]; };
const chance = lows(); must(chance, [29, 6]);
{
  const title = '低點在 1 月，要和 29% 比', k = 9, rows = [['落在 1 月', [['平均每個月', 8, '#dfe5ea'], ['隨機走勢', chance[0], '#b9cbdb'], ['書裡 58 年', 40, '#2c6aa5']]], ['落在第一個交易日', [['平均每一天', 0.4, '#dfe5ea'], ['隨機走勢', chance[1], '#b9cbdb'], ['書裡 58 年', 16, '#2c6aa5']]]];
  must([Math.round(23 / 58 * 100), Math.round(9 / 58 * 100), Math.round(100 / 12)], [40, 16, 8]);
  add('january-low-by-chance', 11, title, '一年的最低收盤價落在 1 月：平均每個月 8%，隨機走勢 29%，書裡 58 年是 40%。落在第一個交易日：平均每一天 0.4%，隨機走勢 6%，書裡 16%。', 500, [
    t(30, 48, title, 25, bold), t(30, 80, '一年的最低收盤價，落在開頭的年份占幾 %', 18, muted), box(22, 100, 596, 320),
    rows.map(([name, list], r) => [t(42, 134 + r * 156, name, 19, bold), list.map(([word, v, tone], i) => { const y = 148 + r * 156 + i * 38; return [t(42, y + 22, word, 18), bar(154, y, v * k, 28, tone, 6), t(164 + v * k, y + 21, v + '%', 19, bold)]; })]),
    t(30, 456, '隨機走勢：每年平均漲 7.7%、波動 15%，沒有任何月份規律。', 17, muted), t(30, 484, book + '第 181 到 183 頁；模擬是本站做的。', 17, muted),
  ], {basis:'notes', alt:'落在 1 月：平均每月 8%、隨機 29%、書裡 40%。落在第一個交易日：0.4%、6%、16%。', caption:'隨機的部分是本站模擬 40,000 年。波動從 12% 改到 18%，落在頭一個月的比例是 28% 到 33%。'});
}

module.exports = {figures};
