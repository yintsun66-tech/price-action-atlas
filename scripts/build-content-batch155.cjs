// Five Chinese-language sources with their own counts: patterns against ordinary days, twenty years of rolling, and slippage.
require('./build-content-batch154.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const cards = require('./community-batch155.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const sourcesFor = {
  'brooks-candle-evidence':['alphagold-hammer-baseline', 'bituzi-long-candle-2016'],
  'school-market-fit':['ptt-txf-roll-20y'],
  'pp2-target-trailing':['ptt-kd-breakout-2228'],
  'pa3-stop-execution':['ptt-program-trading-2025'],
};
for (const [id, wanted] of Object.entries(sourcesFor)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const key of wanted) {
    const card = cards.find(item => item.id === key);
    const source = {title:card.title, originalTitle:card.originalTitle, url:card.url, author:card.author, language:'繁體中文', published:card.published, checked:date, access:'公開頁面實讀中文原文', scope:card.access + ' ' + card.dateNote, license:'本站摘要及原文連結。'};
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:155, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 155)) community.batches.unshift({batch:155, title:'第一百五十五批｜2026-12-24 中文作者的統計'});
community.intro = {
  heading:'看到勝率，先問平常的日子是多少',
  text:'2026-12-24 加入五篇中文文章：兩篇 K 線型態統計，三篇 PTT 的回測與年報。都有自己的數字，也有可以核對的地方。',
  links:[{id:'brooks-candle-evidence', label:'錘子線有 68% 會漲，比隨便挑一天好嗎'}, {id:'school-market-fit', label:'台指多單一直換月二十年，賺了多少'}, {id:'pa3-stop-execution', label:'滑價設 4 點還是 10 點，結果差多少'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:155, date, stamp:'20261224',
  figures:require('./study-figures-batch155.cjs').figures,
  sources:cards.map(card => card.url),
  notes:{
    'brooks-candle-evidence':'新增一節：錘子線與吞噬的比例，要和平常的日子比；用台積電的長紅棒試算。',
    'school-market-fit':'新增一節：台指多單換月二十年的回測，並核對文章裡一處乘錯的每點金額。',
    'pa3-stop-execution':'新增一節：滑價多幾點，平均每筆就從賺變成賠；參數最佳化可能只是避開一筆大虧。',
    'pp2-target-trailing':'補上一個 2,228 次、勝率 29.35% 的實際回測。',
  },
  description:'讀了五篇中文作者自己做的統計與回測，新增三節，並核對其中的算式。',
  updateNotes:[
    '採用：方格子一篇、幣圖誌一篇、PTT 期權板一篇（上下兩篇）、PTT 股票板兩篇。',
    '更正先前的紀錄：PTT 對網頁擷取工具回應 403，但用瀏覽器可以正常開啟，不是無法讀取。',
    '略過：PTT 股票板一篇介紹模擬看盤遊戲的文章，沒有可以核對的數據。',
  ],
});
