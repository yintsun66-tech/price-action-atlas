/* Two counts from the TWSE daily bars: days left after each filter, and planned risk before and after adding shares. */
const {t, line, box, css, frame, size, n, round1, source, day, span} = require('./tsmc-chart-kit.cjs');
const {bold, mid, end, muted, blue, rust} = css;

const bars = span('11-13', '12-22');
/** Days 11/17 to 12/21: each has the two earlier closes a filter needs and a known next day. */
const days = bars.map((bar, i) => ({bar, before:bars[i - 1], earlier:bars[i - 2], next:bars[i + 1]})).filter(item => item.earlier && item.next);
const filters = {
  up:item => item.bar.c > item.before.c, upper:item => item.bar.c > (item.bar.h + item.bar.l) / 2,
  green:item => item.bar.c > item.bar.o, fell:item => item.before.c < item.earlier.c, gap:item => item.bar.o > item.before.c,
};
function thin(names) {
  let left = days;
  return [null, ...names].map(name => { if (name) left = left.filter(filters[name]); return {left:left.length, up:left.filter(item => item.next.c > item.bar.c).length, dates:left.map(item => item.bar.date.slice(5))}; });
}
const steps = thin(['up', 'upper', 'fell', 'gap']);
if (steps.map(step => step.left + '/' + step.up).join() !== '25/12,12/6,7/4,3/3,0/0') throw new Error('filters ' + JSON.stringify(steps));
const names = ['全部日子', '當天收漲', '收在高低中點之上', '前一天收跌', '開盤高於前一天收盤'], w = 11.2;
const titleA = '條件越多，剩下的日子越少';
const filterSvg = frame(640, 640, titleA, '台積電 11/17 到 12/21 共 25 天。依序加上四個條件，剩下 12、7、3、0 天；隔天收漲的比例是 48%、50%、57%、100%，最後沒有資料。', [
  t(30, 48, titleA, 25, bold), t(30, 80, '台積電 11/17 到 12/21，每加一個條件還剩幾天', 18, muted), box(22, 100, 596, 412),
  steps.map((step, i) => { const y = 122 + i * 77, share = step.left ? Math.round(step.up / step.left * 100) + '%' : '算不出來'; return [
    t(42, y + 18, (i ? '＋ ' : '') + names[i], 18.5, bold), '<rect x="42" y="' + (y + 28) + '" width="' + Math.max(round1(step.left * w), 3) + '" height="26" rx="6" fill="' + (step.left > 0 && step.left < 5 ? '#e0a878' : '#7fa9cf') + '"/>',
    t(42 + Math.max(step.left * w, 3) + 12, y + 48, step.left + ' 天', 19, bold), t(598, y + 20, '隔天收漲', 17, end + ' ' + muted), t(598, y + 48, step.left ? step.up + ' 天，' + share : share, 19, end + ' ' + bold + (share === '100%' ? ' ' + rust : ''))]; }),
  t(30, 548, '100% 只來自 3 天。', 20, rust + ' ' + bold), t(30, 580, '再加一個條件，就沒有資料了。', 20), t(30, 618, source, 17, muted),
].flat(5));

const cost = .00585, tick = 5, low = Math.min(...span('12-01', '12-03').map(bar => bar.l));
const plan = {entry:day('11-30').c, stop:day('11-30').l - tick, moved:low - tick, add:day('12-03').c, budget:1000};
const perShare = (price, stop) => price - stop + price * cost;
plan.first = Math.floor(plan.budget / perShare(plan.entry, plan.stop)); plan.start = plan.first * perShare(plan.entry, plan.stop); plan.kept = plan.first * perShare(plan.entry, plan.moved);
plan.more = Math.floor((plan.budget - plan.kept) / perShare(plan.add, plan.moved)); plan.extra = plan.more * perShare(plan.add, plan.moved); plan.total = plan.kept + plan.extra;
const shown = [plan.entry, plan.stop, plan.moved, plan.add, plan.first, Math.round(plan.start), Math.round(plan.kept), plan.more, Math.round(plan.extra), Math.round(plan.total)].join();
if (shown !== '2280,2200,2265,2315,10,933,283,11,699,982' || day('12-04').l > plan.moved || Math.floor((plan.budget - plan.start) / perShare(plan.add, plan.stop)) !== 0) throw new Error('adding ' + shown);
const titleB = '停損移近後加碼，風險又接近預算', base = 380, k = .24, col = [96, 276, 456];
const pillar = (x, from, amount, fill, words) => { const h = round1(amount * k), y = round1(base - from * k - h); return ['<rect x="' + x + '" y="' + y + '" width="96" height="' + h + '" rx="6" fill="' + fill + '"/>', t(x + 48, round1(y + h / 2 + 7), words, 18.5, mid + ' ' + bold)]; };
const addSvg = frame(640, 640, titleB, '預算 1,000 元。11/30 買 10 股，計畫風險約 933 元。12/03 停損移到 2,265，剩約 283 元。再買 11 股加約 699 元，合計約 982 元。12/04 碰到停損，有加碼約虧 982 元，沒有加碼約虧 283 元。', [
  t(30, 48, titleB, 25, bold), t(30, 80, '台積電，計畫風險（元，含估計成本）', 18, muted), box(22, 100, 596, 344),
  line(44, base - 1000 * k, 598, base - 1000 * k, '#9b4a12', 'stroke-width="2" stroke-dasharray="7 6"'), t(598, base - 1000 * k - 10, '預算 1,000', 18, end + ' ' + rust),
  pillar(col[0], 0, plan.start, '#a9c6e0', n(plan.start)), pillar(col[1], 0, plan.kept, '#a9c6e0', n(plan.kept)), pillar(col[2], 0, plan.kept, '#a9c6e0', n(plan.kept)), pillar(col[2], plan.kept, plan.extra, '#e9bd94', '＋' + n(plan.extra)),
  line(44, base, 598, base, '#8aa4ba', 'stroke-width="2"'),
  ['11/30 買 10 股', '12/03 停損移近', '同一天加 11 股'].map((words, i) => t(col[i] + 48, 408, words, 18, mid + ' ' + bold)), ['停損 2,200', '停損 2,265', '合計 982'].map((words, i) => t(col[i] + 48, 432, words, 17, mid + ' ' + muted)),
  t(30, 484, '12/04 最低 2,255，碰到 2,265 的停損：', 20, bold), t(30, 516, '有加碼，約虧 982 元；沒有加碼，約虧 283 元。', 20, rust), t(30, 556, '買賣與成交價都是假設，沒有算滑價。', 17, muted), t(30, 598, source, 17, muted),
].flat(5));

exports.thin = thin; exports.plan = plan;
exports.figures = {
  'filter-days-left':{svg:filterSvg, ...size(filterSvg), article:'pa3-research-register', title:titleA,
    alt:'台積電 25 天依序加上四個條件，剩 12、7、3、0 天；隔天收漲的比例為 48%、50%、57%、100%，最後沒有資料可算。', caption:'天數由台積電日線逐日算出；條件是本站為了練習挑的，不是交易規則。', afterSection:7},
  'add-after-stop-moved':{svg:addSvg, ...size(addSvg), article:'practice-risk-in-r', title:titleB,
    alt:'預算 1,000 元：11/30 買 10 股風險約 933 元；12/03 停損移近剩約 283 元；再買 11 股後合計約 982 元。', caption:'價格是台積電真實日線；買賣、停損與成交都是假設。', afterSection:7},
};
