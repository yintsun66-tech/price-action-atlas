// The best setting of the past, checked in later years; and why turning a losing rule round does not undo its costs.
require('./build-content-batch162.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-118.json');
const cards = require('./community-batch163.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const pagesFor = {'pa3-research-register':['sullivan-data-snooping-1999', 'quantopian-888-strategies-2016'], 'brooks-scalp-math':[]};
for (const [id, pages] of Object.entries(pagesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  const found = [
    ...cards.map(card => ({title:card.title, originalTitle:card.originalTitle, url:card.url, author:card.author, language:'繁體中文譯本', published:card.published, checked:date, access:'實讀中譯本，ISBN ' + card.isbn, scope:card.access + ' ' + card.dateNote, license:'受著作權保護；本站只寫摘要，連結為公開書目。'})),
    ...pages.map(key => reviews.find(item => item.resourceId === key)).map(review => ({title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed, language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod, scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。'})),
  ];
  for (const source of found) {
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:163, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 163)) community.batches.unshift({batch:163, title:'第一百六十三批｜2026-12-24 最好的參數與反過來做'});
community.intro = {
  heading:'過去最好的，後來怎麼樣',
  text:'2026-12-24 加入一本期貨書下冊的摘要（附 ISBN 與頁碼），以及兩份關於回測的研究。三份都在問：過去成績最好的規則，後來還好不好。',
  links:[{id:'pa3-research-register', label:'歷史上最好的參數，接下來還會最好嗎'}, {id:'brooks-scalp-math', label:'一直賠錢的規則，反過來做就會賺嗎'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:163, date, stamp:'20261224',
  figures:require('./study-figures-batch163.cjs').figures,
  sources:[...new Set([...cards.map(card => card.url), ...reviews.map(item => item.url)])],
  notes:{
    'pa3-research-register':'新增一節：前八年最好的參數，後兩年排第幾；用台積電前後兩段日線做一次。另改寫四段較硬的文字，數字與限制都保留。',
    'brooks-scalp-math':'新增一節：一直賠錢的規則反過來做，為什麼不一定會賺；用台積電算出成本。另改寫八段較硬的文字，數字與限制都保留。',
  },
  description:'讀了一本期貨書談測試的一章與兩份回測研究，新增兩節；另改寫兩篇文章的十二段文字。查證表加兩列。',
  updateNotes:[
    '採用：《史瓦格期貨技術分析》下冊第 20 章，ISBN 已核對；Sullivan、Timmermann 與 White 的論文，讀了主要章節；888 個策略的研究，只讀到摘要與摘錄。',
    '沒有重複收錄：同一章的拋硬幣例子，本站已有海龜書的隨機進場實驗。',
    '取得失敗：888 個策略的論文全文，SSRN 頁面拒絕擷取。',
  ],
});
