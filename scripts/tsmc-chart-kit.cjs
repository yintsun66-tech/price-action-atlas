/* Shared drawing helpers for teaching figures built on the TWSE daily bars in
   dist/reading/tsmc-2330-daily.json. Every price drawn from a bar is read from that file. */
const fs = require('node:fs');
const path = require('node:path');
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../dist/reading/tsmc-2330-daily.json'), 'utf8'));

// Dates are written MM-DD: the data file covers one year.
const full = date => date.length === 5 ? '2026-' + date : date;
const day = date => {
  const bar = data.bars.find(item => item.date === full(date));
  if (!bar) throw new Error('Missing 2330 bar ' + date);
  return bar;
};
const span = (from, to) => data.bars.filter(bar => bar.date >= full(from) && bar.date <= full(to));
const label = bar => bar.date.slice(5).replace('-', '/');

const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const n = (v, digits = 0) => v.toLocaleString('en-US', {minimumFractionDigits:digits, maximumFractionDigits:digits});
// The drawings are 640 wide and a phone is about 375, so 17 here is 10 px there: nothing is drawn smaller.
// The source line names the provider and licence; the full name of the data set is in <desc> and in the article's source list.
const smallest = 17;
const source = '資料來源：臺灣證券交易所，上市個股日成交資訊（政府資料開放授權條款第 1 版）';
const shownSource = '資料來源：臺灣證券交易所（政府資料開放授權條款第 1 版）';
const t = (x, y, value, size = 19, extra = '') => '<text x="' + x + '" y="' + y + '" font-size="' + Math.max(size, smallest) + '"' + (extra ? ' ' + extra : '') + '>' + esc(value === source ? shownSource : value) + '</text>';
const line = (x1, y1, x2, y2, stroke, extra = '') => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '"' + (extra ? ' ' + extra : '') + '/>';
const box = (x, y, w, h, fill = '#fff') => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="16" fill="' + fill + '"/>';
const css = {muted:'fill="#4b5d6e"', bold:'font-weight="700"', blue:'fill="#1f5d99"', rust:'fill="#9b4a12"', mid:'text-anchor="middle"', end:'text-anchor="end"'};
const ohlc = bar => '開 ' + n(bar.o) + '、高 ' + n(bar.h) + '、低 ' + n(bar.l) + '、收 ' + n(bar.c);
const round1 = v => +v.toFixed(1);

function frame(width, height, title, desc, body) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-labelledby="t d">\n' +
    '<title id="t">' + esc(title) + '</title>\n<desc id="d">' + esc(desc) + '</desc>\n' +
    '<rect width="' + width + '" height="' + height + '" rx="22" fill="#f0f5f9"/>\n' +
    '<g font-family="system-ui, \'Microsoft JhengHei\', \'PingFang TC\', sans-serif" fill="#18394f">\n' + body.flat(3).filter(Boolean).join('\n') + '\n</g>\n</svg>\n';
}

/* One candle chart inside a white card.
   levels: {p, label, tone, side:'left'|'right', dy}; zones: {from, to, fill, start}; tags: {d, at:'h'|'l', text, tone};
   low/high fix the price scale; every: how many bars share one date label;
   draw / under: optional callbacks for extra shapes over or under the candles, given the price, column and date scales. */
function panel({x = 22, y, w = 596, h, bars, low, high, levels = [], zones = [], tags = [], every, left = 74, right = 20, foot = 34, head = 20, barWidth, draw, under}) {
  const top = y + head, bottom = y + h - foot, x0 = x + left, x1 = x + w - right;
  const py = p => round1(top + (high - p) / (high - low) * (bottom - top));
  const dx = (x1 - x0) / bars.length;
  const px = i => round1(x0 + dx * (i + .5));
  const at = date => { const i = bars.findIndex(bar => bar.date === full(date)); if (i < 0) throw new Error('Bar not in panel ' + date); return i; };
  const step = every || Math.max(1, Math.ceil(54 / dx));
  const cw = barWidth || Math.min(30, round1(dx * .56));
  const out = [box(x, y, w, h)];
  for (const z of zones) out.push('<rect x="' + (z.start ? px(at(z.start)) : x0) + '" y="' + py(z.to) + '" width="' + round1(x1 - (z.start ? px(at(z.start)) : x0)) + '" height="' + round1(py(z.from) - py(z.to)) + '" fill="' + (z.fill || '#e6eef5') + '"/>');
  if (under) out.push(under({py, px, at, x0, x1, dx}));
  for (const l of levels) out.push(line(l.start ? px(at(l.start)) : x0, py(l.p), x1, py(l.p), l.tone === 'blue' ? '#1f5d99' : l.tone === 'muted' ? '#8aa4ba' : '#c18124', 'stroke-dasharray="6 5" stroke-width="2"'),
    l.label === '' ? '' : t(x0 - 8, py(l.p) + (l.dy ?? 6), l.label || n(l.p), 17, css[l.tone === 'blue' ? 'blue' : l.tone === 'muted' ? 'muted' : 'rust'] + ' ' + css.end));
  bars.forEach((bar, i) => {
    const up = bar.c >= bar.o, a = py(Math.max(bar.o, bar.c)), b = py(Math.min(bar.o, bar.c)), ink = up ? '#1f5d99' : '#4b5d6e';
    out.push(line(px(i), py(bar.h), px(i), py(bar.l), ink, 'stroke-width="3"') + '<rect x="' + round1(px(i) - cw / 2) + '" y="' + a + '" width="' + cw + '" height="' + Math.max(3, round1(b - a)) + '" fill="' + (up ? '#dbeafa' : '#6b7a89') + '" stroke="' + ink + '" stroke-width="2"/>');
    if (i % step === 0) out.push(t(px(i), y + h - 12, label(bar), 15, css.muted + ' ' + css.mid));
  });
  for (const g of tags) { const bar = day(g.d), i = at(g.d); out.push(t(round1(px(i) + (g.dx || 0)), g.at === 'l' ? py(bar.l) + 20 + (g.dy || 0) : py(bar.h) - 8 + (g.dy || 0), g.text, g.size || 16, (g.tone ? css[g.tone] + ' ' : '') + css.mid)); }
  if (draw) out.push(draw({py, px, at, x0, x1, dx}));
  return out;
}

/* A full figure: title, candle chart, then lines of text. rows: strings or [text, style]. */
function chartFigure({title, sub, desc, chart, rows = [], width = 640, height = 340}) {
  const card = panel({y:sub ? 98 : 72, h:height, ...chart});
  let at = (sub ? 98 : 72) + height + 36;
  const body = rows.map(row => { const [text, style = ''] = [].concat(row); const el = t(30, at, text, 19, style); at += 30; return el; });
  return frame(width, at + 18, title, desc + source + '。', [t(30, 46, title, 25, css.bold), sub && t(30, 78, sub, 18, css.muted), card, body, t(30, at, source, 14.5, css.muted)]);
}
const size = svg => { const [, w, h] = svg.match(/width="(\d+(?:\.\d+)?)" height="(\d+(?:\.\d+)?)"/); return {width:+w, height:+h}; };

module.exports = {data, day, span, label, esc, n, t, line, box, css, source, shownSource, ohlc, frame, panel, chartFigure, size, round1};
