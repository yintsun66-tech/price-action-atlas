// Three published books and two pages of independent counts: failed breaks, 2B, 1-2-3, and random entry as the baseline.
require('./build-content-batch156.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-114.json');
const cards = require('./community-batch157.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const booksFor = {
  'bp2-failed-breakout':['book-schwager-technical'],
  'bp2-reversal-evidence':['book-sperandeo-trader-vic'],
  'brooks-context-first':['book-faith-way-of-the-turtle'],
  'pa3-research-register':['book-faith-way-of-the-turtle'],
};
const pagesFor = {'bp2-reversal-evidence':['bulkowski-2b-tops', 'bulkowski-123-trend-change']};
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
  if (id === 'brooks-context-first') article.provenance = article.provenance.replace('兩節進階延伸', '三節進階延伸');
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:157, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 157)) community.batches.unshift({batch:157, title:'第一百五十七批｜2026-12-24 三本書與兩份統計'});
community.intro = {
  heading:'書裡的規則，拿資料檢查一次',
  text:'2026-12-24 加入三本出版書的摘要（附 ISBN 與頁碼）和一份 2B 型態的統計。每個規則都用台積電日線走一遍，也寫出看錯的例子。',
  links:[{id:'bp2-failed-breakout', label:'突破後要跌回多深，才算多頭陷阱'}, {id:'bp2-reversal-evidence', label:'創新高又跌回前高之下，趨勢就反轉了嗎'}, {id:'brooks-context-first', label:'看對方向、隨便進場，會比只等突破訊號差嗎'}, {id:'pa3-research-register', label:'擲銅板做 100 次，最好的一次賺多少'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:157, date, stamp:'20261224',
  figures:require('./study-figures-batch157.cjs').figures,
  sources:[...new Set([...cards.map(card => card.url), ...reviews.map(item => item.url)])],
  notes:{
    'bp2-failed-breakout':'新增一節：突破之後跌回多深才算多頭陷阱，以及什麼時候要承認看錯。',
    'bp2-reversal-evidence':'新增兩節：2B 與 1-2-3 準則，附獨立統計，並用台積電各找一個看錯的例子。',
    'brooks-context-first':'新增一節：用隨機進場當對照，比較方向和突破訊號各有多少幫助。',
    'pa3-research-register':'新增一節：隨機進場做 100 次，最好的一次和最差的一次差多少。',
  },
  description:'讀了三本出版書的相關章節與兩頁獨立統計，新增五節，每個規則都用台積電日線或書裡的數字驗算。',
  updateNotes:[
    '採用：《史瓦格期貨技術分析》上冊第 11 章、《專業投機原理 I》第 7 章、《海龜投資法則》第 5 章與第 11 章，都核對過 ISBN；Bulkowski 的 2B 與 1-2-3 兩頁。',
    '略過：Katsanos 的 1-2-3 系統頁面只有測試條件，沒有看到結果數字，而且是付費產品。',
    '沒有找到：Schwager 失敗訊號的獨立測試；三本中譯本的專門書評。',
  ],
});
