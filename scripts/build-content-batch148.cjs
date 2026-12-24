// One checked claim for each school: Wyckoff springs, ICT sweeps, posted orders, delta divergence, and limit entries.
require('./build-content-batch147.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-110.json');
const cards = require('./community-batch148.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'wyckoff-spring':['mql5-spring-324-variants'],
  'ict-liquidity':['tej-sweeps-against-random', 'backtrial-pattern-controls', 'holdout-sweeps-nq'],
  'flow-depth':['sec-orders-traded-2013', 'sec-equity-speed-2013'],
  'flow-footprint':['sierra-support-86830'],
  'pp2-signal-gap':['brooks-forum-stop-or-limit'],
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
  const item = {...card, batch:148, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 148)) community.batches.unshift({batch:148, title:'第一百四十八批｜2026-12-24 對照組、掛單與限價單'});
community.intro = {
  heading:'看到勝率，先問對照組',
  text:'2026-12-24 加入七篇：彈簧與掃流動性的長期測試、美國證管機構的掛單統計，以及 Sierra Chart 和 Brooks 討論區的三串討論。',
  links:[{id:'ict-liquidity', label:'掃過前高再收回，比隨便進場好嗎'}, {id:'wyckoff-spring', label:'挑出最好的一組彈簧規則，後來還有用嗎'}, {id:'pp2-signal-gap', label:'等拉回再買比較便宜，代價是什麼'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:148, date, stamp:'20261224',
  figures:require('./study-figures-batch148.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'wyckoff-spring':'新增一節：324 組彈簧規則前後兩段的結果，以及台積電看幾天算區間，次數就不同。',
    'ict-liquidity':'新增一節：掃過前高再收回，和隨機進場、平常的日子比起來如何。',
    'flow-depth':'新增一節：美國股票的掛單有多少成交、多久撤掉。',
    'flow-footprint':'新增一節：檢查量差背離的條件，用四根已知答案的棒測試。',
    'pp2-signal-gap':'新增一節：強勢棒之後等拉回買，買到與沒買到的日子有什麼不同。',
  },
  description:'威科夫、ICT、訂單流與價格行為各新增一節，共五節；例子盡量附上對照組。',
  updateNotes:[
    '採用 12 個來源：MQL5、TradingEdge Journal、Backtrial、Holdout、StatOasis 各一篇，美國證券交易委員會兩篇，Sierra Chart 支援板兩串，Brooks 討論區三串。',
    '略過：Cont 等人的委託流失衡論文先前已經收錄；Backtrex 的勝率文章沒有對照組。',
    '取得失敗：Dcard 一篇拆解台指期高勝率策略的文章拒絕讀取。TradingView 這次沒有取得開啟的許可，有一篇訂單區塊統計沒有讀。',
  ],
});
