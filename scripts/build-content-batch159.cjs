// One more book: how often each candle pattern occurred, and which way its success rate points.
require('./build-content-batch158.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-116.json');
const cards = require('./community-batch159.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const booksFor = {
  'brooks-candle-evidence':['book-morris-candlestick'],
  'practice-pattern-laboratory':['book-morris-candlestick'],
};
const pagesFor = {'brooks-candle-evidence':['tharavanij-candlestick-thailand-2017']};
for (const id of Object.keys(booksFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  const found = [
    ...booksFor[id].map(key => cards.find(item => item.id === key)).map(card => ({title:card.title, originalTitle:card.originalTitle, url:card.url, author:card.author, language:'繁體中文譯本', published:card.published, checked:date, access:'實讀中譯本，ISBN ' + card.isbn, scope:card.access + ' ' + card.dateNote, license:'受著作權保護；本站只寫摘要，連結為公開書目。'})),
    ...(pagesFor[id] || []).map(key => reviews.find(item => item.resourceId === key)).map(review => ({title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'})),
  ];
  for (const source of found) {
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:159, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 159)) community.batches.unshift({batch:159, title:'第一百五十九批｜2026-12-24 K 線型態的次數'});
community.intro = {
  heading:'看成功率之前，先看出現幾次',
  text:'2026-12-24 加入一本 K 線書的摘要（附 ISBN 與頁碼）。書裡公布 88 種型態的次數與成功率，本站重新分組，並把方向不同的數字換成同一個問題。',
  links:[{id:'brooks-candle-evidence', label:'錘子線和吊人線形狀一樣，之後也一樣嗎'}, {id:'practice-pattern-laboratory', label:'勝率 84% 的型態，為什麼不能用'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:159, date, stamp:'20261224',
  figures:require('./study-figures-batch159.cjs').figures,
  sources:[...new Set([...cards.map(card => card.url), ...reviews.map(item => item.url)])],
  notes:{
    'brooks-candle-evidence':'新增一節：錘子線和吊人線形狀一樣，把兩個成功率換成同一個問題來比；用台積電 11/25 說明同一根棒可以有兩個名字。另改寫五段較硬的文字，數字與限制都保留。',
    'practice-pattern-laboratory':'新增一節：依出現次數分組，說明少見的型態為什麼容易出現很高的成功率。另改寫七段較硬的文字，數字與限制都保留。',
  },
  description:'讀了一本 K 線書裡的次數與成功率表，新增兩節；另改寫兩篇文章的十二段文字。',
  updateNotes:[
    '採用：《強力陰陽線完整版》第 3 章與第 7 章，ISBN 已核對；Tharavanij 等人 2017 年論文的公開摘要。',
    '沒有重複收錄：Lu（2014）台股單根 K 棒的研究，本站已有。',
    '取得失敗：Marshall、Young 與 Rose（2006）論文，只看到書目頁，沒有摘要。',
  ],
});
