/* Sixth group of figures on real 2330 daily bars: chart notes, order validity, replay audit, position, journal.
   Prices come from dist/reading/tsmc-2330-daily.json through the chart kit; orders, book sizes and times are assumptions. */
const kit = require('./tsmc-chart-kit.cjs');
const {day, span, n, t, line, box, css, source, frame, panel, chartFigure, size} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';
const edge = Math.max(...span('12-08', '12-18').map(bar => bar.h));
need(edge === 2165 && day('12-21').c === 2195 && day('12-22').c === 2145, 'note prices');

{ // Two versions of the same note
  const title = '第 1 版不改，新的收盤寫在第 2 版';
  const svg = frame(640, 770, title, about + '事前上緣 2,165。12/21 收 2,195，第 1 版寫事實、推論與下一步。12/22 收 2,145，第 2 版依事前條件把延續假說降級。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-15 至 12-22 日線，單位：元', 18, css.muted),
    panel({y:98, h:300, bars:span('12-15', '12-22'), low:1940, high:2230, left:150, levels:[{p:edge, label:'事前上緣 2,165'}], tags:[{d:'12-21', at:'h', text:'收 2,195', tone:'blue'}, {d:'12-22', at:'l', text:'收 2,145', tone:'rust', dx:-4}]}),
    box(22, 416, 596, 146), t(42, 448, '第 1 版｜12/21 收盤後', 20, css.bold), t(42, 480, '事實：收盤 2,195 高於事前上緣 2,165', 18.5), t(42, 510, '推論：可能留在區間外延續，尚未確認', 18.5), t(42, 540, '下一步：若 12/22 收回 2,165 以下，更新假說', 18.5, css.blue),
    box(22, 578, 596, 116, '#f8efe6'), t(42, 610, '第 2 版｜12/22 收盤後追加', 20, css.bold), t(42, 642, '事實：收盤 2,145，低於上緣 2,165', 18.5), t(42, 672, '更新：依事前條件，延續假說降級；第 1 版保留', 18.5, css.rust), t(30, 744, source, 14.5, css.muted)]);
  add('louie-notes-append-version', svg, title, '事前上緣 2,165。第 1 版寫於 12/21 收 2,195 之後，第 2 版寫於 12/22 收 2,145 之後，依事前條件把延續假說降級，第 1 版保留。', '兩個收盤是台積電真實日線；筆記文字由本站編寫，沒有任何成交。', {afterSection:5});
}
{ // Order conditions against a research deadline
  need(day('12-01').o === 2270 && day('11-30').c === 2280, 'order example');
  const title = '候選到期，委託不會自動跟著取消';
  const row = (y, name, now, later, tone) => [box(22, y, 596, 96), t(42, y + 40, name, 22, css.bold), t(130, y + 38, now, 18.5), t(130, y + 72, later, 18.5, css[tone])];
  const svg = frame(640, 620, title, '假設 12/01 09:00:05 買進台積電限價 2,270、2 張；賣方 2,270 有 1 張、2,275 有 3 張。IOC 成交 1 張、取消 1 張；FOK 整筆取消；ROD 成交 1 張，剩 1 張排隊，10:20 成交時已超過 10:15 的研究期限。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 80, '假設 12/01 09:00:05 買進台積電限價 2,270、2 張', 19), t(30, 110, '賣方 2,270 有 1 張、2,275 有 3 張（假設）；候選期限 10:15 前', 18, css.muted),
    row(130, 'IOC', '成交 1 張，剩 1 張立即取消', '10:15 之後：沒有剩單', 'muted'), row(238, 'FOK', '2,270 只有 1 張，整筆取消，0 張', '10:15 之後：沒有剩單', 'muted'), row(346, 'ROD', '成交 1 張，剩 1 張掛在 2,270', '10:20 第 2 張成交：晚於期限，另記計畫外', 'rust'),
    t(30, 482, 'ROD 當日有效，到收盤才失效。', 19), t(30, 512, '要讓研究期限生效，得在 10:15 前自己刪單。', 19, css.bold), t(30, 552, '2,270 是 12/01 的真實開盤價；張數、順序與時間是假設。', 17, css.muted), t(30, 594, source, 14.5, css.muted)]);
  add('candidate-expiry-vs-order-tif', svg, title, '限價 2,270 買 2 張，賣方 2,270 只有 1 張。IOC 成交 1 張後取消；FOK 整筆取消；ROD 成交 1 張、剩 1 張排隊，10:20 成交時已超過 10:15 的候選期限。', '委託條件的意思依證交所英文交易制度頁。委託簿張數與成交時間是題目假設。', {afterSection:5});
}
const bar17 = day('11-17');
need(bar17.o === 2195 && bar17.h === 2270 && bar17.l === 2155 && bar17.c === 2170, '11/17 bar');
{ // Plan first, then the bar
  const title = '先記計畫，再揭開 11/17';
  const svg = chartFigure({title, sub:'台積電 2026-11-13 至 11-17 日線，單位：元', desc:about + '11/16 收盤後記停損 2,160、目標 2,265。11/17 開 2,195、高 2,270、低 2,155、收 2,170，兩個價位同一天都到過。', height:380,
    chart:{bars:span('11-13', '11-17'), low:2130, high:2410, barWidth:46, left:112, levels:[{p:2265, label:'目標 2,265', tone:'blue'}, {p:2160, label:'停損 2,160'}], tags:[{d:'11-17', at:'h', text:'高 2,270'}, {d:'11-17', at:'l', text:'低 2,155', dy:-2}],
      under:({px, at, dx}) => '<rect x="' + (px(at('11-17')) - dx / 2).toFixed(1) + '" y="106" width="' + dx.toFixed(1) + '" height="330" fill="#eef2f6"/>'},
    rows:['11/16 收盤後：記停損 2,160、目標 2,265。', '11/17 開盤 2,195：假設在這裡模擬進場。', ['揭開後兩個價位都到過，日線看不出先後。', css.rust], ['灰底那根在作答前先遮住。', css.muted]]});
  add('louie-replay-audit-map', svg, title, '台積電 11/16 收盤後先記停損 2,160、目標 2,265。11/17 最高 2,270、最低 2,155，同一天都越過。', '價格是台積電真實日線；進場、停損與目標是題目假設。先遮住 11/17 再作答。');
}
{ // Same assumed path, two targets fixed beforehand
  const title = '同一條假設路徑，兩個事前目標';
  const pts = [['09:00', 2195], ['09:30', 2230], ['10:10', 2160], ['11:20', 2265], ['12:30', 2155], ['13:30', 2170]];
  const top = 98, h = 320, low = 2140, high = 2285, py = p => +(top + 26 + (high - p) / (high - low) * (h - 70)).toFixed(1), px = i => 160 + i * 86;
  const lvl = (p, text, tone) => [line(118, py(p), 602, py(p), tone === 'blue' ? '#1f5d99' : '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(110, py(p) + 6, text, 16.5, css[tone] + ' ' + css.end)];
  const svg = frame(640, 600, title, about + '11/17 開 2,195、高 2,270、低 2,155、收 2,170。假設 09:30 到 2,230、10:10 到 2,160、11:20 到 2,265。目標 2,230 的版本先停利，每股賺 35 元；目標 2,265 的版本先停損，每股虧 35 元。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 11/17；盤中順序與時間是假設', 18, css.muted), box(22, top, 596, h), lvl(2265, '目標 2,265', 'blue'), lvl(2230, '目標 2,230', 'blue'), lvl(2160, '停損 2,160', 'rust'),
    '<polyline points="' + pts.map(([, p], i) => px(i) + ',' + py(p)).join(' ') + '" fill="none" stroke="#18394f" stroke-width="3"/>', pts.map(([, p], i) => '<circle cx="' + px(i) + '" cy="' + py(p) + '" r="5" fill="#18394f"/>'), pts.map(([time], i) => t(px(i), top + h - 12, time, 15, css.muted + ' ' + css.mid)),
    t(30, 454, '目標 2,230：09:30 先停利，每股 ＋35 元。', 19, css.blue), t(30, 484, '目標 2,265：10:10 先停損，每股 −35 元。', 19, css.rust), t(30, 514, '11:20 才到 2,265，不能改寫已結束的紀錄。', 19), t(30, 544, '兩個版本的初始風險都是 2,195 − 2,160 = 35 元。', 19, css.muted), t(30, 580, source, 14.5, css.muted)]);
  add('replay-fixed-target-order', svg, title, '台積電 11/17 的假設路徑：2,195、2,230、2,160、2,265。目標 2,230 先停利，每股賺 35 元；目標 2,265 先在 2,160 停損，每股虧 35 元。', '開高低收是真實日線；中間的先後與時間是本站假設，未計成本。', {afterSection:6});
}
{ // Two similar bars in different places
  const a = day('12-16'), b = day('12-21');
  need(a.c - a.o === 40 && b.c - b.o === 35 && 2350 - a.c === 330 && 2350 - b.c === 155, 'similar bars');
  const title = '兩根棒很像，離上緣差一倍以上';
  const svg = chartFigure({title, sub:'台積電 2026-12-02 至 12-21 日線，單位：元', desc:about + '區間 1,970 至 2,350。12/16 開 1,980、收 2,020，實體 40 元，距上緣 330 元。12/21 開 2,160、收 2,195，實體 35 元，距上緣 155 元。', height:390,
    chart:{bars:span('12-02', '12-21'), low:1930, high:2390, levels:[{p:2350}, {p:1970}],
      draw:({py, px, at}) => [['12-16', 330, 'rust', '#9b4a12'], ['12-21', 155, 'blue', '#1f5d99']].map(([d, gap, tone, ink]) => { const x = px(at(d)); return [line(x, py(2348), x, py(day(d).h) - 6, ink, 'stroke-width="2" stroke-dasharray="3 4"'), t(x - 8, py(2350 - gap / 2) + 6, gap + ' 元', 17, css[tone] + ' ' + css.end)]; })},
    rows:['12/16：實體 40 元，收在當天高檔，靠近下緣。', '12/21：實體 35 元，收在當天高檔，在區間中段。', ['距離只描述位置，不是獲利，也不保證會走到。', css.muted]]});
  add('louie-context-pairs-location', svg, title, '台積電區間 1,970 至 2,350。12/16 實體 40 元、收 2,020，距上緣 330 元；12/21 實體 35 元、收 2,195，距上緣 155 元。', '虛線是收盤價到上緣的距離。12/10 除息，價格未還原。');
}
{ // One candidate, several entries in the log
  const id = '2330:20261221:D:LONG:v1', title = '同一個識別碼，只追加，不改寫';
  const step = (y, h, name, rows, fill) => [box(22, y, 596, h, fill || '#fff'), t(42, y + 34, name, 20, css.bold), rows.map(([text, style], i) => t(42, y + 66 + i * 30, text, 18.5, style || ''))];
  const svg = frame(640, 790, title, about + '識別碼 ' + id + '。A：12/21 收 2,195 高於上緣 2,165，只觀察。B：12/22 收 2,145 回到 2,165 以下，追加更新。盤後：重新整理看到兩次仍是 1 個候選，沒有成交。週末：只挑一項流程問題。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 80, id, 20, css.blue + ' ' + css.bold), t(30, 108, '台積電真實日線；只觀察，沒有送單', 18, css.muted),
    step(126, 146, 'A｜12/21 收盤', [['事實：收 2,195，高於上緣 2,165'], ['假說：可能延續，尚未確認'], ['動作：只觀察，等 12/22']]), step(286, 116, 'B｜12/22 收盤追加', [['收 2,145，回到 2,165 以下'], ['更新延續假說；A 的文字不改', css.rust]]),
    step(416, 146, '盤後', [['重新整理又看到一次：候選數仍是 1'], ['交易損益：不適用（未成交）'], ['不寫成「避開虧損」', css.rust]]), step(576, 86, '週末', [['只挑一項流程問題，例如是否按時保存']]),
    t(30, 700, '開放資料檔 12/22 05:20 才更新 12/21 的資料，', 18, css.muted), t(30, 728, '取得時間和寫入時間要另外記。', 18, css.muted), t(30, 766, source, 14.5, css.muted)]);
  add('practice-journal-before-after-map', svg, title, '同一個識別碼 ' + id + '。A：12/21 收 2,195 高於上緣 2,165，只觀察。B：12/22 收 2,145 回到 2,165 以下，追加更新、A 不改。盤後：重新整理看到兩次仍是一個候選，沒有成交，交易損益不適用。週末：只挑一項流程問題。', '台積電真實日線，與上方表格及「圖例與測驗」共用同一個識別碼與 2,165／2,195／2,145，不是 Galen 原文範例或真實帳戶紀錄。筆記備份只由讀者自行保存，不上傳公開儲存庫。');
}
const wan = v => n(Math.round(v / 1e4));
const total = bars => bars.reduce((sum, bar) => sum + bar.shares, 0);
const before = (date, count) => { const at = kit.data.bars.indexOf(day(date)); return kit.data.bars.slice(at - count, at); };
const hbar = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + kit.round1(w) + '" height="' + h + '" rx="4" fill="' + fill + '"/>';
function pair({title, sub, desc, left, right, height = 300, rows}) {
  const top = 134, body = []; let at = top + height + 36;
  for (const row of rows) { const [text, style = ''] = [].concat(row); body.push(t(30, at, text, 19, style)); at += 30; }
  const part = (x, p) => [t(x + 8, top - 12, p.title, 19, css.bold), panel({x, y:top, w:292, h:height, left:66, right:10, ...p.chart})];
  return frame(640, at + 18, title, desc + source + '。', [t(30, 46, title, 25, css.bold), t(30, 78, sub, 18, css.muted), part(22, left), part(326, right), body, t(30, at, source, 14.5, css.muted)]);
}
{ // Similar volume, different progress
  const a = span('12-10', '12-11'), b = span('12-08', '12-09');
  need(wan(total(a)) === '6,805' && wan(total(b)) === '6,936' && day('12-09').c - day('12-11').c === 110 && day('12-07').c - day('12-09').c === 20, 'effort');
  const title = '量差不多，一段跌 110 元，一段跌 20 元';
  const svg = chartFigure({title, sub:'台積電 2026-12-07 至 12-11 日線，單位：元', desc:about + '乙 12/08 與 12/09 成交約 6,936 萬股，收盤 2,140 到 2,120。甲 12/10 與 12/11 成交約 6,805 萬股，收盤 2,120 到 2,010。', height:360,
    chart:{bars:span('12-07', '12-11'), low:1960, high:2260, barWidth:38, tags:[{d:'12-08', at:'h', text:'乙', size:20, tone:'blue', dx:52}, {d:'12-10', at:'h', text:'甲', size:20, tone:'rust', dx:52}, {d:'12-07', at:'l', text:'收 2,140'}, {d:'12-09', at:'l', text:'收 2,120', tone:'blue'}, {d:'12-11', at:'l', text:'收 2,010', tone:'rust'}]},
    rows:[['乙 12/08–12/09：約 6,936 萬股，收盤跌 20 元。', css.blue], ['甲 12/10–12/11：約 6,805 萬股，收盤跌 110 元。', css.rust], '只有價量差異，看不出是誰在買賣。', ['12/10 除息 7 元，價格未還原。', css.muted]]});
  add('wyckoff-effort-effort-result', svg, title, '台積電乙段 12/08、12/09 成交約 6,936 萬股，收盤 2,140 到 2,120；甲段 12/10、12/11 成交約 6,805 萬股，收盤 2,120 到 2,010。', '成交股數是證交所公布的全日量，沒有主動買賣方向。', {afterSection:1});
}
{ // Same close, different ranges
  const a = day('11-20'), b = day('12-15');
  need(a.c === 2000 && b.c === 2000 && a.h - a.l === 90 && b.h - b.l === 20, 'same close');
  const title = '兩天都收 2,000，棒幅差 70 元';
  const svg = pair({title, sub:'台積電真實日線，兩圖價格比例相同', height:300, desc:about + '11/20 高 2,060、低 1,970、收 2,000，棒幅 90 元。12/15 高 2,015、低 1,995、收 2,000，棒幅 20 元。',
    left:{title:'11/20', chart:{bars:[a], low:1955, high:2075, barWidth:54, levels:[{p:2000}], tags:[{d:'11-20', at:'h', text:'高 2,060'}, {d:'11-20', at:'l', text:'低 1,970', dy:-2}]}},
    right:{title:'12/15', chart:{bars:[b], low:1955, high:2075, barWidth:54, levels:[{p:2000}], tags:[{d:'12-15', at:'h', text:'高 2,015'}, {d:'12-15', at:'l', text:'低 1,995'}]}},
    rows:['11/20：棒幅 90 元，約 8,818 萬股。', '12/15：棒幅 20 元，約 3,616 萬股。', ['只看收盤折線，兩天是同一個點。', css.rust]]});
  add('wyckoff-close-vs-range', svg, title, '台積電 11/20 高 2,060、低 1,970；12/15 高 2,015、低 1,995。兩天都收 2,000，棒幅 90 元與 20 元。', '虛線是共同的收盤價 2,000。棒幅要用同一根棒的最高價與最低價計算。', {afterSection:5});
}
{ // Similar relative volume, different result
  const a = day('12-08'), b = day('12-11'), ra = a.shares / (total(before('12-08', 5)) / 5), rb = b.shares / (total(before('12-11', 5)) / 5);
  need(ra.toFixed(2) === '1.23' && rb.toFixed(2) === '1.24' && a.h - a.l === 45 && b.h - b.l === 35, 'relative volume');
  const title = '相對量都約 1.23 倍，收盤差很多';
  const svg = chartFigure({title, sub:'台積電 2026-12-07 至 12-11 日線，單位：元', desc:about + '12/08 量是前五日平均的 1.23 倍，棒幅 45 元，收盤跌 10 元。12/11 量是 1.24 倍，棒幅 35 元，跳空後收盤跌 100 元。', height:350,
    chart:{bars:span('12-07', '12-11'), low:1960, high:2260, barWidth:38, tags:[{d:'12-08', at:'h', text:'1.23 倍', tone:'blue'}, {d:'12-11', at:'h', text:'1.24 倍', tone:'rust'}]},
    rows:[['12/08：棒幅 45 元，收盤比前一天低 10 元。', css.blue], ['12/11：棒幅 35 元，收盤比前一天低 100 元。', css.rust], '跳空不算在棒幅裡，要另看收盤位移。']});
  add('wyckoff-same-relative-volume-results', svg, title, '台積電 12/08 相對量 1.23 倍、棒幅 45 元、收盤跌 10 元；12/11 相對量 1.24 倍、棒幅 35 元、收盤跌 100 元。', '基準是各自前五個交易日的平均成交股數，由本站自訂。', {afterSection:7});
}
{ // Range, true range, quoted spread
  const p = day('12-16'), b = day('12-17');
  need(b.h - b.l === 45 && b.h - p.c === 85 && p.c < b.l, 'true range');
  const title = '45、85 和 5，量的是三件事';
  const svg = chartFigure({title, sub:'台積電 2026-12-16 與 12-17 日線，單位：元', desc:about + '12/16 收 2,020。12/17 高 2,105、低 2,060：棒幅 45 元，真實波幅 85 元。假設同時最佳買 2,090、最佳賣 2,095，報價差 5 元。', height:350,
    chart:{bars:[p, b], low:1945, high:2125, barWidth:54, left:112, right:150, levels:[{p:p.c, label:'前收 2,020', tone:'muted'}],
      draw:({py, px}) => { const x = px(1) + 48, y = px(1) + 92, m = (at, from, to, tone, ink) => [line(at, py(from), at, py(to), ink, 'stroke-width="3"'), line(at - 7, py(from), at + 7, py(from), ink, 'stroke-width="3"'), line(at - 7, py(to), at + 7, py(to), ink, 'stroke-width="3"')]; return [m(x, 2105, 2060, 'blue', '#1f5d99'), m(y, 2105, 2020, 'rust', '#9b4a12'), t(x + 8, py(2050) + 2, '45', 18, css.blue + ' ' + css.mid), t(y + 12, py(2060) + 6, '85', 18, css.rust)]; }},
    rows:['棒幅：高 2,105 − 低 2,060 = 45 元。', '真實波幅：高 2,105 − 前收 2,020 = 85 元。', '報價差：最佳賣 2,095 − 最佳買 2,090 = 5 元（假設）。', ['最佳買賣價沒有公開日資料，是題目假設。', css.muted]]});
  add('wyckoff-spread-tr-quote', svg, title, '台積電 12/16 收 2,020；12/17 高 2,105、低 2,060。棒幅 45 元，真實波幅 85 元；假設最佳買 2,090、賣 2,095，報價差 5 元。', '真實波幅把前一天收盤到當天的跳空也算進去。', {afterSection:8});
}
{ // Same elapsed days inside the week
  const weeks = [['11-30', '12-04'], ['12-07', '12-11'], ['12-14', '12-18']].map(([from, to]) => span(from, to));
  const first = weeks.map(w => total(w.slice(0, 2))), whole = weeks.map(total), base = (first[0] + first[1]) / 2, baseAll = (whole[0] + whole[1]) / 2, late = weeks.map(w => total(w.slice(2)));
  need(wan(first[2]) === '6,529' && wan(base) === '9,066' && (first[2] / base).toFixed(2) === '0.72' && (whole[2] / baseAll).toFixed(2) === '1.07' && (late[2] / ((late[0] + late[1]) / 2)).toFixed(2) === '1.42', 'week to date ' + [first[2] / base, whole[2] / baseAll]);
  const title = '同進度比較：前兩天 0.72 倍，整週 1.07 倍';
  const row = (y, name, now, avg, ratio, tone) => [t(42, y + 24, name, 20, css.bold), t(150, y + 58, '本週', 17, css.end), hbar(160, y + 38, now / 2e8 * 300, 26, tone), t(170 + now / 2e8 * 300, y + 57, wan(now) + ' 萬', 17), t(150, y + 92, '前兩週平均', 17, css.end), hbar(160, y + 72, avg / 2e8 * 300, 26, '#c9dcee'), t(170 + avg / 2e8 * 300, y + 91, wan(avg) + ' 萬', 17), t(596, y + 24, ratio + ' 倍', 21, css.bold + ' ' + css.end)];
  const svg = frame(640, 560, title, about + '12/14 這一週前兩天成交約 6,529 萬股，前兩週的前兩天平均約 9,066 萬股，0.72 倍；整週約 19,482 萬股，前兩週平均約 18,198 萬股，1.07 倍。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/14 至 12/18 這一週的成交股數', 18, css.muted), box(22, 98, 596, 116), row(98, '前兩天', first[2], base, '0.72', '#8fb7dd'), box(22, 228, 596, 116), row(228, '整週', whole[2], baseAll, '1.07', '#8fb7dd'),
    t(30, 380, '12/15 收盤時，只能算出 0.72 倍。', 19), t(30, 410, '1.07 倍要等 12/18 收盤；後三天是 1.42 倍。', 19), t(30, 440, '6,529 ÷ 18,198 = 0.36 混用了兩種窗口。', 19, css.rust), t(30, 484, '基準只有前兩週，由本站自訂。', 18, css.muted), t(30, 534, source, 14.5, css.muted)]);
  add('relative-volume-matched-elapsed-time', svg, title, '台積電 12/14 這一週，前兩天成交約 6,529 萬股，是前兩週同期平均的 0.72 倍；整週約 19,482 萬股，是平均的 1.07 倍；後三天是 1.42 倍。', '同進度要和同進度比。整週的倍數在 12/15 收盤時還不知道。', {afterSection:9});
}
{ // One bar read four ways
  const b = day('12-16');
  need(b.l === 1960 && b.c === 2020 && day('11-20').l === 1970, 'four readings');
  const title = '四種讀法，共用同一根收回 1,970 的日線';
  const cell = (x, y, name, a, c) => [box(x, y, 292, 112), t(x + 18, y + 34, name, 20, css.bold), t(x + 18, y + 66, a, 17.5), t(x + 18, y + 94, c, 17, css.muted)];
  const svg = frame(640, 720, title, about + '12/16 低 1,960、收 2,020，回到 1,970 上方。價格行為看越界與收回；威科夫列為回測候選，補看成交股數；ICT 記低點穿越，待查位移；訂單流缺少分類成交與深度。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-14 至 12-16 日線，單位：元', 18, css.muted),
    panel({y:98, h:260, bars:span('12-14', '12-16'), low:1940, high:2095, barWidth:44, left:120, levels:[{p:1970, label:'下緣 1,970'}], tags:[{d:'12-16', at:'l', text:'低 1,960', tone:'rust', dx:62, dy:-14}, {d:'12-16', at:'h', text:'收 2,020', tone:'blue'}]}),
    cell(22, 376, '價格行為', '低 1,960，收回 1,970 上方', '再看下一段是否延續'), cell(326, 376, '威科夫', '同一次收回，回測候選', '補看前段結構與成交股數'), cell(22, 502, 'ICT', '同一低點被穿越', '位移與時段另核對'), cell(326, 502, '訂單流', '只有開高低收', '缺分類成交與深度資料'),
    t(30, 652, '四個名稱來自同一根棒，不是四份獨立證據。', 19, css.rust), t(30, 696, source, 14.5, css.muted)]);
  add('school4-comparison-map', svg, title, '台積電 12/16 低 1,960、收 2,020，回到 1,970 上方。價格行為、威科夫、ICT 與訂單流共用這一根日線，各自還缺不同的資料。', '下緣 1,970 是 11/20 與 11/23 的最低價。四種讀法能記下的事實相同，待查的資料不同。');
}
module.exports = {figures:out};
if (require.main === module) for (const [id, f] of Object.entries(out)) console.log(id, f.width + 'x' + f.height);
