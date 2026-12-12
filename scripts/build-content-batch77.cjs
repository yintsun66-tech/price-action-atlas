require('./build-content-batch76.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-50.json');
const date = '2026-12-12';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const english = Object.fromEntries(reviews.map(review => [review.resourceId, {
  title: review.sourceTitleZh,
  originalTitle: review.sourceTitle,
  author: review.authorConfirmed,
  url: review.url,
  language: '英文',
  checked: review.checked,
  published: review.published,
  access: review.evidence.accessMethod,
  scope: review.readScope,
  license: '繁中選段摘要與英文原文連結。',
}]));
const xq = {
  author: '嘉實資訊／XQ',
  language: '繁體中文',
  checked: date,
  access: '官方公開說明',
  license: '摘要與原文連結。',
};
const bidAskFlag = {
  ...xq,
  title: 'XQ 內外盤資料欄位 BidAskFlag',
  url: 'https://xshelp.xq.com.tw/XSHelp/?HelpName=%E5%85%A7%E5%A4%96%E7%9B%A4&group=TPRICE',
  scope: '實讀外盤、內盤與無法判斷的標記，及按成交時委買委賣價分類的方法。發布及修訂日未核實。',
};
const readTicks = {
  ...xq,
  title: 'XQ ReadTicks：成交紀錄、合併序列與數量欄位',
  url: 'https://xshelp.xq.com.tw/XSHelp/?HelpName=ReadTicks&group=PRICERELFUNC',
  scope: '實讀輸出陣列、成交方式註記、最後一筆成交量及合計量。發布及修訂日未核實。',
};

function addPractice(id, section, quiz, sources) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  return article.sections.length - 1;
}

addPractice('flow-footprint', {
  heading: '進階｜有成交卻分不出方向，先保留未知量',
  paragraphs: [
    '沿用原圖同一價位，內盤（Bid 成交量）120、外盤（Ask 成交量）180。另假設同一價位還有 100 單位成交無法辨識方向。總成交量是 400，已分類 300，覆蓋率為 75%。已分類部分的成交量差（Delta）仍是 180 − 120＝＋60。',
    'XQ 的內外盤標記（BidAskFlag）用 0 表示無法判定，這 100 單位仍在總成交量。反例｜把它們當成零成交，覆蓋率就會被誤算成 100%。只憑其餘成交，也無法確定完整量差的方向。假如這 100 單位實際全屬賣方主動，完整差額會是 180 − 220＝−40。',
    '資料換成 Binance 期貨彙總成交時，欄位語意要另外核對。m 為 true 表示買方是提供流動性的一方（maker），主動方是賣方。假設仍以量 120 配 m=true、量 180 配 m=false，主動買量減主動賣量為 ＋60。量欄 q 與排除特定成交的 nq 也要分開。這是資料欄位練習，數值皆為合成。',
  ],
}, {
  question: '同一價位有內盤 120、外盤 180、方向未知 100。分類覆蓋率和已分類量差各是多少？',
  choices: ['覆蓋率 100%，全體量差 ＋60', '覆蓋率 75%，已分類量差 ＋60', '覆蓋率 75%，全體量差 −40'],
  answerIndex: 1,
  explanation: '總量 400，已分類 300，所以覆蓋率 75%。180 − 120＝＋60 只描述已分類的 300。−40 是未知量全屬主動賣出的假設，用來檢查結論會不會翻轉。',
}, [bidAskFlag, english['source-b77-binance-aggtrade']]);

const tickSection = addPractice('practice-tick-time-transfer', {
  heading: '進階｜每三筆切棒時，先辨認一列包含幾筆',
  paragraphs: [
    '沿用前表的 08:45:01 價格 100、量 1，08:45:02 價格 101、量 8，以及下一列價格 99、量 1。原圖假定每列各是一筆。現在只改一個條件：量 8 被查明由同價的兩筆 3 與 5 合併，其他成交回報保持原樣。',
    '按顯示列，前三列收在 99、量 10。改按個別成交筆數，前三筆是 100／1、101／3、101／5，收在 101、量 9。反例｜把三列當三筆，就會把 99／1 提早放進第一根；拆開後它是第四筆。兩筆同價成交仍是兩筆，雖然中間沒有價格跳動。',
    '這個合成例的兩筆都落在同一根十分鐘棒內，所以第一根十分鐘棒仍收 102、量 14。若彙總時刻跨過切棒邊界，就不能假設每根時間棒的量都保留。Sierra Chart 的支援答覆也要求先比對時刻與合併設定。',
    'XQ 的 ReadTicks 文件把合併列的筆數、最後一筆成交量及全列合計量分欄。Sierra Chart 的成交明細也可把多筆合併顯示，報價更新列還可能帶著上一筆價格和成交量。回測前先把筆數、顯示列和數量對照，並確認回放是否真的取得逐筆資料。',
  ],
}, {
  question: '原圖的 101／8 若拆成同價的 101／3、101／5，且每三筆個別成交一棒，第一棒收多少、合計量多少？',
  choices: ['收 99、量 10', '收 101、量 8', '收 101、量 9'],
  answerIndex: 2,
  explanation: '第一筆是 100／1，第二、三筆是 101／3 和 101／5，最後一筆價為 101，合計 1＋3＋5＝9。原表的 99／1 往後成為第四筆。',
}, [readTicks, english['source-b77-sierra-time-sales'], english['source-b77-sierra-68724']]);

const id = 'tick-rows-vs-trades';
const src = 'images/study/' + id + '.svg';
const mobileSrc = 'images/study/' + id + '-mobile.svg';
fs.copyFileSync(path.join(__dirname, id + '.svg'), path.join(dist, src));
fs.copyFileSync(path.join(__dirname, id + '-mobile.svg'), path.join(dist, mobileSrc));
const figures = read('reading/figures.json');
figures.figures = [...figures.figures.filter(item => item.id !== id), {
  id, src, mobileSrc, article: 'practice-tick-time-transfer',
  title: '第三列和第三筆可以不同', width: 760, height: 440, mobileWidth: 320, mobileHeight: 365,
  alt: '前三列收在 99、量 10。把 101／8 拆成兩筆 101／3 與 101／5 後，前三筆收在 101、量 9。',
  caption: '同一時段的本站合成例。數量 8 拆為 3 與 5，原本的 99／1 往後成為第四筆。',
  afterSection: tickSection, synthetic: true,
}];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
const tick = manifest.articles.find(item => item.id === 'practice-tick-time-transfer');
tick.figureCount = figures.figures.filter(item => item.article === tick.id).length;
tick.hasCases = true;
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch77-20261212', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補方向未知量及合併成交列的反例，新增英文與繁中資料規格選讀。',
  articles: [], referencedArticles: ['flow-footprint', 'practice-tick-time-transfer'],
  sources: [...reviews.map(review => review.url), bidAskFlag.url, readTicks.url],
  notes: ['查核欄位、略過紀錄與取得限制見 docs/content-batch77.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
