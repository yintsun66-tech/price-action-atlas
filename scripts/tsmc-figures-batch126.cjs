/* Teaching figures drawn from the TWSE daily bars in dist/reading/tsmc-2330-daily.json.
   Prices are real; orders, sizes, budgets and fills are assumptions and are labelled as such. */
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const data = JSON.parse(fs.readFileSync(path.join(dist, 'reading/tsmc-2330-daily.json'), 'utf8'));
const day = date => {
  const bar = data.bars.find(item => item.date === date);
  if (!bar) throw new Error('Missing 2330 bar ' + date);
  return bar;
};
const d21 = day('2026-12-21');
const d22 = day('2026-12-22');
const nov = data.months.find(item => item.month === '2026-11');
const prev = d21.c - d21.change;

const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const n = (v, digits = 0) => v.toLocaleString('en-US', {minimumFractionDigits:digits, maximumFractionDigits:digits});
const t = (x, y, value, size = 19, extra = '') => '<text x="' + x + '" y="' + y + '" font-size="' + size + '"' + (extra ? ' ' + extra : '') + '>' + esc(value) + '</text>';
const muted = 'fill="#4b5d6e"';
const bold = 'font-weight="700"';
const blue = 'fill="#1f5d99"';
const rust = 'fill="#9b4a12"';
const box = (x, y, w, h, fill = '#fff') => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + fill + '"/>';
const line = (x1, y1, x2, y2, stroke, extra = '') => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '"' + (extra ? ' ' + extra : '') + '/>';
const source = '資料來源：臺灣證券交易所，上市個股日成交資訊（政府資料開放授權條款第 1 版）';
const shownSource = '資料來源：臺灣證券交易所（政府資料開放授權條款第 1 版）';

function frame(width, height, title, desc, body) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="t d">\n' +
    '<title id="t">' + esc(title) + '</title>\n<desc id="d">' + esc(desc) + '</desc>\n' +
    '<rect width="' + width + '" height="' + height + '" rx="22" fill="#f0f5f9"/>\n' +
    '<g font-family="system-ui, \'Microsoft JhengHei\', \'PingFang TC\', sans-serif" fill="#18394f">\n' + body.join('\n') + '\n</g>\n</svg>\n';
}
// Price-to-pixel scale shared by every candle in one figure.
const scale = (top, high, pxPerUnit) => price => +(top + (high - price) * pxPerUnit).toFixed(1);
function candle(x, bar, y, width = 40) {
  const up = bar.c >= bar.o;
  const top = Math.min(y(bar.o), y(bar.c));
  return line(x, y(bar.h), x, y(bar.l), up ? '#1f5d99' : '#4b5d6e', 'stroke-width="3"') +
    '<rect x="' + (x - width / 2) + '" y="' + top + '" width="' + width + '" height="' + +Math.abs(y(bar.o) - y(bar.c)).toFixed(1) + '" fill="' + (up ? '#dbeafa' : '#6b7a89') + '" stroke="' + (up ? '#1f5d99' : '#4b5d6e') + '" stroke-width="2"/>';
}
const ohlc = bar => '開 ' + n(bar.o) + '、高 ' + n(bar.h) + '、低 ' + n(bar.l) + '、收 ' + n(bar.c);

function candleShape() {
  const y = scale(120, d21.h, 5);
  const mark = (price, label) => line(130, y(price), 250, y(price), '#8aa4ba', 'stroke-dasharray="5 5"') + t(122, y(price) + 6, label + ' ' + n(price), 19, 'text-anchor="end"');
  const row = (at, name, sum) => t(286, at, name, 20, bold) + t(392, at, sum, 20);
  return frame(640, 520, '台積電 12/21 日線：外觀可以量，路徑看不出來',
    '台積電 2026-12-21 真實日線：' + ohlc(d21) + '。實體 35 元、上影線 5 元、下影線 15 元、全棒振幅 55 元。只有四個價格，看不出當天先到 2,200 還是先到 2,145。' + source + '。', [
      t(30, 48, '台積電 12/21 日線：外觀可以量，路徑看不出來', 25, bold),
      t(30, 80, '2026-12-21 真實日線，單位：元', 18, muted),
      box(22, 98, 596, 318),
      mark(d21.h, '高'), mark(d21.c, '收'), mark(d21.o, '開'), mark(d21.l, '低'),
      candle(190, d21, y, 56),
      row(160, '全棒振幅', n(d21.h) + ' − ' + n(d21.l) + ' = ' + (d21.h - d21.l)),
      row(205, '實體', n(d21.c) + ' − ' + n(d21.o) + ' = ' + (d21.c - d21.o)),
      row(250, '上影線', n(d21.h) + ' − ' + n(d21.c) + ' = ' + (d21.h - d21.c)),
      row(295, '下影線', n(d21.o) + ' − ' + n(d21.l) + ' = ' + (d21.o - d21.l)),
      t(286, 350, '先到 2,200 還是先到 2,145？', 19, rust),
      t(286, 380, '四個價格答不出來。', 19, rust),
      t(30, 452, '實體占振幅 35 ÷ 55，約 64%。這是外觀，不是勝率。', 20),
      t(30, 494, shownSource, 17, muted),
    ]);
}

function twoBackgrounds() {
  const ya = scale(166, nov.h, 0.6);
  const yb = scale(516, d21.h, 2);
  const mid = (nov.h + nov.l) / 2;
  return frame(640, 900, '同一根棒，放在兩種背景',
    '台積電 2026-12-21 真實日線：' + ohlc(d21) + '。甲用 11 月最高 2,395、最低 1,970 當背景，中點 2,182.5；延續是下一根收破 2,395，失敗是收回 2,182.5 以下。乙用前一個交易日收盤 2,125 當背景；延續是下一根收在 2,195 以上，失敗是收回 2,125 以下。下一根 12/22 ' + ohlc(d22) + '：甲的失敗成立，乙的兩個條件都沒有成立。' + source + '。', [
      t(30, 52, '同一根棒，放在兩種背景', 30, bold),
      t(30, 86, '台積電 12/21 日線｜' + ohlc(d21), 18.5, muted),
      box(22, 106, 596, 340),
      t(42, 140, '甲｜背景是上個月的高低區間', 22, bold),
      '<rect x="150" y="' + ya(nov.h) + '" width="130" height="' + (nov.h - nov.l) * 0.6 + '" fill="#e6eef5"/>',
      line(150, ya(mid), 280, ya(mid), '#8aa4ba', 'stroke-dasharray="6 5"'),
      t(142, ya(nov.h) + 6, '高 ' + n(nov.h), 17, muted + ' text-anchor="end"'),
      t(142, ya(mid) + 24, '中點 ' + n(mid, 1), 17, muted + ' text-anchor="end"'),
      t(142, ya(nov.l) + 2, '低 ' + n(nov.l), 17, muted + ' text-anchor="end"'),
      candle(195, d21, ya, 22), candle(238, d22, ya, 22),
      t(195, ya(nov.l) - 8, '12/21', 14, muted + ' text-anchor="middle"'), t(238, ya(nov.l) - 8, '12/22', 14, muted + ' text-anchor="middle"'),
      t(304, 184, '收 2,195，在中點上方 12.5 元，', 19), t(304, 212, '離月高還有 200 元', 19),
      t(304, 254, '延續：下一根收破 2,395', 19, blue), t(304, 284, '失敗：收回 2,182.5 以下', 19, rust),
      line(304, 306, 598, 306, '#dce3ed'),
      t(304, 336, '12/22 收 2,145', 19), t(304, 370, '→ 失敗條件成立', 20, bold),
      box(22, 464, 596, 278),
      t(42, 494, '乙｜背景是前一個交易日的收盤', 22, bold),
      line(150, yb(prev), 280, yb(prev), '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2"'),
      line(150, yb(d21.c), 280, yb(d21.c), '#1f5d99', 'stroke-dasharray="4 4" stroke-width="2"'),
      t(142, yb(prev) + 6, '前收 ' + n(prev), 17, rust + ' text-anchor="end"'),
      t(142, yb(d21.c) + 18, '收 ' + n(d21.c), 17, blue + ' text-anchor="end"'),
      candle(195, d21, yb, 24), candle(238, d22, yb, 24),
      t(195, yb(prev) + 24, '12/21', 14, muted + ' text-anchor="middle"'), t(238, yb(prev) + 24, '12/22', 14, muted + ' text-anchor="middle"'),
      t(304, 534, '開盤比前收高 35 元，跳空後收高', 19),
      t(304, 574, '延續：下一根收在 2,195 以上', 19, blue), t(304, 604, '失敗：下一根收回 2,125 以下', 19, rust),
      line(304, 626, 598, 626, '#dce3ed'),
      t(304, 656, '12/22 收 2,145', 19), t(304, 690, '→ 兩條都未成立，再看下一根', 20, bold),
      t(30, 780, '單棒欄相同，差在背景欄；同一個隔日收盤，', 20),
      t(30, 810, '在兩張紀錄上得到不同結論。', 20),
      line(30, 834, 610, 834, '#c7d3de'),
      t(30, 860, '兩張圖的價格比例不同；條件由本站編寫，不是買賣建議。', 16, muted),
      t(30, 884, shownSource, 17, muted),
    ]);
}

function sameLabel() {
  const vwap = d21.value / d21.shares;
  return frame(360, 330, '畫面都寫 2,180，原始值差約 0.01 元',
    '台積電 2026-12-22 最高價 2,180.00 元。2026-12-21 成交金額除以成交股數，均價約 ' + n(vwap, 2) + ' 元。取整數後兩者都是 2,180。', [
      t(20, 32, '畫面都寫 2,180，原始值差約 0.01 元', 17.5, bold),
      t(20, 56, '規則：12/22 最高價有沒有碰到 12/21 均價？', 14.5, muted),
      box(20, 72, 320, 74), t(32, 100, '12/22 最高價', 15, muted), t(328, 100, n(d22.h, 2), 18, bold + ' text-anchor="end"'),
      t(32, 130, '12/21 均價（金額 ÷ 股數）', 15, muted), t(328, 130, n(vwap, 2), 18, bold + ' text-anchor="end"'),
      box(20, 158, 320, 54, '#e4f1ea'), t(32, 182, '用原始值比', 15, bold), t(32, 202, '2,180.00 ＜ ' + n(vwap, 2), 14, muted), t(328, 192, '沒有碰到', 16, bold + ' text-anchor="end"'),
      box(20, 224, 320, 54, '#fbeee4'), t(32, 248, '用整數標籤比', 15, bold), t(32, 268, '2,180 ＝ 2,180', 14, muted), t(328, 258, '誤記成碰到', 16, bold + ' ' + rust + ' text-anchor="end"'),
      t(20, 304, '股價為台積電真實資料；整數標籤是本站假設。', 13, muted),
      t(20, 321, '資料來源：臺灣證券交易所（政府資料開放授權）', 11.5, muted),
    ]);
}

function orderCards() {
  const y = scale(152, 2210, 2.6);
  const buy = 2205, sell = 2140;
  return frame(640, 620, '同一天，兩張停止單：一張沒觸發，一張觸發',
    '台積電真實日線。12/21 ' + ohlc(d21) + '；12/22 ' + ohlc(d22) + '。甲的買進觸發 2,205 高於 12/22 最高 2,180，沒有觸發。乙的賣出觸發 2,140 高於 12/22 最低 2,135，條件成立過。兩張委託與成交回報是假設。' + source + '。', [
      t(30, 48, '同一天，兩張停止單：一張沒觸發，一張觸發', 25, bold),
      t(30, 80, '台積電兩根真實日線；委託與回報是假設', 18, muted),
      box(22, 98, 596, 286),
      line(110, y(buy), 330, y(buy), '#1f5d99', 'stroke-dasharray="6 5" stroke-width="2"'),
      line(110, y(sell), 330, y(sell), '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2"'),
      t(102, y(buy) + 6, n(buy), 18, blue + ' text-anchor="end"'), t(102, y(sell) + 6, n(sell), 18, rust + ' text-anchor="end"'),
      candle(170, d21, y, 40), candle(270, d22, y, 40),
      t(170, 372, '12/21', 17, muted + ' text-anchor="middle"'), t(270, 372, '12/22', 17, muted + ' text-anchor="middle"'),
      t(352, 140, '甲｜買進觸發 2,205', 20, bold + ' ' + blue), t(352, 170, '12/22 最高 2,180，沒到', 19), t(352, 198, '→ 未觸發，持股仍是零', 19),
      t(352, 270, '乙｜賣出觸發 2,140', 20, bold + ' ' + rust), t(352, 300, '12/22 最低 2,135，到過', 19), t(352, 328, '→ 條件成立，等成交回報', 19),
      box(22, 402, 596, 128),
      t(42, 434, '帳本分開寫', 20, bold),
      t(42, 466, '甲：收盤後記「到期未觸發」，不改寫 2,205。', 19),
      t(42, 494, '乙：收到「賣出 2,135 一張」的回報，持股才歸零。', 19),
      t(42, 519, '日線看不出到價的時間，也不是成交回報。', 16.5, muted),
      t(30, 568, '觸發價放在 12/21 高低點外一檔（5 元），不是買賣建議。', 16, muted),
      t(30, 596, shownSource, 17, muted),
    ]);
}

function cancelTimeline() {
  const dot = (y, fill) => '<circle cx="28" cy="' + (y - 4) + '" r="5" fill="' + fill + '"/>';
  return frame(360, 320, '取消請求與回報的時間線',
    '觸發價 2,140 元的賣出停止單。兩案在 10:00:02 送出取消。甲在 10:00:02.500 收到取消確認。10:00:03 價格跌到 2,140，乙尚無回報。10:00:04 乙收到一張成交回報。時間全是假設。', [
      t(20, 32, '取消請求與回報的時間線', 18, bold),
      t(20, 54, '賣出觸發價 2,140｜時間全是題目假設', 13.5, muted),
      line(28, 83, 28, 250, '#8ba5b7', 'stroke-width="2"'),
      dot(90, '#315f82'), t(45, 90, '10:00:02', 14, bold), t(155, 90, '甲乙都送出取消請求', 14),
      dot(133, '#315f82'), t(45, 133, '10:00:02.500', 14, bold), t(155, 133, '甲確認取消，成交 0 張', 14),
      dot(181, '#945411'), t(45, 181, '10:00:03', 14, bold), t(155, 181, '價格跌到 2,140', 14), t(155, 204, '乙尚未核實成交', 13, muted),
      dot(254, '#216b52'), t(45, 254, '10:00:04', 14, bold), t(155, 254, '乙收到 1 張成交回報', 14),
      t(20, 290, '台積電 12/22 最低 2,135（真實日線），', 12.5, muted),
      t(20, 307, '只能證明到過這個價位，看不出是幾點。', 12.5, muted),
    ]);
}

function queueOrder() {
  const unit = 51;
  const row = (y, sizes) => {
    let x = 42;
    return sizes.map(([name, size], i) => {
      const width = size * unit;
      const cell = '<rect x="' + x + '" y="' + y + '" width="' + (width - 3) + '" height="42" fill="' + (i === 1 ? '#c8e1fd' : '#dfe7f0') + '"/>' + t(x + 11, y + 28, name + ' ' + size, 21);
      x += width;
      return cell;
    }).join('');
  };
  return frame(720, 790, '同價掛單：撤在前面，還是後面？',
    '買進限價 2,135 元，按時間先後撮合。起始前方 4 張、自己 3 張、後方 5 張。甲的前方撤 2 張，市場成交 4 張後自己成交 2 張、剩 1 張。乙的後方撤 2 張，成交全分給前方，自己剩 3 張。兩案的按價掛量都是 12、10、6 張。張數全是假設。', [
      t(42, 60, '同價掛單：撤在前面，還是後面？', 33, bold),
      t(42, 104, '買進限價 2,135 · 按時間先後撮合', 25, muted),
      t(42, 158, '起始共同隊列（共 12 張）', 25, bold), row(180, [['前方', 4], ['自己', 3], ['後方', 5]]),
      box(24, 252, 672, 192), t(42, 298, '甲｜前方撤 2 張', 29, bold), row(316, [['前方', 2], ['自己', 3], ['後方', 5]]),
      t(42, 392, '市場成交 4 張 → 前方 2 張、自己 2 張', 25), t(42, 428, '自己剩 1 張；總掛量剩 6 張', 25, blue),
      box(24, 468, 672, 192), t(42, 514, '乙｜後方撤 2 張', 29, bold), row(532, [['前方', 4], ['自己', 3], ['後方', 3]]),
      t(42, 608, '市場成交 4 張 → 全分給前方', 25), t(42, 644, '自己剩 3 張；總掛量剩 6 張', 25, blue),
      t(42, 708, '按價掛量兩案都為 12 → 10 → 6 張', 26, bold),
      t(42, 756, '2,135 是台積電 12/22 的最低價（證交所公開資料）；張數與順序是題目假設。', 17, muted),
    ]);
}

function table(width, title, subtitle, rows, notes, desc) {
  const top = 112, rowHeight = 58;
  const height = top + rows.length * rowHeight + 30 + notes.length * 30 + 44;
  const body = [t(30, 50, title, 26, bold), t(30, 84, subtitle, 17.5, muted), box(22, top - 8, width - 44, rows.length * rowHeight + 12)];
  rows.forEach((cells, i) => {
    const y = top + i * rowHeight;
    if (i) body.push(line(42, y, width - 42, y, '#dce3ed'));
    cells.forEach(([x, value, extra]) => body.push(t(x, y + 37, value, 20, extra || '')));
  });
  const after = top + rows.length * rowHeight + 38;
  notes.forEach((note, i) => body.push(t(30, after + i * 30, note, 18.5)));
  body.push(t(30, height - 18, shownSource, 17, muted));
  return {svg:frame(width, height, title, desc, body), width, height};
}

const fee = 0.001425, tax = 0.003, dayTax = 0.0015;
const roundTrip = price => price * (2 * fee + tax);
const perShare = (entry, stop) => entry - stop + roundTrip(entry);

function riskTable() {
  const lot = perShare(d21.c, 2140) * 1000;
  const odd = Math.floor(250 / perShare(d21.c, 2140));
  const end = 'text-anchor="end"';
  return table(640, '先換成金額，再看買得起幾股', '台積電 12/21 收 2,195、低 2,145；帳戶與委託是假設', [
    [[42, '進場／停損'], [598, '2,195 ／ 2,140 元', end]],
    [[42, '每股價格風險'], [598, '55 元', end]],
    [[42, '每股來回成本 0.585%'], [598, n(roundTrip(d21.c), 2) + ' 元', end]],
    [[42, '一張（1,000 股）的風險'], [598, '55,000 + 12,841 = ' + n(Math.round(lot)) + ' 元', end]],
    [[42, '單筆預算'], [598, '100,000 × 0.25% = 250 元', end]],
    [[42, '整張', bold], [598, Math.floor(250 / lot) + ' 張', bold + ' ' + end]],
    [[42, '零股', bold], [598, '250 ÷ 67.84 向下取整 = ' + odd + ' 股', bold + ' ' + end]],
  ], ['不為了湊一張而改動結構停損。跳空與滑價仍可能擴大損失。'],
  '台積電 2026-12-21 收盤 2,195 進場、停損 2,140，每股風險 55 元，加來回成本 12.84 元，一張約 67,841 元。預算 250 元，整張 0 張，零股 3 股。' + source + '。');
}

function sizingBudgets() {
  const stops = [[2140, '12/21 低點外一檔'], [2120, '前收外一檔'], [1965, '11 月低點外一檔']];
  const px = 1.6;
  const body = [
    t(30, 50, '三種停損，兩份預算：各能買幾股？', 28, bold),
    t(30, 84, '台積電 12/21 收 2,195 進場；帳戶與委託是假設', 18, muted),
    box(22, 104, 596, 372), t(42, 138, '每股計畫風險（元）', 21, bold),
  ];
  stops.forEach(([stop, why], i) => {
    const y = 160 + i * 94, distance = d21.c - stop;
    body.push(t(42, y + 16, '停損 ' + n(stop), 19, bold) + t(180, y + 16, why, 16, muted),
      '<rect x="42" y="' + (y + 26) + '" width="' + distance * px + '" height="28" fill="#2f6fae"/>',
      '<rect x="' + (42 + distance * px) + '" y="' + (y + 26) + '" width="' + +(roundTrip(d21.c) * px).toFixed(1) + '" height="28" fill="#9fc0de"/>',
      t(+(42 + perShare(d21.c, stop) * px + 10).toFixed(1), y + 47, distance + '＋12.84＝' + n(perShare(d21.c, stop), 2), 18));
  });
  body.push('<rect x="42" y="450" width="18" height="14" fill="#2f6fae"/>' + t(66, 463, '價格風險', 16, muted), '<rect x="156" y="450" width="18" height="14" fill="#9fc0de"/>' + t(180, 463, '來回成本 0.585%', 16, muted),
    box(22, 494, 596, 226), t(44, 530, '停損', 18, muted), t(170, 530, '預算 250 元', 18, rust), t(390, 530, '預算 1,000 元', 18, blue), line(44, 544, 598, 544, '#dce3ed'));
  stops.forEach(([stop], i) => {
    const y = 576 + i * 40, risk = perShare(d21.c, stop);
    const cell = budget => { const shares = Math.floor(budget / risk); return shares + ' 股（約 ' + n(shares * risk, 1) + ' 元）'; };
    body.push(t(44, y, n(stop), 19) + t(170, y, cell(250), 19, rust) + t(390, y, cell(1000), 19, blue));
  });
  const worse = perShare(2205, 2140);
  body.push(t(44, 702, '股數一律向下取整；三種都不到一張（1,000 股）。', 17.5, muted),
    box(22, 738, 596, 124), t(44, 774, '反向檢查｜停損 2,140、預算 1,000 元買 14 股', 19, bold),
    t(44, 806, '成交在 2,205：每股 65＋12.90＝' + n(worse, 2) + ' 元', 19), t(44, 838, '14 股約 ' + n(14 * worse, 1) + ' 元，超過 → 改 ' + Math.floor(1000 / worse) + ' 股或取消', 19, rust),
    line(30, 880, 610, 880, '#c7d3de'), t(30, 906, '費率為標準手續費與證交稅，未計折扣、最低手續費與滑價。', 15.5, muted), t(30, 932, shownSource, 17, muted));
  return frame(640, 950, '三種停損，兩份預算：各能買幾股？',
    '台積電 2026-12-21 收盤 2,195 進場。停損 2,140、2,120、1,965 時，每股計畫風險是 67.84、87.84、242.84 元。預算 250 元可買 3、2、1 股；預算 1,000 元可買 14、11、4 股。若成交在 2,205，每股風險變 77.90 元，14 股約 1,090.6 元超過預算，要改 12 股或取消。' + source + '。', body);
}

function scalpTable() {
  const cost = +(d22.o * (2 * fee + dayTax)).toFixed(2);
  const net = wins => wins * 20 - (20 - wins) * 100 - 20 * cost;
  const signed = value => (value < 0 ? '−' : '＋') + n(Math.abs(value), 1);
  const end = 'text-anchor="end"';
  return table(640, '二十筆台積電當沖：贏 16 筆仍然虧損', '每股元；股價與費率是真實資料，損益清單是假設', [
    [[42, '獲利'], [330, '16 × 20', end], [598, '＋320', end]],
    [[42, '虧損'], [330, '4 ×（−100）', end], [598, '−400', end]],
    [[42, '毛損益', bold], [330, '320 − 400', end], [598, '−80', bold + ' ' + end]],
    [[42, '來回成本'], [330, '20 × ' + n(cost, 2), end], [598, n(20 * cost, 1), end]],
    [[42, '淨損益', bold], [330, '−80 − ' + n(20 * cost, 1), end], [598, signed(net(16)), bold + ' ' + end]],
  ], ['勝率提高後的淨損益：17 勝 ' + signed(net(17)) + '；18 勝 ' + signed(net(18)) + '；19 勝 ' + signed(net(19)) + '。', '成本以 12/22 開盤 2,165 元 × 0.435% 估，未計滑價。'],
  '二十筆假設的台積電當沖，每股元。16 筆各賺 20、4 筆各虧 100，毛損益負 80；來回成本 20 × 9.42 等於 188.4，淨損益負 268.4。17 勝負 148.4、18 勝負 28.4、19 勝正 91.6。' + source + '。');
}

function structuralTable() {
  const end = 'text-anchor="end"';
  const row = (entry, label) => {
    const lot = perShare(entry, 2140) * 1000;
    return [[42, label], [390, '約 ' + n(Math.round(lot)) + ' 元', end], [598, Math.min(2, Math.floor(140000 / lot)) + ' 張', bold + ' ' + end]];
  };
  return table(640, '先有停損價，再算可承擔張數', '停損固定 2,140：台積電 12/21 低點 2,145 外一檔', [
    [[42, '進場', muted], [390, '一張的計畫風險', muted + ' ' + end], [598, '預算 140,000 元', muted + ' ' + end]],
    row(2195, '2,195'), row(2215, '2,215'), row(2200, '2,200（取整後）'),
  ], ['進場價一變，張數就要重算；停損價不跟著移動。', '風險含來回成本 0.585%。委託、預算與最多兩張是假設。'],
  '停損固定 2,140 元。進場 2,195、2,215、2,200 時，一張的計畫風險約 67,841、87,958、72,870 元；預算 140,000 元、最多兩張，分別可做 2、1、1 張。' + source + '。');
}

const risk = riskTable(), scalp = scalpTable(), structural = structuralTable();
// id → file, size and the texts shown with the figure.
const figures = {
  'brooks-candle-evidence-shape':{svg:candleShape(), width:640, height:520, title:'台積電 12/21 日線：外觀可以量，路徑看不出來',
    alt:'台積電 2026-12-21 真實日線：開 2,160、高 2,200、低 2,145、收 2,195。實體 35 元、上影線 5 元、下影線 15 元；看不出先到高點還是低點。', caption:'K 棒是台積電真實日線，與導讀表同一組數字。'},
  'candle-two-backgrounds':{svg:twoBackgrounds(), width:640, height:900, title:'同一根棒，放在兩種背景',
    alt:'台積電 12/21 日線放在兩種背景。甲用 11 月高低 2,395／1,970：失敗條件是收回 2,182.5 以下。乙用前一日收盤 2,125：失敗條件是收回 2,125 以下。12/22 收 2,145，甲的失敗成立，乙兩條都未成立。', caption:'兩根日線與 11 月高低價是真實資料；背景的寫法與條件由本站在事後編寫，不是事前預測，也不是 Brooks 課程圖。'},
  'candle-equal-display-raw-high':{svg:sameLabel(), width:360, height:330, title:'畫面都寫 2,180，原始值差約 0.01 元',
    alt:'12/22 最高價 2,180.00 元，12/21 均價約 2,180.01 元。用原始值比沒有碰到，用整數標籤比會誤記成碰到。', caption:'均價＝12/21 成交金額 ÷ 成交股數。整數標籤是本站假設。'},
  'brooks-order-intent-map':{svg:orderCards(), width:640, height:620, title:'同一天，兩張停止單：一張沒觸發，一張觸發',
    alt:'台積電 12/22 最高 2,180，沒到甲的買進觸發 2,205；最低 2,135，低於乙的賣出觸發 2,140，條件成立過。', caption:'兩根日線是真實資料；兩張委託與成交回報是假設。'},
  'cancel-request-before-fill':{svg:cancelTimeline(), width:360, height:320, title:'取消請求、價格觸發與成交回報的三個時點',
    alt:'10:00:02 兩案都送出取消。甲在 10:00:02.500 確認取消且成交零張。10:00:03 價格跌到 2,140 時乙仍在等確認，10:00:04 收到一張成交回報。', caption:'時間全是題目假設。10:00:03 時乙的成交尚未核實；10:00:04 收到一張成交回報才更新。'},
  'queue-cancel-order-priority':{svg:queueOrder(), width:720, height:790},
  'practice-risk-in-r-table':{svg:risk.svg, width:risk.width, height:risk.height, title:'先換成金額，再看買得起幾股',
    alt:'進場 2,195、停損 2,140；每股 55 元加來回成本 12.84 元，一張約 67,841 元。預算 250 元，整張 0 張，零股 3 股。', caption:'股價是台積電真實日線，與導讀表、正文相同；帳戶 100,000 元、預算 250 元與委託是假設。計畫金額不保證實際虧損上限。'},
  'practice-risk-sizing-budgets':{svg:sizingBudgets(), width:640, height:950, title:'三種停損，兩份預算：各能買幾股？',
    alt:'台積電 2,195 進場。停損 2,140、2,120、1,965 時每股風險 67.84、87.84、242.84 元；預算 250 元可買 3、2、1 股，預算 1,000 元可買 14、11、4 股。成交在 2,205 時，14 股約 1,090.6 元超過預算，改 12 股或取消。', caption:'與正文第四、五節共用數字；長條長度與金額同比例（每 1 元 1.6 px）。帳戶與委託是假設，不是交易訊號。'},
  'brooks-scalp-math-table':{svg:scalp.svg, width:scalp.width, height:scalp.height, title:'二十筆台積電當沖：贏 16 筆仍然虧損',
    alt:'每股元：毛損益負 80，來回成本 188.4，淨損益負 268.4。17 勝負 148.4、18 勝負 28.4、19 勝正 91.6。', caption:'股價與費率是真實資料，二十筆損益是假設，不是績效。'},
  'pp2-structural-stop-table':{svg:structural.svg, width:structural.width, height:structural.height, title:'先有停損價，再算可承擔張數',
    alt:'停損固定 2,140 元。進場 2,195、2,215、2,200 時，一張風險約 67,841、87,958、72,870 元；預算 140,000 元分別可做 2、1、1 張。', caption:'停損取自台積電 12/21 真實低點外一檔；委託、預算與最多兩張是假設。'},
};
module.exports = {figures, data, perShare, roundTrip, fee, tax, dayTax};
