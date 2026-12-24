// Two more books: depths of corrections, runs of days, and two percentages checked against chance.
require('./build-content-batch157.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-115.json');
const cards = require('./community-batch158.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const booksFor = {
  'brooks-pullback-language':['book-sperandeo-trader-vic-2'],
  'bp2-breakout-followthrough':['book-sperandeo-trader-vic-2'],
  'pp2-closed-higher-frame':['book-williams-short-term'],
  'pa3-research-register':['book-williams-short-term'],
};
const pagesFor = {'brooks-pullback-language':['batchelor-ramyar-magic-numbers-2006', 'tsinaslanidis-fibonacci-zones-2021']};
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
  const item = {...card, batch:158, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 158)) community.batches.unshift({batch:158, title:'第一百五十八批｜2026-12-24 兩本書裡的次數'});
community.intro = {
  heading:'看到比例，先問旁邊和平常是多少',
  text:'2026-12-24 加入兩本出版書的摘要（附 ISBN 與頁碼），以及兩篇論文摘要。書裡公布的次數重新統計過，再和純粹靠運氣的結果比較。',
  links:[{id:'brooks-pullback-language', label:'回檔常常停在 38.2%、50%、61.8% 嗎'}, {id:'bp2-breakout-followthrough', label:'連漲三天了，明天比較容易跌嗎'}, {id:'pp2-closed-higher-frame', label:'最低價離開盤很近的日子，87% 收高，可以拿來進場嗎'}, {id:'pa3-research-register', label:'拿掉星期四，勝率從 82% 變 90%，是發現還是挑出來的'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:158, date, stamp:'20261224',
  figures:require('./study-figures-batch158.cjs').figures,
  sources:[...new Set([...cards.map(card => card.url), ...reviews.map(item => item.url)])],
  notes:{
    'brooks-pullback-language':'新增一節：176 次回檔的深度，常說的三個比例有沒有特別多；附一個停在 61.8% 後又跌破的台積電例子。',
    'bp2-breakout-followthrough':'新增一節：連漲或連跌幾天之後，隔天繼續的比例，和平常比較。',
    'pp2-closed-higher-frame':'新增一節：用到收盤才知道的最低價，為什麼會得到 87%。另改寫四段較硬的文字，數字與條件都保留。',
    'pa3-research-register':'新增一節：拿掉最差的星期幾，勝率本來就會變高。另改寫五段較硬的文字，數字與條件都保留。',
  },
  description:'讀了兩本出版書裡有次數可查的章節，新增四節，並用隨機模擬與台積電日線檢查；另改寫兩篇文章的九段文字。',
  updateNotes:[
    '採用：《專業投機原理 II》第 9 章與第 13 章、《短線交易秘訣》第 2 章與第 7 章，都核對過 ISBN；Batchelor 與 Ramyar 2006 年、Tsinaslanidis 等人 2021 年兩篇論文的公開摘要。',
    '沒有採用：《專業投機原理 II》第 293 到 297 頁的次數表。表格對不齊，標題與前一頁的例子也不一致。',
    '沒有找到：對這兩本書統計的獨立檢查。',
  ],
});
