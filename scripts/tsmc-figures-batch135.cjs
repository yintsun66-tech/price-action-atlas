/* Guide figures that now show the same real 2330 prices as the table beside them. */
const kit = require('./tsmc-chart-kit.cjs');
const {day, span, n, t, box, css, source, frame, panel, size} = kit;
const need = (ok, message) => { if (!ok) throw new Error('2330 figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, extra = {}) => { out[id] = {svg, ...size(svg), title, alt, caption, ...extra}; };
const about = '台積電 2026 年真實日線。';

{ // Four columns of one note
  const edge = Math.max(...span('12-08', '12-18').map(bar => bar.h)); need(edge === 2165 && day('12-21').c === 2195, 'note');
  const title = '12/21 收盤時，四欄各寫什麼';
  const row = (y, name, text, tone, fill) => [box(22, y, 596, 62, fill), t(42, y + 38, name, 19.5, css.bold), t(150, y + 38, text, 18.5, tone ? css[tone] : '')];
  const svg = frame(640, 770, title, about + '事前上緣 2,165，12/21 收 2,195。圖的身分：台積電 2330、日線、已收線。事實：收盤 2,195 高於 2,165。推論：可能留在區間外延續，尚未確認。下一步：若隔天收回 2,165 以下，更新假說。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電 2026-12-08 至 12-21 日線，單位：元', 18, css.muted),
    panel({y:98, h:330, bars:span('12-08', '12-21'), low:1930, high:2240, left:150, every:2, levels:[{p:edge, label:'事前上緣 2,165'}], tags:[{d:'12-21', at:'h', text:'收 2,195', tone:'blue', dx:-10}]}),
    row(446, '圖的身分', '台積電 2330、日線、已收線'), row(516, '事實', '收盤 2,195 高於事前上緣 2,165', '', '#eef4f9'), row(586, '推論', '可能留在區間外延續，尚未確認', 'muted'), row(656, '下一步', '隔天若收回 2,165 以下，就更新假說', 'blue', '#eef4f9'), t(30, 748, source, 14.5, css.muted)]);
  add('louie-chart-notes-map', svg, title, '台積電 12/21 收 2,195，高於事前上緣 2,165。四欄分別寫圖的身分、事實、推論與下一步，當時還不知道 12/22 的結果。', '價格是台積電真實日線；四欄文字由本站編寫，不是原作者的教學截圖。', {afterSection:0});
}
{ // Two candidates, two endings
  need(Math.max(...span('11-25', '11-27').map(bar => bar.h)) === 2180 && day('11-30').c === 2280 && day('12-02').o === 2340, 'candidates');
  const title = '取消和過期，是兩種結束';
  const lane = (y, name, steps) => [t(30, y - 14, name, 20, css.bold), steps.map(([when, state, why, tone, fill], i) => [box(22, y + i * 74, 596, 64, fill), t(42, y + 40 + i * 74, when, 17.5, css.muted), t(196, y + 40 + i * 74, state, 20, css.bold + ' ' + css[tone]), t(318, y + 40 + i * 74, why, 17.5)])];
  const svg = frame(640, 780, title, about + '候選條件：11/30 收盤高於上緣 2,180，有效到 12/01 收盤。A 在 11/30 收 2,280 後條件具備，12/01 上午假設資料中斷，取消。B 條件同樣具備，但沒有進場也沒有取消，12/01 收盤後過期。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '條件：11/30 收在 2,180 之上；有效到 12/01 收盤', 18, css.muted),
    lane(128, '候選 A', [['11/27 收盤後', '等待', '11/30 還沒收盤', 'muted'], ['11/30 收盤', '具備條件', '收 2,280，再核對風險', 'blue', '#eef4f9'], ['12/01 上午', '取消', '假設資料中斷，沒有送單', 'rust', '#f8efe6']]),
    lane(392, '候選 B', [['11/27 收盤後', '等待', '11/30 還沒收盤', 'muted'], ['11/30 收盤', '具備條件', '收 2,280，沒有進場', 'blue', '#eef4f9'], ['12/01 收盤後', '過期', '期限到了，要重新研究', 'rust', '#f8efe6']]),
    t(30, 648, '12/02 開盤 2,340：兩個都不能直接恢復，', 19), t(30, 678, '要用新的價格與風險另建候選。', 19, css.bold), t(30, 754, source, 14.5, css.muted)]);
  add('louie-wait-cancel-map', svg, title, '候選 A 在 11/30 收 2,280 後條件具備，12/01 上午因假設的資料中斷而取消。候選 B 同樣具備條件，到 12/01 收盤沒有進場，過期。', '2,180、2,280、2,340 是台積電真實價格；資料中斷與兩個候選是本站假設，沒有送單。', {afterSection:0});
}
{ // One plan that never filled, one that did
  need(day('11-27').c === 2180 && day('11-30').l === 2205 && day('12-09').c === 2120 && day('12-10').o === 2160 && day('12-11').o === 2010 && 2160 - 2095 === 65, 'plans');
  const title = '沒成交就取消，有成交才管持倉';
  const card = (x, name, tone, lines, chart) => [t(x + 6, 122, name, 20, css.bold + ' ' + css[tone]), panel({x, y:136, w:292, h:250, left:62, right:10, ...chart}), box(x, 402, 292, 196), lines.map(([text, style], i) => t(x + 16, 436 + i * 36, text, 17.5, style || ''))];
  const svg = frame(640, 690, title, about + '甲：11/27 收 2,180 後只接受 2,180 到 2,200，候選只在 11/30 有效；11/30 最低 2,205，沒有成交，收盤後取消。乙：12/09 收 2,120 後只接受 2,120 到 2,160；12/10 開 2,160，假設成交一張，停損觸發 2,095，每股風險 65 元。' + source + '。', [
    t(30, 46, title, 25, css.bold), t(30, 78, '台積電真實日線；計畫與成交是假設，單位：元', 18, css.muted),
    card(22, '甲｜沒有成交', 'muted', [['接受 2,180 到 2,200'], ['11/30 最低 2,205'], ['沒有回到範圍內'], ['收盤後取消，0 張', css.bold]], {bars:span('11-26', '11-30'), low:2100, high:2320, zones:[{from:2180, to:2200, fill:'#dfeaf3'}], levels:[{p:2200, dy:0}, {p:2180, dy:14}]}),
    card(326, '乙｜成交一張', 'blue', [['接受 2,120 到 2,160'], ['12/10 開 2,160，假設成交'], ['停損觸發 2,095：每股 65 元'], ['12/11 開 2,010，查成交回報', css.rust]], {bars:span('12-08', '12-11'), low:1980, high:2200, zones:[{from:2120, to:2160, fill:'#dfeaf3'}], levels:[{p:2160}, {p:2120}, {p:2095, tone:'muted', dy:14}]}),
    t(30, 634, '畫面標著 2,095，不等於已經在 2,095 平倉。', 19, css.rust), t(30, 668, source, 14.5, css.muted)]);
  add('practice-plan-not-stop-only-map', svg, title, '甲只接受 2,180 到 2,200，11/30 最低 2,205，沒有成交，收盤後取消。乙在 12/10 開盤 2,160 假設成交一張，停損觸發 2,095，每股風險 65 元。', '價格是台積電真實日線；計畫、成交與張數是本站假設。', {afterSection:0});
}
module.exports = {figures:out};
