// Three public tests with a comparison group: a false break in London, the hour of the day's extremes, and waiting for a retest.
require('./build-content-batch160.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-117.json');
const cards = require('./community-batch161.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'ict-liquidity':['mql5-judas-swing-gold'],
  'pa3-session-contract':['tv-killzones-rank'],
  'brooks-breakout-test':['tv-break-versus-retest'],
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
  const item = {...card, batch:161, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 161)) community.batches.unshift({batch:161, title:'第一百六十一批｜2026-12-24 時段、假突破與回測'});
community.intro = {
  heading:'和隨機的走勢比一次',
  text:'2026-12-24 加入三份公開測試：黃金的猶大擺動、ICT 時段的排名，以及突破後要不要等回測。本站用隨機模擬或重算檢查，發現有兩處結論需要加註。',
  links:[{id:'ict-liquidity', label:'倫敦先假突破、紐約再反轉？18 年的黃金測過'}, {id:'pa3-session-contract', label:'開盤半小時常出現當天高低點，有什麼特別嗎'}, {id:'brooks-breakout-test', label:'等回測再進場比較好嗎？先算等不到的次數'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:161, date, stamp:'20261224',
  figures:require('./study-figures-batch161.cjs').figures,
  sources:reviews.map(item => item.url),
  notes:{
    'ict-liquidity':'新增一節：猶大擺動與三段式的 18 年黃金測試，並用隨機模擬檢查「突破會繼續」的推論。',
    'pa3-session-contract':'新增一節：當天高低點為什麼常在一天的頭尾，用台股交易時間模擬。',
    'brooks-breakout-test':'新增一節：等回測單筆比較好，合計為什麼差不多；附兩個台積電例子。',
  },
  description:'讀了三份有對照的公開測試，新增三節，並用隨機模擬與重算檢查其中的結論。',
  updateNotes:[
    '採用：MQL5 部落格一篇、TradingView 公開指標說明兩篇。',
    '略過：NQ Delta-Inertia 的 250 筆回測，頁面以推廣為主，沒有樣本外資料；LuxAlgo 的未測試成交密集價（naked POC）說明，沒有數據。',
    '沒有找到：倫敦時段掃過亞洲高低點的比例，用於 NQ、ES 或歐元的可核對統計；累積量差背離的獨立回測。',
  ],
});
