/* Three books read against the TWSE daily bars, and the counts two of them can be compared with. */
const {day, span, t, line, box, css, frame, size, n, round1, source, panel, ohlc} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const mean = list => list.reduce((sum, item) => sum + item, 0) / list.length, high = list => Math.max(...list.map(bar => bar.h)), low = list => Math.min(...list.map(bar => bar.l));
const named = list => list.map(bar => bar.date.slice(5) + '：' + ohlc(bar)).join('；');
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };

// How far a break of 11/25-11/27 came back: the middle, then the far edge, then the near edge again.
const range = span('11-25', '11-27'), after = span('11-30', '12-22'), trap = {top:high(range), bottom:low(range), extreme:high(after)};
trap.middle = (trap.top + trap.bottom) / 2;
trap.first = after.find(bar => bar.l <= trap.middle).date.slice(5); trap.strong = after.find(bar => bar.l <= trap.bottom).date.slice(5);
trap.back = after.find(bar => bar.date.slice(5) > trap.strong && bar.h >= trap.top).date.slice(5); trap.short = day(trap.strong).c;
must(trap, {top:2180, bottom:2020, extreme:2350, middle:2100, first:'12-09', strong:'12-11', back:'12-21', short:2010});
{
  const title = '跌回中央、跌到另一邊、又回來', bars = span('11-25', '12-22');
  add('trap-how-far-back', 'bp2-failed-breakout', 11, title, '台積電日線。區間取 11/25 到 11/27：上緣 2,180、中央 2,100、下緣 2,020。11/30 突破後，12/09 最低 2,100 碰到中央，12/11 最低 2,000 跌破下緣，12/21 最高 2,200 又超過上緣。' + named(bars), 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電日線；區間取 11/25 到 11/27', 18, muted),
    panel({y:100, h:372, bars, low:1890, high:2390, every:5, levels:[{p:trap.top, label:'2,180'}, {p:trap.middle, label:'2,100', tone:'muted'}, {p:trap.bottom, label:'2,020', tone:'blue'}], zones:[{from:trap.bottom, to:trap.top}],
      tags:[{d:'12-02', at:'h', text:'最高 2,350', size:18}, {d:'12-09', at:'l', text:'碰到中央', size:18, tone:'rust', dy:6}, {d:'12-11', at:'l', text:'跌破下緣', size:18, tone:'rust', dy:6, dx:-34}, {d:'12-21', at:'h', text:'又超過上緣', size:18, tone:'rust', dy:-6, dx:-14}]}),
    t(30, 504, '淺色：區間 2,020 到 2,180。', 19), t(30, 540, source, 17, muted),
  ], {alt:'台積電 11/25 到 12/22：突破 2,180 後最高到 2,350，12/09 跌到區間中央 2,100，12/11 跌破下緣 2,020，12/21 又超過 2,180。', caption:'三種確認方法出自 Schwager；區間、日期與價格由本站選取。12/10 除息 7 元，價格沒有還原。'});
}

// The same rule twice within a few days: once at a high, once at a low.
const twoB = {top:high(span('12-08', '12-17')), peak:day('12-18'), next:day('12-21'), floor:low(span('11-20', '12-15')), dip:day('12-16')};
must([twoB.top, twoB.peak.h, twoB.peak.c, twoB.next.h, twoB.next.c, twoB.floor, twoB.dip.l, twoB.dip.c], [2160, 2165, 2125, 2200, 2195, 1970, 1960, 2020]);
{
  const title = '同一個規則，一次對，一次錯', bars = span('12-08', '12-22');
  add('two-b-both-ways', 'bp2-reversal-evidence', 8, title, '台積電日線。12/16 最低 1,960，低於 11/20 與 11/23 的低點 1,970，收 2,020；12/18 最高 2,165，高於 12/10 的 2,160，收 2,125；12/21 收 2,195。' + named(bars), 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電日線，12/08 到 12/22', 18, muted),
    panel({y:100, h:372, bars, low:1915, high:2245, every:2, levels:[{p:twoB.top, label:'2,160'}, {p:twoB.floor, label:'1,970', tone:'blue'}],
      tags:[{d:'12-16', at:'l', text:'低 1,960，收 2,020', size:18, tone:'blue', dy:6}, {d:'12-18', at:'h', text:'高 2,165，收 2,125', size:18, tone:'rust', dy:-10, dx:-58}, {d:'12-21', at:'h', text:'又創新高', size:18, dy:-8, dx:4}]}),
    t(30, 504, '藍線 1,970 是 11/20 與 11/23 的最低價。', 19), t(30, 540, source, 17, muted),
  ], {alt:'台積電：12/16 跌破 1,970 後收回 2,020，之後上漲；12/18 超過 2,160 後收 2,125，下一個交易日又創新高。', caption:'規則出自 Sperandeo；例子由本站從日線挑出，只有兩次，不能算成功率。'});
}

// Bulkowski, 41,702 pairs of peaks in 468 stocks, 2010-2019: the fall after the second peak.
const drops = [['高 4% 左右', 16, 199], ['高 3% 左右', 14, 322], ['高 2% 左右', 12, 685], ['高 1% 左右', 10, 1872], ['高不到 1%', 7, 6456]], usual = 10;
const pooled = drops.reduce((sum, row) => sum + row[1] * row[2], 0) / drops.reduce((sum, row) => sum + row[2], 0);
must([round1(pooled), drops.reduce((sum, row) => sum + row[2], 0)], [8.4, 9534]);
{
  const title = '第二個高點越高，之後平均跌越多', k = 20, x0 = 178;
  add('second-peak-drop', 'bp2-reversal-evidence', 8, title, '第二個高點比第一個高 4%、3%、2%、1%、不到 1% 時，之後平均跌 16%、14%、12%、10%、7%；次數是 199、322、685、1,872、6,456。所有高點之後，平常平均跌 10%。', 520, [
    t(30, 48, title, 25, bold), t(30, 80, '第二個高點比第一個高多少，之後平均跌幾 %', 18, muted), box(22, 100, 596, 304),
    drops.map(([name, fall, count], i) => { const y = 122 + i * 50; return [t(38, y + 22, name, 19, bold), '<rect x="' + x0 + '" y="' + y + '" width="' + fall * k + '" height="32" rx="6" fill="' + (fall > usual ? '#e0a878' : '#c3d3e2') + '"/>', t(x0 + 12, y + 23, fall + '%', 19, bold), t(604, y + 23, n(count) + ' 次', 17.5, end + ' ' + muted)]; }),
    line(x0 + usual * k, 110, x0 + usual * k, 372, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'), t(x0 + usual * k, 394, '平常 10%', 18, mid + ' ' + rust + ' ' + bold),
    t(30, 440, '9,534 次裡，6,456 次只高不到 1%，跌得比平常少。', 19.5, bold), t(30, 492, '數字：Thomas Bulkowski，468 檔美股，2010 到 2019 年。', 17, muted),
  ], {alt:'第二個高點高 4%、3%、2%、1%、不到 1%，之後平均跌 16%、14%、12%、10%、7%；平常的高點平均跌 10%。', caption:'本站依 Bulkowski 公布的表格整理。跌幅從最高點量到最低點，不是交易的獲利。', basis:'notes'});
}

// Sperandeo's three conditions at the November low, and the same advance measured from two starting points.
const base = span('11-13', '12-16'), first = day('11-13'), second = day('11-16'), slope = second.h - first.h;
const lineAt = date => first.h + slope * base.findIndex(bar => bar.date.slice(5) === date);
const three = {line:lineAt('11-24'), one:day('11-24').c, lowest:low(span('11-13', '11-24')), two:day('11-25').l, rally:day('11-24').h, three:day('11-30').c, peak:high(span('11-30', '12-16')), end:day('12-16').l, exit:day('12-07').o};
must(three, {line:2110, one:2230, lowest:1970, two:2020, rally:2230, three:2280, peak:2350, end:1960, exit:2215});
const gain = {fromLow:round1((three.peak / three.lowest - 1) * 100), fromSignal:round1((three.peak / three.three - 1) * 100), lost:three.three - three.exit};
must(gain, {fromLow:19.3, fromSignal:3.1, lost:65});
{
  const title = '三個條件都到齊，後來還是跌破前低';
  add('three-conditions-then-new-low', 'bp2-reversal-evidence', 9, title, '台積電日線。趨勢線從 11/13 最高 2,390 連到 11/16 最高 2,350。11/24 收 2,230 越過趨勢線；11/25 最低 2,020 沒有破 1,970；11/30 收 2,280 高過 2,230。12/16 最低 1,960，跌破 1,970。' + named(base), 590, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電日線，11/13 到 12/16', 18, muted),
    panel({y:100, h:372, bars:base, low:1915, high:2430, every:4, levels:[{p:three.lowest, label:'1,970', tone:'blue'}, {p:three.rally, label:'2,230'}],
      draw:({px, py}) => [line(px(0), py(first.h), px(9), py(first.h + slope * 9), '#4b5d6e', 'stroke-width="2.5"'), [['11-24', 7, 2262, '1'], ['11-25', 8, 1992, '2'], ['11-30', 11, 2322, '3']].map(([, i, p, mark]) => '<circle cx="' + px(i) + '" cy="' + py(p) + '" r="13" fill="#9b4a12"/>' + t(px(i), py(p) + 7, mark, 19, 'fill="#fff" ' + bold + ' ' + mid)).join('')],
      tags:[{d:'12-02', at:'h', text:'2,350', size:18, dx:6}, {d:'12-16', at:'l', text:'1,960', size:18, tone:'rust', dy:2, dx:-6}]}),
    t(30, 504, '從最低點 1,970 算到 2,350：漲 19.3%。', 19.5), t(30, 534, '從條件到齊的 2,280 算到 2,350：漲 3.1%。', 19.5, rust + ' ' + bold), t(30, 570, source, 17, muted),
  ], {alt:'台積電：11/24 越過趨勢線，11/25 沒有破低，11/30 高過前一次反彈的高點；之後最高 2,350，12/16 跌到 1,960。', caption:'三個條件出自 Sperandeo；趨勢線與日期由本站選取。12/10 除息 7 元，價格沒有還原。'});
}

// Faith's edge ratio: the average best move divided by the average worst move after an entry.
const edges = [['擲銅板進場', '約 1.0', 1, 0], ['只看突破訊號', '1.20', 1.2, 0], ['只看方向，隨便進場', '1.27', 1.27, 1], ['方向加突破訊號', '1.33', 1.33, 1]];
const every = span('11-13', '12-22'), windows = every.map((bar, i) => ({bar, i, next:every.slice(i + 1, i + 5)})).filter(item => item.i >= 3 && item.next.length === 4)
  .map(({bar, i, next}) => ({date:bar.date.slice(5), up:Math.max(0, high(next) - bar.c), down:Math.max(0, bar.c - low(next)), broke:bar.c > high(every.slice(i - 3, i))}));
const ratio = list => ({count:list.length, up:round1(mean(list.map(item => item.up))), down:round1(mean(list.map(item => item.down))), edge:+(mean(list.map(item => item.up)) / mean(list.map(item => item.down))).toFixed(2)});
const daily = {all:ratio(windows), broke:ratio(windows.filter(item => item.broke)), from:windows[0].date, to:windows.at(-1).date};
{
  const title = '只看方向，優勢比就超過突破訊號', k = 250, x0 = 40;
  add('direction-before-signal', 'brooks-context-first', 7, title, '優勢比：擲銅板約 1.0，只看突破訊號 1.20，只看方向隨便進場 1.27，方向加突破訊號 1.33。1996 到 2006 年，28 個美國期貨市場，看進場後 70 天。', 520, [
    t(30, 48, title, 25, bold), t(30, 80, '優勢比：平均最多走對多少 ÷ 平均最多走錯多少', 18, muted), box(22, 100, 596, 322),
    edges.map(([name, shown, value, tone], i) => { const y = 118 + i * 74; return [t(x0, y + 20, name, 19.5, bold), '<rect x="' + x0 + '" y="' + (y + 30) + '" width="' + round1(value * k) + '" height="26" rx="6" fill="' + (tone ? '#9fc0dd' : '#cfd9e2') + '"/>', t(x0 + round1(value * k) + 12, y + 51, shown, 20, bold)]; }),
    line(x0 + k, 142, x0 + k, 410, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'),
    t(30, 454, '虛線是 1.0：兩邊走得一樣遠，沒有優勢。', 19.5, rust + ' ' + bold), t(30, 494, '數字：Curtis Faith《海龜投資法則》第 5 章，看進場後 70 天。', 17, muted),
  ], {alt:'優勢比：擲銅板約 1.0，只看突破訊號 1.20，只看方向隨便進場 1.27，兩者一起 1.33。', caption:'本站依書裡的數字畫成；擲銅板的 1.0 看的是 5 到 50 天。優勢比不是獲利，也沒有計入成本。', basis:'notes'});
}

// 100 random runs over three and a half years: 17 had a better MAR than the best system, 7 of them also a higher return.
const runs = {total:100, better:17, both:7};
{
  const title = '100 次隨機，有 17 次贏過最好的系統', gap = 34;
  add('lucky-runs-beat-the-system', 'pa3-research-register', 8, title, '每一格代表一次隨機進場的模擬，共 100 次。17 次的 MAR 高於最好系統的 1.54，其中 7 次連報酬率也高於 52.2%。', 560, [
    t(30, 48, title, 25, bold), t(30, 80, '一格是一次模擬，進場時間由擲銅板決定', 18, muted), box(22, 100, 596, 366),
    Array.from({length:runs.total}, (_, i) => '<rect x="' + (150 + i % 10 * gap) + '" y="' + (114 + Math.floor(i / 10) * gap) + '" width="28" height="28" rx="6" fill="' + (i < runs.both ? '#9b4a12' : i < runs.better ? '#e0a878' : '#d3dde6') + '"/>'),
    t(30, 498, '深色 7 次：報酬率與 MAR 都贏。淺橘色 10 次：只有 MAR 贏。', 19, bold), t(30, 540, '數字：Curtis Faith《海龜投資法則》第 11 章，2003 到 2006 年。', 17, muted),
  ], {alt:'100 次隨機模擬：17 次的 MAR 贏過最好的系統，其中 7 次連報酬率也贏。', caption:'本站依書裡的數字畫成，格子的位置沒有意義。MAR 是每年報酬除以最大連續虧損。', basis:'notes'});
}
Object.assign(exports, {trap, twoB, drops, usual, pooled, three, gain, daily, runs, figures});
