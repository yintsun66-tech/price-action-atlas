// Real TSMC (2330) prices, second group: the eight lessons that walk through several daily bars in a row.
// The wording was edited directly in dist/reading/articles/*.json and scripts/reading-guides-batch127.json;
// prices come from dist/reading/tsmc-2330-daily.json, whose archived files are listed in
// scripts/tsmc-2330-provenance.json.
require('./build-content-batch126.cjs');

const fs = require('node:fs');
const path = require('node:path');
const {figures:drawn} = require('./tsmc-figures-batch127.cjs');
const dist = path.join(__dirname, '../dist');
const text = file => fs.readFileSync(path.join(dist, file), 'utf8');
const read = file => JSON.parse(text(file));
const save = (file, value) => fs.writeFileSync(path.join(dist, file), value);
const write = (file, value) => save(file, JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-23';

const notes = {
  'bp2-breakout-followthrough':'例子換成台積電兩次真實突破：11/30 突破 2,180 後留在外側，12/21 突破 2,165 後隔天收回。內包棒、成交量與均線三節也改用同一段日線。',
  'bp2-failed-breakout':'逐根練習換成 11/30 至 12/22 的真實日線：上破 2,180、12/07 收回、12/21 重新站上、12/22 又收回。反向候選改用 12/11 跳空後真正的開盤價計算。',
  'bp2-range-location':'區間換成台積電 1,970 至 2,350，兩側在 11 月和 12/02 都測過。兩個候選的成交價用真實開盤價，並寫出兩筆後來都碰到停損價。',
  'bp2-trend-channel':'兩條路徑換成 12/16 至 12/21 與 11/23 至 12/02 的真實走勢，回落分別是 0 元、20 元與 210 元。',
  'bp2-second-entry':'計數改用 12/02 之後的真實回檔：12/04 第一次、12/10 第二次，隔天跳空後第二次也失敗。',
  'bp2-reversal-evidence':'三個階段換成 12/02 之後的真實日線；帳戶對照改用三個真實開盤價，帳戶仍是假設。',
  'brooks-breakout-test':'三根練習換成 12/18、12/21、12/22 的真實日線，兩個上緣是 2,105 與 2,160。',
  'brooks-pullback-language':'三根練習換成同一組真實日線；計數例改用 12/11 最高價 2,035 當門檻。',
};
for (const [id, note] of Object.entries(notes)) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  if ((article.contentRevisions || []).some(item => item.id === 'content-batch127')) continue;
  article.contentRevisions = [...(article.contentRevisions || []), {id:'content-batch127', date, note}];
  article.revision = date;
  write(file, article);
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
for (const [id, {svg, width, height, title, alt, caption, afterSection}] of Object.entries(drawn)) {
  const figure = figures.figures.find(item => item.id === id);
  if (!figure) throw new Error('Missing figure ' + id);
  const src = 'images/study/' + id + '.svg';
  save(src, svg);
  Object.assign(figure, {title, alt, caption, src, width, height, mobileSrc:src, mobileWidth:width, mobileHeight:height, synthetic:false, priceData:'twse-2330'});
  if (Number.isInteger(afterSection)) figure.afterSection = afterSection;
}
write('reading/figures.json', figures);
save('reading/figures.js', '/* Original teaching-image metadata. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const updates = read('reading/content-updates.json');
const entry = {
  id:'content-batch127-20261223', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'第二組八篇的例子換成台積電（2330）真實日線：突破延續、突破失敗、區間位置、通道、第二次進場、反轉證據，以及兩篇三根棒練習。',
  articles:[], referencedArticles:Object.keys(notes),
  sources:[],
  notes:[
    '日線資料檔擴充為 2026-11-13 至 12-22 的 28 個交易日，仍是證交所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用。',
    '官方開放資料只留最新一天，過去的日線取自保存官方原始檔的公開存檔；檔案雜湊與第二份存檔都核對過，明細見資料檔。',
    '12-10 是除息日，每股現金股利 7 元，價格沒有還原。',
    '成交、停損、帳戶與委託時間是題目假設；條件多半是看過走勢後編寫的教學例，不是事前預測。',
  ],
};
if (!updates.batches.some(item => item.id === entry.id)) updates.batches.unshift(entry);
write('reading/content-updates.json', updates);

console.log('Batch127: eight lessons on 2330 daily bars; ' + Object.keys(drawn).length + ' figures redrawn.');
