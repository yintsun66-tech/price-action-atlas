// Order-flow lessons on real 2330 price levels, new research on support/resistance, stop orders and order flow,
// and figures moved next to the section that explains them.
require('./build-content-batch132.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-100.json');
const cards = require('./community-batch133.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-23';

// Sources, attached to the lessons that use them.
const byId = Object.fromEntries(reviews.map(review => [review.resourceId, {
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
}]));
const pocket = {
  title:'口袋學堂｜內盤、外盤與五檔報價', url:'https://www.pocket.tw/school/articles/7750/', author:'口袋學堂編輯團隊',
  language:'繁體中文', published:'', checked:date, access:'經網頁擷取實讀公開文章全文文字。',
  scope:'內盤、外盤與內外盤比的定義、五檔報價，以及文中列出的三項限制。頁面標示更新於 2026-08-07。券商教育文章，附有開戶推廣；不是交易所規則。',
  license:'本站摘要及原文連結。',
};
const daily = read('reading/articles/wyckoff-spring.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
const uses = {
  'licensed-support-resistance':[byId['osler-support-resistance-2000']],
  'ict-liquidity':[byId['osler-stop-loss-cascades-2002'], byId['osler-currency-orders-2001']],
  'flow-absorption':[byId['cont-kukanov-stoikov-ofi'], byId['atas-footprint-patterns'], daily],
  'flow-footprint':[pocket, daily],
  'flow-depth':[daily],
  'licensed-measured-move':[byId['brooks-forum-height-of-bo'], byId['brooks-forum-20b-fifty-percent']],
  'wyckoff-template-uncertainty':[byId['fraser-unlocking-pnf-2016'], byId['fraser-why-pnf-works-2016']],
};
for (const [id, list] of Object.entries(uses)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const source of list) {
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else if (source !== daily) article.sources[index] = source;
  }
  write(file, article);
}

// Reading cards.
const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:133, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 133)) community.batches.unshift({batch:133, title:'第一百三十三批｜2026-12-23 支撐壓力、停損位置與量度目標'});
community.intro = {
  heading:'看到反彈比率，先問隨便挑的價位有多少',
  text:'2026-12-23 新增一篇紐約聯邦準備銀行的研究、一則 PTT 移動停利心得，以及兩則 Brooks 公開論壇的量度目標討論。研究、會員意見與個人經驗分開標示。',
  links:[{id:'licensed-support-resistance', label:'支撐壓力的對照組'}, {id:'ict-liquidity', label:'停損單會集中在哪裡'}, {id:'licensed-measured-move', label:'影線算不算，目標差多少'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

const placed = '整理圖移到講解它的那一節旁邊；內容不變。';
applyRealPriceBatch({
  batch:133, date, stamp:'20261223',
  figures:require('./tsmc-figures-batch133.cjs').figures,
  // Zero-based section that each figure illustrates.
  placements:{
    'ict-session-close-vs-chart-bar':5, 'ict-prior-high-evidence':6, 'winrate-cost-sensitivity':5, 'failure-window-same-cohort':6,
    'probability-brad-two-events':6, 'cvd-reset-open-close':10, 'cancel-request-before-fill':6, 'practice-pattern-laboratory-map':3,
  },
  sources:[...reviews.map(review => review.url), pocket.url, ...cards.filter(card => card.language === 'zh-Hant').map(card => card.url)],
  notes:{
    'licensed-support-resistance':'新增一節：紐約聯準銀行對支撐壓力的檢驗，公布的價位反彈 60.8%，隨機價位 56.2%；另用台積電算任意檔位的對照。譯文沒有改動。',
    'ict-liquidity':'新增一節：一家外匯銀行的委託簿顯示停損單集中在整數附近；三張圖移到各自的段落旁。',
    'flow-absorption':'阻力改用台積電 2,350，後續路徑甲用真實行情；新增一節說明成交量差與委託流失衡的差別。',
    'flow-footprint':'價位改用台積電 2,345 與 2,190 至 2,200，補上內盤與外盤的對照；張數仍是假設。',
    'flow-depth':'近期成交量與逐單編號兩節改用台積電 2,140、2,135 與 2,215；張數仍是假設。',
    'licensed-measured-move':'新增一節：影線算不算，目標差 125 元；補上兩則 Brooks 公開論壇討論。譯文沒有改動。',
    'wyckoff-template-uncertainty':'補上 Bruce Fraser 的數法與理由，和本篇用的口徑對照。',
    'pa3-winrate-uncertainty':placed, 'pa3-bayes-evidence':placed, 'brooks-order-intent':placed, 'practice-pattern-laboratory':placed,
  },
  description:'訂單流三篇換成台積電真實價位；新增支撐壓力、停損單與訂單流的四篇研究，以及威科夫點數圖、足跡圖與 Brooks 論壇的選讀。八張圖移到對應段落旁。',
  updateNotes:[
    '採用：紐約聯準銀行三篇研究、arXiv 一篇論文、Bruce Fraser 兩篇、ATAS 一篇、Brooks 公開論壇兩串、口袋學堂一篇、PTT 一篇。各篇實讀範圍列在來源與授權。',
    '略過：一個只有自家回測數字、沒有對照組的流動性掃單部落格；數篇 TradingView 腳本說明，沒有新增定義。',
    '取得失敗：櫃買中心逐筆交易頁、iThome 報導、StockCharts 一篇計數文章與 PTT 股票板一篇拒絕讀取；Reddit 無法搜尋。這些不能記成沒有新文。',
    '60.8%、65% 等數字都附上對照值與適用範圍，不當作台積電的勝率。張數、報價與向上突破的路徑是假設。',
  ],
});
