/* Second group of figures on real 2330 daily bars: breakouts, range position, channels, second entry, reversal.
   Prices come from dist/reading/tsmc-2330-daily.json through the chart kit; orders and accounts are assumptions. */
const kit = require('./tsmc-chart-kit.cjs');
const {day, span, label, n, t, line, box, css, source, frame, panel, chartFigure, size} = kit;
const hi = (from, to) => Math.max(...span(from, to).map(bar => bar.h));
const lo = (from, to) => Math.min(...span(from, to).map(bar => bar.l));
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };

const boxA = {h:hi('11-25', '11-27'), l:lo('11-25', '11-27')};   // 2,020-2,180
const edgeB = hi('12-08', '12-18');                              // 2,165
const outer = {h:hi('11-16', '12-02'), l:lo('11-16', '12-02')};  // 1,970-2,350
const mid = (outer.h + outer.l) / 2;
need(boxA.h === 2180 && boxA.l === 2020 && edgeB === 2165 && outer.h === 2350 && outer.l === 1970, 'range edges');
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';

function twoPanels({title, sub, desc, left, right, height = 300, rows}) {
  const w = 292, top = sub ? 134 : 108;
  const part = (x, p) => [t(x + 8, top - 12, p.title, 19, css.bold), panel({x, y:top, w, h:height, left:66, right:10, ...p.chart})];
  let at = top + height + 36;
  const body = rows.map(row => { const [text, style = ''] = [].concat(row); const el = t(30, at, text, 19, style); at += 30; return el; });
  return frame(640, at + 18, title, desc + source + '。', [t(30, 46, title, 25, css.bold), sub && t(30, 78, sub, 18, css.muted), part(22, left), part(326, right), body, t(30, at, source, 14.5, css.muted)]);
}

{ // Two breakouts, two next days
  const a = day('11-30'), a2 = day('12-01'), b = day('12-21'), b2 = day('12-22');
  need(a2.c > boxA.h && b.c > edgeB && b2.c < edgeB, 'follow-through closes');
  const title = '同樣突破，隔天一次留在外側、一次收回';
  const svg = twoPanels({title, sub:'台積電真實日線，單位：元', height:320,
    desc:about + '左：11/30 收 ' + n(a.c) + '，高於上緣 2,180；12/01 低 ' + n(a2.l) + '、收 ' + n(a2.c) + '，留在外側。右：12/21 收 ' + n(b.c) + '，高於上緣 2,165；12/22 收 ' + n(b2.c) + '，收回線內。',
    left:{title:'A｜11/30 突破 2,180', chart:{bars:span('11-25', '12-01'), low:2000, high:2380, levels:[{p:boxA.h}], tags:[{d:'11-30', at:'h', text:'收 ' + n(a.c), dy:-2, dx:-14}, {d:'12-01', at:'h', text:'收 ' + n(a2.c), tone:'blue', dy:-6, dx:-8}]}},
    right:{title:'B｜12/21 突破 2,165', chart:{bars:span('12-16', '12-22'), low:1930, high:2310, levels:[{p:edgeB}], tags:[{d:'12-21', at:'h', text:'收 ' + n(b.c), dy:-2, dx:-14}, {d:'12-22', at:'l', text:'收 ' + n(b2.c), tone:'rust', dy:4, dx:-4}]}},
    rows:['A：12/01 最低 ' + n(a2.l) + '，整根都在 2,180 之上。', 'B：12/22 收 ' + n(b2.c) + '，比 2,165 低 ' + (edgeB - b2.c) + ' 元，收回線內。', ['A 後來在 12/07 也收回線內；12/01 當天還不知道。', css.muted]]});
  add('bp2-breakout-followthrough-evidence', svg, title, '台積電兩次突破：11/30 收 2,280，隔天 12/01 低 2,270、收 2,280，留在上緣 2,180 外；12/21 收 2,195，隔天 12/22 收 2,145，收回上緣 2,165 內。', '兩條上緣都在突破前就能畫出來。圖上價格是台積電真實日線，只用來對照隔天的收盤位置，不是買賣建議。');
}
{
  const title = '11/30 突破之後，逐日看收盤在哪一側';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-08 日線，單位：元', desc:about + '前三天高點 2,180。11/30 收 2,280 突破，12/02 收 2,310，12/04 收 2,260，12/07 收 2,140 回到線內。', height:360,
    chart:{bars:span('11-25', '12-08'), low:2000, high:2380, levels:[{p:boxA.h, start:'11-27'}], tags:[{d:'11-30', at:'h', text:'突破', tone:'blue'}, {d:'12-02', at:'h', text:n(day('12-02').h)}, {d:'12-07', at:'l', text:'收回', tone:'rust'}]},
    rows:['11/30 收 2,280：收在 2,180 外側，只確定突破。', '12/01 至 12/04 四天都收在外側，最高到 2,350。', '12/07 收 2,140：到這天才能記收回。']});
  add('bp2-breakout-followthrough-replay-overview', svg, title, '台積電 11/25 至 12/08 日線。上緣 2,180；11/30 收 2,280 突破，12/04 收 2,260 仍在外側，12/07 收 2,140 收回。', '這張圖含後續結果，做逐步練習時請先不要看。2,180 從 11/27 收盤後才存在。');
}
{ // Inside bar after a breakout
  const a = day('12-02'), b = day('12-03'), c = day('12-04'), d = day('12-07'), edge = day('11-24').h;
  need(b.h <= a.h && b.l >= a.l && b.c > edge && c.c > edge && d.c < edge && hi('11-18', '11-27') === edge, 'inside bar');
  const title = '內包棒之後兩天，才收回 2,230 以下';
  const svg = chartFigure({title, sub:'台積電 2026-12-01 至 12-08 日線，單位：元', desc:about + '上緣 2,230 是 11/24 的漲停價。12/03 高 2,330、低 2,280，包在 12/02 的 2,350 與 2,280 之內。12/04 收 2,260 仍在線外，12/07 收 2,140 收回。', height:350,
    chart:{bars:span('12-01', '12-08'), low:2080, high:2380, levels:[{p:edge}, {p:a.l, tone:'muted'}], tags:[{d:'12-03', at:'h', text:'內包', tone:'blue'}, {d:'12-04', at:'l', text:'收 2,260'}, {d:'12-07', at:'l', text:'收 2,140', tone:'rust', dy:2}]},
    rows:['12/03：高低價都沒有超出 12/02，收 2,315，仍在線外。', '12/04：跌破兩天共同低點 2,280，收盤還在 2,230 外側。', '12/07：收 2,140，依「收在外側」的條件，這天取消候選。']});
  add('followthrough-inside-bar-branches', svg, title, '台積電 12/02 高 2,350、低 2,280；12/03 高 2,330、低 2,280 是內包棒。12/04 收 2,260，仍高於 2,230；12/07 收 2,140，收回線內。', '低點相同也算包在前一天之內。灰色虛線是兩天共同低點 2,280，橘色虛線是事前上緣 2,230。', {afterSection:7});
}
{ // Volume shrinks on both next days
  const pairs = [['11-30', '12-01', boxA.h], ['12-21', '12-22', edgeB]];
  const wan = v => n(Math.round(v / 1e4));
  const title = '兩個隔天量都縮小，收盤位置不同';
  const top = 104, rowsOut = [];
  const ratios = pairs.map(([a, b]) => day(b).shares / day(a).shares);
  need(ratios[0].toFixed(3) === '0.598' && ratios[1].toFixed(3) === '0.822', 'volume ratios');
  pairs.forEach(([a, b, edge], i) => {
    const y = top + i * 206, A = day(a), B = day(b), scale = 330 / 6800;
    const bar = (yy, item, fill) => ['<rect x="150" y="' + yy + '" width="' + kit.round1(item.shares / 1e4 * scale) + '" height="30" rx="4" fill="' + fill + '"/>', t(142, yy + 21, label(item), 18, css.end), t(162 + item.shares / 1e4 * scale, yy + 21, wan(item.shares) + ' 萬股', 18)];
    rowsOut.push(box(22, y, 596, 190), t(42, y + 32, (i ? 'B' : 'A') + '｜上緣 ' + n(edge), 20, css.bold), bar(y + 48, A, '#8fb7dd'), bar(y + 90, B, '#c9dcee'),
      t(42, y + 160, '隔天是突破日的 ' + (ratios[i] * 100).toFixed(1) + '%；收 ' + n(B.c) + (B.c > edge ? '，在上緣外側' : '，回到上緣內'), 19, B.c > edge ? css.blue : css.rust));
  });
  const svg = frame(640, 590, title, about + '11/30 成交 6,730 萬股，12/01 4,025 萬股，是 59.8%，收 2,280 在外側；12/21 成交 2,884 萬股，12/22 2,371 萬股，是 82.2%，收 2,145 回到線內。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電真實日線的成交股數', 18, css.muted), rowsOut, t(30, 546, '量縮得比較少的那一次，反而收回線內。只有兩次，不能當統計。', 18.5), t(30, 574, source, 14.5, css.muted)]);
  add('breakout-same-volume-close-side', svg, title, '11/30 成交 6,730 萬股、12/01 4,025 萬股，是 59.8%，收 2,280 在 2,180 外側；12/21 成交 2,884 萬股、12/22 2,371 萬股，是 82.2%，收 2,145，回到 2,165 以內。', '成交股數取自台積電真實日線。這張圖比較收盤位置，不推論買賣雙方的意圖。', {afterSection:8});
}
{ // Failed breakout overview
  const title = '收在 2,180 外側、收回、再站上、又收回';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-22 日線，單位：元', desc:about + '上緣 2,180。11/30 收 2,280，12/07 收 2,140，12/16 最低 1,960、收 2,020，12/21 收 2,195，12/22 收 2,145。', height:390,
    chart:{bars:span('11-25', '12-22'), low:1930, high:2380, levels:[{p:boxA.h, start:'11-27'}, {p:outer.l, tone:'muted'}], tags:[{d:'11-30', at:'l', text:'①', size:20, tone:'blue'}, {d:'12-07', at:'l', text:'②', size:20, tone:'rust'}, {d:'12-16', at:'h', text:'③', size:20}, {d:'12-21', at:'h', text:'④', size:20, tone:'blue'}, {d:'12-22', at:'l', text:'⑤', size:20, tone:'rust'}]},
    rows:['① 11/30 收 2,280，收在上緣外。', '② 12/07 收 2,140，收回線內；多單候選取消或重評。', '③ 12/16 最低 1,960、收 2,020，只有盤中跌破 1,970。', '④ 12/21 收 2,195，重新站上。⑤ 12/22 收 2,145，又收回。', ['五筆紀錄各有日期，後面的事件不會抹掉前面的。', css.muted]]});
  add('bp2-failed-breakout-replay-overview', svg, title, '台積電日線與上緣 2,180：11/30 收 2,280 突破，12/07 收 2,140 收回，12/21 收 2,195 重新站上，12/22 收 2,145 又收回。12/16 最低 1,960、收 2,020。', '這張圖含後續結果，做逐步練習時請先不要看。12/10 除息，每股 7 元，價格未還原。');
}
{ // Range position
  const A = day('12-14'), B = day('12-18');
  need(A.o - 50 === day('12-15').l && B.o - 50 === B.l, 'both stops touched');
  const title = '停損都是 50 元，到中線的空間差 110 元';
  const svg = chartFigure({title, sub:'台積電 2026-12-02 至 12-22 日線，單位：元', desc:about + '區間 1,970 至 2,350，中線 2,160。A 假設以 12/14 開盤 2,045 買進、停損 1,995，到中線 115 元。B 假設以 12/18 開盤 2,155 買進、停損 2,105，到中線 5 元。', height:380,
    chart:{bars:span('12-02', '12-22'), low:1930, high:2390, left:92, levels:[{p:outer.h}, {p:mid, tone:'muted', label:'中 ' + n(mid)}, {p:outer.l}], tags:[{d:'12-14', at:'h', text:'A', size:21, tone:'blue'}, {d:'12-18', at:'h', text:'B', size:21, tone:'blue'}]},
    rows:['A：2,045 買進、停損 1,995，到中線 115 元。', 'B：2,155 買進、停損 2,105，到中線 5 元。', ['12/15 最低 1,995、12/18 最低 2,105：兩筆都碰到停損價。', css.rust], ['成交與停損是題目假設。空間較大不等於會成功。', css.muted]]});
  add('bp2-range-location-table', svg, title, '台積電區間 1,970 至 2,350、中線 2,160。A 成交 2,045、停損 1,995，距中線 115 元；B 成交 2,155、停損 2,105，距中線 5 元。', '兩個候選的成交價取自當天真實開盤價，買進與停損是題目假設。上表另給的障礙 2,110 是 12/11 跳空缺口的上緣。');
}
{
  const title = '從上緣走到下緣，再回到中段';
  const svg = chartFigure({title, sub:'台積電 2026-12-03 至 12-22 日線，單位：元', desc:about + '區間 1,970 至 2,350。12/04 最高 2,335 後回落，12/16 最低 1,960、收 2,020，12/22 收 2,145。', height:360,
    chart:{bars:span('12-03', '12-22'), low:1930, high:2390, levels:[{p:outer.h}, {p:outer.l}], tags:[{d:'12-16', at:'l', text:'1,960', tone:'rust', dy:-2}, {d:'12-21', at:'h', text:'2,200'}]},
    rows:['12/04 最高 2,335、收 2,260：靠近上緣後回落。', '12/16 最低 1,960、收 2,020：超過下緣後收回。', '12/22 收 2,145：回到中段，上下都還有空間。']});
  add('bp2-range-location-replay-overview', svg, title, '台積電 12/03 至 12/22 日線在 1,970 至 2,350 之間：12/04 最高 2,335 後回落，12/16 最低 1,960 後收回，12/22 收 2,145。', '這張圖含後續結果，做逐步練習時請先不要看。區間在 12/02 收盤後才畫得出來。');
}
{ // Inner and outer range
  need(day('11-30').c - boxA.h === 100 && outer.h - day('11-30').c === 70 && day('12-02').h === outer.h, 'nested range');
  const title = '已出內框，仍在外框內';
  const svg = chartFigure({title, sub:'台積電 2026-11-23 至 12-07 日線，單位：元', desc:about + '內框上緣 2,180，外框上緣 2,350。11/30 收 2,280，高於內框 100 元，距外框上緣 70 元。12/02 最高 2,350、收 2,310。', height:360,
    chart:{bars:span('11-23', '12-07'), low:1940, high:2390, zones:[{from:boxA.l, to:boxA.h, start:'11-25', fill:'#e6eef5'}], levels:[{p:outer.h, label:'外 2,350'}, {p:boxA.h, label:'內 2,180', tone:'blue'}, {p:outer.l, label:'外 1,970'}], left:92, tags:[{d:'11-30', at:'h', text:'收 2,280', tone:'blue', dx:-12}, {d:'12-02', at:'h', text:'2,350', dy:-2}]},
    rows:['11/30 收 2,280：比內框上緣高 100 元，距外框上緣 70 元。', '12/02 最高碰到 2,350，收 2,310，沒有收在外框外。', ['站上 2,180 不等於突破 2,350，中間差 170 元。', css.muted]]});
  add('range-inner-and-outer-close', svg, title, '內框 2,020 至 2,180、外框 1,970 至 2,350。11/30 收 2,280，在內框外、外框內，距外框上緣 70 元；12/02 最高 2,350、收 2,310。', '外框兩個邊界是 11/16 高點與 11/20 低點，11/30 之前就已出現。', {afterSection:8});
}
{ // Shared band
  const A = span('11-30', '12-03'), B = span('12-07', '12-10');
  const band = bars => [Math.max(...bars.map(x => x.l)), Math.min(...bars.map(x => x.h))];
  need(band(A).join() === '2280,2295' && band(B).join() === '2140,2135', 'bands');
  const title = '外框差不多寬，一組有共同帶，一組沒有';
  const svg = twoPanels({title, sub:'台積電真實日線，各取四天', height:320, desc:about + '左：11/30 至 12/03 外框 2,205 至 2,350，共同涵蓋 2,280 至 2,295。右：12/07 至 12/10 外框 2,100 至 2,235，最大低點 2,140 高於最小高點 2,135，沒有共同帶。',
    left:{title:'甲｜外框寬 145 元', chart:{bars:A, low:2190, high:2365, zones:[{from:2280, to:2295, fill:'#ffe2b8'}], levels:[{p:2295, label:'2,295', tone:'muted', dy:0}, {p:2280, label:'2,280', tone:'muted', dy:14}]}},
    right:{title:'乙｜外框寬 135 元', chart:{bars:B, low:2075, high:2250, levels:[{p:2140, label:'2,140', tone:'muted', dy:0}, {p:2135, label:'2,135', tone:'muted', dy:16}]}},
    rows:['甲：四根都涵蓋 2,280–2,295，共同帶寬 15 元。', '乙：最大低點 2,140 高於最小高點 2,135，沒有共同帶。', '乙的收盤是 2,140、2,130、2,120、2,110，一路往下。']});
  add('shared-range-four-bars', svg, title, '台積電 11/30 至 12/03 四根日線共同涵蓋 2,280 至 2,295；12/07 至 12/10 四根沒有共同價位，收盤每天低 10 元。', '左右兩圖的價格比例相同。12/10 除息，每股 7 元，價格未還原。', {afterSection:9});
}
{ // Tight and broad channels
  const title = '兩段都往上，中間的回檔深度不同';
  const svg = twoPanels({title, sub:'台積電真實日線，兩圖價格比例相同', height:380, desc:about + '左：12/16 最低 1,960 漲到 12/17 最高 2,105，12/18 最低 2,105，沒有回落。右：11/23 最低 1,970 漲到 11/24 漲停價 2,230，11/25 最低 2,020，回落 210 元，之後到 12/02 最高 2,350。',
    left:{title:'較緊密｜12/16–12/21', chart:{bars:span('12-16', '12-21'), low:1930, high:2380, tags:[{d:'12-16', at:'l', text:'1,960'}, {d:'12-17', at:'h', text:'2,105', dx:-6}, {d:'12-18', at:'l', text:'2,105', tone:'blue'}, {d:'12-21', at:'l', text:'2,145', tone:'blue'}]}},
    right:{title:'較寬幅｜11/23–12/02', chart:{bars:span('11-23', '12-02'), low:1930, high:2380, every:2, tags:[{d:'11-23', at:'l', text:'1,970'}, {d:'11-24', at:'h', text:'2,230'}, {d:'11-25', at:'l', text:'2,020', tone:'rust'}, {d:'12-02', at:'h', text:'2,350'}]}},
    rows:['較緊密：漲 145 元後回落 0 元；下一次回落 20 元。', '較寬幅：漲 260 元後回落 210 元，吐回約 80.8%。', ['11/24 開盤就鎖在漲停價，全天只有 2,230 一個價格。', css.muted]]});
  add('bp2-trend-channel-two-paths', svg, title, '台積電兩段上行：12/16 至 12/21 回落 0 元與 20 元；11/23 至 12/02 先漲 260 元，再回落 210 元。', '左右圖的價格比例相同。回吐比例以前一段漲幅為分母，供比較用。');
}
{
  const title = '同一段上行：先深回檔，再逐日墊高';
  const svg = chartFigure({title, sub:'台積電 2026-11-23 至 12-04 日線，單位：元', desc:about + '11/24 漲停 2,230，11/25 最低 2,020，之後低點逐日上移到 12/02，12/04 收 2,260 跌破前兩天低點。', height:370,
    chart:{bars:span('11-23', '12-04'), low:1940, high:2390, tags:[{d:'11-24', at:'h', text:'漲停 2,230'}, {d:'11-25', at:'l', text:'2,020', tone:'rust'}, {d:'12-02', at:'h', text:'2,350'}, {d:'12-04', at:'l', text:'2,255', tone:'rust'}]},
    rows:['11/25 最低 2,020：前一天漲幅幾乎全部吐回。', '11/26 至 12/02：低點逐日上移，回檔變淺。', '12/04 收 2,260：出現較大的反向棒，先改寫強度。']});
  add('bp2-trend-channel-replay-overview', svg, title, '台積電 11/23 至 12/04 日線：11/24 漲停 2,230，11/25 最低 2,020，12/02 最高 2,350，12/04 收 2,260。', '這張圖含後續結果，做逐步練習時請先不要看。');
}
{ // Second entry
  need(day('12-04').h > day('12-03').h && day('12-08').h < day('12-07').h && day('12-09').h < day('12-08').h && day('12-10').h > day('12-09').h, 'second entry highs');
  const title = '第二次進場：比較高點，不數陽線';
  const svg = chartFigure({title, sub:'台積電 2026-12-02 至 12-11 日線，單位：元', desc:about + '12/04 高 2,335 越過 12/03 高 2,330，第一次觸發。12/07 至 12/09 高點下移。12/10 高 2,160 越過 12/09 高 2,135，第二次觸發。12/11 開 2,010。', height:370,
    chart:{bars:span('12-02', '12-11'), low:1970, high:2390, tags:[{d:'12-04', at:'h', text:'第一次', tone:'blue', dy:-2}, {d:'12-10', at:'h', text:'第二次', tone:'blue', dy:-2}, {d:'12-11', at:'l', text:'跳空', tone:'rust'}]},
    rows:['12/03 高 2,330 → 12/04 高 2,335：第一次觸發。', '12/07、12/08、12/09 高點 2,235、2,150、2,135：回落。', '12/09 高 2,135 → 12/10 高 2,160：第二次觸發。', ['12/11 開在 2,010，低於 12/09 低點 2,100：第二次也失敗。', css.rust]]});
  add('bp2-second-entry-table', svg, title, '台積電 12/03 高 2,330 至 12/04 高 2,335 是第一次觸發；12/07 至 12/09 回落；12/09 高 2,135 至 12/10 高 2,160 是第二次；12/11 跳空開 2,010。', '觸發只表示高點越過前一天高點，不等於帳戶成交。12/08、12/09 都是陽線，但高點下移，不算觸發。');
}
{
  const title = '兩次嘗試之後：11/23 至 12/15';
  const svg = chartFigure({title, sub:'台積電 2026-11-23 至 12-15 日線，單位：元', desc:about + '11/23 最低 1,970 到 12/02 最高 2,350 是先前上行。12/04 與 12/10 兩次越過前一天高點，12/11 跳空到 2,010。', height:370,
    chart:{bars:span('11-23', '12-15'), low:1930, high:2390, tags:[{d:'11-23', at:'l', text:'1,970'}, {d:'12-02', at:'h', text:'2,350'}, {d:'12-04', at:'l', text:'第一次', tone:'blue'}, {d:'12-10', at:'h', text:'第二次', tone:'blue'}, {d:'12-15', at:'l', text:'1,995'}]},
    rows:['先前上行：1,970 → 2,350。', '第一次 12/04、第二次 12/10：都越過前一天高點。', '兩次之後都沒有續漲；計數本身不保證優勢。']});
  add('bp2-second-entry-replay-overview', svg, title, '台積電 11/23 最低 1,970 上行到 12/02 最高 2,350，回檔中 12/04 與 12/10 兩次越過前一天高點，12/15 最低 1,995。', '這張圖含後續結果，做逐步練習時請先不要看。');
}
{ // Trigger is not a fill
  const title = '圖上觸發相同，帳戶成交不同';
  const col = (x, name, a, b, c, tone) => [box(x, 176, 292, 226), t(x + 18, 210, name, 21, css.bold), t(x + 18, 250, a, 18.5), t(x + 18, 284, b, 18.5), line(x + 18, 304, x + 274, 304, '#dce3ed'), t(x + 18, 340, '圖上：已觸發', 19, css.blue), t(x + 18, 376, c, 20, css.bold + ' ' + tone)];
  const svg = frame(640, 510, title, about + '12/09 高 2,135，12/10 開 2,160，開盤即越過。假設甲開盤前收到取消確認，成交 0 張；乙開盤時仍在等取消確認，09:00:04 收到 1 張成交回報。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '12/09 高 2,135；12/10 開 2,160，開盤就越過。', 19), t(30, 110, '開盤價是真實日線；委託、取消與回報時間是假設。', 18, css.muted), line(30, 134, 610, 134, '#c7d3de'), t(30, 162, '兩人都在開盤前送出取消', 19),
    col(22, '甲', '開盤前收到取消確認', '沒有成交回報', '帳戶：0 張', css.muted), col(326, '乙', '開盤時仍在等確認', '09:00:04 收到成交回報', '帳戶：1 張，2,160', css.rust),
    t(30, 440, '高點有沒有越過，看日線；自己有沒有成交，看委託回報。', 19), t(30, 486, source, 14.5, css.muted)]);
  add('second-entry-trigger-vs-fill', svg, title, '12/10 開盤 2,160 越過前一天高點 2,135。假設甲開盤前已確認取消，成交 0 張；乙尚未確認，09:00:04 成交 1 張。', '2,135 與 2,160 是台積電真實價格；兩人的委託與回報時間是題目假設。', {afterSection:7});
}
{ // High or close
  const ref = day('12-09'), b = day('12-10');
  need(b.h > ref.h && b.c < ref.h, 'high or close');
  const title = '同一根棒：最高價越過，收盤價沒有';
  const svg = chartFigure({title, sub:'台積電 2026-12-08 至 12-10 日線，單位：元', desc:about + '12/09 高 2,135 是門檻。12/10 高 2,160、收 2,110。', height:330,
    chart:{bars:span('12-08', '12-10'), low:2085, high:2180, barWidth:46, levels:[{p:ref.h}], tags:[{d:'12-10', at:'h', text:'高 2,160', tone:'blue'}, {d:'12-10', at:'l', text:'收 2,110', tone:'rust'}]},
    rows:['甲看最高價：2,160 ＞ 2,135，標「有」。', '乙看收盤價：2,110 ＜ 2,135，標「無」。', ['兩人都在收盤後判斷，差別只在用哪個欄位。', css.muted]]});
  add('second-entry-high-or-close', svg, title, '門檻是 12/09 高點 2,135。12/10 最高 2,160、收 2,110；看最高價標有，看收盤價標無。', '12/10 是除息日，每股配息 7 元，價格未還原。', {afterSection:8});
}
{ // Reversal stages
  need(day('12-04').c < day('12-01').l && day('12-07').h < day('12-04').h && day('12-07').l < day('12-04').l, 'reversal stages');
  const title = '三個階段：變慢、跌破前低、反向推進';
  const svg = chartFigure({title, sub:'台積電 2026-11-30 至 12-10 日線，單位：元', desc:about + '12/01 低 2,270。12/03 收 2,315 仍在其上；12/04 收 2,260 跌破；12/07 高 2,235、收 2,140，高低點都下移。', height:370,
    chart:{bars:span('11-30', '12-10'), low:2070, high:2390, levels:[{p:2270, start:'12-01'}], tags:[{d:'12-03', at:'h', text:'①', size:20}, {d:'12-04', at:'l', text:'②', size:20, tone:'rust'}, {d:'12-07', at:'l', text:'③', size:20, tone:'rust'}]},
    rows:['① 12/03 收 2,315：自 2,350 回落，還在 2,270 之上。', '② 12/04 收 2,260：跌破已知低點，方向仍未定。', '③ 12/07 高 2,235、收 2,140：高低點都比前一天低。', ['此時放空 2,125、停損 2,240，風險 115 元，到 2,020 只有 105 元。', css.muted]]});
  add('bp2-reversal-evidence-path', svg, title, '台積電 12/01 低點 2,270：12/03 收 2,315 仍在其上，12/04 收 2,260 跌破，12/07 高 2,235、收 2,140，高低點都下移。', '三個階段是本站的整理方式。日線只有價格，看不出賣方是平倉還是開新倉。');
}
{
  const title = '收破 2,270，和盤中跌破 1,970';
  const svg = chartFigure({title, sub:'台積電 2026-11-30 至 12-18 日線，單位：元', desc:about + '12/04 最低 2,255、收 2,260，收在 2,270 下方。12/16 最低 1,960、收 2,020，只有盤中跌破 1,970。', height:380,
    chart:{bars:span('11-30', '12-18'), low:1930, high:2390, levels:[{p:2270, start:'12-01'}, {p:1970, tone:'muted'}], tags:[{d:'12-04', at:'l', text:'收破', tone:'rust'}, {d:'12-16', at:'h', text:'收回', tone:'blue'}]},
    rows:['12/04 最低 2,255、收 2,260：盤中跌破，也收在線下。', '12/16 最低 1,960、收 2,020：盤中跌破，收盤回到線上。', ['先決定看最低價還是收盤價，再比較兩天。', css.muted]]});
  add('bp2-reversal-evidence-replay-overview', svg, title, '台積電 12/04 最低 2,255、收 2,260，收在 2,270 下方；12/16 最低 1,960、收 2,020，只有盤中跌破 1,970。', '這張圖含後續結果，做逐步練習時請先不要看。1,970 是 11/20 的最低價。');
}
{ // One sale, three account histories
  const exit = day('12-07').o, a = day('12-02').o, b = day('11-26').o;
  need(exit === 2215 && a === 2340 && b === 2150, 'opens');
  const title = '同樣賣在 2,215，三個帳戶的結果不同';
  const row = (y, name, what, result, tone) => [box(22, y, 596, 104), t(42, y + 40, name, 22, css.bold), t(84, y + 40, what, 19.5), t(84, y + 78, result, 20, css.bold + ' ' + tone)];
  const svg = frame(640, 540, title, about + '12/07 開盤 2,215。假設甲在 12/02 開盤 2,340 買進，每股 −125 元；乙在 11/26 開盤 2,150 買進，每股 ＋65 元；丙新開空單，尚未平倉。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/07 開盤價 2,215；三個帳戶都是假設', 18, css.muted),
    row(98, '甲', '12/02 以 2,340 買進，2,215 平多', '每股 −125 元', css.rust), row(214, '乙', '11/26 以 2,150 買進，2,215 平多', '每股 ＋65 元', css.blue), row(330, '丙', '原本空手，2,215 新開空單', '尚未平倉，沒有已實現損益', css.muted),
    t(30, 470, '日線只看得到 2,215 這個價格，看不出賣方是哪一種。', 19), t(30, 516, source, 14.5, css.muted)]);
  add('same-sell-different-position-histories', svg, title, '同樣在 12/07 開盤 2,215 賣出：甲由 2,340 平多，每股 −125 元；乙由 2,150 平多，每股 ＋65 元；丙新開空單，尚未平倉。', '三個開盤價是台積電真實日線；帳戶、張數與進出是題目假設，未計費用與稅。');
}
{ // Two closing-price paths
  const title = '越過上緣之後，兩個收盤都要在外側';
  const A = span('11-26', '12-02'), B = span('12-17', '12-22');
  const svg = twoPanels({title, sub:'台積電真實日線；本題只看收盤價', height:310, desc:about + '甲上緣 2,180：11/30 收 2,280，12/01 收 2,280，12/02 收 2,310，都在外側。乙上緣 2,165：12/21 收 2,195，12/22 收 2,145，收回。',
    left:{title:'甲｜上緣 2,180', chart:{bars:A, low:2090, high:2370, levels:[{p:boxA.h}], tags:[{d:'12-01', at:'h', text:'2,280', tone:'blue', dx:-6}, {d:'12-02', at:'h', text:'2,310', tone:'blue', dx:4}]}},
    right:{title:'乙｜上緣 2,165', chart:{bars:B, low:2000, high:2280, levels:[{p:edgeB}], tags:[{d:'12-21', at:'h', text:'2,195', tone:'blue'}, {d:'12-22', at:'l', text:'2,145', tone:'rust'}]}},
    rows:['甲：12/01、12/02 都收在外側，記「維持在外側」。', '乙：12/22 收 2,145，隔天就回到線內，不符合。', ['圖上標的數字是收盤價。', css.muted]]});
  add('brooks-breakout-test-accept-reject', svg, title, '甲：上緣 2,180，11/30 收 2,280 後，12/01 收 2,280、12/02 收 2,310。乙：上緣 2,165，12/21 收 2,195 後，12/22 收 2,145。', '兩條上緣都在突破前就能畫出來。「連續兩個收盤」是本題規則，不是官方參數。');
}
{ // Counting attempts across one threshold
  const edge = day('12-11').h, bars = span('12-10', '12-18');
  need(edge === 2035 && day('12-14').c > edge && day('12-15').c < edge && day('12-16').c < edge && day('12-17').c > edge, 'threshold');
  const title = '跨過同一個門檻兩次，中間先收回';
  const svg = chartFigure({title, sub:'台積電 2026-12-10 至 12-18 日線，單位：元', desc:about + '門檻 2,035 是 12/11 最高價。收盤：12/14 收 2,050 第一次跨過，12/15 收 2,000、12/16 收 2,020 收回，12/17 收 2,090 第二次跨過。', height:360,
    chart:{bars, low:1930, high:2200, levels:[{p:edge}], tags:[{d:'12-14', at:'h', text:'第一次', tone:'blue'}, {d:'12-17', at:'h', text:'第二次', tone:'blue'}]},
    rows:['12/14 收 2,050：由下往上跨過 2,035，記第一次。', '12/15 收 2,000、12/16 收 2,020：回到門檻以下。', '12/17 收 2,090：再跨過，記第二次。', ['12/18 收 2,125：中間沒有收回，不算第三次。', css.muted]]});
  add('brooks-pullback-language-map', svg, title, '門檻 2,035。台積電 12/14 收 2,050 第一次跨過，12/15、12/16 收回，12/17 收 2,090 第二次跨過。', '本題用收盤價計數。門檻取自 12/11 最高價，是本站的練習設定。');
}
module.exports = {figures:out};
if (require.main === module) for (const [id, f] of Object.entries(out)) console.log(id, f.width + 'x' + f.height);
