/* What follows bars that close near one end of their range, and why rare patterns show extreme win rates. */
const {day, span, t, line, box, css, frame, size, round1, source, panel, ohlc} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, ...extra}; };
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };

// Next-day success rates from the book, turned into one question: how often is the next close higher? A pattern that expects a fall counts as 100 minus its rate.
const closesHigh = [['錘子線', 45], ['吊人線', 100 - 65], ['高價配', 100 - 67]], closesLow = [['低價配', 67], ['倒狀錘子', 64], ['流星', 100 - 50]];
{
  const title = '同樣的形狀，隔天都比較容易跌', k = 4.6, x0 = 158, block = (rows, y0, tone) => rows.map(([name, share], i) => { const y = y0 + i * 38; return [t(x0 - 14, y + 21, name, 19, end), '<rect x="' + x0 + '" y="' + y + '" width="' + round1(share * k) + '" height="28" rx="6" fill="' + tone + '"/>', t(x0 + 12, y + 21, share + '%', 19, bold)]; });
  add('close-near-one-end', 'brooks-candle-evidence', 10, title, '隔天收高的比例。收在當天高檔的型態：錘子線 45%、吊人線 35%、高價配 33%。收在當天低檔的型態：低價配 67%、倒狀錘子 64%、流星 50%。', 510, [
    t(30, 48, title, 25, bold), t(30, 80, '隔天收盤比較高的比例', 18, muted), box(22, 100, 596, 326),
    t(42, 132, '收在當天高檔', 20, bold), block(closesHigh, 146, '#c3d3e2'), t(42, 290, '收在當天低檔', 20, bold), block(closesLow, 304, '#e0a878'),
    line(x0 + 50 * k, 140, x0 + 50 * k, 418, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'), t(x0 + 50 * k + 10, 286, '一半', 18, rust + ' ' + bold),
    t(30, 460, '錘子線和吊人線形狀一樣，只是前面的走勢不同。', 19.5, bold), t(30, 494, '原始數字：Morris《強力陰陽線完整版》第 7 章；換算由本站完成。', 17, muted),
  ], {alt:'隔天收高的比例：錘子線 45%、吊人線 35%、高價配 33%；低價配 67%、倒狀錘子 64%、流星 50%。', caption:'2,277 檔美股，1991 年底到 2004 年。預期下跌的型態，用 100% 減去書上的成功率，平盤也算在裡面。', basis:'notes'});
}

const bar = day('11-25'), shape = {lower:Math.min(bar.o, bar.c) - bar.l, body:Math.abs(bar.o - bar.c), upper:bar.h - Math.max(bar.o, bar.c)}, later = {next:day('11-26').c - bar.c, third:day('11-30').c - bar.c};
must([shape, later, day('11-13').c, day('11-20').c, bar.c], [{lower:130, body:0, upper:20}, {next:-5, third:130}, 2350, 2000, 2150]);
{
  const title = '同一根棒，兩個名字', bars = span('11-13', '11-30');
  add('one-bar-two-names', 'brooks-candle-evidence', 10, title, '台積電日線。11/25 開 2,150、高 2,170、低 2,020、收 2,150，下影線 130 元。11/13 收 2,350，11/20 收 2,000。11/26 收 2,145，11/30 收 2,280。' + bars.map(item => item.date.slice(5) + '：' + ohlc(item)).join('；'), 560, [
    t(30, 48, title, 25, bold), t(30, 80, '台積電日線，11/13 到 11/30', 18, muted),
    panel({y:100, h:340, bars, low:1900, high:2430, every:2, levels:[{p:2350, label:'2,350', tone:'muted'}, {p:2000, label:'2,000', tone:'blue'}], tags:[{d:'11-25', at:'l', text:'11/25', size:19, tone:'rust', dy:26}]}),
    t(30, 474, '從 11/13 收 2,350 看：跌下來的，叫錘子線。', 19.5), t(30, 504, '從 11/20 收 2,000 看：漲上來的，叫吊人線。', 19.5), t(30, 542, source, 17, muted),
  ], {alt:'台積電 11/25 有很長的下影線。從 2,350 看是下跌後出現，從 2,000 看是上漲後出現。', caption:'由台積電日線畫成；名稱取決於前面的趨勢從哪一天算起。'});
}

// 88 patterns grouped by how often each occurred: number of patterns, lowest and highest average success rate.
const groups = [['不到 100 次', 17, 41, 84], ['100 到 999 次', 29, 45, 56], ['1,000 到 9,999 次', 26, 47, 60], ['10,000 次以上', 16, 47, 59]];
const luck = {sixOfSeven:8 / 128, someOf17:1 - (1 - 8 / 128) ** 17};
must([groups.reduce((sum, row) => sum + row[1], 0), round1(luck.sixOfSeven * 100), Math.round(luck.someOf17 * 100)], [88, 6.3, 67]);
{
  const title = '出現次數越少，數字越極端', x = share => round1(40 + (share - 36) * 10.6);
  add('rare-patterns-extreme-rates', 'practice-pattern-laboratory', 8, title, '88 種型態依出現次數分組，平均成功率的最低與最高：' + groups.map(row => row[0] + ' ' + row[1] + ' 種，' + row[2] + '% 到 ' + row[3] + '%').join('；') + '。全部平均 51%。', 520, [
    t(30, 48, title, 25, bold), t(30, 80, '每組型態裡，平均成功率的最低到最高', 18, muted), box(22, 100, 596, 336),
    groups.map(([name, count, low, high], i) => { const y = 118 + i * 72; return [t(40, y + 18, name + '，' + count + ' 種', 19, bold), '<rect x="' + x(low) + '" y="' + (y + 28) + '" width="' + round1(x(high) - x(low)) + '" height="24" rx="12" fill="' + (i ? '#c3d3e2' : '#e0a878') + '"/>', t(x(low) - 6, y + 46, low + '%', 18, end), t(x(high) + 6, y + 46, high + '%', 18, bold), line(x(51), y + 23, x(51), y + 57, '#9b4a12', 'stroke-width="3"')]; }), t(x(51), 426, '全部平均 51%', 18, mid + ' ' + rust + ' ' + bold),
    t(30, 474, '最高的 84%，只出現過 7 次。', 20, bold), t(30, 504, '數字：Morris《強力陰陽線完整版》表 7-8；分組由本站整理。', 17, muted),
  ], {alt:'不到 100 次的 17 種型態，成功率從 41% 到 84%；100 次以上的三組都在 45% 到 60% 之間。', caption:'2,277 檔美股，1991 年底到 2004 年，一共 701,402 次。', basis:'notes'});
}
const longLower = span('11-13', '12-22').filter(item => item.h > item.l && Math.min(item.o, item.c) - item.l >= (item.h - item.l) * .55).map(item => item.date.slice(5));
must(longLower, ['11-25']);
Object.assign(exports, {closesHigh, closesLow, shape, later, groups, luck, longLower, figures});
