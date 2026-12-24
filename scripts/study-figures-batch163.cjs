/* The best setting of the past: what it did next, in ten futures markets and on the 2330 daily closes; and a losing rule turned round. */
const {data, day, n, t, line, box, css, frame, size, round1, source} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, rust, blue} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };
const signed = value => (value < 0 ? '−' : '＋') + n(Math.abs(value));

// Schwager, tables 20.1 to 20.10, counted by this site: where the best N of eight years ranked in the next two years (30 cases, 9 settings).
const next = [2, 5, 2, 4, 2, 2, 3, 4, 6], cases = next.reduce((a, b) => a + b);
must([cases, round1(next.reduce((sum, count, i) => sum + count * (i + 1), 0) / cases), next[7] + next[8]], [30, 5.4, 10]);
// Table 20.14: ten markets, three periods, US dollars.
const totals = [['事後才知道的第一名', 111070], ['九組的平均', 9660], ['前八年的第一名', 10]];
{
  const title = '前八年的第一名，後兩年排第幾？', k = 30, base = 318;
  add('best-setting-ranks-next', 'pa3-research-register', 10, title, '三十次裡，前八年第一名的設定，後兩年的名次：' + next.map((count, i) => '第 ' + (i + 1) + ' 名 ' + count + ' 次').join('，') + '。平均第 5.4 名。三輪十個市場合計：' + totals.map(([name, value]) => name + ' ' + n(value) + ' 美元').join('；') + '。', 640, [
    t(30, 48, title, 25, bold), t(30, 80, '十個期貨市場，各三輪，共 30 次', 18, muted), box(22, 100, 596, 266),
    next.map((count, i) => { const x = 44 + i * 62, tall = count * k, tone = i === 0 ? '#9cc0a8' : i > 6 ? '#e0a878' : '#c3d3e2'; return ['<rect x="' + x + '" y="' + (base - tall) + '" width="50" height="' + tall + '" rx="6" fill="' + tone + '"/>', t(x + 25, base - 14, count, 19, mid + ' ' + bold), t(x + 25, base + 30, '第' + (i + 1), 18, mid + ' ' + muted)]; }),
    line(36, round1(base - cases / 9 * k), 604, round1(base - cases / 9 * k), '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'),
    t(30, 398, '虛線：隨便挑一組時，每個名次約 3.3 次', 18, rust),
    box(22, 418, 596, 144), t(42, 450, '三輪、十個市場合計賺多少', 19, bold),
    totals.map(([name, value], i) => { const y = 480 + i * 32; return [t(42, y, name, 19), t(598, y, n(value) + ' 美元', 19, end + ' ' + bold)]; }),
    t(30, 594, '名次由本站依書中的表重算。', 17, muted), t(30, 620, '書：《史瓦格期貨技術分析》下冊，第 785 到 792 頁。', 17, muted),
  ], {basis:'notes', alt:'前八年第一名的設定，後兩年仍是第一名的只有 2 次，落到第八、九名的有 10 次。', caption:'本站依書裡的表重算後畫成，不是書裡的圖。'});
}

// The same kind of rule on 2330: close above the last N closes, long; below them, short. Two halves of 28 days, costs left out, the 12/10 dividend of 7 added back.
const bars = data.bars, closes = bars.map(bar => bar.c), last = bars.length - 1, half = bars.findIndex(bar => bar.date === '2026-12-02');
const change = closes.map((close, i) => i ? close - closes[i - 1] + (bars[i].date === '2026-12-10' ? 7 : 0) : 0);
must([bars.length, bars[0].date, bars[last].date, half], [28, '2026-11-13', '2026-12-22', 13]);
const walk = (signal, from, to) => { let side = 0, sum = 0; const turns = []; for (let i = 0; i <= to; i++) { if (i > from) sum += side * change[i]; const now = signal(i); if (now && now !== side) { side = now; turns.push({i, side}); } } return {sum, turns}; };
const breakout = N => i => { if (i < N) return 0; const before = closes.slice(i - N, i); return closes[i] > Math.max(...before) ? 1 : closes[i] < Math.min(...before) ? -1 : 0; };
const settings = [2, 3, 4, 5, 6, 7, 8], early = settings.map(N => walk(breakout(N), 0, half).sum), late = settings.map(N => walk(breakout(N), half, last).sum);
must([early, late, walk(breakout(1), 0, half).sum, walk(breakout(1), half, last).sum], [[-50, -50, -50, -150, 80, 30, 30], [168, 168, 168, -142, -142, -142, -282], 255, 208]);
{
  const title = '前半段最好的，後半段賠錢', k = .3, rows = [['前半段：11/13 到 12/02', early, 190], ['後半段：12/02 到 12/22', late, 382]];
  add('two-halves-of-2330', 'pa3-research-register', 10, title, '台積電，收盤突破前 N 天就做多或做空，不算成本。' + rows.map(([name, sums]) => name + '，' + settings.map((N, i) => 'N 等於 ' + N + ' 是 ' + sums[i] + ' 元').join('，')).join('。') + '。' + source + '。', 612, [
    t(30, 48, title, 25, bold), t(30, 80, '收盤突破前 N 天就換邊，每股賺賠幾元', 18, muted),
    rows.map(([name, sums, zero], r) => [box(22, zero - 90, 596, r ? 214 : 176), t(42, zero - 60, name, 19, bold),
      settings.map((N, i) => { const x = 46 + i * 79, sum = sums[i], tall = Math.max(3, round1(Math.abs(sum) * k)), best = N === 6; return ['<rect x="' + x + '" y="' + (sum > 0 ? round1(zero - tall) : zero) + '" width="58" height="' + tall + '" rx="5" fill="' + (best ? '#e0a878' : '#c3d3e2') + '"/>', t(x + 29, sum > 0 ? zero + 22 : zero - 8, signed(sum), 18, mid + (best ? ' ' + bold : '')), t(x + 29, zero + (r ? 110 : 72), 'N＝' + N, 17, mid + ' ' + (best ? rust + ' ' + bold : muted))]; }), line(42, zero, 598, zero, '#4b5d6e', 'stroke-width="2"')]),
    t(30, 544, 'N＝6 從第一名變成賠錢；N＝2 到 4 剛好相反。', 19, rust + ' ' + bold), t(30, 571, '不算成本；12/10 除息的 7 元已加回。', 17, muted), t(30, 597, source, 17, muted),
  ], {alt:'N＝6 前半段賺 80 元，後半段賠 142 元；N＝2、3、4 前半段賠 50 元，後半段賺 168 元。', caption:'只有 28 天，用來示範做法，不能當成證據。'});
}

// Schwager, chapter 20: a rule that made 287% in the example shown, then lost in 19 of 25 markets; and the sums of turning a losing rule round.
must([Math.round(17235 / 6000 * 100), 20473 - 17235, Math.round(3238 / 6.5 / 6000 * 100)], [287, 3238, 8]);
{
  const title = '例子很漂亮，換個地方就不同', dots = Array.from({length:25}, (_, i) => i < 19);
  add('losing-rule-turned-round', 'brooks-scalp-math', 8, title, '同一套規則：1980 年瑞士法郎一年 287%；瑞士法郎其他六年半平均每年約 8%；25 個市場裡 19 個虧錢。書裡的算例：原本方向賠 1,000、成本 2,000，合計賠 3,000；反過來方向賺 1,000、成本 2,000，合計賠 1,000 美元。', 620, [
    t(30, 48, title, 25, bold), box(22, 72, 596, 268),
    [['文章的例子：1980 年瑞士法郎', 287, '一年 287%'], ['瑞士法郎，其他六年半', 8, '平均每年約 8%']].map(([name, share, words], i) => { const y = 104 + i * 72; return [t(42, y, name, 19), '<rect x="42" y="' + (y + 10) + '" width="' + share + '" height="28" rx="6" fill="' + (i ? '#c3d3e2' : '#9cc0a8') + '"/>', t(54 + share, y + 31, words, 19, bold)]; }),
    t(42, 256, '25 個市場，1976 到 1983 年中：19 個虧錢', 19), dots.map((lost, i) => '<rect x="' + (42 + i * 22) + '" y="274" width="17" height="42" rx="4" fill="' + (lost ? '#e0a878' : '#9cc0a8') + '"/>'),
    box(22, 356, 596, 190), t(42, 390, '反過來做，成本還是要付（美元）', 19, bold), t(400, 390, '原本', 19, end + ' ' + bold), t(590, 390, '反過來', 19, end + ' ' + bold),
    [['看對或看錯方向', -1000, 1000], ['手續費與滑價', -2000, -2000], ['合計', -3000, -1000]].map(([name, was, now], i) => { const y = 426 + i * 40, sum = i === 2; return [sum ? line(42, y - 27, 598, y - 27, '#8aa4ba', 'stroke-width="2"') : '', t(42, y, name, 19, sum ? bold : ''), t(400, y, signed(was), 19, end + (sum ? ' ' + bold : '')), t(590, y, signed(now), 19, end + (sum ? ' ' + rust + ' ' + bold : ''))]; }),
    t(30, 578, '書：《史瓦格期貨技術分析》下冊，', 17, muted), t(30, 604, '第 770 到 772 頁、第 805 到 806 頁。', 17, muted),
  ], {basis:'notes', alt:'一年 287% 的例子，換到 25 個市場有 19 個虧錢；反過來做，成本照付，仍然賠 1,000 美元。', caption:'本站依書裡的數字畫成，不是書裡的圖。'});
}

// The same six-day rule on 2330. Sell tax 0.3%, brokerage 0.1425% each way; the last position is valued at the 12/22 close.
const average = i => closes.slice(i - 5, i + 1).reduce((a, b) => a + b) / 6;
const six = walk(i => i < 6 ? 0 : Math.sign(round1((average(i) - average(i - 1)) * 1000)), 0, last);
const legs = six.turns.map(({i, side}, k) => { const out = k + 1 < six.turns.length ? six.turns[k + 1].i : last; let sum = 0; for (let j = i + 1; j <= out; j++) sum += side * change[j]; return {from:bars[i].date.slice(5), side, sum, cost:turn => (closes[i] + closes[out]) * .001425 + (side * turn > 0 ? closes[out] : closes[i]) * .003}; });
const cost = turn => legs.reduce((total, leg) => total + leg.cost(turn), 0), rest = legs.slice(1);
must([six.sum, legs.length, legs[0].from, legs[0].sum, Math.round(cost(1)), Math.round(cost(-1)), Math.round(six.sum - cost(1)), Math.round(-six.sum - cost(-1)), Math.round(-rest.reduce((a, leg) => a + leg.sum - 0, 0) - rest.reduce((a, leg) => a + leg.cost(-1), 0))], [-322, 6, '11-23', -200, 75, 76, -397, 246, 59]);
must([day('11-24').o, day('11-24').l, day('11-24').c], [2230, 2230, 2230]);

module.exports = {figures};
