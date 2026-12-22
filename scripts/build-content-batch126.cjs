// Real TSMC (2330) prices replace made-up ones, first group: five lessons whose examples need only two
// daily bars. The wording was edited directly in dist/reading/articles/*.json and
// scripts/reading-guides-batch126.json; prices come from dist/reading/tsmc-2330-daily.json.
require('./build-content-batch125.cjs');

const fs = require('node:fs');
const path = require('node:path');
const titles = require('./title-changes-batch126.json');
const reviews = require('./zh-core-source-reviews-98.json');
const {figures:drawn} = require('./tsmc-figures-batch126.cjs');
const dist = path.join(__dirname, '../dist');
const text = file => fs.readFileSync(path.join(dist, file), 'utf8');
const read = file => JSON.parse(text(file));
const save = (file, value) => fs.writeFileSync(path.join(dist, file), value);
const write = (file, value) => save(file, JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-22';

const notes = {
  'brooks-candle-evidence':'例子換成台積電 2026-12-21、12-22 的真實日線；兩種背景改用 11 月高低區間與前一日收盤，並用隔天日線核對條件。補上 Brad Wolff 兩篇日報對棒與背景分開評的寫法。',
  'brooks-order-intent':'訂單卡換成台積電兩根真實日線：買進觸發 2,205 沒到、賣出觸發 2,140 到過；限價、取消與部分成交的例子改用 12/22 的最低價。補上證交所委託種類的說明。',
  'brooks-scalp-math':'二十筆清單改用台積電股價與台股費率計算成本；計入成本後，兩平勝率由 85% 變成 95%。',
  'practice-risk-in-r':'進場、停損與成本換成台積電真實股價與台股費率，口數改成張數與股數；逐步練習改用兩根真實日線。',
  'pp2-structural-stop':'結構低點、取整與張數計算換成台積電真實股價；停損觸發後的對帳改用 12/22 的日線。',
  'flow-depth':'撤單順位一節與訂單卡一篇共用情境，價格改用台積電 12/22 最低價 2,135，單位改為張；張數仍是假設。',
};
for (const [id, note] of Object.entries(notes)) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  if ((article.contentRevisions || []).some(item => item.id === 'content-batch126')) continue;
  article.contentRevisions = [...(article.contentRevisions || []), {id:'content-batch126', date, note}];
  article.revision = date;
  write(file, article);
}

for (const file of ['reading/index.json', 'reading/probabilities.js', 'school-titles.js', 'translation/index.json', 'index.html']) {
  let value = text(file);
  for (const [before, after] of Object.values(titles)) value = value.split(before).join(after);
  save(file, value);
}
// The library list repeats each lesson's title, subtitle and summary.
const manifest = read('reading/index.json');
for (const id of Object.keys(notes)) {
  const article = read('reading/articles/' + id + '.json');
  const entry = manifest.articles.find(item => item.id === id);
  for (const key of ['title', 'subtitle', 'summary']) if (entry[key] !== article[key]) throw new Error('Library ' + key + ' differs: ' + id);
}

const figures = read('reading/figures.json');
figures.checked = date;
for (const [id, {svg, width, height, title, alt, caption}] of Object.entries(drawn)) {
  const figure = figures.figures.find(item => item.id === id);
  if (!figure) throw new Error('Missing figure ' + id);
  const src = 'images/study/' + id + '.svg';
  save(src, svg);
  Object.assign(figure, {src, width, height, mobileSrc:src, mobileWidth:width, mobileHeight:height, synthetic:false, priceData:'twse-2330'});
  if (title) Object.assign(figure, {title, alt, caption});
}
const queue = figures.figures.find(item => item.id === 'queue-cancel-order-priority');
queue.alt = '買進限價 2,135，起始前方 4 張、自己 3 張、後方 5 張。甲的前方撤 2 張，市場成交 4 張後自己成交 2 張、剩 1 張；乙的後方撤 2 張，自己沒有成交、仍剩 3 張。兩案按價掛量都是 12、10、6 張。';
queue.caption = '2,135 是台積電 12/22 的最低價；張數、撤單與排隊順序是題目假設，公開日線沒有逐單資料。';
write('reading/figures.json', figures);
save('reading/figures.js', '/* Original teaching-image metadata. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch126-20261222', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'交易例子開始換成台積電（2330）真實股價。第一組五篇：讀 K 棒、訂單卡、小賺多次、R 與部位大小、結構停損，用 2026-12-21 與 12-22 兩根日線和台股費率重算。',
  articles:[], referencedArticles:['brooks-candle-evidence', 'brooks-order-intent', 'brooks-scalp-math', 'practice-risk-in-r', 'pp2-structural-stop'],
  sources:reviews.map(review => review.url),
  notes:[
    '股價來自臺灣證券交易所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用；資料檔為 reading/tsmc-2330-daily.json。',
    '委託、張數、帳戶金額、盤中時間與成交回報沒有公開資料，仍是假設，文中逐處標明。',
    '需要連續多根棒的例子還沒有換，等取得可公開使用的歷史日線再處理。',
    '新增證交所交易制度英文頁與證券交易稅條例英譯兩筆英文來源，另實讀 Brad Wolff 兩篇日報。略過與限制見 docs/content-batch126.md。',
  ],
};
if (!updates.batches.some(item => item.id === entry.id)) updates.batches.unshift(entry);
write('reading/content-updates.json', updates);

console.log('Batch126: five lessons on real 2330 prices; ' + Object.keys(drawn).length + ' figures redrawn.');
