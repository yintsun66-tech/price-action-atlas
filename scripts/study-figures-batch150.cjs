/* How one writer's daily view changed in April 2025. Dates and wording come from the notes in zh-core-source-reviews-111.json. */
const {t, line, box, css, frame, size} = require('./tsmc-chart-kit.cjs');
const {bold, mid, muted, rust} = css;
const reviews = require('./zh-core-source-reviews-111.json');
const rows = [
  ['4/1', 'up', '第二段向上的機會較高'], ['4/3', 'up', '跌太多，反彈的機會增加'], ['4/4', 'down', '第二段向下的機會較高'], ['4/7', 'up', '到了 5,000，可能反彈'],
  ['4/9', 'flat', '不太會再收一根大跌棒'], ['4/10', 'up', '大漲之後，第二段向上'], ['4/17', 'down', '可能測 5,200'], ['4/23', 'up', '回到 4/9 高點，仍看上'],
];
const day = text => { const [m, d] = text.split('/'); return '2025-' + m.padStart(2, '0') + '-' + d.padStart(2, '0'); };
for (const [date] of rows) if (!reviews.some(item => item.published === day(date))) throw new Error('No review for ' + date);
const look = {up:['#7fa9cf', '偏上'], down:['#e0a878', '偏下'], flat:['#d5dee6', '不跌']}, title = '一個月裡，看法改了好幾次';
const svg = frame(640, 640, title, '2025 年 4 月八個日期的看法。4/1 看第二段向上；4/3 認為可能反彈；4/4 改看第二段向下；4/7 到 5,000 可能反彈；4/9 不太會再大跌；4/10 看第二段向上；4/17 可能測 5,200；4/23 回到 4/9 高點，仍看上。', [
  t(30, 48, title, 25, bold), t(30, 80, '標普 500 小型期貨，2025 年 4 月，Brad Wolff', 18, muted), box(22, 100, 596, 404), line(104, 122, 104, 484, '#c3d0da', 'stroke-width="2"'),
  rows.map(([date, side, words], i) => { const y = 114 + i * 48; return [t(42, y + 29, date, 19, bold), '<rect x="122" y="' + (y + 6) + '" width="76" height="34" rx="9" fill="' + look[side][0] + '"/>', t(160, y + 29, look[side][1], 18, mid + ' ' + bold), t(216, y + 29, words, 19)]; }),
  t(30, 544, '4/3 收在最低，比較接近他認為不太可能的那種。', 19, rust + ' ' + bold), t(30, 576, '4/10 之後先跌破 5,200，4/23 才回到高點。', 19), t(30, 616, '依作者 2025-04-01 到 04-29 的文章整理，沒有核對行情。', 17, muted),
].flat(5));
exports.rows = rows;
exports.figures = {'april-2025-views':{svg, ...size(svg), article:'practice-context-hypothesis', title, basis:'notes',
  alt:'2025 年 4 月八個日期的看法：4/1 看上、4/3 可能反彈、4/4 看下、4/7 到 5,000 可能反彈、4/9 不太會再大跌、4/10 看上、4/17 可能測 5,200、4/23 回到 4/9 高點。',
  caption:'本站依 Brad Wolff 的 19 篇盤勢整理，挑看法有改變的日期；不是台積電或微台的資料。', afterSection:6}};
