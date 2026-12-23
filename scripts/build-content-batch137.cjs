// Eight new sections built on newly read sources: control groups, a shuffle test, platform rules inside a bar,
// Taiwan research on day trading, candles and price limits, and two Brooks forum threads.
require('./build-content-batch136.cjs');

const fs = require('node:fs');
const path = require('node:path');
const renderCommunity = require('./render-community.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const reviews = require('./zh-core-source-reviews-101.json');
const cards = require('./community-batch137.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-24';

const byId = Object.fromEntries(reviews.map(review => [review.resourceId, {
  title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
  language:'英文', published:review.published || '', checked:review.checked, access:review.evidence.accessMethod,
  scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中摘要、短句對照及原文連結。',
}]));
// The TWSE history page gives the date of one rule change.
const limit = {
  title:'臺灣證券交易所｜漲跌幅由 7% 放寬到 10%', originalTitle:'TWSE History', url:'https://www.twse.com.tw/en/about/company/history.html', author:'臺灣證券交易所',
  language:'英文', published:'', checked:date, access:'經網頁擷取實讀公開頁面的一則紀錄。', scope:'只核對 2015-06-01 漲跌幅由 7% 放寬到 10% 這一則。', license:'本站摘要及原文連結。',
};
const uses = {
  'brooks-scalp-math':[byId['barber-day-trader-skill-2014']],
  'ict-event-rates':[byId['forextester-fvg-control-2026'], byId['tradeify-es-nq-fvg-2026']],
  'pp2-intrabar-path':[byId['sierra-bar-based-backtest-doc'], byId['sierra-support-50907']],
  'bp2-range-location':[byId['brooks-forum-second-leg-trap']],
  'pp2-structural-stop':[byId['brooks-forum-20a-exit-before-stop']],
  'pa3-research-register':[byId['grimes-dark-side-2014'], byId['grimes-randomness-2019']],
  'brooks-candle-evidence':[byId['lu-shiu-two-day-candles-2012'], byId['lu-shiu-liu-reversal-2012'], byId['lu-candlestick-taiwan-2014']],
  'bp2-trend-channel':[byId['hsieh-kim-yang-magnet-2009'], byId['wong-chang-tu-magnet-2009'], byId['chang-chang-magnet-2021'], limit],
};
const daily = read('reading/articles/wyckoff-spring.json').sources.find(source => source.url === 'https://data.gov.tw/dataset/11549');
uses['pa3-research-register'].push(daily);
for (const [id, list] of Object.entries(uses)) {
  const file = 'reading/articles/' + id + '.json', article = read(file);
  for (const source of list) {
    const index = article.sources.findIndex(item => item.url === source.url);
    if (index < 0) article.sources.push(source); else if (source !== daily) article.sources[index] = source;
  }
  write(file, article);
}

const community = read('reading/community.json');
for (const card of cards) {
  const item = {...card, batch:137, collected:date, checked:date};
  const index = community.items.findIndex(existing => existing.id === card.id);
  if (index < 0) community.items.unshift(item); else community.items[index] = item;
}
community.checked = date;
if (!community.batches.some(batch => batch.batch === 137)) community.batches.unshift({batch:137, title:'第一百三十七批｜2026-12-24 對照組、當沖與棒內順序'});
community.intro = {
  heading:'看到一個百分比，先問隨便做會有多少',
  text:'2026-12-24 新增一篇台股當沖研究、一篇有對照組的缺口統計、一篇隨機對照的文章，以及 Sierra Chart 與 Brooks 公開論壇的三則討論。研究、會員意見與廠商文章分開標示。',
  links:[{id:'brooks-scalp-math', label:'當沖的人有多少賺錢'}, {id:'ict-event-rates', label:'缺口回補率的對照組'}, {id:'pp2-intrabar-path', label:'兩個平台相反的假設'}],
};
write('reading/community.json', community);
const home = path.join(dist, 'index.html');
fs.writeFileSync(home, fs.readFileSync(home, 'utf8').replace(/<!-- COMMUNITY_LIBRARY_START -->[\s\S]*?<!-- COMMUNITY_LIBRARY_END -->/, () => renderCommunity(community, read('reading/index.json'))));

applyRealPriceBatch({
  batch:137, date, stamp:'20261224',
  figures:require('./tsmc-figures-batch137.cjs').figures,
  sources:[...reviews.map(review => review.url), limit.url],
  notes:{
    'brooks-scalp-math':'新增一節：臺灣證券交易所 15 年的當沖紀錄，當年賺錢約兩成，隔年仍穩定賺錢的不到 1%；換算成台積電每股金額。',
    'ict-event-rates':'新增一節：缺口與同距離的對照價位，三根內走到遠端都是 6／15；期限改成五根是 10 比 6，兩種都列出。',
    'pp2-intrabar-path':'新增一節：Sierra Chart 與 TradingView 對台積電 11/25 的棒內順序假設相反；28 天裡有 6 天不同。',
    'bp2-range-location':'新增一節：第二段走進區間上方三分之一時，剩餘空間與風險怎麼算；用 11/30 的真實日線。',
    'pp2-structural-stop':'新增一節：停損還沒碰到時，什麼情況可以先出場；用兩組台積電日線對照。',
    'pa3-research-register':'新增一節：把 27 天的漲跌順序打亂，看規則是不是一樣準。',
    'brooks-candle-evidence':'新增一節：三篇台股 K 棒研究的摘要為什麼結論不同；台積電 28 天只有三次吞噬。',
    'bp2-trend-channel':'新增一節：漲停前後的磁吸效應，以及漲跌幅放寬到 10% 之後的研究。',
  },
  description:'八篇文章各新增一節，重點是對照組：缺口回補率、打亂順序、當沖的人有多少賺錢。另補上兩個平台相反的棒內假設、台股 K 棒與漲跌停研究，以及兩則 Brooks 論壇討論。',
  updateNotes:[
    '採用：台股當沖研究的作者稿全文、Forex Tester 與 Tradeify 的缺口統計、Sierra Chart 文件與支援板各一篇、Brooks 公開論壇兩串、Adam Grimes 兩篇；另有六篇台股研究只讀到摘要，文中已寫明。',
    '略過：TradingView 官方的突破教學（沒有數據，和既有內容重複）、dev.to 的 Brooks 讀書筆記（數字沒有出處）、Brooks 論壇兩串停損討論（一串只讀到部分，一串沒有結論）、Grimes 的期貨趨勢測試（結果只在圖上，看不到數值）。',
    '取得失敗：PTT 股票板三篇、Bulkowski 圖形網站三頁、美國國家經濟研究局的論文、Cardiff 與 Nova 大學的論文頁、core.ac.uk 一篇都拒絕讀取；Reddit 不開放搜尋。這些不能記成沒有新文。',
    '手機表格改成平均欄寬，標籤與數字不再斷開；62 篇都看過手機與桌面畫面。',
    '八成、九成等比率都附上對照或註明沒有對照。提早出場與第二段的例子是看過結果才挑的，不是績效。',
  ],
});
