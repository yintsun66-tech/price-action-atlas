/* Third group of figures on real 2330 daily bars: gaps, time exits, intrabar order, trailing stops, stop fills.
   Prices come from dist/reading/tsmc-2330-daily.json through the chart kit; orders and fills are assumptions. */
const kit = require('./tsmc-chart-kit.cjs');
const {data, day, span, n, t, line, box, css, source, frame, panel, chartFigure, size} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';
const overview = '這張圖含後續結果，做逐步練習時請先不要看。';

{ // Signal bar, then a gap
  const signal = day('11-27'), next = day('11-30'), stop = signal.l - 5, target = day('11-16').h;
  need(signal.c === 2180 && next.o === 2225 && stop === 2130 && target === 2350 && signal.c === signal.h, 'signal gap');
  const title = '收盤 2,180 的計畫，隔天只能買在 2,225';
  const svg = chartFigure({title, sub:'台積電 2026-11-26 至 11-30 日線，單位：元', desc:about + '11/27 開 2,145、高 2,180、低 2,135、收 2,180。11/30 開 2,225。停損 2,130，結構目標 2,350。用 2,180 進場風險 50 元、目標距離 170 元；用 2,225 進場風險 95 元、目標距離 125 元。', height:380,
    chart:{bars:span('11-26', '11-30'), low:2090, high:2380, barWidth:46, left:112, levels:[{p:target, label:'目標 ' + n(target), dy:6}, {p:signal.c, tone:'muted', label:n(signal.c)}, {p:stop, label:'停損 ' + n(stop)}],
      draw:({py, px, at}) => [line(px(at('11-30')) - 40, py(next.o), px(at('11-30')) + 40, py(next.o), '#9b4a12', 'stroke-width="3"'), t(px(at('11-30')) - 46, py(next.o) + 6, '開 2,225', 17, css.rust + ' ' + css.end)]},
    rows:['11/27：實體 35 ÷ 振幅 45，約 77.8%，收在最高價。', '用 2,180 算：170 ÷ 50 = 3.4。', ['用 2,225 算：125 ÷ 95 ≈ 1.32。', css.rust], ['進場、停損與目標是題目假設。', css.muted]]});
  add('pp2-signal-gap-candle', svg, title, '台積電 11/27 收在最高價 2,180，隔天開 2,225。停損 2,130、目標 2,350；報酬風險比由 3.4 變成約 1.32。', '價格是台積電真實日線。棒形沒有變，改變的是隔天能買到的價格。');
}
{ // Heikin-Ashi: raw bar up, averaged bar down
  let prev = null, last = null;
  for (const bar of data.bars) {
    const c = (bar.o + bar.h + bar.l + bar.c) / 4, o = prev ? (prev.o + prev.c) / 2 : (bar.o + bar.c) / 2;
    const now = {o, c, h:Math.max(bar.h, o, c), l:Math.min(bar.l, o, c)};
    if (bar.date === '2026-12-16') { last = {raw:bar, ha:now, before:prev}; break; }
    prev = now;
  }
  const {raw, ha, before} = last;
  need(raw.c > raw.o && ha.c < ha.o && ha.o > raw.h && ha.o.toFixed(2) === '2033.57' && ha.c === 1996.25 && before.o.toFixed(2) === '2064.64' && before.c === 2002.5, 'Heikin-Ashi');
  const title = '12/16 原始棒收漲，平均 K 收跌';
  const top = 132, h = 300, w = 292, low = 1945, high = 2045;
  const pane = (x, name, bar) => [t(x + 8, top - 12, name, 19, css.bold), panel({x, y:top, w, h, bars:[{...bar, date:'2026-12-16'}], low, high, left:120, right:40, barWidth:52, levels:[]})];
  const mark = (x, price, text, tone, dy = 6) => t(x + 112, +(top + 20 + (high - price) / (high - low) * (h - 54) + dy).toFixed(1), text, 17, css.end + ' ' + css[tone]);
  const svg = frame(640, 588, title, about + '12/16 原始日線開 1,980、高 2,025、低 1,960、收 2,020。平均 K 開 2,033.57、收 1,996.25、高 2,033.57、低 1,960，以 11/13 為第一根起算。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-16；平均 K 以 11/13 為第一根起算', 18, css.muted),
    pane(22, '原始日線', raw), mark(22, raw.h, '高 2,025', 'muted', 0), mark(22, raw.c, '收 2,020', 'blue', 14), mark(22, raw.o, '開 1,980', 'blue'), mark(22, raw.l, '低 1,960', 'muted'),
    pane(326, '平均 K', ha), mark(326, ha.o, '開 2,033.57', 'rust'), mark(326, ha.c, '收 1,996.25', 'rust'), mark(326, ha.l, '低 1,960', 'muted'),
    t(30, 472, '平均 K 開盤 2,033.57，比當天最高 2,025 還高。', 19), t(30, 502, '那是算出來的價位，當天沒有成交過。', 19), t(30, 532, '模擬成交要用原始價格，不能用合成價。', 19, css.rust), t(30, 566, source, 14.5, css.muted)]);
  add('ha-price-provenance', svg, title, '台積電 12/16 原始日線開 1,980、收 2,020，收漲；平均 K 開 2,033.57、收 1,996.25，收跌。合成開盤高於當天最高 2,025。', '平均 K 由本站依公式計算，以 11/13 為第一根；起算日不同，數值會略有差別。');
}
{ // Time exit
  const entry = day('12-01').o, exit = day('12-07').o;
  need(entry === 2270 && exit === 2215 && day('12-04').c === 2260 && Math.max(...span('12-01', '12-03').map(b => b.c)) - entry === 45 && span('12-01', '12-04').every(b => b.l > 2175) && day('12-07').l < 2175, 'time exit');
  const title = '第四根收 2,260，隔天只能以 2,215 退出';
  const svg = chartFigure({title, sub:'台積電 2026-12-01 至 12-07 日線，單位：元', desc:about + '假設 12/01 開盤 2,270 進場，停損 2,175，最多四根。12/04 收 2,260 到期，12/07 開 2,215 退出，每股虧 55 元。', height:360,
    chart:{bars:span('12-01', '12-07'), low:2110, high:2380, left:92, levels:[{p:entry, tone:'blue', label:'進 2,270'}, {p:2175, label:'停 2,175'}], tags:[{d:'12-01', at:'l', text:'①'}, {d:'12-02', at:'h', text:'②'}, {d:'12-03', at:'h', text:'③'}, {d:'12-04', at:'l', text:'④ 到期', tone:'rust'}, {d:'12-07', at:'h', text:'開 2,215', tone:'rust'}]},
    rows:['①②③ 收 2,280、2,310、2,315：第三根剛好高 45 元。', '④ 12/04 收 2,260：持有滿四根，到期。', ['12/07 開盤 2,215 退出：2,215 − 2,270 = −55 元。', css.rust], ['進場、停損與四根上限是題目假設，未扣成本。', css.muted]]});
  add('pp2-time-exit-map', svg, title, '假設 12/01 開盤 2,270 進場，停損 2,175，最多四根日線。12/04 收 2,260 到期，12/07 開盤 2,215 退出，每股虧 55 元。', '價格是台積電真實日線。到期後要用下一個可用價計算，不能用 12/04 的收盤價。');
}
{ // One bar, two orders
  const bar = day('11-25'), target = 2165, stop = 2100;
  need(bar.o === 2150 && bar.h === 2170 && bar.l === 2020 && bar.c === 2150, '11/25 bar');
  const title = '同一根日線，兩種先後都可能';
  const low = 2000, high = 2190, top = 134, h = 290, w = 292;
  const path = (x, name, values, first, tone) => {
    const y = p => +(top + 24 + (high - p) / (high - low) * (h - 74)).toFixed(1), xs = values.map((_, i) => x + 84 + i * 56);
    const lvl = (p, text) => [line(x + 74, y(p), x + w - 14, y(p), '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'), t(x + 68, y(p) + 6, text, 16, css.rust + ' ' + css.end)];
    return [t(x + 8, top - 12, name, 19, css.bold), box(x, top, w, h), lvl(target, '2,165'), lvl(stop, '2,100'), '<polyline points="' + xs.map((v, i) => v + ',' + y(values[i])).join(' ') + '" fill="none" stroke="#1f5d99" stroke-width="3"/>',
      xs.map((v, i) => '<circle cx="' + v + '" cy="' + y(values[i]) + '" r="5" fill="#1f5d99"/>'), xs.map((v, i) => t(v + (i === 0 ? 4 : 0), y(values[i]) + (values[i] === bar.h ? -12 : 24), n(values[i]), 15.5, css.mid)), t(x + w / 2, top + h - 14, first, 18, css.mid + ' ' + css.bold + ' ' + tone)];
  };
  const svg = frame(640, 556, title, about + '11/25 開 2,150、高 2,170、低 2,020、收 2,150。甲先到 2,170 再到 2,020，先碰目標 2,165；乙先到 2,020 再到 2,170，先碰停損 2,100。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 11/25：開 2,150、高 2,170、低 2,020、收 2,150', 18.5, css.muted),
    path(22, '甲（假設的順序）', [bar.o, bar.h, bar.l, bar.c], '先碰目標', css.blue), path(326, '乙（假設的順序）', [bar.o, bar.l, bar.h, bar.c], '先碰停損', css.rust),
    t(30, 462, '兩條路徑的開高低收完全相同，日線分不出來。', 19), t(30, 492, '四個價格是真實的；先後順序、停損與目標是假設。', 19, css.muted), t(30, 534, source, 14.5, css.muted)]);
  add('pp2-intrabar-path-two-orders', svg, title, '台積電 11/25 開 2,150、高 2,170、低 2,020、收 2,150。甲先到 2,170，先碰目標 2,165；乙先到 2,020，先碰停損 2,100。', '折線只表示假設的先後，不是當天走勢。觸價之後，成交價仍須依委託種類與成交模型判定。');
}
{ // Fixed target against a trailing stop
  const bars = span('11-26', '12-04');
  const trail = {}; // the stop in force during each session, set after the previous close
  let stop = day('11-26').l - 5;
  for (let i = 1; i < bars.length; i++) { stop = Math.max(stop, Math.min(bars[i - 1].l, data.bars[data.bars.indexOf(bars[i - 1]) - 1].l) - 5); trail[bars[i].date.slice(5)] = Math.max(stop, day('11-26').l - 5); }
  need(['11-27', '11-30', '12-01', '12-02', '12-03', '12-04'].map(d => trail[d]).join() === '2115,2115,2130,2200,2265,2275', 'trail ' + JSON.stringify(trail));
  need(day('11-30').o - day('11-27').o === 80 && 2275 - day('11-27').o === 130 && day('12-02').o - day('12-01').o === 70 && 2275 - day('12-01').o === 5 && day('12-04').l < 2275 && day('12-04').o > 2275, 'exits');
  const title = '同一條追蹤停損，早兩天進場結果相反';
  const svg = chartFigure({title, sub:'台積電 2026-11-27 至 12-04 日線，單位：元', desc:about + '追蹤停損逐日為 2,115、2,115、2,130、2,200、2,265、2,275，12/04 最低 2,255 觸發。11/27 開盤 2,145 進場：固定目標賺 80 元，追蹤賺 130 元。12/01 開盤 2,270 進場：固定目標賺 70 元，追蹤賺 5 元。', height:380,
    chart:{bars:span('11-27', '12-04'), low:2080, high:2380, draw:({py, px, dx}) => span('11-27', '12-04').map((bar, i) => [line(px(i) - dx / 2 + 3, py(trail[bar.date.slice(5)]), px(i) + dx / 2 - 3, py(trail[bar.date.slice(5)]), '#9b4a12', 'stroke-width="3"'), t(px(i), py(Math.min(trail[bar.date.slice(5)], bar.l < trail[bar.date.slice(5)] ? bar.l : Infinity)) + 20, n(trail[bar.date.slice(5)]), 15, css.rust + ' ' + css.mid)])},
    rows:[['橘線：當天已生效的追蹤停損，只往上移。', css.rust], '11/27 以 2,145 買進：固定目標 ＋80，追蹤 ＋130。', '12/01 以 2,270 買進：固定目標 ＋70，追蹤 ＋5。', ['兩筆都在 12/04 以 2,275 觸發追蹤停損。未扣成本。', css.muted]]});
  add('pp2-target-trailing-path', svg, title, '追蹤停損由 2,115 逐步移到 2,275，12/04 觸發。11/27 以 2,145 進場，固定目標賺 80 元、追蹤賺 130 元；12/01 以 2,270 進場，固定目標賺 70 元、追蹤賺 5 元。', '價格是台積電真實日線；進場、目標與觸價成交是題目假設。12/01 進場的初始停損是 2,175，隔天起移到圖上的 2,200。');
}
{ // Stop fill against a limit exit
  const title = '跳空之後：市價退出，或限價等待';
  need(day('12-10').o === 2160 && day('12-11').o === 2010 && span('12-11', '12-16').every(b => b.h < 2085) && day('12-17').h >= 2085 && day('12-16').l === 1960, 'stop execution');
  need((150 / 65).toFixed(2) === '2.31' && (200 / 65).toFixed(2) === '3.08' && (160 / 65).toFixed(2) === '2.46' && (75 / 65).toFixed(2) === '1.15', 'R values');
  const col = (x, name, rows, end, tone) => [box(x, 196, 292, 232), t(x + 18, 230, name, 20, css.bold), rows.map((r, i) => t(x + 18, 266 + i * 30, r, 17.5)), line(x + 18, 366, x + 274, 366, '#dce3ed'), t(x + 18, 402, end, 19, css.bold + ' ' + tone)];
  const svg = frame(640, 540, title, about + '假設 12/10 以 2,160 買進，停損觸發 2,095，每股風險 65 元。12/11 開 2,010。市價退出虧 150 元，約 2.31R；限價至少 2,085，12/11 至 12/16 最高價都沒有到，12/16 最低 1,960，曾虧 200 元，約 3.08R。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 80, '假設 12/10 以 2,160 買進，停損觸發 2,095，每股風險 65 元', 18.5, css.muted), box(22, 100, 596, 74), t(42, 132, '12/11 跳空開在 2,010，直接低於 2,095', 20, css.bold), t(42, 160, '停損線是計畫；成交要看當下有沒有買家和價格', 17.5, css.muted),
    col(22, '觸發後市價賣出', ['假設整張 2,010 成交', '毛損每股 150 元', '150 ÷ 65 ≈ 2.31R'], '已平倉，結果確定', css.blue), col(326, '觸發後限價至少 2,085', ['12/11 最高 2,035：未成交', '12/16 最低 1,960：曾虧', '200 元，約 3.08R'], '可能仍然持有', css.rust),
    t(30, 468, '限價保護的是成交價，不是虧損上限。', 20, css.bold), t(30, 512, source, 14.5, css.muted)]);
  add('stop-trigger-versus-fill', svg, title, '假設 12/10 以 2,160 買進、停損觸發 2,095。12/11 開 2,010：市價退出每股虧 150 元，約 2.31R；限價至少 2,085 未成交，12/16 曾虧 200 元，約 3.08R。', '價格是台積電真實日線；委託與整張成交是題目假設，不是任何平台的完整撮合算法。');
  const title2 = '停損觸發之後的六天';
  const svg2 = chartFigure({title:title2, sub:'台積電 2026-12-08 至 12-17 日線，單位：元', desc:about + '假設進場 2,160、停損觸發 2,095、限價 2,085。12/11 開 2,010；12/16 最低 1,960；12/17 最高 2,105，才越過 2,085。', height:370,
    chart:{bars:span('12-08', '12-17'), low:1935, high:2185, left:92, levels:[{p:2160, tone:'blue', label:'進 2,160', start:'12-10'}, {p:2095, label:'停 2,095', start:'12-10', dy:0}, {p:2085, tone:'muted', label:'限 2,085', start:'12-11', dy:14}], tags:[{d:'12-11', at:'l', text:'開 2,010', tone:'rust'}, {d:'12-16', at:'l', text:'1,960', tone:'rust'}, {d:'12-17', at:'h', text:'2,105', tone:'blue'}]},
    rows:['12/11 開 2,010：市價退出虧 150 元，約 2.31R。', '12/11 至 12/16：最高價都沒有到 2,085，限價未成交。', '12/16 最低 1,960：部位最深曾虧 200 元，約 3.08R。', '12/17 最高 2,105：若整張 2,085 成交，虧 75 元，約 1.15R。']});
  add('pa3-stop-execution-replay-overview', svg2, title2, '台積電 12/08 至 12/17 日線。假設進場 2,160、停損觸發 2,095；12/11 開 2,010，12/16 最低 1,960，12/17 最高 2,105 才越過限價 2,085。', overview + '圖與正文第二、三節共用數字；委託與成交是題目假設。');
}
{ // Touch or trade through
  const bar = day('12-22');
  need(bar.l === 2135 && bar.o === 2165, '12/22 bar');
  const title = '限價碰到算不算成交，看你選的模型';
  const cell = (x, y, text, tone) => t(x, y, text, 20, css.bold + ' ' + css.mid + ' ' + tone);
  const svg = frame(640, 470, title, about + '12/22 最低 2,135，每檔 5 元。甲限價 2,135：觸價模型算成交，穿越一檔模型要到 2,130，不算。乙限價 2,140：兩個模型都算成交。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 12/22：開 2,165、最低 2,135，每檔 5 元', 18.5, css.muted), box(22, 98, 596, 236),
    t(300, 138, '觸價模型', 19, css.bold + ' ' + css.mid), t(300, 164, '最低價 ≤ 限價', 16, css.muted + ' ' + css.mid), t(500, 138, '穿越一檔模型', 19, css.bold + ' ' + css.mid), t(500, 164, '最低價 ≤ 限價 − 5', 16, css.muted + ' ' + css.mid),
    line(42, 184, 598, 184, '#dce3ed'), t(42, 226, '甲｜限價 2,135', 20, css.bold), cell(300, 226, '算成交', css.blue), cell(500, 226, '不算', css.rust), t(500, 250, '要到 2,130', 16, css.muted + ' ' + css.mid),
    line(42, 268, 598, 268, '#dce3ed'), t(42, 306, '乙｜限價 2,140', 20, css.bold), cell(300, 306, '算成交', css.blue), cell(500, 306, '算成交', css.blue),
    t(30, 372, '規則不同，模擬紀錄就不同；兩者都不是成交證據。', 19), t(30, 402, '日線沒有買賣報價、排隊順序與可成交量。', 19, css.muted), t(30, 446, source, 14.5, css.muted)]);
  add('limit-touch-models', svg, title, '台積電 12/22 最低 2,135。甲限價 2,135：觸價模型算成交，穿越一檔模型不算；乙限價 2,140：兩個模型都算成交。', '最低價是台積電真實日線；兩個模型與整張成交是題目假設。');
}
{ // Cancelled because the gap exceeded the cap
  need(day('11-30').o - 2130 === 95 && 2130 + 80 === 2210, 'cap');
  const title = '跳空超過上限：取消，後續照樣留下來';
  const svg = chartFigure({title, sub:'台積電 2026-11-25 至 12-07 日線，單位：元', desc:about + '11/27 後給定停損 2,130，風險距離上限 80 元，最高可買 2,210。11/30 開 2,225，距離 95 元，取消。12/02 最高 2,350，12/07 收 2,140。', height:380,
    chart:{bars:span('11-25', '12-07'), low:2000, high:2380, left:92, levels:[{p:2210, label:'限 2,210', start:'11-27', tone:'blue'}, {p:2130, label:'停 2,130', start:'11-27'}], tags:[{d:'11-30', at:'h', text:'開 2,225', tone:'rust', dx:-6}, {d:'12-02', at:'h', text:'2,350'}, {d:'12-07', at:'l', text:'收 2,140', dy:16}]},
    rows:['11/30 開 2,225 − 停損 2,130 = 95 元，超過 80 元：取消。', '12/02 最高 2,350：取消後上漲，交易帳上沒有獲利。', '12/07 收 2,140：後來回落，也不能證明取消一定對。', ['停損與 80 元上限是題目假設。', css.muted]]});
  add('pa3-anti-playbook-replay-overview', svg, title, '台積電 11/27 收 2,180，停損 2,130、最高可買 2,210。11/30 開 2,225，距停損 95 元，取消。之後 12/02 最高 2,350，12/07 收 2,140。', overview + '取消後的漲跌都屬後續行情。');
}
{
  need(day('12-04').h > day('12-03').h && day('12-10').h > day('12-09').h && day('12-11').c === 2010, 'label example');
  const title = '訊號棒與觸發棒是兩個欄位';
  const svg = chartFigure({title, sub:'台積電 2026-12-02 至 12-11 日線，單位：元', desc:about + '12/03 高 2,330、12/04 高 2,335，第一次觸發。12/09 高 2,135、12/10 高 2,160，第二次觸發。12/11 收 2,010。', height:370,
    chart:{bars:span('12-02', '12-11'), low:1970, high:2390, tags:[{d:'12-03', at:'l', text:'訊號'}, {d:'12-04', at:'h', text:'觸發 1', tone:'blue'}, {d:'12-09', at:'l', text:'訊號'}, {d:'12-10', at:'h', text:'觸發 2', tone:'blue'}, {d:'12-11', at:'l', text:'收 2,010', tone:'rust', dx:-4}]},
    rows:['第一次：12/03 高 2,330 是訊號，12/04 高 2,335 觸發。', '第二次：12/09 高 2,135 是訊號，12/10 高 2,160 觸發。', '12/11 收 2,010：結果另記，不刪除 12/10 的觸發。']});
  add('pa3-label-consistency-replay-overview', svg, title, '台積電日線：12/03 是訊號、12/04 第一次觸發；12/09 是訊號、12/10 第二次觸發；12/11 收 2,010。', overview + '這裡的計數只比較高點，不涵蓋全部 H2 變體。');
}
{ // Four kinds of evidence
  const title = '四種畫面，能證明的事不同';
  const items = [['1', '盤後箭頭', '盤後在 2,165 畫箭頭', '回顧標記，沒有下單時間'], ['2', '盤中計畫', '09:10 說要在 2,165 買一張', '有計畫，還沒有委託與成交'], ['3', '單筆成交', '09:11 顯示成交 2,170', '有一筆，資料來源待查'], ['4', '可對帳紀錄', '報表也列 09:11、2,170', '再核對帳戶、費用與期間']];
  need(day('12-22').l <= 2165 && day('12-22').h >= 2170, 'inside the 12/22 range');
  const svg = frame(640, 604, title, '同一筆候選的四種證據：盤後箭頭、盤中計畫、單筆成交、可對帳紀錄。價格落在台積電 2026-12-22 高低價 2,135 至 2,180 之內；時間、委託與成交是題目假設。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '價格落在台積電 12/22 的高低範圍內；時間與成交是假設', 18, css.muted),
    items.map(([no, name, seen, means], i) => { const y = 98 + i * 112; return [box(22, y, 596, 100), t(42, y + 42, no, 24, css.bold + ' ' + css.blue), t(76, y + 40, name, 21, css.bold), t(224, y + 40, seen, 19), t(224, y + 74, means, 18, css.muted)]; }),
    t(30, 580, source, 14.5, css.muted)]);
  add('practice-replay-evidence-map', svg, title, '四種證據依序是盤後在 2,165 畫的箭頭、09:10 口述的計畫、09:11 顯示成交 2,170 的單筆畫面，以及列出同一筆的帳戶報表。', '價格落在台積電 12/22 的真實高低範圍內；時間、張數與成交是本站假設。');
}
module.exports = {figures:out};
if (require.main === module) for (const [id, f] of Object.entries(out)) console.log(id, f.width + 'x' + f.height);
