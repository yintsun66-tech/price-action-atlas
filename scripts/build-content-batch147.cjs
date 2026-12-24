// Adding shares after the stop moves, days left after each filter, and every unread page outside the daily notes sorted.
require('./build-content-batch146.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-109.json');
const cards = require('./community-batch147.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'practice-risk-in-r':['ali-post-41314'],
  'pa3-research-register':['qs-cad-essentials'],
  'practice-pattern-laboratory':['bst-055-grimes'],
};
for (const [id, wanted] of Object.entries(sourcesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const key of wanted) {
    const review = reviews.find(item => item.resourceId === key);
    const source = {title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'};
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:147, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 147)) community.batches.unshift({batch:147, title:'第一百四十七批｜2026-12-24 加碼與篩選條件'});
community.intro = {
  heading:'三天全漲，可以說 100% 嗎？',
  text:'2026-12-24 加入三篇：停損移近後怎麼加碼、篩選條件最多幾個，以及寫系統之前先用筆做一百筆。',
  links:[{id:'pa3-research-register', label:'加到第三個條件，隔天全漲，可以用了嗎'}, {id:'practice-risk-in-r', label:'停損移近之後，可以再加多少'}, {id:'pa3-session-contract', label:'調整過的價格能不能算漲跌幅'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:147, date, stamp:'20261224',
  figures:require('./study-figures-batch147.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'practice-risk-in-r':'新增一節：停損移近之後，預算空出多少、可以加幾股，以及加碼之後碰到停損的結果。',
    'pa3-research-register':'新增一節：25 天加到第三個條件只剩 3 天，隔天全漲也不能當成 100%。開頭導讀與三段正文改寫成較短的句子。',
    'practice-pattern-laboratory':'補上一個選讀來源：寫系統之前，先用筆做一百筆。',
  },
  description:'新增兩節：停損移近後能加多少、篩選條件加越多剩下幾天；每日盤勢以外的 60 個待讀網頁全部開過並分類。',
  updateNotes:[
    '每日盤勢以外的 60 個待讀網頁都開過了：8 個寫成摘要，42 個是入口、課程介紹、書籍或評分頁，沒有教學內容，1 個要會員登入，9 個打不開。',
    '來源數量改成分開計算：Brad Wolff 的每日盤勢還有 1,043 篇沒有讀，單獨列出，不再混在「待讀的文章與網頁」裡。',
    '取得失敗：Forex Peace Army、NexusFi、Wiley Online Library 拒絕讀取；Goodreads 四頁回傳空白；Rayner Teo 一頁已不存在。',
  ],
});
