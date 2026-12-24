/* Three public tests set beside plain chance: a false break in London, the hour of the day's extremes, and waiting for a retest. */
const {day, span, t, line, box, css, frame, size, round1} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, rust} = css;
const figures = {};
const add = (id, article, afterSection, title, desc, height, body, extra) => { const svg = frame(640, height, title, desc, body.flat(5)); figures[id] = {svg, ...size(svg), article, title, afterSection, basis:'notes', ...extra}; };
const must = (actual, expected) => { if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(JSON.stringify(actual)); };
/** A small seeded generator, so that every rebuild draws the same numbers. */
const seeded = start => { let seed = start; return () => { seed = seed + 0x6D2B79F5 | 0; let v = Math.imul(seed ^ seed >>> 15, 1 | seed); v = v + Math.imul(v ^ v >>> 7, 61 | v) ^ v; return ((v ^ v >>> 14) >>> 0) / 4294967296; }; };
const steps = start => { const random = seeded(start); return () => { let u = 0; while (!u) u = random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random()); }; };

// Days with no pattern at all, New York hours: Asia 20-24, London 2-5, close at 16. How often does a London break end back inside the Asian range?
const session = (asia, london, newYork, days = 20000) => {
  const next = steps(161), hour = 12; let broke = 0, inside = 0, against = 0;
  for (let i = 0; i < days; i++) {
    let at = 0, top = 0, bottom = 0, out = false; const go = (hours, size, watch) => { for (let k = 0; k < hours * hour; k++) { at += next() * size; if (watch === 'range') { if (at > top) top = at; if (at < bottom) bottom = at; } if (watch === 'break' && (at > top || at < bottom)) out = true; } };
    go(4, asia, 'range'); const midnight = at; go(2, asia); go(3, london, 'break'); const five = at; go(11, newYork);
    if ((five - midnight) * (at - five) < 0) against++;
    if (out) { broke++; if (at >= bottom && at <= top) inside++; }
  }
  return {broke:Math.round(broke / days * 100), inside:Math.round(inside / broke * 100), against:Math.round(against / days * 100)};
};
const chance = {same:session(1, 1, 1), quietAsia:session(.5, 1, 1), loudNewYork:session(.6, 1, 1.4), quietNewYork:session(1, 1, .5)};
const gold = [['突破亞洲高點後，紐約下跌', 48.9], ['跌破亞洲低點後，紐約上漲', 50], ['午夜後第一段，之後反過來', 50], ['平常的日子，後段上漲', 50.3]];
must(Object.values(chance).map(item => item.inside), [25, 15, 13, 32]);
{
  const title = '和擲銅板差不多；收回去的比隨機多', k = 5, x0 = 42;
  add('judas-swing-beside-chance', 'ict-liquidity', 10, title, '黃金 2008 到 2026 年：' + gold.map(row => row[0] + ' ' + row[1] + '%').join('；') + '。倫敦突破後收回亞洲區間內的，黃金 46%，隨機模擬 25%。', 640, [
    t(30, 48, title, 25, bold), t(30, 80, '黃金，2008 到 2026 年，4,844 個交易日', 18, muted), box(22, 100, 596, 288),
    gold.map(([name, share], i) => { const y = 112 + i * 66; return [t(x0, y + 20, name, 19), '<rect x="' + x0 + '" y="' + (y + 28) + '" width="' + round1(share * k) + '" height="24" rx="6" fill="' + (i === 3 ? '#dfe5ea' : '#c3d3e2') + '"/>', t(x0 + 12, y + 47, share.toFixed(1) + '%', 18.5, bold)]; }), line(x0 + 50 * k, 138, x0 + 50 * k, 372, '#9b4a12', 'stroke-dasharray="6 5" stroke-width="2.5"'), t(x0 + 50 * k + 10, 372, '一半', 18, rust + ' ' + bold),
    box(22, 402, 596, 152), t(x0, 434, '倫敦突破後，當天收回亞洲區間內', 19, bold), [['黃金', 46, '#e0a878'], ['隨機', chance.same.inside, '#dfe5ea']].map(([name, share, tone], i) => { const y = 450 + i * 46; return [t(x0, y + 22, name, 19), '<rect x="' + (x0 + 56) + '" y="' + y + '" width="' + share * k + '" height="30" rx="6" fill="' + tone + '"/>', t(x0 + 68, y + 22, share + '%', 19, bold)]; }),
    t(30, 590, '黃金的數字：Dobril Karakanchev，2026-10-31。', 17, muted), t(30, 618, '隨機的數字：本站模擬 20,000 天。', 17, muted),
  ], {alt:'黃金四個比例都接近 50%。倫敦突破後收回亞洲區間內的，黃金 46%，隨機模擬 25%。', caption:'隨機模擬假設各時段波動一樣大；改變各時段的波動，結果是 13% 到 32%。'});
}

// Where the day's high or low falls when price has no pattern: nine half hours of a 270-minute session, and three-hour windows of a 23-hour day.
const extremes = (minutes, windows) => {
  const next = steps(270), days = 40000, counts = windows.map(() => 0);
  for (let i = 0; i < days; i++) { let at = 0, top = 0, bottom = 0, topAt = 0, bottomAt = 0; for (let k = 1; k <= minutes; k++) { at += next(); if (at > top) { top = at; topAt = k; } if (at < bottom) { bottom = at; bottomAt = k; } } windows.forEach(([from, to], w) => { const inside = when => (when > from || (!from && !when)) && when <= to; if (inside(topAt) || inside(bottomAt)) counts[w]++; }); }
  return counts.map(count => count / days * 100);
};
// A walk run backwards is as likely as the walk itself, so the n-th half hour from either end shares one chance; the two counts are averaged.
const counted = extremes(270, Array.from({length:9}, (_, i) => [i * 30, i * 30 + 30])), halves = counted.map((share, i) => Math.round((share + counted[8 - i]) / 2)), futures = extremes(460, [[0, 60], [200, 260]]).map(Math.round);
must([halves, futures], [[43, 19, 16, 14, 14, 14, 16, 19, 43], [47, 17]]);
{
  const title = '隨機的走勢，高低點也常在頭尾', hours = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'], k = 5.7;
  add('extremes-by-half-hour', 'pa3-session-contract', 10, title, '隨機模擬台股交易時間，每個半小時出現當天最高或最低的日子占幾 %：' + hours.map((hour, i) => hour + ' 起 ' + halves[i] + '%').join('，') + '。', 500, [
    t(30, 48, title, 25, bold), t(30, 80, '每個半小時，出現當天最高或最低的日子占幾 %', 18, muted), box(22, 100, 596, 324),
    halves.map((share, i) => { const x = 42 + i * 63, tall = round1(share * k), edge = i === 0 || i === 8; return ['<rect x="' + x + '" y="' + round1(388 - tall) + '" width="50" height="' + tall + '" rx="6" fill="' + (edge ? '#e0a878' : '#c3d3e2') + '"/>', t(x + 25, round1(378 - tall), share + '%', 18.5, mid + (edge ? ' ' + bold : '')), t(x + 25, 412, hours[i], 17, mid + ' ' + muted)]; }),
    t(30, 460, '完全沒有規律，第一個半小時也有 43%。', 20, rust + ' ' + bold), t(30, 488, '本站模擬 40,000 天，每分鐘的波動一樣大。', 17, muted),
  ], {alt:'隨機走勢下，第一個與最後一個半小時各有 43% 的日子出現當天最高或最低，中間只有 14% 到 19%。', caption:'標示的是每個半小時的開始時間。真實市場的波動在頭尾比較大，比例可能更高。'});
}

// The demonstration panel of the break-or-retest tool: 412 breaks, results in R.
const panel = {breaks:412, direct:.09, clean:[118, .31], deep:[76, -.04]};
const waited = panel.clean[0] + panel.deep[0], each = (panel.clean[0] * panel.clean[1] + panel.deep[0] * panel.deep[1]) / waited, spread = each * waited / panel.breaks;
must([waited, +each.toFixed(2), +spread.toFixed(2), panel.breaks - waited], [194, .17, .08, 218]);
{
  const title = '單筆比較好，合計差不多', k = 1900, x0 = 170, rows = [['直接進場', panel.direct, '#c3d3e2'], ['等回測', each, '#e0a878']], all = [['直接進場', panel.direct, '#c3d3e2'], ['等回測', spread, '#e0a878']];
  const block = (list, y0) => list.map(([name, value, tone], i) => { const y = y0 + i * 46; return [t(x0 - 14, y + 22, name, 19, end), '<rect x="' + x0 + '" y="' + y + '" width="' + round1(value * k) + '" height="30" rx="6" fill="' + tone + '"/>', t(x0 + round1(value * k) + 10, y + 22, '＋' + value.toFixed(2) + 'R', 19, bold)]; });
  add('waiting-for-the-retest', 'brooks-breakout-test', 7, title, '412 次突破。每一筆平均：直接進場 ＋0.09R，等回測 ＋0.17R。平均到每一次突破：直接進場 ＋0.09R，等回測 ＋0.08R，因為有 218 次沒有等到。', 480, [
    t(30, 48, title, 25, bold), t(30, 80, '412 次突破，194 次後來有回測', 18, muted), box(22, 100, 596, 300),
    t(42, 134, '每一筆交易的平均', 20, bold), block(rows, 148), t(42, 282, '平均到每一次突破', 20, bold), block(all, 296),
    t(30, 438, '有 218 次沒有等到回測，那些是 0。', 20, rust + ' ' + bold), t(30, 466, '數字：Market_Logic_India 的示範面板；平均由本站重算。', 17, muted),
  ], {alt:'每筆平均：直接進場 ＋0.09R，等回測 ＋0.17R。平均到每次突破：＋0.09R 與 ＋0.08R。', caption:'沒有扣成本。頁面寫等回測是 ＋0.06R，和本站用次數重算的 ＋0.08R 不同。'});
}
const daily = span('11-13', '12-22').filter(bar => bar.h > bar.l), opens = {days:daily.length, exact:daily.filter(bar => bar.o === bar.h || bar.o === bar.l).map(bar => bar.date.slice(5)), near:daily.filter(bar => bar.h - bar.o <= 10 || bar.o - bar.l <= 10).length};
must(opens, {days:27, exact:['12-01', '12-10'], near:11});
Object.assign(exports, {chance, gold, halves, futures, panel, waited, each, spread, opens, figures});
