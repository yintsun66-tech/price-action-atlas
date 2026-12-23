/* Fifteen older diagrams were 900 or 960 wide, so a phone showed their text at about 7 px. Same content, 640 wide with larger type,
   and drawn as pictures (time lines, dots, bars) where the old ones were only boxes of text. */
const {n, t, line, box, css, frame, size, round1} = require('./tsmc-chart-kit.cjs');
const {samples} = require('./wilson-figure.cjs');
const need = (ok, message) => { if (!ok) throw new Error('Figure check failed: ' + message); };
const out = {};
const add = (id, svg, title, alt, caption, afterSection) => { out[id] = {svg, ...size(svg), title, alt, caption, basis:'assumed', ...(afterSection == null ? {} : {afterSection})}; };
const bold = css.bold, mid = css.mid, muted = css.muted, blue = css.blue, rust = css.rust;
const tile = (x, y, w, h, fill, stroke) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
const arrow = (x1, y, x2, tone = '#4b5d6e') => line(x1, y, x2 - 8, y, tone, 'stroke-width="3"') + '<path d="M' + (x2 - 10) + ' ' + (y - 7) + 'L' + x2 + ' ' + y + 'L' + (x2 - 10) + ' ' + (y + 7) + '" fill="none" stroke="' + tone + '" stroke-width="3"/>';
const head = (title, sub) => [t(30, 48, title, 27, bold), sub && t(30, 82, sub, 19, muted)];
const foot = (y, text = '本站自編的練習資料，不是市場實測') => t(30, y, text, 17, muted);

{ // Bars near the close
  const title = '同一個 13:30，兩個月份的棒不同', x = minutes => 130 + (minutes - 0) * 9.4, y1 = 214, y2 = 314; // minutes after 13:00
  const bar = (from, to, y, fill, text, tone) => [tile(x(from) + 2, y, round1((to - from) * 9.4 - 4), 52, fill), t(round1(x((from + to) / 2)), y + 33, text, 18, mid + (tone ? ' ' + tone : ''))];
  need((13.5 - 8.75) * 60 === 285 && 285 % 10 === 5 && (13.75 - 8.75) * 60 === 300, 'session length');
  const svg = frame(640, 600, title, '微台從 08:45 起每十分鐘一棒。一般月份的 13:25 棒到 13:35 才收；到期月份在最後交易日 13:30 收盤，13:25 起只有五分鐘。下方比較微台 08:45 起切與 BTC 整十分鐘切。', [
    head(title, '微台從 08:45 起，每十分鐘一棒'), box(22, 104, 596, 300),
    [5, 15, 25, 35, 45].map(m => t(round1(x(m)), 146, '13:' + String(m).padStart(2, '0'), 17, muted + ' ' + mid)), t(round1(x(30)), 180, '13:30', 19, rust + ' ' + bold + ' ' + mid), line(round1(x(30)), 190, round1(x(30)), 384, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2"'),
    t(38, y1 + 33, '一般月份', 19, bold), bar(5, 15, y1, '#dbe8f4', '收了'), bar(15, 25, y1, '#dbe8f4', '收了'), bar(25, 35, y1, '#f3dcc3', '還沒收'), bar(35, 45, y1, '#eef2f6', '未開始', muted),
    t(38, y2 + 33, '到期月份', 19, bold), bar(5, 15, y2, '#dbe8f4', '收了'), bar(15, 25, y2, '#dbe8f4', '收了'), bar(25, 30, y2, '#f3dcc3', '5 分'),
    t(30, 444, '到期月份在最後交易日 13:30 收盤，尾段只有五分鐘。', 20, rust), t(30, 480, '一般月份那根要到 13:35 才收。', 20), t(30, 526, '起點也會不同：微台 08:45–08:55，BTC 08:40–08:50。', 20), foot(572, '期交所微台規格；切棒起點是本站的研究設定')]);
  add('pa3-session-contract-map', svg, title, '微台 13:30 時，一般月份的 13:25–13:35 棒還沒收；到期月份在 13:30 收盤，最後一段只有五分鐘。微台從 08:45 起切，BTC 用整十分鐘。', '收盤時間依期交所微台規格；08:45 起切是本站的研究設定。特殊休市與調整要看當日公告。', 0);
}
{ // Which data were already seen
  const title = '看過的資料，不能再當成新的';
  const rowY = [108, 258, 408], cell = (x, y, name, state, fill, tone) => [tile(x, y, 96, 78, fill), t(x + 48, y + 33, name, 21, bold + ' ' + mid), t(x + 48, y + 61, state, 17, mid + (tone ? ' ' + tone : ''))];
  const row = (y, name, h, hFill, hTone, text, tone) => [box(22, y, 596, 138), t(42, y + 34, name, 22, bold), cell(42, y + 48, 'D／V', '已用過', '#e3ebf2'), cell(150, y + 48, 'H', h, hFill, hTone), text.map((s, i) => t(268, y + 82 + i * 34, s, 19.5, tone && i ? css[tone] : ''))];
  const svg = frame(640, 620, title, 'D 與 V 是開發與驗證資料，H 是封存的保留資料。R00 還沒打開 H；R01 打開一次，結果未通過，照實保存；R02 依 H 的結果改規則，H 就不能再當成新資料。', [
    head(title, 'D／V：開發與驗證資料；H：封存的保留資料'),
    row(rowY[0], 'R00　先訂規則', '未打開', '#dbe8f4', blue, ['規則、成本與門檻先寫好', 'H 還沒看過'], 'blue'), row(rowY[1], 'R01　打開 H 一次', '看過了', '#f3dcc3', rust, ['結果：未通過', '照實保存，不回頭改規則']), row(rowY[2], 'R02　依 H 改規則', '看過了', '#f3dcc3', rust, ['新版已受 H 影響', '要等新的資料才能驗證'], 'rust'),
    foot(586)]);
  add('pa3-research-register-map', svg, title, 'R00 訂規則時保留資料 H 還沒打開；R01 打開一次、未通過並保存；R02 依 H 改了規則，H 就不能再當成新資料。', '三個版本是本站自編的例子，沒有重製論文案例，也沒有估計回測過度配適機率（PBO）。', 2);
}
{ // One clock, three screens
  const title = '10:06 這一刻，哪個畫面還能用？', x = s => round1(60 + s * 4.1); // seconds after 10:05:00
  need(60 - 10 === 50 && 50 > 30, 'staleness');
  const mark = (s, up, a, b, tone, dx = 0, anchor = mid) => [line(x(s), 210, x(s), up ? 168 : 252, tone === rust ? '#9b4a12' : '#1f5d99', 'stroke-width="3"'), '<circle cx="' + x(s) + '" cy="210" r="7" fill="' + (tone === rust ? '#9b4a12' : '#1f5d99') + '"/>', t(x(s) + dx, up ? 132 : 278, a, 18.5, bold + ' ' + anchor + ' ' + tone), t(x(s) + dx, up ? 158 : 304, b, 17.5, anchor)];
  const card = (y, name, text, tone) => [box(22, y, 596, 64), t(42, y + 40, name, 20, bold), t(170, y + 40, text, 19.5, tone || '')];
  const svg = frame(640, 620, title, '10:05:00 寫下候選，10:05:10 是最後一筆報價，10:06:00 檢查時已過 50 秒，超過 30 秒上限。候選 10:07:00 到期，10:07:05 才收到新資料。', [
    head(title), box(22, 76, 596, 250), line(44, 210, 600, 210, '#8aa4ba', 'stroke-width="4"'),
    mark(0, false, '10:05:00', '寫下候選', blue, -26, ''), mark(10, true, '10:05:10', '最後一筆報價', blue, 0, ''), mark(60, false, '10:06:00', '現在檢查', rust), mark(120, true, '10:07:00', '候選到期', blue, -6), mark(125, false, '10:07:05', '又收到報價', rust, 14, css.end),
    card(346, '價格畫面', '停了 50 秒，超過 30 秒上限：先不下新判斷', rust), card(420, '候選', '到 10:07 前仍有效，但報價太舊，先暫停'), card(494, '持倉', '本機顯示零口，要和期貨商回報核對'), foot(594)]);
  add('brooks-workspace-routine-map', svg, title, '最後一筆報價在 10:05:10，10:06:00 檢查時已過 50 秒，超過 30 秒上限。候選 10:07:00 到期，10:07:05 才收到新資料。', '時間與 30 秒上限是本站自編的練習，不是 Brooks 的規定。', 1);
}
{ // Ten candidates
  const title = '同一批 10 個候選，一個都不刪';
  const dot = (i, fill, stroke, mark) => { const cx = 76 + i * 54; return ['<circle cx="' + cx + '" cy="176" r="21" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>', mark ? t(cx, 183, mark, 21, mid + ' ' + bold + ' ' + rust) : '']; };
  const svg = frame(640, 470, title, '十個候選裡，人工接受三個、略過七個。略過的七個中有一個缺少報價，結果填資料不足，仍留在名單裡。可以比較的是三個對六個。', [
    head(title, '人工接受 3 個，略過 7 個'), box(22, 104, 596, 160), Array.from({length:10}, (_, i) => i < 3 ? dot(i, '#7fa8cc', '#1f5d99') : i < 9 ? dot(i, '#e3ebf2', '#8aa4ba') : dot(i, '#fff', '#9b4a12', '?')),
    t(130, 236, '接受 3 個', 19.5, mid + ' ' + blue + ' ' + bold), t(373, 236, '略過 6 個', 19.5, mid), t(562, 236, '缺報價', 19.5, mid + ' ' + rust),
    t(30, 308, '理由要在結果出現之前寫下。', 21), t(30, 344, '缺報價的那一個填「資料不足」，仍算在略過 7 個裡。', 21), t(30, 380, '能比較結果的是 3 個對 6 個。', 21, bold), foot(436)]);
  add('practice-discretion-audit-map', svg, title, '十個候選：接受三個、略過七個，其中一個缺報價。缺報價的仍留在名單，可比較的是三個對六個。', '十個候選是本站自編的練習資料。', 1);
}
const steps = (title, sub, list, note, desc) => frame(640, 158 + list.length * 100, title, desc, [head(title, sub), list.map(([a, b, tone], i) => [box(22, 104 + i * 100, 596, 86, i % 2 ? '#eef4f9' : '#fff'), '<circle cx="62" cy="' + (147 + i * 100) + '" r="20" fill="#1f5d99"/>', t(62, 154 + i * 100, i + 1, 20, 'fill="#fff" ' + bold + ' ' + mid), t(100, 140 + i * 100, a, 21, bold), t(100, 171 + i * 100, b, 19.5, tone ? css[tone] : '')]), foot(138 + list.length * 100, note)]);
{
  const title = '從節目簡介，寫成可以檢查的問題';
  const svg = steps(title, '四步；資料是本站自編的練習', [['記下讀到哪裡', '第 115 集簡介；第 332 集簡介與部分逐字稿'], ['提一個問題', '固定 10 個候選，先分成邊緣與中段'], ['先定好怎麼算', '看第 3 根收盤是否高於確認棒收盤'], ['反例也留下', '1 個邊緣候選收得更低，仍留在原組', 'rust']], '候選與結果是假設；集數與讀取範圍見來源', '四步：記下讀到哪裡、固定十個候選、先定好用第三根收盤判斷、把收得更低的反例留在原組。');
  add('pa3-podcast-to-hypothesis-map', svg, title, '四步：記下讀到哪裡；固定 10 個候選；用第 3 根收盤判斷；收得更低的反例留在原組。', '候選與結果是本站自編的練習，不是節目裡的統計。', null);
}
{
  const title = '資料越細，才能多做一件事';
  const svg = steps(title, '缺上一層的資料，就先不要做下一層', [['開高低收', '標高低點、突破與收線順序'], ['可靠的成交量', '比較量與價格進展、同時段的量'], ['每筆成交的買賣方向', '看 Footprint 與 Delta'], ['同步的委託簿', '看掛單增減與排隊']], '順序看資料取得難易，不是哪一派比較賺錢', '四層資料：開高低收可標高低點與突破；可靠成交量可比較量價；買賣方向分類可看 Footprint 與 Delta；同步委託簿可看掛單增減。');
  add('school-market-fit-map', svg, title, '四層資料：開高低收、可靠成交量、每筆成交的買賣方向、同步委託簿，各自能做的事不同。', '順序依資料容不容易取得安排，不代表哪一派比較賺錢。', 3);
}
{ // Process against result
  const title = '有沒有照計畫，和賺賠分開記';
  const cell = (x, y, name, a, b, tone, fill) => [tile(x, y, 236, 122, fill), t(x + 18, y + 38, name, 22, bold), t(x + 18, y + 70, a, 18.5), t(x + 18, y + 100, b, 21, css[tone] + ' ' + bold)];
  need(2 - 1 === 1 && 3 - 2 === 1, 'groups');
  const svg = frame(640, 520, title, '規則是 10:10 前進場並完成保護設定。甲 09:58 進場、保護已設、賺 2；乙 10:02 進場、保護已設、虧 1；丙 10:17 追入、賺 3；丁 10:03 進場、漏設保護、虧 2。甲乙符合，丙丁不符合。', [
    head(title, '規則：10:10 前進場，並完成保護設定'), box(22, 104, 596, 322), t(256, 138, '賺', 20, mid + ' ' + bold), t(500, 138, '賠', 20, mid + ' ' + bold), t(38, 216, '符合', 20, bold), t(38, 350, '不符合', 20, bold),
    cell(128, 154, '甲', '09:58，保護已設', '＋2', 'blue', '#e6eef5'), cell(372, 154, '乙', '10:02，保護已設', '−1', 'muted', '#e6eef5'), cell(128, 288, '丙', '10:17 才追入', '＋3', 'blue', '#f8ebdd'), cell(372, 288, '丁', '10:03，漏設保護', '−2', 'muted', '#f8ebdd'),
    t(30, 466, '丙賺了錢，仍是不符合；乙賠了錢，仍是符合。', 20.5, rust), foot(502)]);
  add('brooks-psychology-audit-table', svg, title, '規則是 10:10 前進場並設保護。甲、乙符合，結果 ＋2 與 −1；丙追入 ＋3、丁漏設保護 −2，都不符合。', '四筆是本站自編的練習，單位只用來比較。', 1);
}
{ // Conditional share
  const title = '先看分母：有 E 的那一欄有 32 個', xs = [96, 262, 412, 552];
  need(18 / 32 === .5625 && 18 / 30 === .6 && 18 + 12 + 14 + 56 === 100, 'table');
  const row = (y, cells, style = '') => cells.map((c, i) => t(xs[i], y, c, 22, mid + ' ' + (i ? style : bold)));
  const svg = frame(640, 520, title, '一百個候選。續行 30 個，其中有證據 E 的 18 個；未續行 70 個，其中有 E 的 14 個。限定有 E 時，續行是 18 除以 32，等於 56.25%。18 除以 30 等於 60%，問的是另一件事。', [
    head(title, '100 個虛構候選'), box(22, 104, 596, 232), tile(196, 116, 132, 208, '#dbe8f4'), row(152, ['', '有 E', '沒有 E', '合計'], bold), row(204, ['續行', '18', '12', '30']), row(256, ['未續行', '14', '56', '70']), row(308, ['合計', '32', '68', '100'], bold),
    t(30, 382, '有 E 時，續行的比率：18 ÷ 32 ＝ 56.25%', 21, blue + ' ' + bold), t(30, 420, '續行的候選裡，有 E 的比率：18 ÷ 30 ＝ 60%', 21), t(30, 456, '兩題的分母不同，不能互換。', 21, rust), foot(498)]);
  add('pa3-bayes-evidence-table', svg, title, '100 個候選：有 E 的 32 個裡有 18 個續行，比率 56.25%；續行的 30 個裡有 18 個有 E，比率 60%。', '本站自編的分類表，不是市場實測。計算的是這張表的比率，不是微台或 BTC 的勝率。', null);
}
const pct = v => (v * 100).toFixed(1);
{ // Interval widths
  const [a, b] = samples, title = '同樣 70%，估計的範圍差三倍', x = p => round1(70 + (p - .4) * 1000);
  need(pct(a.lower) === '48.1' && pct(a.upper) === '85.5' && pct(b.lower) === '63.3' && pct(b.upper) === '75.9' && (a.width / b.width).toFixed(1) === '3.0', 'wilson');
  const bar = (s, y, tone) => [t(42, y - 26, s.w + '／' + s.n, 22, bold), t(598, y - 26, pct(s.lower) + '%–' + pct(s.upper) + '%', 20, css.end), line(x(s.lower), y, x(s.upper), y, tone, 'stroke-width="9" stroke-linecap="round"'), '<circle cx="' + x(s.p) + '" cy="' + y + '" r="10" fill="#fff" stroke="' + tone + '" stroke-width="5"/>'];
  const svg = frame(640, 520, title, '14／20 的 95% Wilson 區間約 48.1% 到 85.5%，寬約 37.3 個百分點。140／200 的區間約 63.3% 到 75.9%，寬約 12.6 個百分點。圓點是觀察比例 70%。', [
    head(title, '95% Wilson 區間；每筆獨立、機率固定的假設'), box(22, 104, 596, 258), [.4, .5, .6, .7, .8, .9].map(p => [line(x(p), 124, x(p), 312, '#e3ebf2', 'stroke-width="2"'), t(x(p), 342, Math.round(p * 100) + '%', 17, muted + ' ' + mid)]), bar(a, 186, '#1f5d99'), bar(b, 282, '#17634d'),
    t(30, 402, '圓點是觀察比例，都是 70%。', 21), t(30, 438, '寬度約 37.3 與 12.6 個百分點。', 21, blue + ' ' + bold), t(30, 474, '區間變窄，不代表扣掉成本後會賺。', 21, rust), foot(506)]);
  add('wilson-same-rate', svg, title, '14／20 的 95% 區間約 48.1% 到 85.5%；140／200 約 63.3% 到 75.9%。圓點都在 70%。', '兩組計數是本站自編，區間依獨立同分布的二元試驗計算；不是市場實測。', 0);
  // The second figure of this lesson used to repeat the intervals above; it now shows section three.
  const title2 = '同樣七成勝率，成本決定賺或賠', gross = .7 * .5 - .3, costs = [0, .03, .05, .1], nets = costs.map(c => gross - c), fmt = v => (Math.abs(v) < 1e-9 ? '0' : (v > 0 ? '＋' : '−') + Math.abs(v).toFixed(2)) + 'R';
  need(nets.map(fmt).join() === '＋0.05R,＋0.02R,0R,−0.05R' && ((1 + .1) / (1 + .5) * 100).toFixed(2) === '73.33', 'cost sensitivity');
  const zero = 236, yv = v => round1(zero - v * 1700), bars = costs.map((c, i) => { const cx = 116 + i * 136, v = nets[i], h = Math.abs(v * 1700); return [h > .5 ? tile(cx - 38, v > 0 ? yv(v) : zero, 76, round1(h), v > 0 ? '#7fa8cc' : '#e0a878') : line(cx - 38, zero, cx + 38, zero, '#18394f', 'stroke-width="6"'), t(cx, v < -1e-9 ? yv(v) + 26 : yv(v) - 12, fmt(v), 21, bold + ' ' + mid), t(cx, 392, c ? '成本 ' + c.toFixed(2) + 'R' : '不計成本', 18.5, mid)]; });
  const svg2 = frame(640, 560, title2, '勝率 70%，平均贏 0.5R、平均輸 1R。不計成本時平均每筆賺 0.05R；來回成本 0.03R 時剩 0.02R；成本 0.05R 剛好打平；成本 0.10R 時每筆平均賠 0.05R。', [
    head(title2, '平均贏 0.5R、平均輸 1R；柱長是平均每筆損益'), box(22, 104, 596, 312), line(48, zero, 596, zero, '#8aa4ba', 'stroke-width="2"'), bars,
    t(30, 456, '0.7 × 0.5 − 0.3 × 1 ＝ 0.05R，這是還沒扣成本的數字。', 20.5), t(30, 490, '成本 0.10R 時，勝率要到約 73.33% 才打平。', 20.5, rust), foot(536)]);
  add('pa3-winrate-uncertainty-table', svg2, title2, '勝率 70%、平均贏 0.5R、平均輸 1R：不計成本每筆 ＋0.05R，成本 0.03R 剩 ＋0.02R，成本 0.05R 打平，成本 0.10R 為 −0.05R。', '勝率、賺賠幅度與成本都是本站自編，不是市場實測。', 2);
}
{ // New York clock
  const title = '紐約都是 09:30，台北差一小時';
  const lane = (y, name, utc, tpe, tone) => [box(22, y, 596, 118), t(42, y + 34, name, 20, bold), [['紐約', '09:30'], ['UTC', utc], ['台北', tpe]].map(([a, b], i) => [t(110 + i * 210, y + 66, a, 17.5, muted + ' ' + mid), t(110 + i * 210, y + 98, b, 25, bold + ' ' + mid + (i === 2 ? ' ' + tone : ''))]), arrow(168, y + 88, 258), arrow(378, y + 88, 468)];
  const svg = frame(640, 520, title, '夏令時間紐約 09:30 是 UTC 13:30、台北 21:30；標準時間紐約 09:30 是 UTC 14:30、台北 22:30。微台日盤在台北 08:45 開盤，是另一個時段。', [
    head(title), lane(78, '夏令時間（2026 年 3/8 至 11/1）', '13:30', '21:30', blue), lane(212, '標準時間（11/1 之後）', '14:30', '22:30', rust), box(22, 346, 596, 64, '#eef4f9'), t(42, 386, '微台日盤開盤：台北 08:45，是另一個時段', 20), t(30, 452, '09:30 是換算的例子，不是固定的進場時間。', 20.5), foot(496, '時差依美國 2026 年夏令時間起訖日計算')]);
  add('ict-liquidity-table', svg, title, '紐約 09:30 在夏令時間是台北 21:30，標準時間是台北 22:30。微台日盤在台北 08:45 開盤，是另一個時段。', '時間換算的練習；沒有指定任何進場時間。', 2);
}
{ // Two starting points for the running total
  const title = '同樣的成交，起點不同，高度就不同', d = [60, -20, 10], first = [60, 40, 50], second = [-20, -10];
  need(first.join() === d.map((_, i) => d.slice(0, i + 1).reduce((a, b) => a + b)).join() && second.join() === [d[1], d[1] + d[2]].join(), 'cvd');
  const x = i => 190 + i * 180, y = v => round1(300 - v * 2.2), plot = (list, from, tone, fill, dy) => ['<polyline points="' + list.map((v, i) => x(i + from) + ',' + y(v)).join(' ') + '" fill="none" stroke="' + fill + '" stroke-width="4"/>', list.map((v, i) => ['<circle cx="' + x(i + from) + '" cy="' + y(v) + '" r="7" fill="' + fill + '"/>', t(x(i + from), y(v) + (Array.isArray(dy) ? dy[i] : dy), String(v).replace('-', '−'), 21, mid + ' ' + bold + ' ' + tone)])];
  const svg = frame(640, 570, title, '三根棒的成交量差是正 60、負 20、正 10。第一根前歸零，累積值是 60、40、50；第二根前歸零，後兩根是負 20、負 10。', [
    head(title, '三根棒的成交量差：＋60、−20、＋10'), box(22, 104, 596, 304), line(60, y(0), 600, y(0), '#8aa4ba', 'stroke-width="2"'), t(48, y(0) + 6, '0', 18, muted + ' ' + css.end), plot(first, 0, blue, '#1f5d99', -16), plot(second, 1, rust, '#9b4a12', [-16, 34]), [0, 1, 2].map(i => t(x(i), 392, '第 ' + (i + 1) + ' 根', 18, muted + ' ' + mid)),
    t(30, 450, '藍線：第 1 根前歸零，60、40、50。', 20.5, blue), t(30, 484, '棕線：第 2 根前歸零，−20、−10。', 20.5, rust), t(30, 518, '比較兩張圖之前，先對齊起點與重置方式。', 20.5), foot(552)]);
  add('flow-footprint-table-2', svg, title, '三根棒的量差是 ＋60、−20、＋10。第 1 根前歸零得 60、40、50；第 2 根前歸零，後兩根是 −20、−10。', '三根棒的量差是本站自編的練習。', 2);
}
{ // Same last size, different events
  const title = '最後都剩 40，中間發生的事不同', top = 340, k = 1.25;
  need(100 - 60 === 40 && 100 + 20 - 80 === 40, 'depth');
  const col = (cx, v, name, fill) => [tile(cx - 34, round1(top - v * k), 68, round1(v * k), fill), t(cx, round1(top - v * k) - 10, v, 21, mid + ' ' + bold), t(cx, top + 26, name, 17.5, muted + ' ' + mid)];
  const svg = frame(640, 540, title, '甲：掛單 100，撤回 60，剩 40，成交 0。乙：掛單 100，新增 20 變 120，成交 80，剩 40。只看前後兩張快照，兩種情況一樣。', [
    head(title, '同一個價位的可見賣單'), tile(22, 104, 262, 290, '#fff'), tile(296, 104, 322, 290, '#fff'), t(42, 140, '甲｜撤單', 21, bold), t(316, 140, '乙｜新增後成交', 21, bold),
    col(92, 100, '開始', '#c9dbe9'), col(212, 40, '撤回 60', '#7fa8cc'), col(352, 100, '開始', '#c9dbe9'), col(456, 120, '新增 20', '#c9dbe9'), col(560, 40, '成交 80', '#e0a878'),
    t(30, 436, '甲成交 0，乙成交 80。', 21, bold), t(30, 470, '只有前後兩張快照，分不出是哪一種。', 21, rust), foot(516)]);
  add('flow-depth-table', svg, title, '甲：100 撤回 60 剩 40，成交 0。乙：100 新增 20 變 120，成交 80 後剩 40。最後掛量相同，成交量不同。', '掛量是本站自編的練習；掛量與成交量是不同欄位。', 1);
}
{ // Six trades, two ways to cut
  const trades = [['08:45:01', 100, 1], ['08:45:02', 101, 8], ['08:45:03', 99, 1], ['08:46:00', 102, 4], ['08:55:00', 98, 3], ['09:04:59', 103, 2]];
  const bar = list => ({o:list[0][1], h:Math.max(...list.map(r => r[1])), l:Math.min(...list.map(r => r[1])), c:list.at(-1)[1], v:list.reduce((sum, r) => sum + r[2], 0)});
  const three = [bar(trades.slice(0, 3)), bar(trades.slice(3))], ten = [bar(trades.slice(0, 4)), bar(trades.slice(4))];
  need(three[0].c === 99 && three[0].v === 10 && ten[0].c === 102 && ten[0].v === 14 && three[1].v === 9 && ten[1].v === 5, 'six trades');
  const title = '同六筆成交，第一根一跌一漲', y = p => round1(150 + (103.6 - p) * 34);
  const candle = (cx, b, name) => { const up = b.c >= b.o, ink = up ? '#1f5d99' : '#4b5d6e'; return [line(cx, y(b.h), cx, y(b.l), ink, 'stroke-width="4"'), '<rect x="' + (cx - 24) + '" y="' + y(Math.max(b.o, b.c)) + '" width="48" height="' + Math.max(4, round1(y(Math.min(b.o, b.c)) - y(Math.max(b.o, b.c)))) + '" fill="' + (up ? '#dbe9f8' : '#4b5d6e') + '" stroke="' + ink + '" stroke-width="3"/>', t(cx, 376, name, 18, muted + ' ' + mid), t(cx, 402, '量 ' + b.v, 18, mid)]; };
  const svg = frame(640, 586, title, '六筆成交價依序為 100、101、99、102、98、103。每三筆一棒，第一根開 100 收 99，數量 10；每十分鐘一棒，第一根開 100 收 102，數量 14。', [
    head(title, '價格依序：100、101、99、102、98、103'), tile(22, 104, 292, 312, '#fff'), tile(326, 104, 292, 312, '#fff'), t(42, 138, '每 3 筆一棒', 20.5, bold), t(346, 138, '每十分鐘一棒', 20.5, bold),
    candle(110, three[0], '第 1 根'), candle(226, three[1], '第 2 根'), candle(414, ten[0], '第 1 根'), candle(530, ten[1], '第 2 根'),
    t(30, 454, '每 3 筆：第 1 根收 99，只花 2 秒。', 20.5), t(30, 488, '每十分鐘：第 1 根收 102，包含前四筆。', 20.5), t(30, 522, '成交資料相同，差別只在怎麼切。', 20.5, rust), foot(566)]);
  add('tick-time-same-trades', svg, title, '六筆成交依序為 100、101、99、102、98、103。每 3 筆一棒，第 1 根收 99；每十分鐘一棒，第 1 根收 102。', '六筆成交是本站自編的練習；3 筆只為了方便手算，不是平台的選項。', 0);
}
{ // Day session only, or both sessions
  const title = '同樣兩個價位，加上夜盤就換了 POC', day = [8, 5], night = [2, 9], k = 24;
  need(day[0] > day[1] && day[0] + night[0] === 10 && day[1] + night[1] === 14, 'profile');
  const row = (y, name, a, b, best) => [t(42, y + 31, name, 20, bold), tile(150, y, a * k, 44, '#7fa8cc'), b ? tile(150 + a * k + 2, y, b * k, 44, '#e0a878') : '', t(162 + (a + b) * k, y + 30, a + b, 21, bold), best ? t(212 + (a + b) * k, y + 30, 'POC', 19, bold + ' ' + rust) : ''];
  const panel = (y, name, rows) => [box(22, y, 596, 176), t(42, y + 36, name, 20, bold), rows];
  const svg = frame(640, 570, title, '只算日盤，價位 100 的量是 8、價位 101 的量是 5，POC 在 100。加上夜盤，兩個價位變成 10 與 14，POC 移到 101。', [
    head(title, '藍色是日盤量，橘色是夜盤量'), panel(104, '只算日盤', [row(156, '價位 100', 8, 0, true), row(216, '價位 101', 5, 0)]), panel(296, '日盤加夜盤', [row(348, '價位 100', 8, 2), row(408, '價位 101', 5, 9, true)]),
    t(30, 512, '比較兩張圖前，先確認算進哪些時段。', 20.5, rust), foot(550)]);
  add('session-profile-two-prices', svg, title, '只算日盤，價位 100 與 101 的量是 8 與 5，POC 在 100；加上夜盤變成 10 與 14，POC 移到 101。', '本站自編的練習，每單位的柱長相同。POC 是成交量最多的價位。', 5);
}
module.exports = {figures:out};
