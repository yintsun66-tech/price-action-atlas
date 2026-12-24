// Explanations lost while the examples moved to 2330 prices are put back; relative volume gains a section on comparing the same time of day.
require('./build-content-batch140.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-104.json');
const cards = require('./community-batch141.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const file = 'reading/articles/wyckoff-effort.json', article = read(file);
const sources = reviews.map(review => ({
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要及原文連結。',
}));
sources.push({
  title:'證券市場即將於今年 3 月 23 日實施逐筆交易制度', originalTitle:'證券市場即將於今年3月23日實施逐筆交易制度，請投資人多利用擬真交易平台先行體驗',
  url:'https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0%2C2&mcustomize=news_view.jsp&dataserno=202003120001&dtable=News', author:'金融監督管理委員會',
  language:'繁體中文', published:'2020-03-12', checked:date, access:'公開頁面實讀中文原文', scope:'實讀新聞稿全文。用於確認盤中改成逐筆交易的日期與時段。', license:'本站摘要及原文連結。',
});
for (const source of sources) {
  const index = article.sources.findIndex(item => item.url === source.url);
  if (index < 0) article.sources.push(source); else article.sources[index] = source;
}
write(file, article);

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:141, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 141)) community.batches.unshift({batch:141, title:'第一百四十一批｜2026-12-24 成交量要和同一個時段比'});
community.intro = {
  heading:'成交量要先說清楚和誰比',
  text:'2026-12-24 加入一篇台股日內成交量的研究、一串 Sierra Chart 討論與一個 TradingView 公開腳本。作者的看法、研究與使用者經驗分開標示。',
  links:[{id:'wyckoff-effort', label:'和平常的同一個時段比'}, {id:'school-same-chart', label:'成交筆數和成交股數不同'}, {id:'pa3-podcast-to-hypothesis', label:'先寫規則的預測紀錄'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:141, date, stamp:'20261224',
  figures:require('./tsmc-figures-batch141.cjs').figures,
  sources:reviews.map(review => review.url),
  notes:{
    'wyckoff-effort':'補回「成交量要和平常的同一個時段比」，並寫成一節：附台股研究摘要、平均與中位數的差別、一張圖與一題測驗。',
    'bp2-failed-breakout':'補回向上突破之後，回測守住、失敗與剛好等於邊界三種記法，改用台積電 12/18 至 12/22 的日線。',
    'bp2-breakout-followthrough':'補回一個提醒：盤中十分鐘棒的收盤不是日收盤。',
    'pp2-closed-higher-frame':'補回一個提醒：歷史研究要寫明有沒有忽略資料延遲，並比較加上延遲的結果。',
    'practice-pattern-laboratory':'補回說明：用收盤確認卻假設買在當天低點，等於用了當時還不知道的資訊。',
    'practice-risk-in-r':'補回說明：超出預算就不做，不需要再找別的圖形支持進場。',
    'louie-context-pairs':'補回說明：在區間中央，和剛離開區間上緣，是兩種不同的位置。',
    'ict-event-rates':'補回說明：已經判定的一筆，後續行情沒看滿仍要標明。',
    'school-same-chart':'補回說明：未沖銷部位是還沒平倉的數量，不是成交量。',
    'wyckoff-template-uncertainty':'補回說明：正式研究還要寫明成交價格、費用，以及停用之後的重啟條件。',
  },
  description:'逐篇比對換成台積電股價之前的版本，補回十處當時一起不見的說明；新增一節「盤中成交量要和平常的同一個時段比」。',
  updateNotes:[
    '拿 v1.90.1 和現在的 62 篇比對。數字因為換股價而不同，所以查的是說明、限制與來源名稱；多數都在，補回十處。',
    '採用：台股日內成交量與波動的論文摘要三篇、Sierra Chart 官方文件一頁與支援板兩串、TradingView 公開腳本說明一頁、金管會新聞稿一則。',
    '讀過沒有採用：Sierra Chart 支援板另兩串（內容重複或沒有結論）、台大一篇日內動能碩士論文摘要、一篇當沖研究（用的是日資料）。',
    '取得失敗：臺灣博碩士論文系統要求輸入驗證碼，沒有繼續；三篇期刊論文只讀到摘要。',
  ],
});
