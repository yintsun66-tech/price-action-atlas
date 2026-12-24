// Long paragraphs are split without touching the words; two main-path or practice lessons are reworded; two opposite tests of a trailing stop are compared.
require('./build-content-batch142.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-106.json');
const cards = require('./community-batch143.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const file = 'reading/articles/pp2-target-trailing.json', article = read(file), review = reviews[0], finlab = cards.find(card => card.id === 'finlab-atr-trailing-tw');
const sources = [
  {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:'', checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'},
  {title:finlab.title, originalTitle:finlab.originalTitle, url:finlab.url, author:finlab.author, language:'繁體中文', published:finlab.published, checked:date, access:'公開頁面實讀中文原文', scope:finlab.access + ' ' + finlab.dateNote, license:'本站摘要及原文連結。'},
];
for (const source of sources) {
  const index = article.sources.findIndex(item => item.url === source.url);
  if (index < 0) article.sources.push(source); else article.sources[index] = source;
}
write(file, article);

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:143, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 143)) community.batches.unshift({batch:143, title:'第一百四十三批｜2026-12-24 兩個相反的追蹤停損測試'});
community.intro = {
  heading:'兩個測試結論相反，先看問的是不是同一題',
  text:'2026-12-24 加入 TradingView 與 FinLab 各一篇追蹤停損的回測。兩篇都是作者自述的結果，本站沒有重做。',
  links:[{id:'pp2-target-trailing', label:'固定目標與追蹤停損'}, {id:'practice-tick-time-transfer', label:'搬別人的門檻之前'}, {id:'wyckoff-effort', label:'成交量要和誰比'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:143, date, stamp:'20261224',
  figures:require('./study-figures-batch143.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'pp2-target-trailing':'新增一節：兩個追蹤停損的測試結論相反，因為一個換出場目標，一個是多加停損。',
    'pp2-closed-higher-frame':'正文改寫成較短的句子，數字、日期、條件與限制都和改寫前逐節對照過。',
    'louie-wait-cancel':'正文改寫成較短的句子，條件與限制都和改寫前逐節對照過。',
  },
  description:'全站 170 字以上的長段落拆短，文字沒有改；改寫兩篇較生硬的教材；新增一節比較兩個結論相反的追蹤停損測試。',
  updateNotes:[
    '45 篇共拆出 139 個段落。拆的時候由程式確認前後文字完全相同；授權譯文保留原文的段落。',
    '採用：TradingView 文章一篇、FinLab 部落格文章一篇。',
    '取得失敗：Reddit 8 則討論，這次使用的瀏覽器不能開啟，改列為目前無法取得；PTT 期權板四篇回應 403；一篇台指期移動停損的文章連線逾時；一篇限價成交的文章回應 404。都沒有改用其他方式取得，也不表示沒有新內容。',
  ],
});
